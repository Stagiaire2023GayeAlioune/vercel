"use client";

import Link from "next/link";
import { ArrowUpRight, Check } from "lucide-react";
import { useLanguage } from "@/lib/i18n";

const accents: Record<
  string,
  { bar: string; chip: string; icon: string; ring: string }
> = {
  crm: {
    bar: "from-indigo-500 to-sky-400",
    chip: "bg-indigo-50 text-indigo-700",
    icon: "bg-indigo-600",
    ring: "hover:border-indigo-300",
  },
  waaw: {
    bar: "from-emerald-500 to-teal-400",
    chip: "bg-emerald-50 text-emerald-700",
    icon: "bg-emerald-600",
    ring: "hover:border-emerald-300",
  },
  narbi: {
    bar: "from-amber-500 to-orange-400",
    chip: "bg-amber-50 text-amber-800",
    icon: "bg-amber-600",
    ring: "hover:border-amber-300",
  },
};

export function FeaturedWork() {
  const { t } = useLanguage();
  const { featured } = t;

  return (
    <section id="en-cours" className="scroll-mt-24">
      <div className="mb-6 flex flex-col gap-3 md:mb-8 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-indigo-600">
            {featured.eyebrow}
          </p>
          <h2 className="mt-2 text-2xl font-bold tracking-tight text-slate-900 md:text-3xl">
            {featured.title}
          </h2>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-600 md:text-base">
            {featured.subtitle}
          </p>
        </div>
      </div>

      <div className="grid gap-5 lg:grid-cols-3">
        {featured.items.map((item, index) => {
          const accent = accents[item.id] ?? accents.crm;
          return (
            <article
              key={item.id}
              className={`card flex h-full flex-col overflow-hidden ${accent.ring}`}
            >
              <div className={`h-1.5 bg-gradient-to-r ${accent.bar}`} />
              <div className="flex flex-1 flex-col p-5 md:p-6">
                <div className="flex items-center justify-between gap-3">
                  <span
                    className={`inline-flex h-8 w-8 items-center justify-center rounded-lg text-sm font-bold text-white ${accent.icon}`}
                  >
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span
                    className={`rounded-full px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wide text-white ${
                      item.live ? "bg-emerald-600" : "bg-slate-900"
                    }`}
                  >
                    {item.status}
                  </span>
                </div>

                <h3 className="mt-4 text-xl font-bold tracking-tight text-slate-900">
                  {item.name}
                </h3>
                <p className="mt-1 text-sm font-medium text-slate-500">{item.kicker}</p>
                <p className="mt-2 text-sm font-semibold leading-snug text-slate-800">{item.company}</p>
                {item.contact && (
                  <a
                    href={item.contact.href}
                    className="mt-1 inline-flex text-sm font-medium text-indigo-700 hover:text-indigo-900"
                  >
                    {item.contact.label}
                  </a>
                )}
                <p className="mt-3 text-sm leading-relaxed text-slate-600">{item.summary}</p>

                <p className="mt-4 text-xs font-semibold uppercase tracking-wide text-slate-400">
                  {featured.roleLabel}
                </p>
                <p className="mt-1 text-sm font-medium text-slate-800">{item.role}</p>

                <ul className="mt-4 space-y-2.5">
                  {item.points.map((point) => (
                    <li key={point} className="flex gap-2 text-sm leading-snug text-slate-600">
                      <Check size={16} className="mt-0.5 shrink-0 text-indigo-600" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-5 flex flex-wrap gap-1.5">
                  {item.stack.map((tech) => (
                    <span
                      key={tech}
                      className={`rounded-full px-2.5 py-1 text-xs font-medium ${accent.chip}`}
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="mt-5 flex flex-wrap gap-x-4 gap-y-2">
                  {(item.links ?? (item.href ? [{ label: featured.openLabel, href: item.href }] : [])).map(
                    (link) => (
                      <Link
                        key={link.href}
                        href={link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-sm font-semibold text-slate-900 hover:text-indigo-700"
                      >
                        {link.label}
                        <ArrowUpRight size={15} />
                      </Link>
                    )
                  )}
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
