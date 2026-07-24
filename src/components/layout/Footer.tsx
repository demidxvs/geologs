import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import type { SiteContent } from "@/src/types/content";
import { geothermalHref, localizedHref } from "@/src/lib/i18n";
import { Logo } from "@/src/components/ui/Logo";

export function Footer({ c }: { c: SiteContent }) {
  return (
    <footer className="footer">
      <div className="container footer__grid">
        <div className="footer__brand">
          <Logo locale={c.locale} inverse />
          <p>{c.footer.summary}</p>
        </div>
        <div>
          <span className="footer__label">{c.nav.services}</span>
          <Link href={localizedHref(c.locale, "services")}>{c.nav.geology}</Link>
          <Link href={localizedHref(c.locale, "services")}>{c.nav.water}</Link>
          <Link href={geothermalHref(c.locale)}>{c.nav.geothermal}</Link>
          <Link href={localizedHref(c.locale, "costs")}>
            {c.locale === "lv" ? "Izmaksas" : c.locale === "ru" ? "Стоимость" : "Costs"}
          </Link>
          <Link href={localizedHref(c.locale, "faq")}>FAQ</Link>
          <Link href={localizedHref(c.locale, "privacy")}>{c.form.privacy}</Link>
        </div>
        <div>
          <span className="footer__label">{c.nav.contacts}</span>
          <a href={`tel:${c.contact.phone.replace(/\s/g, "")}`}>
            <Phone size={16} />
            {c.contact.phone}
          </a>
          <a href={`mailto:${c.contact.email}`}>
            <Mail size={16} />
            {c.contact.email}
          </a>
          <span>
            <MapPin size={16} />
            {c.contact.address}
          </span>
        </div>
      </div>
      <div className="container footer__bottom">
        <p>{c.footer.verify}</p>
        <p>
          © {new Date().getFullYear()} GEOLOGS.LV. {c.footer.rights}
        </p>
      </div>
    </footer>
  );
}
