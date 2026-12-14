"use client";

import { LINKS } from "@/lib/data";
import { useContent } from "@/lib/i18n";

const LINE = "flex h-7 shrink-0 items-center gap-2";

export default function OpenToWork() {
  const t = useContent();
  return (
    <a
      href={LINKS.linkedin}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={t.availabilityAria}
      className="group/otw relative inline-flex h-7 overflow-hidden rounded-full bg-black/[0.04] px-3 text-[10px] md:text-xs font-medium uppercase tracking-tight text-black/70 transition-[color,background-color,transform] duration-[160ms] ease-[cubic-bezier(0.23,1,0.32,1)] hover:bg-[#1DB954]/10 hover:text-black active:scale-[0.97]"
    >
      <span
        aria-hidden="true"
        className="flex flex-col transition-transform duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover/otw:-translate-y-7 group-focus-visible/otw:-translate-y-7 motion-reduce:transition-none"
      >
        <span className={LINE}>
          <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#1DB954]" />
          {t.availability}
        </span>
        <span className={LINE}>
          {t.letsTalk}
          <span>↗</span>
        </span>
      </span>
    </a>
  );
}
