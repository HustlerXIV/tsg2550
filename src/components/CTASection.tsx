import Link from "next/link";
import { getDictionary } from "@/dictionaries";
import { localizePath, type Locale } from "@/lib/i18n";

export default function CTASection({
  lang,
  title,
  body,
  variant = "brand",
}: {
  lang: Locale;
  title?: string;
  body?: string;
  variant?: "brand" | "cream";
}) {
  const t = getDictionary(lang).cta;
  const heading = title ?? t.title;
  const text = body ?? t.body;
  const href = localizePath("/contact", lang);

  if (variant === "cream") {
    return (
      <section className="bg-cream-dark">
        <div className="mx-auto max-w-[948px] px-5 py-14 text-center sm:px-6 sm:py-16">
          <h2 className="mb-3 font-serif text-[22px] text-brand sm:text-[24px]">
            {heading}
          </h2>
          <p className="mb-6 text-[15px] text-muted">{text}</p>
          <Link
            href={href}
            className="inline-block rounded-sm bg-brand px-8 py-3.5 text-[14.5px] font-bold text-white transition-opacity hover:opacity-90"
          >
            {t.button}
          </Link>
        </div>
      </section>
    );
  }

  return (
    <section className="bg-brand text-white">
      <div className="mx-auto flex max-w-[1248px] flex-col gap-6 px-5 py-12 sm:px-6 sm:py-16 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <h2 className="mb-2 font-serif text-[22px] sm:text-[26px]">{heading}</h2>
          <p className="text-[15px] text-onbrand">{text}</p>
        </div>
        <Link
          href={href}
          className="shrink-0 rounded-sm bg-gold px-8 py-4 text-center text-[15px] font-bold whitespace-nowrap text-brand transition-colors hover:bg-gold-light"
        >
          {t.button}
        </Link>
      </div>
    </section>
  );
}
