"use client";

import { useEffect, useState } from "react";
import { Pause, Play, RotateCcw } from "lucide-react";

const SCENE_MS = 7000;

export function OcrFilm({
  scenes,
  playLabel,
  pauseLabel,
  replayLabel,
  sceneLabel,
}: {
  scenes: { kicker: string; title: string; text: string }[];
  playLabel: string;
  pauseLabel: string;
  replayLabel: string;
  sceneLabel: string;
}) {
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(true);
  const scene = scenes[index];

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) setPlaying(false);
  }, []);

  useEffect(() => {
    if (!playing || scenes.length < 2) return;
    const timer = window.setTimeout(() => {
      setIndex((current) => (current + 1) % scenes.length);
    }, SCENE_MS);
    return () => window.clearTimeout(timer);
  }, [playing, index, scenes.length]);

  if (!scene) return null;

  return (
    <div className="overflow-hidden rounded-2xl border border-slate-800 bg-slate-950 text-white shadow-xl">
      <div className="relative flex min-h-[420px] flex-col justify-between p-6 sm:min-h-[480px] sm:p-10">
        <div className="flex items-center justify-between text-xs tracking-wide text-slate-400">
          <span>OCR Imo</span>
          <span>
            {sceneLabel} {index + 1} / {scenes.length}
          </span>
        </div>

        <div key={index} className="max-w-3xl py-8">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-sky-300">
            {scene.kicker}
          </p>
          <h2 className="mt-4 text-3xl font-semibold leading-tight text-white sm:text-5xl">
            {scene.title}
          </h2>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
            {scene.text}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-4">
          <button
            type="button"
            onClick={() => setPlaying((value) => !value)}
            className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-semibold text-slate-950"
          >
            {playing ? <Pause size={16} /> : <Play size={16} />}
            {playing ? pauseLabel : playLabel}
          </button>
          <button
            type="button"
            onClick={() => {
              setIndex(0);
              setPlaying(true);
            }}
            className="inline-flex items-center gap-2 text-sm font-medium text-slate-300"
          >
            <RotateCcw size={15} />
            {replayLabel}
          </button>
          <div className="ml-auto flex gap-1.5">
            {scenes.map((item, sceneIndex) => (
              <button
                key={item.title}
                type="button"
                aria-label={`${sceneLabel} ${sceneIndex + 1}`}
                onClick={() => setIndex(sceneIndex)}
                className={`h-1.5 rounded-full transition-all ${
                  sceneIndex === index ? "w-8 bg-sky-300" : "w-4 bg-slate-600"
                }`}
              />
            ))}
          </div>
        </div>
        {playing && (
          <span
            key={`${index}-bar`}
            className="absolute inset-x-0 bottom-0 h-0.5 origin-left bg-sky-300 motion-safe:animate-[ocr-progress_7s_linear]"
          />
        )}
      </div>
    </div>
  );
}
