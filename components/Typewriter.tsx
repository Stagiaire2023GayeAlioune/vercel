"use client";

import { useEffect, useState } from "react";
import { useLanguage } from "@/lib/i18n";

export function Typewriter() {
  const { t, locale } = useLanguage();
  const texts = t.typewriter;
  const [index, setIndex] = useState(0);
  const [text, setText] = useState("");
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    setIndex(0);
    setText("");
    setDeleting(false);
  }, [locale]);

  useEffect(() => {
    const full = texts[index % texts.length];
    const timeout = setTimeout(
      () => {
        if (!deleting) {
          const next = full.slice(0, text.length + 1);
          setText(next);
          if (next === full) {
            setTimeout(() => setDeleting(true), 1200);
          }
        } else {
          const next = full.slice(0, text.length - 1);
          setText(next);
          if (next === "") {
            setDeleting(false);
            setIndex((i) => (i + 1) % texts.length);
          }
        }
      },
      deleting ? 45 : 90
    );
    return () => clearTimeout(timeout);
  }, [text, deleting, index, texts]);

  return (
    <p className="mt-2 text-base font-medium text-sky-300 md:text-lg">
      {text}
      <span className="ml-0.5 inline-block h-4 w-0.5 animate-pulse bg-sky-400 align-middle md:h-5" />
    </p>
  );
}
