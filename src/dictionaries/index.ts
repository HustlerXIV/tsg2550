import type { Locale } from "@/lib/i18n";
import en from "./en";
import th, { type Dictionary } from "./th";

const dictionaries: Record<Locale, Dictionary> = { th, en };

export const getDictionary = (lang: Locale): Dictionary => dictionaries[lang];
export type { Dictionary };
