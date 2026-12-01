import type { Metadata } from "next";
import { DEFAULT_LOCALE, LOCALES, localizePath, type Locale } from "@/lib/i18n";

/** canonical + hreflang ของแต่ละหน้า (ไทยใช้ URL ไม่มี prefix เป็นหลัก) */
export function alternatesFor(path: string, lang: Locale): Metadata["alternates"] {
  const languages: Record<string, string> = {};
  for (const l of LOCALES) languages[l] = localizePath(path, l);
  languages["x-default"] = localizePath(path, DEFAULT_LOCALE);
  return { canonical: localizePath(path, lang), languages };
}
