import { notFound } from "next/navigation";
import { content } from "@/src/content";
import { locales, type Locale } from "@/src/types/content";

export function isLocale(value: string): value is Locale {
  return locales.includes(value as Locale);
}

export function getContent(value: string) {
  if (!isLocale(value)) notFound();
  return content[value];
}

export function localizedHref(
  locale: Locale,
  key: "home" | "services" | "projects" | "about" | "contacts" | "costs" | "faq" | "privacy",
  hash = "",
) {
  const item = content[locale];
  if (key === "home") return `/${locale}/${hash}`;
  return `/${locale}/${item.paths[key]}/${hash}`;
}

export function geothermalHref(locale: Locale) {
  return serviceHref(locale, "thermal");
}

export function serviceHref(locale: Locale, serviceId: string) {
  const item = content[locale];
  const service = item.services.find(({ id }) => id === serviceId);
  return service ? `/${locale}/${item.paths.services}/${service.slug}/` : localizedHref(locale, "services");
}

export function routeKey(locale: Locale, segments: string[]) {
  const paths = content[locale].paths;
  if (!segments.length) return "home";
  if (segments[0] === paths.services && !segments[1]) return "services";
  if (segments[0] === paths.services && segments[1]) {
    const service = content[locale].services.find(({ slug }) => slug === segments[1]);
    if (service) return `service:${service.id}`;
  }
  if (segments[0] === paths.projects && segments[1]) {
    const project = content[locale].projects.find(({ slug }) => slug === segments[1]);
    if (project) return `project:${project.id}`;
  }
  if (segments[0] === paths.projects) return "projects";
  if (segments[0] === paths.about) return "about";
  if (segments[0] === paths.contacts) return "contacts";
  if (segments[0] === paths.costs) return "costs";
  if (segments[0] === paths.faq) return "faq";
  if (segments[0] === paths.privacy) return "privacy";
  return "not-found";
}

export function pathForRoute(locale: Locale, route: string) {
  const item = content[locale];
  const map: Record<string, string> = {
    home: `/${locale}/`,
    services: `/${locale}/${item.paths.services}/`,
    projects: `/${locale}/${item.paths.projects}/`,
    about: `/${locale}/${item.paths.about}/`,
    contacts: `/${locale}/${item.paths.contacts}/`,
    costs: `/${locale}/${item.paths.costs}/`,
    faq: `/${locale}/${item.paths.faq}/`,
    privacy: `/${locale}/${item.paths.privacy}/`,
  };
  if (route.startsWith("service:")) return serviceHref(locale, route.slice("service:".length));
  if (route.startsWith("project:")) {
    const project = item.projects.find(({ id }) => id === route.slice("project:".length));
    return project ? `/${locale}/${item.paths.projects}/${project.slug}/` : map.projects;
  }
  return map[route] ?? `/${locale}/`;
}
