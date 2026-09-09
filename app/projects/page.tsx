"use client";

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

      {t.projectSections.map((section) => (
        <section key={section.id} className="mb-16 last:mb-0">
          <h2 className="mb-6 text-xl font-bold text-slate-900 md:text-2xl">
            {section.title}
          </h2>
          <div
            className={`grid gap-6 ${
              section.id === "crm"
                ? "grid-cols-1"
                : "sm:grid-cols-2 lg:grid-cols-3"
            }`}
          >
            {section.projects.map((project) => (
              <ProjectCard key={project.title} project={project} />
            ))}
          </div>
        </section>
      ))}
    </>
  );
}
