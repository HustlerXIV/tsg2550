import { NextResponse, type NextRequest } from "next/server";
import { DEFAULT_LOCALE, hasLocale } from "@/lib/i18n";

// /th/...  → ภาษาไทย
// /en/...  → ภาษาอังกฤษ
// ไม่มี prefix (/, /about, ...) → rewrite ไป /th/... (URL ในเบราว์เซอร์ไม่เปลี่ยน) = ภาษาไทยเป็นค่าเริ่มต้น
export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const first = pathname.split("/")[1] ?? "";
  if (hasLocale(first)) return NextResponse.next();

  const url = request.nextUrl.clone();
  url.pathname = `/${DEFAULT_LOCALE}${pathname === "/" ? "" : pathname}`;
  return NextResponse.rewrite(url);
}

export const config = {
  // ข้าม _next, api และไฟล์ static ที่มีนามสกุล (logo.png, fonts/*.woff2, images/*.webp, favicon.ico ...)
  matcher: ["/((?!_next|api|.*\\..*).*)"],
};
