import Image from "next/image";
import { SectionHeader } from "@/components/SectionHeader";
import { aboutContent, siteConfig } from "@/lib/data";

export default function AboutPage() {
  return (
    <>
      <SectionHeader
        title="À propos de moi"
        subtitle="Data Scientist, développeur full-stack et spécialiste IA & automatisation."
      />

      <div className="grid gap-10 lg:grid-cols-[280px_1fr]">
        <div className="relative mx-auto aspect-square w-full max-w-[280px] overflow-hidden rounded-3xl border border-slate-200 shadow-lg lg:mx-0">
          <Image
            src={siteConfig.profileImage}
            alt={siteConfig.name}
            fill
            className="object-cover"
            sizes="280px"
          />
        </div>
        <div className="space-y-4 text-slate-600 leading-relaxed">
          {aboutContent.intro.map((p) => (
            <p key={p.slice(0, 40)}>{p}</p>
          ))}
        </div>
      </div>

      <section className="mt-14">
        <h2 className="section-title">Éducation</h2>
        <ul className="mt-4 space-y-3">
          {aboutContent.education.map((item) => (
            <li key={item} className="card text-sm text-slate-600">
              {item}
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-14">
        <h2 className="section-title">{aboutContent.internship.title}</h2>
        <div className="mt-6 flex flex-col gap-6 md:flex-row md:items-start">
          <Image
            src={aboutContent.internship.logo}
            alt="Institut Lumière Matière"
            width={180}
            height={80}
            className="rounded-xl border border-slate-200 bg-white p-3"
          />
          <ul className="space-y-3 text-sm leading-relaxed text-slate-600">
            {aboutContent.internship.items.map((item) => (
              <li key={item} className="flex gap-2">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-indigo-500" />
                {item}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="mt-14">
        <h2 className="section-title">Domaines d&apos;intervention</h2>
        <p className="section-subtitle mt-2">
          Data, IA, web, mobile et automatisation — de l&apos;idée à la production.
        </p>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {aboutContent.domains.map((domain) => (
            <article key={domain.category} className="card p-5">
              <h3 className="text-base font-semibold text-slate-900">{domain.category}</h3>
              <ul className="mt-3 space-y-2.5">
                {domain.items.map((item) => (
                  <li key={item} className="flex gap-2 text-sm leading-relaxed text-slate-600">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-indigo-500" />
                    {item}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>

      <section className="mt-14">
        <h2 className="section-title">Compétences comportementales</h2>
        <ul className="mt-4 grid gap-3 sm:grid-cols-2">
          {aboutContent.softSkills.map((item) => (
            <li key={item} className="card flex gap-2 p-4 text-sm text-slate-600">
              <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-indigo-500" />
              {item}
            </li>
          ))}
        </ul>
      </section>

    </>
  );
}
