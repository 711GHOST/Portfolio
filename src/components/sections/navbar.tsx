"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { NAV_LINKS, PROFILE } from "@/lib/data";

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("#home");
  const toggle = useRef<HTMLButtonElement>(null);
  const header = useRef<HTMLElement>(null);

  useEffect(() => {
    const sections = [...NAV_LINKS.map((link) => link.href), "#contact"].map(
      (href) => document.querySelector<HTMLElement>(href)!,
    );
    function update() {
      const current = sections
        .filter((el) => el.getBoundingClientRect().top <= 140)
        .pop();
      setActive(
        window.scrollY + window.innerHeight >= document.body.scrollHeight - 2
          ? "#contact"
          : "#" + (current?.id ?? "home"),
      );
    }
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  useEffect(() => {
    if (!open) return;
    function escape(e: KeyboardEvent) {
      if (e.key === "Escape") {
        setOpen(false);
        toggle.current?.focus();
      }
    }
    function close(e: Event) {
      if (!header.current?.contains(e.target as Node)) setOpen(false);
    }
    const desktop = window.matchMedia("(min-width: 961px)");
    const collapse = () => setOpen(false);
    desktop.addEventListener("change", collapse);
    document.addEventListener("keydown", escape);
    document.addEventListener("pointerdown", close);
    document.addEventListener("focusin", close);
    return () => {
      desktop.removeEventListener("change", collapse);
      document.removeEventListener("keydown", escape);
      document.removeEventListener("pointerdown", close);
      document.removeEventListener("focusin", close);
    };
  }, [open]);

  return (
    <header ref={header} className="masthead">
      <div className="wrap bar">
        <a href="#home" className="brand" onClick={() => setOpen(false)}>
          <svg viewBox="0 0 48 38" fill="currentColor" aria-hidden="true">
            <path d="M15 2h18l-6.5 8H15.8l-4.4 5H24L8 35H0l10.6-13H0v-3zM40 2h8L37.4 15H48v3L33 35H15l6.5-8h10.8l4.4-5H24z" />
          </svg>
          {PROFILE.name}
        </a>
        <button
          className="nav-toggle"
          ref={toggle}
          aria-controls="navigation"
          aria-expanded={open}
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen(!open)}
        >
          {open ? <X /> : <Menu />}
        </button>
        <nav
          aria-label="Main"
          id="navigation"
          className={open ? "expanded" : ""}
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              aria-current={active === link.href ? "location" : undefined}
            >
              {link.label}
            </a>
          ))}
        </nav>
        <a
          className="pill contact-link"
          href="#contact"
          onClick={() => setOpen(false)}
        >
          Let’s talk <ArrowUpRight />
        </a>
      </div>
    </header>
  );
}
