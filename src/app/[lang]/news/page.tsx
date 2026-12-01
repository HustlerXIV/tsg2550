import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import CTASection from "@/components/CTASection";
import Icon from "@/components/Icon";
import PageHero from "@/components/PageHero";
import { getDictionary } from "@/dictionaries";
import { hasLocale, localizePath } from "@/lib/i18n";
import { alternatesFor } from "@/lib/metadata";

type Props = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const { meta } = getDictionary(lang).news;
  return { ...meta, alternates: alternatesFor("/news", lang) };
}

export default async function NewsPage({ params }: Props) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const t = getDictionary(lang).news;

  return (
    <>
      <PageHero eyebrow={t.hero.eyebrow} title={t.hero.title} description={t.hero.description} />

      <section className="mx-auto flex max-w-[1048px] flex-col gap-6 px-5 py-16 sm:px-6 sm:py-20">
        {t.items.map((n) => (
          <article
            key={n.title}
            className="flex flex-col gap-5 border border-line-soft border-l-4 border-l-gold bg-white p-6 sm:flex-row sm:gap-7 sm:p-8"
          >
            <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded bg-cream-dark">
              <Icon name={n.icon} size={28} />
            </div>
            <div>
              <h2 className="mb-2 font-serif text-[18px] text-brand sm:text-[19px]">
                {n.title}
              </h2>
              <p className="text-[14.5px] text-muted">
                {n.body}
                {n.link ? (
                  <Link
                    href={localizePath(n.link.href, lang)}
                    className="text-gold-dark hover:underline"
                  >
                    {n.link.label}
                  </Link>
                ) : null}
              </p>
            </div>
          </article>
        ))}
      </section>

      <CTASection lang={lang} variant="cream" title={t.cta.title} body={t.cta.body} />
    </>
  );
}
