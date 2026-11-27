"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { FeaturedWork } from "@/components/FeaturedWork";
import { Hero } from "@/components/Hero";
import { SectionHeader } from "@/components/SectionHeader";
import { ServiceCard } from "@/components/ServiceCard";
import { useLanguage } from "@/lib/i18n";

export default function HomePage() {
  const { t } = useLanguage();

  return (
    <>
      <Hero />

      <div className="mt-8 md:mt-10">
        <FeaturedWork />
      </div>

      <section className="mt-12 md:mt-14">
        <SectionHeader
          id="expertise"
          title={t.home.expertiseTitle}
          subtitle={t.home.expertiseSubtitle}
        />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {t.services.map((service) => (
            <ServiceCard key={service.title} {...service} />
          ))}
        </div>
      </section>

      <section className="mt-12 md:mt-14">
        <SectionHeader title={t.home.skillsTitle} />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {t.techSkills.map((skill) => (
            <div key={skill.category} className="card p-5">
              <h3 className="font-semibold text-slate-900">{skill.category}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">{skill.items}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mt-12 md:mt-14 overflow-hidden rounded-2xl border border-indigo-100 bg-gradient-to-br from-indigo-50 via-white to-slate-50 p-6 md:p-8">
        <div className="flex flex-col items-start justify-between gap-5 md:flex-row md:items-center">
          <div>
            <h2 className="text-xl font-bold text-slate-900 md:text-2xl">
              {t.home.discoverTitle}
            </h2>
            <p className="mt-1.5 max-w-xl text-sm text-slate-600 md:text-base">
              {t.home.discoverText}
            </p>
          </div>
          <Link
            href="/projects"
            className="inline-flex shrink-0 items-center gap-2 rounded-lg bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white shadow-md shadow-indigo-500/20 transition hover:bg-indigo-700"
          >
            {t.home.discoverCta}
            <ArrowRight size={16} />
          </Link>
        </div>
      </section>
    </>
  );
}
