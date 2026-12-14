"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Overlay from "@/components/overlays/overlay";
import { useContent } from "@/lib/i18n";
import type { Accent, Media, Project } from "@/lib/data";

type Props = { open: boolean; onClose: () => void };

function AccentName({ name, accent }: { name: string; accent?: Accent }) {
  if (!accent) return <>{name}</>;
  return (
    <>
      {name.slice(0, accent.index)}
      <span style={{ color: accent.color }}>{name[accent.index]}</span>
      {name.slice(accent.index + 1)}
    </>
  );
}

function InViewVideo({ media }: { media: Media }) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      video.controls = true;
      return;
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) video.play().catch(() => {});
        else video.pause();
      },
      { threshold: 0.4 },
    );
    io.observe(video);
    return () => io.disconnect();
  }, []);

  return (
    <video
      ref={ref}
      src={media.src}
      poster={media.poster}
      aria-label={media.alt}
      muted
      loop
      playsInline
      preload="none"
      className="h-full w-full object-cover"
    />
  );
}

function ProjectTitle({ project: p, className }: { project: Project; className: string }) {
  if (!p.logo) return <AccentName name={p.name} accent={p.accent} />;
  return (
    <Image
      src={p.logo.src}
      alt={p.name}
      width={p.logo.width}
      height={p.logo.height}
      className={`w-auto ${className}`}
    />
  );
}

function MediaFrame({ media, priority }: { media: Media; priority?: boolean }) {
  return (
    <div className="relative aspect-video w-full overflow-hidden rounded-2xl border border-black/[0.06] bg-black/[0.03]">
      {media.type === "video" ? (
        <InViewVideo media={media} />
      ) : (
        <Image
          src={media.src}
          alt={media.alt}
          fill
          priority={priority}
          sizes="(min-width: 1024px) 760px, 100vw"
          className="object-cover"
        />
      )}
    </div>
  );
}

function Tags({ items }: { items: string[] }) {
  return (
    <ul className="flex flex-wrap gap-2">
      {items.map((item) => (
        <li
          key={item}
          className="rounded-full border border-black/10 px-3 py-1 text-[11px] uppercase tracking-tight text-black/60"
        >
          {item}
        </li>
      ))}
    </ul>
  );
}

function Block({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section>
      <h4 className="mb-3 text-sm font-semibold uppercase tracking-wider text-black/70">{title}</h4>
      <div className="text-sm leading-relaxed text-black/55">{children}</div>
    </section>
  );
}

function Bullets({ items }: { items: string[] }) {
  return (
    <ul className="space-y-3">
      {items.map((item, i) => (
        <li key={i} className="flex gap-3">
          <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-black/30" />
          {item}
        </li>
      ))}
    </ul>
  );
}

