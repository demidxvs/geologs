"use client";

import Link from "next/link";
import { ChevronDown, Menu, Phone, X } from "lucide-react";
import { useState } from "react";
import { content } from "@/src/content";
import { geothermalHref, localizedHref, pathForRoute, serviceHref } from "@/src/lib/i18n";
import type { Locale, SiteContent } from "@/src/types/content";
import { Logo } from "@/src/components/ui/Logo";

export function Header({ c, route }: { c: SiteContent; route: string }) {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);
  const nav = [
    ["home", c.nav.home],
    ["services", c.nav.services],
    ["projects", c.nav.projects],
    ["about", c.nav.about],
    ["contacts", c.nav.contacts],
  ] as const;

  return (
    <header className="site-header">
      <div className="topline">
        <div className="container topline__inner">
          <span>{c.hero.eyebrow}</span>
          <div>
            <a href={`tel:${c.contact.phone.replace(/\s/g, "")}`}>
              <Phone size={14} /> {c.contact.phone}
            </a>
            <span className="topline__sep" />
            {(["lv", "ru", "en"] as Locale[]).map((locale) => (
              <Link
                key={locale}
                href={pathForRoute(locale, route)}
                lang={locale}
                className={c.locale === locale ? "is-active" : ""}
              >
                {locale.toUpperCase()}
              </Link>
            ))}
          </div>
        </div>
      </div>
      <div className="container nav-shell">
        <Logo locale={c.locale} />
        <nav className="desktop-nav" aria-label="Primary">
          <Link href={localizedHref(c.locale, "home")}>{c.nav.home}</Link>
          <div className="mega-trigger">
            <Link href={localizedHref(c.locale, "services")}>
              {c.nav.services}
              <ChevronDown size={15} />
            </Link>
            <div className="mega-menu">
              <Link href={serviceHref(c.locale, "geo")}>
                <span className="mega-menu__label">01</span>
                <strong>{c.nav.geology}</strong>
                <p>{c.services[0].summary}</p>
              </Link>
              <Link href={serviceHref(c.locale, "water")}>
                <span className="mega-menu__label">02</span>
                <strong>{c.nav.water}</strong>
                <p>{c.services[1].summary}</p>
              </Link>
              <Link href={serviceHref(c.locale, "septic")} className="mega-menu__featured">
                <span className="mega-menu__label">03</span>
                <strong>
                  {c.locale === "lv"
                    ? "Kanalizācija un septiķi"
                    : c.locale === "ru"
                      ? "Канализация и септики"
                      : "Sewerage and septic systems"}
                </strong>
                <p>{c.services[3].summary}</p>
              </Link>
            </div>
          </div>
          <Link href={geothermalHref(c.locale)}>{c.nav.geothermal}</Link>
          <Link href={localizedHref(c.locale, "projects")}>{c.nav.projects}</Link>
          <Link href={localizedHref(c.locale, "about")}>{c.nav.about}</Link>
          <Link href={localizedHref(c.locale, "contacts")}>{c.nav.contacts}</Link>
        </nav>
        <Link
          className="button button--small header-cta"
          href={`${localizedHref(c.locale, "contacts")}#quote`}
        >
          {c.common.quote}
        </Link>
        <button
          className="menu-button"
          onClick={() => setOpen(true)}
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={c.common.menu}
        >
          <Menu />
        </button>
      </div>
      <div className={`mobile-panel ${open ? "is-open" : ""}`} id="mobile-menu" aria-hidden={!open}>
        <div className="mobile-panel__head">
          <Logo locale={c.locale} />
          <button onClick={close} aria-label={c.common.close}>
            <X />
          </button>
        </div>
        <nav aria-label="Mobile">
          {nav.map(([key, label]) => (
            <Link key={key} onClick={close} href={localizedHref(c.locale, key)}>
              {label}
            </Link>
          ))}
          <Link onClick={close} href={geothermalHref(c.locale)}>
            {c.nav.geothermal}
          </Link>
        </nav>
        <div className="mobile-panel__languages">
          {(["lv", "ru", "en"] as Locale[]).map((locale) => (
            <Link key={locale} onClick={close} href={pathForRoute(locale, route)}>
              {content[locale].language}
            </Link>
          ))}
        </div>
        <Link onClick={close} className="button" href={`${localizedHref(c.locale, "contacts")}#quote`}>
          {c.common.quote}
        </Link>
      </div>
      {open && <button className="menu-backdrop" aria-label={c.common.close} onClick={close} />}
    </header>
  );
}
