"use client";

import { useState } from "react";
import Cursor from "@/components/cursor";
import Header from "@/components/header/header";
import BentoGrid from "@/components/bento-grid";
import WorkOverlay from "@/components/overlays/work-overlay";
import AboutOverlay from "@/components/overlays/about-overlay";
import ProjectsOverlay from "@/components/overlays/projects-overlay";
import { ContentProvider } from "@/lib/i18n";
import type { Locale } from "@/lib/data";

export default function Home({ locale }: { locale: Locale }) {
  const [workOpen, setWorkOpen] = useState(false);
  const [aboutOpen, setAboutOpen] = useState(false);
  const [projectsOpen, setProjectsOpen] = useState(false);

  return (
    <ContentProvider locale={locale}>
    <div className="flex h-dvh flex-col overflow-hidden p-3 md:p-4">
      <Cursor />
      <div className="flex flex-1 flex-col gap-3 md:gap-4">
        <Header />
        <BentoGrid
          onWorkClick={() => setWorkOpen(true)}
          onAboutClick={() => setAboutOpen(true)}
          onProjectsClick={() => setProjectsOpen(true)}
        />
      </div>
      <WorkOverlay  open={workOpen}  onClose={() => setWorkOpen(false)} />
      <AboutOverlay open={aboutOpen} onClose={() => setAboutOpen(false)} />
      <ProjectsOverlay open={projectsOpen} onClose={() => setProjectsOpen(false)} />
    </div>
    </ContentProvider>
  );
}