function ProjectList({ projects, onOpen }: { projects: Project[]; onOpen: (slug: string) => void }) {
  const { projectsUI: ui } = useContent();
  return (
    <div className="mx-auto max-w-6xl">
      <div className="space-y-6">
        {projects.map((p, i) => (
          <button
            key={p.slug}
            type="button"
            onClick={() => onOpen(p.slug)}
            className="group/proj grid w-full grid-cols-1 gap-5 rounded-3xl border border-black/[0.04] bg-black/[0.015] p-3 text-left transition-colors duration-300 hover:bg-black/[0.03] lg:grid-cols-[1.4fr_1fr] lg:items-center lg:gap-8 md:p-4"
          >
            {p.cover ? (
              <MediaFrame media={p.cover} priority={i === 0} />
            ) : (
              <div className="aspect-video w-full rounded-2xl bg-black/[0.03]" />
            )}
            <div className="flex h-full flex-col gap-4 px-2 pb-2 lg:py-4 lg:pr-4">
              <div className="flex items-center justify-between gap-4">
                <h3 className="text-2xl font-bold md:text-3xl">
                  <ProjectTitle project={p} className="h-8 md:h-9" />
                </h3>
                <span className="shrink-0 text-xs text-black/40">{p.year}</span>
              </div>
              <p className="text-sm leading-relaxed text-black/55">{p.summary}</p>
              <span className="mt-auto pt-2 text-xs font-medium uppercase tracking-tight text-black/70 underline-offset-4 group-hover/proj:underline">
                {ui.open} →
              </span>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}

function Meta({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div>
      <dt className="mb-1.5 text-xs uppercase tracking-wider text-black/40">{label}</dt>
      <dd className="text-sm text-black/80">{children}</dd>
    </div>
  );
}

function ProjectCase({ project: p, onBack }: { project: Project; onBack: () => void }) {
  const { projectsUI: ui } = useContent();
  return (
    <article className="mx-auto grid max-w-6xl grid-cols-1 gap-10 lg:grid-cols-[300px_1fr] lg:gap-16">
      <aside className="space-y-6 lg:sticky lg:top-0 lg:self-start">
        <button
          type="button"
          onClick={onBack}
          className="text-xs font-medium uppercase tracking-tight text-black/50 transition-colors hover:text-black"
        >
          ← {ui.back}
        </button>
        <h3 className="text-3xl font-bold md:text-4xl">
          <ProjectTitle project={p} className="h-9 md:h-11" />
        </h3>
        <p className="text-sm leading-relaxed text-black/60">{p.summary}</p>
        <dl>
          <Meta label={ui.stack}>
            <Tags items={p.stack} />
          </Meta>
        </dl>
        <a
          href={p.href}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex h-9 items-center gap-2 rounded-full bg-black px-4 text-xs font-medium uppercase tracking-tight text-white transition-[background-color,transform] duration-[160ms] ease-[cubic-bezier(0.23,1,0.32,1)] hover:bg-black/80 active:scale-[0.97]"
        >
          {ui.visit} ↗
        </a>
      </aside>

      <div className="min-w-0 space-y-10">
        {p.cover && <MediaFrame media={p.cover} priority />}

        <Block title={ui.context}>
          <p>{p.context}</p>
        </Block>
        <Block title={ui.problem}>
          <p>{p.problem}</p>
        </Block>

        {p.gallery && p.gallery.length > 0 && (
          <div className="grid grid-cols-1 gap-x-5 gap-y-6 sm:grid-cols-2">
            {p.gallery.map((m) => (
              <figure key={m.src} className="space-y-2.5 sm:[&:last-child:nth-child(odd)]:col-span-2">
                <MediaFrame media={m} />
                {m.caption && <figcaption className="text-xs text-black/50">{m.caption}</figcaption>}
              </figure>
            ))}
          </div>
        )}

        <Block title={ui.solution}>
          <Bullets items={p.solution} />
        </Block>
        <Block title={ui.results}>
          <Bullets items={p.results} />
        </Block>
        {p.learned && (
          <Block title={ui.learned}>
            <p>{p.learned}</p>
          </Block>
        )}
      </div>
    </article>
  );
}

export default function ProjectsOverlay({ open, onClose }: Props) {
  const { projects, projectsUI } = useContent();
  const [selected, setSelected] = useState<string | null>(null);
  const anchorRef = useRef<HTMLDivElement>(null);
  const project = projects.find((p) => p.slug === selected);

  const [wasOpen, setWasOpen] = useState(open);
  if (open !== wasOpen) {
    setWasOpen(open);
    if (open) setSelected(null);
  }

  const go = (slug: string | null) => {
    setSelected(slug);
    anchorRef.current?.closest("[data-lenis-prevent]")?.scrollTo({ top: 0 });
  };

  return (
    <Overlay open={open} onClose={onClose} title={projectsUI.title}>
      <div ref={anchorRef}>
        {project ? (
          <ProjectCase project={project} onBack={() => go(null)} />
        ) : (
          <ProjectList projects={projects} onOpen={(slug) => go(slug)} />
        )}
      </div>
    </Overlay>
  );
}
