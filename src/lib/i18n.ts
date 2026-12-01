// ตั้งค่าภาษาของเว็บ — ไทยเป็นภาษาหลัก (ไม่มี prefix หรือ /th ได้ภาษาไทย), อังกฤษอยู่ใต้ /en
export const LOCALES = ["th", "en"] as const;
export type Locale = (typeof LOCALES)[number];
export const DEFAULT_LOCALE: Locale = "th";

export const LOCALE_LABELS: Record<Locale, { short: string; name: string }> = {
  th: { short: "TH", name: "ไทย" },
  en: { short: "EN", name: "English" },
};

export const hasLocale = (value: string): value is Locale =>
  (LOCALES as readonly string[]).includes(value);

/** ตัด /th หรือ /en ออกจาก pathname → ได้ path กลาง เช่น /en/about → /about */
export function stripLocale(pathname: string): string {
  const [, first, ...rest] = pathname.split("/");
  if (first && hasLocale(first)) return "/" + rest.join("/");
  return pathname || "/";
}

/** สร้างลิงก์ตามภาษา: ไทยใช้ path ไม่มี prefix (/about), อังกฤษเติม /en (/en/about) */
export function localizePath(path: string, lang: Locale): string {
  const clean = stripLocale(path);
  if (lang === DEFAULT_LOCALE) return clean;
  return clean === "/" ? `/${lang}` : `/${lang}${clean}`;
}
