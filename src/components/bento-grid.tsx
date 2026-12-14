"use client";

import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import type { Card } from "@/lib/data";
import { useContent } from "@/lib/i18n";
import TypedText from "@/components/typed-text";

type Props = {
  onWorkClick: () => void;
  onAboutClick: () => void;
  onProjectsClick: () => void;
};

const CARD_CLASS =
  "bento-card group relative flex items-end overflow-hidden rounded-2xl border border-black/[0.03] bg-black/[0.015] p-4 md:p-6 opacity-0 shadow-[inset_0_1px_0_rgba(255,255,255,0.8)] transition-colors duration-300 hover:bg-black/[0.03]";

const LABEL_CLASS =
  "card-label z-10 text-sm md:text-base font-medium text-foreground";

function Label({ card }: { card: Card }) {
  return (
    <span className={LABEL_CLASS}>
      <TypedText text={card.label} accent={card.accent} />
    </span>
  );
}

export default function BentoGrid({ onWorkClick, onAboutClick, onProjectsClick }: Props) {
  const { cards } = useContent();
  const gridRef = useRef<HTMLDivElement>(null);
  const actions = { work: onWorkClick, about: onAboutClick, projects: onProjectsClick };

  useGSAP(
    () => {
      const cards = gridRef.current?.querySelectorAll(".bento-card");
      if (!cards?.length) return;

      gsap.fromTo(
        cards,
        { y: 80, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          ease: "power3.out",
          stagger: 0.06,
          delay: 0.15,
        },
      );

      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const labels = gridRef.current?.querySelectorAll(".card-label");
      labels?.forEach((label, i) => {
        const chars = label.querySelectorAll(".char");
        if (reduce) return;
        gsap.set(chars, { opacity: 0 });
        gsap.to(chars, {
          opacity: 1,
          duration: 0.01,
          ease: "none",
          stagger: 0.06,
          delay: 0.8 + i * 0.06,
        });
      });
    },
    { scope: gridRef },
  );

  return (
    <div ref={gridRef} className="min-h-0 flex-1">
      <div className="bento-grid">
        {cards.map((card) => {
          const style = { gridArea: card.area };

          if (card.type === "action") {
            return (
              <button
                key={card.area}
                type="button"
                onClick={actions[card.action]}
                style={style}
                className={`${CARD_CLASS} text-left`}
              >
                <Label card={card} />
              </button>
            );
          }

          return (
            <a
              key={card.area}
              href={card.href}
              target="_blank"
              rel="noopener noreferrer"
              style={style}
              className={CARD_CLASS}
            >
              <Label card={card} />
            </a>
          );
        })}
      </div>
    </div>
  );
}
