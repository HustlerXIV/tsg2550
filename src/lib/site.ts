// ข้อมูลติดต่อที่ไม่ขึ้นกับภาษา
// ข้อความที่ต้องแปล (ชื่อบริษัท ที่อยู่ ชื่อคน เวลาทำการ ฯลฯ) อยู่ใน src/dictionaries/th.ts และ en.ts

export const NAV_KEYS = [
  { href: "/", key: "home" },
  { href: "/about", key: "about" },
  { href: "/clients", key: "clients" },
  { href: "/news", key: "news" },
  { href: "/contact", key: "contact" },
] as const;

export type NavKey = (typeof NAV_KEYS)[number]["key"];

export const SITE = {
  url: "https://tsg2550.com",
  officePhone: "0-2551-2621",
  managerPhone: "063-396-1992",
  accountingPhone: "087-495-3465",
  email: "tsg_2550@hotmail.com",
  line: "m.m5593",
} as const;

/** "0-2551-2621" → "tel:025512621" */
export const tel = (phone: string) => `tel:${phone.replace(/-/g, "")}`;
