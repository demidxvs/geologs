import { getRequestConfig } from "next-intl/server";
import { isLocale } from "@/src/lib/i18n";

export default getRequestConfig(async ({ requestLocale }) => {
  const requested = await requestLocale;
  const locale = requested && isLocale(requested) ? requested : "lv";
  return { locale, messages: {} };
});
