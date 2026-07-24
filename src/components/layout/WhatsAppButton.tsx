import { MessageCircle } from "lucide-react";
import type { SiteContent } from "@/src/types/content";

export function WhatsAppButton({ c }: { c: SiteContent }) {
  const number = c.contact.phone.replace(/\D/g, "");
  return (
    <a
      className="whatsapp"
      href={`https://wa.me/${number}`}
      target="_blank"
      rel="noreferrer"
      aria-label={c.common.whatsapp}
    >
      <MessageCircle />
      <span>{c.common.whatsapp}</span>
    </a>
  );
}
