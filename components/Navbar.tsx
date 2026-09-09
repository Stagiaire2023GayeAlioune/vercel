"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import { siteConfig } from "@/lib/data";
import { useLanguage } from "@/lib/i18n";
import type { Locale } from "@/lib/dictionaries";

export function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const { t, locale, setLocale } = useLanguage();

  const switchLocale = (next: Locale) => {
    setLocale(next);
    setOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200/70 bg-white/80 backdrop-blur-xl">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 md:px-6">
        <Link href="/" className="group flex flex-col">
          <span className="text-lg font-bold tracking-tight text-slate-900">
            {siteConfig.name}
          </span>
          <span className="text-xs text-slate-500 group-hover:text-indigo-600 transition-colors">
            {siteConfig.tagline}
          </span>
        </Link>

        <nav className="hidden items-center gap-1 md:flex">
          {t.nav.map((link) => {
            const active = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                  active
                    ? "bg-indigo-600 text-white shadow-sm"
                    : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
          <div className="ml-2 flex items-center rounded-full border border-slate-200 p-0.5 text-xs font-semibold">
            <button
              type="button"
              onClick={() => switchLocale("fr")}
              className={`rounded-full px-2.5 py-1 transition ${
                locale === "fr"
                  ? "bg-indigo-600 text-white"
                  : "text-slate-600 hover:text-slate-900"
              }`}
              aria-label="Français"
            >
              FR
            </button>
            <button
              type="button"
              onClick={() => switchLocale("en")}
              className={`rounded-full px-2.5 py-1 transition ${
                locale === "en"
                  ? "bg-indigo-600 text-white"
                  : "text-slate-600 hover:text-slate-900"
              }`}
              aria-label="English"
            >
              EN
            </button>
          </div>
          <a
            href={siteConfig.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="ml-2 rounded-full bg-slate-900 px-4 py-2 text-sm font-medium text-white hover:bg-slate-800 transition-colors"
          >
            LinkedIn
          </a>
        </nav>

        <div className="flex items-center gap-2 md:hidden">
          <div className="flex items-center rounded-full border border-slate-200 p-0.5 text-xs font-semibold">
            <button
              type="button"
              onClick={() => switchLocale("fr")}
              className={`rounded-full px-2 py-1 ${
                locale === "fr" ? "bg-indigo-600 text-white" : "text-slate-600"
              }`}
            >
              FR
            </button>
            <button
              type="button"
              onClick={() => switchLocale("en")}
              className={`rounded-full px-2 py-1 ${
                locale === "en" ? "bg-indigo-600 text-white" : "text-slate-600"
              }`}
            >
              EN
            </button>
          </div>
          <button
            type="button"
            className="rounded-lg p-2 text-slate-700 hover:bg-slate-100"
            onClick={() => setOpen(!open)}
            aria-label="Menu"
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {open && (
        <div className="border-t border-slate-200 bg-white px-4 py-4 md:hidden">
          <nav className="flex flex-col gap-2">
            {t.nav.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="rounded-lg px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-100"
              >
                {link.label}
              </Link>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
