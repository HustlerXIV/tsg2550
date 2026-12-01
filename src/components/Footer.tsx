import Link from "next/link";
import type { Dictionary } from "@/dictionaries";
import { localizePath, type Locale } from "@/lib/i18n";
import { NAV_KEYS, SITE, tel } from "@/lib/site";

export default function Footer({ lang, dict }: { lang: Locale; dict: Dictionary }) {
  const { site, nav, footer: t } = dict;

  return (
    <footer className="bg-brand-dark text-sm text-onbrand">
      <div className="mx-auto grid max-w-[1248px] gap-10 px-5 pt-12 pb-6 sm:px-6 sm:pt-14 md:grid-cols-2 lg:grid-cols-[2fr_1fr_1fr]">
        <div>
          <div className="mb-3 font-serif text-[17px] font-bold text-white">
            {site.legalName}
          </div>
          <p className="max-w-[400px] text-muted-light">{site.address}</p>
        </div>

        <div>
          <div className="mb-3.5 font-bold text-white">{t.menu}</div>
          <div className="flex flex-col gap-2.5">
            {NAV_KEYS.map((link) => (
              <Link
                key={link.href}
                href={localizePath(link.href, lang)}
                className="text-onbrand transition-colors hover:text-gold"
              >
                {nav[link.key]}
              </Link>
            ))}
          </div>
        </div>

        <div>
          <div className="mb-3.5 font-bold text-white">{t.contact}</div>
          <div className="flex flex-col gap-2.5 text-muted-light">
            <a href={tel(SITE.officePhone)} className="hover:text-gold">
              {t.tel} {SITE.officePhone}
            </a>
            <a href={tel(SITE.managerPhone)} className="hover:text-gold">
              {t.mobile} {SITE.managerPhone}
            </a>
            <a href={`mailto:${SITE.email}`} className="hover:text-gold">
              {SITE.email}
            </a>
            <span>LINE: {SITE.line}</span>
          </div>
        </div>
      </div>

      <div className="border-t border-white/[0.08] px-5 py-4 text-center text-[13px] text-[#6C7A93] sm:px-6">
        © {site.copyrightYear} {site.legalName} {t.rights}
      </div>
    </footer>
  );
}
