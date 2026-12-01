import Link from "next/link";
import { lang as getLang } from "next/root-params";
import PageHero from "@/components/PageHero";
import { getDictionary } from "@/dictionaries";
import { DEFAULT_LOCALE, hasLocale, localizePath } from "@/lib/i18n";

export default async function NotFound() {
  const raw = await getLang();
  const lang = hasLocale(raw) ? raw : DEFAULT_LOCALE;
  const t = getDictionary(lang).notFound;

  return (
    <>
      <PageHero eyebrow="404" title={t.title} />
      <section className="mx-auto max-w-[1248px] px-5 py-14 text-center sm:px-6 sm:py-20">
        <Link
          href={localizePath("/", lang)}
          className="inline-block rounded-sm bg-brand px-8 py-3.5 text-[15px] font-bold text-white transition-opacity hover:opacity-90"
        >
          {t.back}
        </Link>
      </section>
    </>
  );
}
