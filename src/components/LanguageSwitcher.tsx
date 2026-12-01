"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { LOCALE_LABELS, LOCALES, localizePath, type Locale } from "@/lib/i18n";

export default function LanguageSwitcher({
  lang,
  label,
}: {
  lang: Locale;
  label: string;
}) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  // ปิดเมนูเมื่อเปลี่ยนหน้า / คลิกข้างนอก / กด Esc
  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    if (!open) return;
    const onPointer = (e: PointerEvent) => {
      if (!ref.current?.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("pointerdown", onPointer);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onPointer);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-haspopup="menu"
        aria-expanded={open}
        aria-label={label}
        title={label}
        className="flex h-10 items-center gap-1.5 rounded-sm px-2 text-white transition-colors hover:text-gold"
      >
        <svg
          width="22"
          height="22"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <circle cx="12" cy="12" r="10" />
          <path d="M2 12h20" />
          <path d="M12 2a15.3 15.3 0 014 10 15.3 15.3 0 01-4 10 15.3 15.3 0 01-4-10 15.3 15.3 0 014-10z" />
        </svg>
        <span className="text-[13px] font-semibold tracking-wide">
          {LOCALE_LABELS[lang].short}
        </span>
      </button>

      {open ? (
        <div
          role="menu"
          className="absolute top-full right-0 z-50 mt-2 min-w-[168px] overflow-hidden rounded-sm border border-line-soft bg-white py-1 shadow-[0_8px_24px_rgba(0,0,0,0.18)]"
        >
          {LOCALES.map((l) => {
            const active = l === lang;
            return (
              <Link
                key={l}
                role="menuitem"
                href={localizePath(pathname, l)}
                hrefLang={l}
                lang={l}
                aria-current={active ? "true" : undefined}
                className={`flex items-center justify-between gap-3 px-4 py-2.5 text-[14px] transition-colors hover:bg-cream ${
                  active ? "font-bold text-brand" : "text-ink-soft"
                }`}
              >
                <span>
                  {LOCALE_LABELS[l].name}
                  <span className="ml-2 text-[12px] text-muted-light">
                    {LOCALE_LABELS[l].short}
                  </span>
                </span>
                {active ? (
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#C9A24B" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M5 12l5 5L20 7" />
                  </svg>
                ) : null}
              </Link>
            );
          })}
        </div>
      ) : null}
    </div>
  );
}
