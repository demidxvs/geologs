import Link from "next/link";
import {
  ArrowDownRight,
  ArrowRight,
  ClipboardCheck,
  Droplets,
  Gauge,
  Leaf,
  MapPin,
  MessageCircle,
  Mountain,
  Pickaxe,
  PhoneCall,
  Recycle,
  Search,
  ShieldCheck,
  ThermometerSun,
  Wrench,
  Waves,
} from "lucide-react";
import type { SiteContent } from "@/src/types/content";
import { geothermalHref, localizedHref, serviceHref } from "@/src/lib/i18n";
import { FAQAccordion } from "@/src/components/ui/FAQAccordion";
import { ProjectGrid } from "@/src/components/sections/ProjectGrid";
import { PhotoPlaceholder } from "@/src/components/ui/PhotoPlaceholder";

const serviceIcons = [Search, Droplets, Gauge, Recycle, Waves, ThermometerSun, Leaf, Pickaxe, Wrench];

export function HomePage({ c }: { c: SiteContent }) {
  return (
    <>
      <section className="hero">
        <PhotoPlaceholder
          className="photo-placeholder--hero"
          filename="main.png"
          priority
          label={
            c.locale === "lv"
              ? "Hero foto: GEOLOGS.LV urbšanas iekārta darbā reālā objektā"
              : c.locale === "ru"
                ? "Hero-фото: буровая установка GEOLOGS.LV в работе на реальном объекте"
                : "Hero photo: GEOLOGS.LV drilling rig working on a real project"
          }
        />
        <div className="hero__overlay" />
        <div className="hero__water-drops" aria-hidden="true">
          <span />
          <span />
          <span />
        </div>
        <div className="container hero__content">
          <div className="eyebrow eyebrow--light">
            <span />
            {c.hero.eyebrow}
          </div>
          <h1>{c.hero.title}</h1>
          <p>{c.hero.lead}</p>
          <div className="hero__actions">
            <Link className="button" href={`${localizedHref(c.locale, "contacts")}#quote`}>
              {c.common.quote}
              <ArrowRight />
            </Link>
            <a className="button button--ghost" href={`tel:${c.contact.phone.replace(/\s/g, "")}`}>
              <PhoneCall />
              {c.common.consultation}
            </a>
            <Link className="text-link text-link--light" href={localizedHref(c.locale, "services")}>
              {c.common.allServices}
              <ArrowDownRight />
            </Link>
          </div>
          <div className="hero__quick">
            <a href={`tel:${c.contact.phone.replace(/\s/g, "")}`}>
              <PhoneCall />
              <span>
                {c.common.call}
                <strong>{c.contact.phone}</strong>
              </span>
            </a>
            <a href={`https://wa.me/${c.contact.phone.replace(/\D/g, "")}`} target="_blank" rel="noreferrer">
              <MessageCircle />
              <span>
                {c.common.whatsapp}
                <strong>Online</strong>
              </span>
            </a>
            <span>
              <MapPin />
              <span>
                Rīga<strong>Latvija</strong>
              </span>
            </span>
          </div>
          <small className="hero__note">{c.hero.imageNote}</small>
        </div>
        <div className="hero__index">
          01 <span>/</span> 03
        </div>
      </section>

      <div
        className="water-flow"
        role="img"
        aria-label={
          c.locale === "lv"
            ? "Tīra tekoša ūdens plūsma"
            : c.locale === "ru"
              ? "Поток чистой текущей воды"
              : "A stream of clean running water"
        }
      >
        <span className="water-flow__stream water-flow__stream--one" />
        <span className="water-flow__stream water-flow__stream--two" />
        <span className="water-flow__stream water-flow__stream--three" />
        <span className="water-flow__bubble water-flow__bubble--one" />
        <span className="water-flow__bubble water-flow__bubble--two" />
        <span className="water-flow__bubble water-flow__bubble--three" />
      </div>

      <section className="section section--intro">
        <div className="container">
          <div className="section-heading section-heading--split">
            <div>
              <div className="eyebrow">
                <span />
                {c.directions.eyebrow}
              </div>
              <h2>{c.directions.title}</h2>
            </div>
            <p>{c.directions.lead}</p>
          </div>
          <div className="direction-grid">
            <article className="direction-card direction-card--earth">
              <span>01</span>
              <Mountain />
              <h3>{c.nav.geology}</h3>
              <p>{c.services[0].summary}</p>
              <Link href={localizedHref(c.locale, "services")}>
                {c.common.learnMore}
                <ArrowRight />
              </Link>
            </article>
            <article className="direction-card direction-card--water">
              <span>02</span>
              <Droplets />
              <h3>{c.nav.water}</h3>
              <p>{c.services[1].summary}</p>
              <Link href={localizedHref(c.locale, "services")}>
                {c.common.learnMore}
                <ArrowRight />
              </Link>
            </article>
            <article className="direction-card direction-card--energy">
              <span>03</span>
              <Recycle />
              <h3>
                {c.locale === "lv"
                  ? "Kanalizācija un septiķi"
                  : c.locale === "ru"
                    ? "Канализация и септики"
                    : "Sewerage and septic systems"}
              </h3>
              <p>{c.services[3].summary}</p>
              <Link href={serviceHref(c.locale, "septic")}>
                {c.common.learnMore}
                <ArrowRight />
              </Link>
            </article>
            <article className="direction-card direction-card--energy">
              <span>04</span>
              <Leaf />
              <h3>{c.nav.geothermal}</h3>
              <p>{c.services[5].summary}</p>
              <Link href={geothermalHref(c.locale)}>
                {c.common.learnMore}
                <ArrowRight />
              </Link>
            </article>
          </div>
        </div>
      </section>

      <section className="section section--mineral" id="services">
        <div className="container">
          <div className="section-heading">
            <div className="eyebrow">
              <span />
              {c.nav.services}
            </div>
            <h2>
              {c.locale === "lv"
                ? "No izpētes līdz gatavai sistēmai"
                : c.locale === "ru"
                  ? "От исследования до готовой системы"
                  : "From investigation to a complete system"}
            </h2>
          </div>
          <div className="service-grid">
            {c.services.map((service, index) => {
              const Icon = serviceIcons[index];
              return (
                <article className={`service-card service-card--${service.tone}`} key={service.id}>
                  <div className="service-card__top">
                    <Icon />
                    <span>0{index + 1}</span>
                  </div>
                  <small>{service.category}</small>
                  <h3>{service.title}</h3>
                  <p>{service.summary}</p>
                  <Link href={serviceHref(c.locale, service.id)}>
                    {c.common.learnMore}
                    <ArrowRight />
                  </Link>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section section--dark">
        <div className="container">
          <div className="section-heading section-heading--split">
            <div>
              <div className="eyebrow eyebrow--light">
                <span />
                {c.locale === "lv" ? "Mūsu pieeja" : c.locale === "ru" ? "Наш подход" : "Our approach"}
              </div>
              <h2>
                {c.locale === "lv"
                  ? "Mazāk pieņēmumu. Vairāk skaidrības."
                  : c.locale === "ru"
                    ? "Меньше допущений. Больше ясности."
                    : "Fewer assumptions. More clarity."}
              </h2>
            </div>
            <p>{c.directions.lead}</p>
          </div>
          <div className="benefit-grid">
            {c.benefits.map((item, index) => (
              <article key={item.title}>
                <span>0{index + 1}</span>
                {index === 0 ? <ShieldCheck /> : index === 1 ? <ClipboardCheck /> : <Wrench />}
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </article>
            ))}
          </div>
          <div className="fact-strip">
            <div>
              <strong>3</strong>
              <span>
                {c.locale === "lv"
                  ? "savstarpēji saistīti virzieni"
                  : c.locale === "ru"
                    ? "связанных направления"
                    : "connected disciplines"}
              </span>
            </div>
            <div>
              <strong>5</strong>
              <span>
                {c.locale === "lv"
                  ? "pārskatāmi darba posmi"
                  : c.locale === "ru"
                    ? "понятных этапов"
                    : "clear project stages"}
              </span>
            </div>
            <div>
              <strong>1</strong>
              <span>
                {c.locale === "lv"
                  ? "atbildīga tehniskā komanda"
                  : c.locale === "ru"
                    ? "ответственная техническая команда"
                    : "accountable technical team"}
              </span>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container process-layout">
          <div className="process-sticky">
            <div className="eyebrow">
              <span />
              {c.locale === "lv"
                ? "Sadarbības process"
                : c.locale === "ru"
                  ? "Как мы работаем"
                  : "How we work"}
            </div>
            <h2>
              {c.locale === "lv"
                ? "No pirmā jautājuma līdz rezultātam"
                : c.locale === "ru"
                  ? "От первого вопроса до результата"
                  : "From first question to outcome"}
            </h2>
            <p>{c.form.lead}</p>
            <Link className="button button--dark" href={`${localizedHref(c.locale, "contacts")}#quote`}>
              {c.common.quote}
              <ArrowRight />
            </Link>
          </div>
          <ol className="timeline">
            {c.process.map((step, index) => (
              <li key={step.title}>
                <span>0{index + 1}</span>
                <div>
                  <h3>{step.title}</h3>
                  <p>{step.text}</p>
                </div>
                {index < c.process.length - 1 && <i />}
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section section--mineral">
        <div className="container">
          <div className="section-heading section-heading--split">
            <div>
              <div className="eyebrow">
                <span />
                {c.nav.projects}
              </div>
              <h2>
                {c.locale === "lv"
                  ? "Darbi, kurus var pamatot ar datiem"
                  : c.locale === "ru"
                    ? "Работы, которые можно подтвердить данными"
                    : "Work supported by project data"}
              </h2>
            </div>
            <p>
              {c.locale === "lv"
                ? "Arhīva materiāli ir skaidri atzīmēti; pilnas kartītes publicēsim pēc tehnisko datu un fotogrāfiju pārbaudes."
                : c.locale === "ru"
                  ? "Архивные материалы отмечены; полные карточки появятся после проверки данных и фотографий."
                  : "Archive material is labelled; full case studies follow verification of data and images."}
            </p>
          </div>
          <ProjectGrid
            projects={c.projects}
            locale={c.locale}
            projectsPath={c.paths.projects}
            allLabel={c.locale === "lv" ? "Visi" : c.locale === "ru" ? "Все" : "All"}
            photoLabel={
              c.locale === "lv"
                ? "Nepieciešams uzņēmuma foto"
                : c.locale === "ru"
                  ? "Нужно фото компании"
                  : "Company photo required"
            }
          />
        </div>
      </section>

      <section className="section faq-section">
        <div className="container faq-layout">
          <div>
            <div className="eyebrow">
              <span />
              FAQ
            </div>
            <h2>
              {c.locale === "lv"
                ? "Svarīgākais pirms darbu sākuma"
                : c.locale === "ru"
                  ? "Главное до начала работ"
                  : "What matters before work begins"}
            </h2>
            <p>{c.form.lead}</p>
          </div>
          <FAQAccordion items={c.faq} />
        </div>
      </section>

      <section className="cta-band">
        <div className="container">
          <div>
            <span>{c.hero.eyebrow}</span>
            <h2>{c.contact.title}</h2>
            <p>{c.contact.lead}</p>
          </div>
          <Link className="button" href={`${localizedHref(c.locale, "contacts")}#quote`}>
            {c.common.quote}
            <ArrowRight />
          </Link>
        </div>
      </section>
    </>
  );
}
