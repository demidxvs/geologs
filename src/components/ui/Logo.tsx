import Link from "next/link";

export function Logo({ locale, inverse = false }: { locale: string; inverse?: boolean }) {
  return (
    <Link href={`/${locale}/`} className={`logo ${inverse ? "logo--inverse" : ""}`} aria-label="GEOLOGS.LV">
      <span className="logo__mark" aria-hidden="true">
        <i />
        <i />
        <i />
      </span>
      <span>
        <strong>GEOLOGS.LV</strong>
        <small>GEOENGINEERING</small>
      </span>
    </Link>
  );
}
