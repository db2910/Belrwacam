"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef, useSyncExternalStore } from "react";

type Preference = "allow" | "decline" | "unset";
type Command = (...args: unknown[]) => void;
declare global {
  interface Window {
    [gaDisabled: `ga-disable-${string}`]: boolean | undefined;
    dataLayer?: unknown[];
    gtag?: Command;
  }
}

const preferenceKey = "belrwacam-analytics";
const preferenceEvent = "belrwacam-analytics-change";
const scriptId = "belrwacam-google-tag";
const denied = {
  analytics_storage: "denied",
  ad_storage: "denied",
  ad_user_data: "denied",
  ad_personalization: "denied",
};
let sessionPreference: Preference = "unset";

function readPreference(): Preference {
  try {
    const stored = localStorage.getItem(preferenceKey);
    return stored === "allow" || stored === "decline" ? stored : "unset";
  } catch {
    return sessionPreference;
  }
}

function savePreference(preference: Preference) {
  sessionPreference = preference;
  try {
    localStorage.setItem(preferenceKey, preference);
  } catch {
    // If storage is unavailable, keep the choice for the current page.
  }
  window.dispatchEvent(new Event(preferenceEvent));
}

function subscribe(callback: () => void) {
  window.addEventListener(preferenceEvent, callback);
  window.addEventListener("storage", callback);
  return () => {
    window.removeEventListener(preferenceEvent, callback);
    window.removeEventListener("storage", callback);
  };
}

function serverPreference() {
  return null;
}

function enableAnalytics(id: string, location: string) {
  const analytics = window;
  const events = analytics.dataLayer ??= [];
  const gtag = analytics.gtag ??= function () {
    // eslint-disable-next-line prefer-rest-params -- Match Google's gtag bootstrap queue shape.
    events.push(arguments);
  };

  const wasDisabled = analytics[`ga-disable-${id}`];
  analytics[`ga-disable-${id}`] = false;

  if (document.getElementById(scriptId)) {
    if (wasDisabled) gtag("consent", "update", { ...denied, analytics_storage: "granted" });
    return gtag;
  }

  gtag("consent", "default", denied);
  gtag("consent", "update", { ...denied, analytics_storage: "granted" });
  gtag("js", new Date());
  gtag("config", id, {
    send_page_view: false,
    page_location: location,
    page_referrer: "",
    ignore_referrer: true,
    allow_google_signals: false,
    allow_ad_personalization_signals: false,
    cookie_domain: "none",
    cookie_flags: "SameSite=Lax;Secure",
  });

  const tag = document.createElement("script");
  tag.id = scriptId;
  tag.async = true;
  tag.referrerPolicy = "no-referrer";
  tag.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(id)}`;
  document.head.append(tag);
  return gtag;
}

function disableAnalytics(id: string) {
  const analytics = window;
  analytics[`ga-disable-${id}`] = true;
  analytics.gtag?.("consent", "update", denied);
  const propertyCookie = `_ga_${id.slice(2)}`;
  for (const name of ["_ga", propertyCookie]) {
    document.cookie = `${name}=; Max-Age=0; Path=/; SameSite=Lax; Secure`;
  }
}

function contactEvent(link: HTMLAnchorElement, origin: string) {
  const destination = new URL(link.href);
  if (destination.protocol === "tel:") return "telephone_click";
  if (destination.protocol === "mailto:") return "email_click";
  if (destination.protocol === "https:" && destination.hostname === "wa.me") return "whatsapp_click";
  if (destination.origin === origin && destination.pathname === "/contact") {
    return destination.searchParams.get("enquiry") === "quotation" ? "request_quote" : "contact_click";
  }
}

export function AnalyticsPreferences({
  id,
  origin,
  trackedPaths,
}: {
  id: string;
  origin: string;
  trackedPaths: string[];
}) {
  const pathname = usePathname();
  const preference = useSyncExternalStore(
    subscribe,
    () => window.location.origin === origin ? readPreference() : null,
    serverPreference,
  );
  const latestPage = useRef<string>(null);

  useEffect(() => {
    if (preference === "decline") {
      disableAnalytics(id);
      return;
    }
    if (preference !== "allow" || !trackedPaths.includes(pathname)) return;

    const location = new URL(pathname, origin).href;
    const gtag = enableAnalytics(id, location);
    const page = { page_location: location, page_referrer: "", page_title: document.title, ignore_referrer: true };
    gtag("set", page);

    if (latestPage.current !== pathname) {
      latestPage.current = pathname;
      gtag("event", "page_view", page);
      if (pathname.startsWith("/projects/")) {
        gtag("event", "project_detail_view", { ...page, project_slug: pathname.slice("/projects/".length) });
      }
    }

    function trackContactClick(event: MouseEvent) {
      if (!(event.target instanceof Element) || readPreference() !== "allow") return;
      const link = event.target.closest<HTMLAnchorElement>("a[href]");
      if (!link) return;
      const eventName = contactEvent(link, origin);
      if (eventName) gtag("event", eventName, page);
    }

    document.addEventListener("click", trackContactClick, { capture: true });
    return () => document.removeEventListener("click", trackContactClick, { capture: true });
  }, [id, origin, pathname, preference, trackedPaths]);

  if (!preference) return null;

  return (
    <details className="analytics-preferences">
      <summary>Analytics preferences</summary>
      <p>Allow Google Analytics to measure visits and which contact links people use. Form entries stay in your browser.</p>
      <p role="status">Analytics {preference === "allow" ? "allowed" : "off"}</p>
      <button type="button" onClick={() => savePreference("allow")}>Allow analytics</button>
      <button type="button" onClick={() => savePreference("decline")}>Decline analytics</button>
    </details>
  );
}
