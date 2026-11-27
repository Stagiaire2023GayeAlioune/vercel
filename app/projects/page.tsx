"use client";

import { FeaturedWork } from "@/components/FeaturedWork";
import { ProjectCard } from "@/components/ProjectCard";
import { SectionHeader } from "@/components/SectionHeader";
import { useLanguage } from "@/lib/i18n";

export default function ProjectsPage() {
  const { t } = useLanguage();

  return (
    <>
      <SectionHeader
        title={t.projectsPage.title}
        subtitle={t.projectsPage.subtitle}
      />

      <div className="mb-14">
        <FeaturedWork />
      </div>

      {["platforms", "data-ia"]
        .map((id) => t.projectSections.find((section) => section.id === id))
        .filter((section) => section != null)
        .map((section) => (
        <section key={section.id} className="mb-16 last:mb-0">
          <h2 className="mb-6 text-xl font-bold text-slate-900 md:text-2xl">
            {section.title}
          </h2>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {section.projects.map((project) => (
              <ProjectCard key={project.title} project={project} />
            ))}
          </div>
        </section>
      ))}
    </>
  );
}
