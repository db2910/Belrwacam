"use client";

import { ArrowUpRight, MapPin, Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Brand } from "@/components/ui/brand";
import { company, navigation, officeLocation } from "@/data/company";

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);
  const header = useRef<HTMLElement>(null);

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

  return (
    <header
      className="site-header"
      ref={header}
      onBlur={(event) => {
        if (open && event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) setOpen(false);
      }}
    >
      <div className="utility">
        <div className="shell utility-inner">
          <span><MapPin size={14} aria-hidden="true" />{officeLocation}</span>
          {company.contact.phone ? (
            <a href={`tel:${company.contact.phone.international}`}>{company.contact.phone.display}</a>
          ) : <Link className="utility-right" href="/contact">Office information <ArrowUpRight size={13} aria-hidden="true" /></Link>}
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
                  className={href === "/contact" ? "nav-contact" : "nav-link"}
                  data-active={active}
                  aria-current={active ? (pathname === href ? "page" : "location") : undefined}
                  onClick={() => {
                    if (open && href === pathname) menuButton.current?.focus();
                    setOpen(false);
                  }}
                >
                  {label}
                  {href === "/contact" && <ArrowUpRight size={16} aria-hidden="true" />}
                </Link>
              );
            })}
          </nav>
        </div>
      </div>
    </header>
  );
}
