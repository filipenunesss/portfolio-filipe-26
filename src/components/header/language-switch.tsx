"use client";

import type { Locale } from "@/lib/data";
import { useLocale } from "@/lib/i18n";
import { FlagBR, FlagUS } from "@/components/header/flags";

const FLAGS: { locale: Locale; Flag: () => React.JSX.Element }[] = [
  { locale: "en", Flag: FlagUS },
  { locale: "pt", Flag: FlagBR },
];

const NEXT_LABEL: Record<Locale, string> = {
  en: "Mudar para português",
  pt: "Switch to English",
};

export default function LanguageSwitch() {
  const { target, switchLocale } = useLocale();
  const next: Locale = target === "en" ? "pt" : "en";

  return (
    <button
      type="button"
      onClick={() => switchLocale(next)}
      aria-label={NEXT_LABEL[target]}
      lang={next === "pt" ? "pt-BR" : "en"}
      className="group/lang relative flex h-10 w-14 shrink-0 items-center justify-center rounded-full bg-white/10 transition-[background-color,transform] duration-[160ms] ease-[cubic-bezier(0.23,1,0.32,1)] hover:bg-white/15 active:scale-[0.97]"
    >
      <span className="relative block h-6 w-9">
        {FLAGS.map(({ locale: l, Flag }) => {
          const front = l === target;
          return (
            <span
              key={l}
              aria-hidden="true"
              className={`lang-flag absolute left-0 top-0 block h-6 w-6 overflow-hidden rounded-full ring-2 ring-[#313131] transition-[box-shadow] group-hover/lang:ring-[#3c3c3c] ${
                front ? "is-front" : "is-back"
              }`}
            >
              <Flag />
            </span>
          );
        })}
      </span>
    </button>
  );
}
