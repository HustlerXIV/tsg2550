import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import CTASection from "@/components/CTASection";
import PageHero from "@/components/PageHero";
import { getDictionary } from "@/dictionaries";
import { hasLocale } from "@/lib/i18n";
import { alternatesFor } from "@/lib/metadata";

type Props = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const { meta } = getDictionary(lang).clients;
  return { ...meta, alternates: alternatesFor("/clients", lang) };
}

export default async function ClientsPage({ params }: Props) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const t = getDictionary(lang).clients;

  return (
    <>
      <PageHero eyebrow={t.hero.eyebrow} title={t.hero.title} description={t.hero.description} />

      <section className="mx-auto max-w-[1248px] px-5 py-16 sm:px-6 sm:py-20">
        {t.groups.map((group, gi) => (
          <div key={group.category} className={gi === 0 ? "mb-12 sm:mb-14" : undefined}>
            <h2 className="mb-6 inline-block border-b-2 border-gold pb-2 font-serif text-[21px] text-brand sm:text-[24px]">
              {group.category}
            </h2>
            <div className="grid grid-cols-[repeat(auto-fill,minmax(230px,1fr))] gap-3">
              {group.items.map((name) => (
                <div
                  key={name}
                  className="border border-line-soft bg-white px-4 py-3.5 text-[14px] text-[#2A3040]"
                >
                  {name}
                </div>
              ))}
            </div>
          </div>
        ))}
      </section>

      <section className="bg-cream-dark">
        <div className="mx-auto grid max-w-[948px] gap-6 px-5 py-14 sm:px-6 sm:py-20 sm:grid-cols-2">
          {["site-photo-1", "site-photo-2"].map((id) => (
            <Image
              key={id}
              src={`/images/${id}.webp`}
              alt={t.imageAlt}
              width={900}
              height={600}
              sizes="(max-width: 640px) 100vw, 430px"
              className="h-auto w-full"
            />
          ))}
        </div>
      </section>

      <CTASection lang={lang} title={t.ctaTitle} />
    </>
  );
}
