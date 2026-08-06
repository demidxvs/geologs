import type { Metadata } from "next";
import { NextIntlClientProvider } from "next-intl";
import { setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import {
  AboutPage,
  ContactPage,
  CostsPage,
  FAQPage,
  PrivacyPage,
  ProjectDetailPage,
  ProjectsPage,
  ServiceDetailPage,
  ServicesPage,
} from "@/src/components/sections/InnerPages";
import { HomePage } from "@/src/components/sections/HomePage";
import { Footer } from "@/src/components/layout/Footer";
import { Header } from "@/src/components/layout/Header";
import { CookieConsent } from "@/src/components/layout/CookieConsent";
import { WhatsAppButton } from "@/src/components/layout/WhatsAppButton";
import { content } from "@/src/content";
import { getServiceDetails } from "@/src/content/serviceDetails";
import { getContent, isLocale, pathForRoute, routeKey } from "@/src/lib/i18n";
import { locales } from "@/src/types/content";

type Props = { params: Promise<{ locale: string; slug?: string[] }> };

export function generateStaticParams() {
  return locales.flatMap((locale) => {
    const p = content[locale].paths;
    return [
      { locale, slug: [] },
      { locale, slug: [p.services] },
      ...content[locale].services.map((service) => ({ locale, slug: [p.services, service.slug] })),
      { locale, slug: [p.projects] },
      ...content[locale].projects.map((project) => ({ locale, slug: [p.projects, project.slug] })),
      { locale, slug: [p.about] },
      { locale, slug: [p.contacts] },
      { locale, slug: [p.costs] },
      { locale, slug: [p.faq] },
      { locale, slug: [p.privacy] },
    ];
  });
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, slug = [] } = await params;
  if (!isLocale(locale)) return {};
  const c = content[locale];
  const route = routeKey(locale, slug);
  const titles: Record<string, string> = {
    home: c.hero.title,
    services: c.nav.services,
    projects: c.nav.projects,
    about: c.nav.about,
    contacts: c.nav.contacts,
    costs: c.locale === "lv" ? "Izmaksas" : c.locale === "ru" ? "Стоимость" : "Costs",
    faq:
      c.locale === "lv"
        ? "Biežāk uzdotie jautājumi"
        : c.locale === "ru"
          ? "Частые вопросы"
          : "Frequently asked questions",
    privacy:
      c.locale === "lv"
        ? "Privātuma politika"
        : c.locale === "ru"
          ? "Политика конфиденциальности"
          : "Privacy policy",
  };
  if (route === "not-found") return {};
  const service = route.startsWith("service:")
    ? c.services.find(({ id }) => id === route.slice(8))
    : undefined;
  const project = route.startsWith("project:")
    ? c.projects.find(({ id }) => id === route.slice(8))
    : undefined;
  const title = service?.title ?? project?.title ?? titles[route];
  const descriptions: Record<string, string> = {
    home: c.hero.lead,
    services: c.directions.lead,
    projects:
      c.locale === "lv"
        ? "GEOLOGS.LV paveikto ģeoloģijas, ūdens urbumu un ģeotermālo darbu katalogs."
        : c.locale === "ru"
          ? "Каталог проектов GEOLOGS.LV по геологии, водяным скважинам и геотермальным системам."
          : "GEOLOGS.LV geology, water-well and geothermal project catalogue.",
    about: c.footer.summary,
    contacts: c.contact.lead,
    costs:
      c.locale === "lv"
        ? "Uzziniet, kas ietekmē izpētes, urbšanas, aprīkošanas un ģeotermālās sistēmas izmaksas."
        : c.locale === "ru"
          ? "Узнайте, что влияет на стоимость изысканий, бурения, обустройства и геотермальной системы."
          : "Understand the factors affecting investigation, drilling, completion and geothermal system costs.",
    faq:
      c.locale === "lv"
        ? "Atbildes uz jautājumiem par ģeoloģisko izpēti, ūdens urbumiem, kanalizāciju, bioloģiskajiem septiķiem, siltumsūkņiem un izmaksām."
        : c.locale === "ru"
          ? "Ответы на вопросы об изысканиях, бурении скважин, канализации, биологических септиках, тепловых насосах и стоимости."
          : "Answers about ground investigation, water wells, sewerage, biological septic systems, heat pumps and project costs.",
    privacy:
      c.locale === "lv"
        ? "GEOLOGS.LV pieteikumu datu apstrādes un privātuma informācija."
        : c.locale === "ru"
          ? "Информация GEOLOGS.LV об обработке данных заявок и конфиденциальности."
          : "GEOLOGS.LV enquiry data processing and privacy information.",
  };
  const description = service?.summary ?? project?.summary ?? descriptions[route];
  const canonical = pathForRoute(locale, route);
  return {
    title,
    description,
    alternates: {
      canonical,
      languages: {
        lv: pathForRoute("lv", route),
        ru: pathForRoute("ru", route),
        en: pathForRoute("en", route),
        "x-default": pathForRoute("lv", route),
      },
    },
    openGraph: { title, description, url: canonical, locale },
    robots: project ? { index: false, follow: true } : undefined,
  };
}

