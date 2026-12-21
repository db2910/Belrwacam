"use client";

import { ArrowUp, ArrowUpRight, MapPin, Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Brand } from "@/components/ui/brand";
import { WhatsAppIcon } from "@/components/ui/whatsapp-icon";
import { navigation, officeLocation, quoteHref, whatsappHref } from "@/data/company";

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrollLevel, setScrollLevel] = useState(0);
  const menuButton = useRef<HTMLButtonElement>(null);
  const header = useRef<HTMLElement>(null);

  useEffect(() => {
    function updateScroll() {
      setScrollLevel(window.scrollY > 550 ? 2 : Number(window.scrollY > 24));
    }
    updateScroll();
    window.addEventListener("scroll", updateScroll, { passive: true });
    return () => window.removeEventListener("scroll", updateScroll);
  }, []);

  useEffect(() => {
    if (!open) return;

    const desktop = window.matchMedia("(min-width: 64rem)");
    const close = () => setOpen(false);
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        close();
        menuButton.current?.focus();
      }
    };
    const onPointerDown = (event: PointerEvent) => {
      if (event.target instanceof Node && !header.current?.contains(event.target)) close();
    };

    desktop.addEventListener("change", close);
    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("pointerdown", onPointerDown);
    return () => {
      desktop.removeEventListener("change", close);
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("pointerdown", onPointerDown);
    };
  }, [open]);

  function backToTop() {
    header.current?.querySelector<HTMLAnchorElement>(".brand")?.focus({ preventScroll: true });
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: 0, behavior: reducedMotion ? "instant" : "smooth" });
  }

  return (
    <>
      <header
        className="site-header"
        ref={header}
        data-scrolled={scrollLevel > 0}
        onBlur={(event) => {
          if (open && event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) setOpen(false);
        }}
      >
        <div className="utility">
          <div className="shell utility-inner">
            <span><MapPin size={14} aria-hidden="true" />{officeLocation}</span>
          </div>
        </div>

        <div className="header-main">
          <div className="shell header-inner">
            <Brand />
            <button
              type="button"
              className="menu-toggle"
              ref={menuButton}
              aria-controls="primary-navigation"
              aria-expanded={open}
              aria-label={open ? "Close navigation" : "Open navigation"}
              onClick={() => setOpen(!open)}
            >
              {open ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
            </button>
            <nav id="primary-navigation" aria-label="Main navigation" className="main-nav" data-open={open}>
              {navigation.map(({ label, href }) => {
                const active = href === pathname || (href !== "/" && pathname.startsWith(`${href}/`));
                return (
                  <Link
                    key={href}
                    href={href}
                    className="nav-link"
                    data-active={active}
                    aria-current={active ? (pathname === href ? "page" : "location") : undefined}
                    onClick={() => {
                      if (open && href === pathname) menuButton.current?.focus();
                      setOpen(false);
                    }}
                  >
                    {label}
                  </Link>
                );
              })}
              <Link href={quoteHref} className="nav-contact" onClick={() => setOpen(false)}>
                Request a Quote <ArrowUpRight size={16} aria-hidden="true" />
              </Link>
            </nav>
          </div>
        </div>
      </header>
      <div className="floating-actions">
        <button className="back-to-top" type="button" aria-label="Back to top" data-visible={scrollLevel === 2} onClick={backToTop}>
          <ArrowUp size={21} aria-hidden="true" />
        </button>
        {whatsappHref && (
          <a className="floating-whatsapp" href={whatsappHref} aria-label="Chat with BELRWACAM on WhatsApp">
            <WhatsAppIcon size={20} />
            WhatsApp
          </a>
        )}
      </div>
    </>
  );
}
