"use client";

import { Plus } from "lucide-react";
import { useState } from "react";
import type { Faq } from "@/src/types/content";

export function FAQAccordion({ items }: { items: Faq[] }) {
  const [active, setActive] = useState<number | null>(0);
  return (
    <div className="faq-list">
      {items.map((item, index) => {
        const open = active === index;
        return (
          <div className="faq-item" key={item.question}>
            <h3>
              <button aria-expanded={open} onClick={() => setActive(open ? null : index)}>
                {item.question}
                <Plus className={open ? "is-open" : ""} />
              </button>
            </h3>
            <div className="faq-answer" hidden={!open}>
              <p>{item.answer}</p>
            </div>
          </div>
        );
      })}
    </div>
  );
}
