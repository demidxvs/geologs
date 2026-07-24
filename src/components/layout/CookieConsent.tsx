"use client";

import { useEffect, useState } from "react";

export function CookieConsent({ locale }: { locale: string }) {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const frame = requestAnimationFrame(() => setVisible(localStorage.getItem("geo-consent") !== "accepted"));
    return () => cancelAnimationFrame(frame);
  }, []);
  if (!visible) return null;
  const text =
    locale === "lv"
      ? "Šī vietne izmanto tikai nepieciešamos iestatījumus. Analītika tiks ieslēgta tikai pēc konfigurēšanas un piekrišanas."
      : locale === "ru"
        ? "Сайт использует только необходимые настройки. Аналитика включится после настройки и согласия."
        : "This site uses essential settings only. Analytics will be enabled after configuration and consent.";
  const accept = locale === "lv" ? "Sapratu" : locale === "ru" ? "Понятно" : "Got it";
  return (
    <aside className="cookie" aria-label="Cookie notice">
      <p>{text}</p>
      <button
        onClick={() => {
          localStorage.setItem("geo-consent", "accepted");
          setVisible(false);
        }}
      >
        {accept}
      </button>
    </aside>
  );
}
