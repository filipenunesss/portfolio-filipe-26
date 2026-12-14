"use client";

import Overlay from "@/components/overlays/overlay";
import SectionList from "@/components/overlays/section-list";
import { useContent } from "@/lib/i18n";

type Props = { open: boolean; onClose: () => void };

export default function AboutOverlay({ open, onClose }: Props) {
  const { about, cards } = useContent();
  return (
    <Overlay open={open} onClose={onClose} title={cards[1].label}>
      <div className="space-y-8">
        {about.map((s) => (
          <SectionList key={s.title} section={s} />
        ))}
      </div>
    </Overlay>
  );
}
