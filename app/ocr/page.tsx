"use client";

import Link from "next/link";
import { OcrFilm } from "@/components/OcrFilm";
import { siteConfig } from "@/lib/data";
import { useLanguage } from "@/lib/i18n";

const TEST_URL = "https://ocr-imo.pages.dev";

export default function OcrPage() {
  const { t } = useLanguage();
  const page = t.ocr;

  return (
    <article className="space-y-10">
      <header className="max-w-3xl">
        <p className="text-sm font-semibold uppercase tracking-[0.16em] text-indigo-600">
          {page.eyebrow}
        </p>
        <h1 className="mt-3 text-3xl font-semibold tracking-tight text-slate-950 sm:text-5xl">
          {page.title}
        </h1>
        <p className="mt-4 text-lg leading-relaxed text-slate-600">{page.lead}</p>
      </header>

      <OcrFilm
        scenes={page.scenes}
        playLabel={page.play}
        pauseLabel={page.pause}
        replayLabel={page.replay}
        sceneLabel={page.sceneLabel}
      />

      <div className="flex flex-wrap gap-3">
        <a
          href={TEST_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="rounded-full bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white"
        >
          {page.live}
        </a>
        <a
          href={`mailto:${siteConfig.email}`}
          className="rounded-full border border-slate-300 px-5 py-2.5 text-sm font-semibold text-slate-800"
        >
          {page.write}
        </a>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        {page.blocks.map((block) => (
          <section key={block.title} className="card p-6">
            <h2 className="text-lg font-semibold text-slate-900">{block.title}</h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-600">{block.text}</p>
          </section>
        ))}
      </div>

      <p className="text-sm text-slate-500">
        <Link href="/projects" className="font-medium text-indigo-600">
          {page.back}
        </Link>
        {" · "}
        {siteConfig.email}
      </p>
    </article>
  );
}
