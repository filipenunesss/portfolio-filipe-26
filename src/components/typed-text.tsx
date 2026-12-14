import type { Accent } from "@/lib/data";

export default function TypedText({ text, accent }: { text: string; accent?: Accent }) {
  return (
    <>
      <span className="sr-only">{text}</span>
      <span data-typed={text} aria-hidden="true">
        {Array.from(text).map((char, i) => (
          <span
            key={i}
            className="char"
            style={accent?.index === i ? { color: accent.color } : undefined}
          >
            {char}
          </span>
        ))}
      </span>
    </>
  );
}
