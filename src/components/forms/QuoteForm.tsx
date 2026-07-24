"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { CheckCircle2, Loader2, Paperclip } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import type { SiteContent } from "@/src/types/content";
import { localizedHref } from "@/src/lib/i18n";

const quoteSchema = z.object({
  name: z.string().trim().min(2),
  phone: z.string().trim().min(7),
  email: z.string().trim().email(),
  location: z.string().trim().min(2),
  service: z.string().min(1),
  object: z.string().min(1),
  description: z.string().trim().min(10),
  timeline: z.string().trim().optional(),
  consent: z.boolean().refine((value) => value),
  company: z.string().max(0),
});
type QuoteValues = z.infer<typeof quoteSchema>;

export function QuoteForm({ c, compact = false }: { c: SiteContent; compact?: boolean }) {
  const [sent, setSent] = useState(false);
  const [attachments, setAttachments] = useState<File[]>([]);
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<QuoteValues>({
    resolver: zodResolver(quoteSchema),
    defaultValues: { consent: false, company: "" },
  });

  const submit = async (data: QuoteValues) => {
    const endpoint = process.env.NEXT_PUBLIC_FORM_ENDPOINT;
    if (endpoint) {
      const body = new FormData();
      Object.entries(data).forEach(([key, value]) => body.append(key, String(value)));
      attachments.forEach((file) => body.append("attachments", file));
      const response = await fetch(endpoint, {
        method: "POST",
        body,
      });
      if (!response.ok) throw new Error("Form endpoint rejected the request");
    } else {
      const subject = encodeURIComponent(`${c.form.service}: ${data.service}`);
      const body = encodeURIComponent(
        `${c.form.name}: ${data.name}\n${c.form.phone}: ${data.phone}\n${c.form.email}: ${data.email}\n${c.form.location}: ${data.location}\n${c.form.object}: ${data.object}\n${c.form.timeline}: ${data.timeline ?? ""}\n\n${data.description}`,
      );
      window.location.assign(`mailto:${c.contact.email}?subject=${subject}&body=${body}`);
    }
    window.dispatchEvent(new CustomEvent("geo:lead", { detail: { service: data.service } }));
    setSent(true);
  };

  if (sent)
    return (
      <div className="form-success" role="status">
        <CheckCircle2 />
        <h3>{c.form.success}</h3>
      </div>
    );

  const fieldError = (name: keyof QuoteValues) =>
    errors[name] ? <span className="field-error">{c.form.required}</span> : null;
  const objectOptions =
    c.locale === "lv"
      ? ["Privātmāja", "Komerciāls objekts", "Zemesgabals"]
      : c.locale === "ru"
        ? ["Частный дом", "Коммерческий объект", "Земельный участок"]
        : ["Private house", "Commercial property", "Land plot"];
  return (
    <form
      className={`quote-form ${compact ? "quote-form--compact" : ""}`}
      onSubmit={handleSubmit(submit)}
      noValidate
    >
      <div className="form-grid">
        <label>
          <span>{c.form.name} *</span>
          <input autoComplete="name" {...register("name")} aria-invalid={!!errors.name} />
          {fieldError("name")}
        </label>
        <label>
          <span>{c.form.phone} *</span>
          <input inputMode="tel" autoComplete="tel" {...register("phone")} aria-invalid={!!errors.phone} />
          {fieldError("phone")}
        </label>
        <label>
          <span>{c.form.email} *</span>
          <input type="email" autoComplete="email" {...register("email")} aria-invalid={!!errors.email} />
          {fieldError("email")}
        </label>
        <label>
          <span>{c.form.location} *</span>
          <input autoComplete="street-address" {...register("location")} aria-invalid={!!errors.location} />
          {fieldError("location")}
        </label>
        <label>
          <span>{c.form.service} *</span>
          <select {...register("service")} defaultValue="">
            <option value="" disabled>
              —
            </option>
            {c.services.map((service) => (
              <option key={service.id} value={service.id}>
                {service.title}
              </option>
            ))}
          </select>
          {fieldError("service")}
        </label>
        <label>
          <span>{c.form.object} *</span>
          <select {...register("object")} defaultValue="">
            <option value="" disabled>
              —
            </option>
            {objectOptions.map((option) => (
              <option key={option}>{option}</option>
            ))}
          </select>
          {fieldError("object")}
        </label>
        <label className="form-grid__wide">
          <span>{c.form.description} *</span>
          <textarea rows={4} {...register("description")} aria-invalid={!!errors.description} />
          {fieldError("description")}
        </label>
        <label>
          <span>{c.form.timeline}</span>
          <input {...register("timeline")} />
        </label>
        <label className="file-field">
          <span>
            <Paperclip size={17} /> PDF, JPG, PNG
          </span>
          <input
            type="file"
            accept=".pdf,.jpg,.jpeg,.png"
            multiple
            onChange={(event) => setAttachments(Array.from(event.target.files ?? []))}
          />
        </label>
        <label className="honeypot" aria-hidden="true">
          <span>Company</span>
          <input tabIndex={-1} autoComplete="off" {...register("company")} />
        </label>
      </div>
      <label className="checkbox">
        <input type="checkbox" {...register("consent")} />
        <span>
          {c.form.consent} <Link href={localizedHref(c.locale, "privacy")}>{c.form.privacy}</Link> *
        </span>
      </label>
      {errors.consent && <span className="field-error">{c.form.required}</span>}
      <button className="button" type="submit" disabled={isSubmitting}>
        {isSubmitting ? <Loader2 className="spin" /> : null}
        {c.form.submit}
      </button>
      {!process.env.NEXT_PUBLIC_FORM_ENDPOINT && (
        <p className="form-note">
          {c.locale === "lv"
            ? "Forma atvērs e-pasta programmu. Failus e-pastam pievienojiet manuāli."
            : c.locale === "ru"
              ? "Форма откроет почтовую программу. Файлы нужно приложить к письму вручную."
              : "The form opens your email app. Please attach files to the email manually."}
        </p>
      )}
    </form>
  );
}
