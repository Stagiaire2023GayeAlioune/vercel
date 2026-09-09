"use client";

import Image from "next/image";
import { SectionHeader } from "@/components/SectionHeader";
import { siteConfig } from "@/lib/data";
import { useLanguage } from "@/lib/i18n";

export default function AboutPage() {
  const { t } = useLanguage();

  return (
    <>
      <SectionHeader title={t.about.title} subtitle={t.about.subtitle} />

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
          {t.about.intro.map((p) => (
            <p key={p.slice(0, 40)}>{p}</p>
          ))}
        </div>
      </div>

      <section className="mt-14">
        <h2 className="section-title">{t.about.educationTitle}</h2>
        <ul className="mt-4 space-y-3">
          {t.about.education.map((item) => (
            <li key={item} className="card p-5 text-sm text-slate-600">
              {item}
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-14">
        <h2 className="section-title">{t.about.domainsTitle}</h2>
        <p className="section-subtitle mt-2">{t.about.domainsSubtitle}</p>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {t.about.domains.map((domain) => (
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
        <h2 className="section-title">{t.about.softSkillsTitle}</h2>
        <ul className="mt-4 grid gap-3 sm:grid-cols-2">
          {t.about.softSkills.map((item) => (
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