export default async function LocalizedPage({ params }: Props) {
  const { locale, slug = [] } = await params;
  const c = getContent(locale);
  setRequestLocale(c.locale);
  const route = routeKey(c.locale, slug);
  if (route === "not-found") notFound();
  const service = route.startsWith("service:")
    ? c.services.find(({ id }) => id === route.slice("service:".length))
    : undefined;
  const project = route.startsWith("project:")
    ? c.projects.find(({ id }) => id === route.slice("project:".length))
    : undefined;
  const page =
    route === "home" ? (
      <HomePage c={c} />
    ) : route === "services" ? (
      <ServicesPage c={c} />
    ) : service ? (
      <ServiceDetailPage c={c} service={service} />
    ) : route === "projects" ? (
      <ProjectsPage c={c} />
    ) : project ? (
      <ProjectDetailPage c={c} project={project} />
    ) : route === "about" ? (
      <AboutPage c={c} />
    ) : route === "contacts" ? (
      <ContactPage c={c} />
    ) : route === "costs" ? (
      <CostsPage c={c} />
    ) : route === "faq" ? (
      <FAQPage c={c} />
    ) : (
      <PrivacyPage c={c} />
    );
  const organization = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": "https://geologs.lv/#organization",
    name: "GEOLOGS.LV",
    url: `https://geologs.lv/${c.locale}/`,
    telephone: c.contact.phone,
    email: c.contact.email,
    areaServed: { "@type": "Country", name: "Latvia" },
    contactPoint: {
      "@type": "ContactPoint",
      telephone: c.contact.phone,
      email: c.contact.email,
      contactType: "customer service",
      availableLanguage: ["lv", "ru", "en"],
    },
  };
  const serviceSchema = service
    ? {
        "@context": "https://schema.org",
        "@type": "Service",
        name: service.title,
        description: service.summary,
        url: `https://geologs.lv${pathForRoute(c.locale, route)}`,
        areaServed: { "@type": "Country", name: "Latvia" },
        provider: { "@id": "https://geologs.lv/#organization" },
      }
    : null;
  const routeTitle =
    service?.title ??
    project?.title ??
    (route === "services"
      ? c.nav.services
      : route === "projects"
        ? c.nav.projects
        : route === "about"
          ? c.nav.about
          : route === "contacts"
            ? c.nav.contacts
            : route === "costs"
              ? c.paths.costs
              : route === "privacy"
                ? c.form.privacy
                : "FAQ");
  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: c.nav.home,
        item: `https://geologs.lv/${c.locale}/`,
      },
      ...(route === "home"
        ? []
        : [
            {
              "@type": "ListItem",
              position: 2,
              name: routeTitle,
              item: `https://geologs.lv${pathForRoute(c.locale, route)}`,
            },
          ]),
    ],
  };
  const faqItems = service ? getServiceDetails(c.locale, service).faq : c.faq;
  const faq = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqItems.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: { "@type": "Answer", text: item.answer },
    })),
  };
  return (
    <NextIntlClientProvider locale={c.locale} messages={{ common: c.common }}>
      <Header c={c} route={route} />
      <main id="main">{page}</main>
      <Footer c={c} />
      <WhatsAppButton c={c} />
      <CookieConsent locale={c.locale} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(organization) }} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      {serviceSchema && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }}
        />
      )}
      {(route === "home" || route === "faq" || service) && (
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faq) }} />
      )}
    </NextIntlClientProvider>
  );
}
