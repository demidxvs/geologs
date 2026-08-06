"use client";

import Link from "next/link";
import { Cookie } from "lucide-react";
import { useEffect, useState } from "react";
import type { Locale } from "@/src/types/content";
import { localizedHref } from "@/src/lib/i18n";

type ConsentValue = "accepted" | "essential";

const COOKIE_NAME = "geologs_cookie_consent";
const COOKIE_MAX_AGE = 60 * 60 * 24 * 365;

function readConsent() {
  return document.cookie
    .split("; ")
    .find((item) => item.startsWith(`${COOKIE_NAME}=`))
    ?.split("=")[1] as ConsentValue | undefined;
}

export function CookieConsent({ locale }: { locale: Locale }) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const frame = requestAnimationFrame(() => {
      const consent = readConsent();
      const legacyConsent = localStorage.getItem("geo-consent");

      if (!consent && legacyConsent === "accepted") {
        document.cookie = `${COOKIE_NAME}=accepted; Max-Age=${COOKIE_MAX_AGE}; Path=/; SameSite=Lax${location.protocol === "https:" ? "; Secure" : ""}`;
        return;
      }

      setVisible(!consent);
    });

    return () => cancelAnimationFrame(frame);
  }, []);

  if (!visible) return null;

  const copy =
    locale === "lv"
      ? {
          title: "Sīkdatņu iestatījumi",
          text: "Izmantojam nepieciešamo sīkdatni, lai atcerētos jūsu izvēli. Neobligātā analītika darbosies tikai pēc piekrišanas.",
          accept: "Pieņemt visu",
          essential: "Tikai nepieciešamās",
          policy: "Privātuma politika",
        }
      : locale === "ru"
        ? {
            title: "Настройки cookie",
            text: "Мы используем необходимый cookie, чтобы запомнить ваш выбор. Необязательная аналитика будет работать только после согласия.",
            accept: "Принять всё",
            essential: "Только необходимые",
            policy: "Политика конфиденциальности",
          }
        : {
            title: "Cookie settings",
            text: "We use an essential cookie to remember your choice. Optional analytics will only run after you consent.",
            accept: "Accept all",
            essential: "Essential only",
            policy: "Privacy policy",
          };

  const saveConsent = (value: ConsentValue) => {
    document.cookie = `${COOKIE_NAME}=${value}; Max-Age=${COOKIE_MAX_AGE}; Path=/; SameSite=Lax${location.protocol === "https:" ? "; Secure" : ""}`;
    localStorage.setItem("geo-consent", value);
    window.dispatchEvent(new CustomEvent("geo:consent", { detail: { value } }));
    setVisible(false);
  };

  return (
    <aside className="cookie" aria-labelledby="cookie-title" aria-live="polite">
      <div className="cookie__head">
        <Cookie aria-hidden="true" />
        <div className="cookie__copy">
          <h2 id="cookie-title">{copy.title}</h2>
          <p>{copy.text}</p>
          <Link href={localizedHref(locale, "privacy")}>{copy.policy}</Link>
        </div>
      </div>
      <div className="cookie__actions">
        <button className="cookie__essential" type="button" onClick={() => saveConsent("essential")}>
          {copy.essential}
        </button>
        <button type="button" onClick={() => saveConsent("accepted")}>
          {copy.accept}
        </button>
      </div>
    </aside>
  );
}
