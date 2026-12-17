"use client";

import { useEffect, useState } from "react";
import { Menu, WashingMachine, X } from "lucide-react";
import { buildWhatsAppUrl, siteConfig } from "@/config/site";
import { WhatsAppIcon } from "./WhatsAppIcon";

export function Navbar() {
  const [open, setOpen] = useState(false);
  const { business, nav, hero } = siteConfig;
  const waUrl = buildWhatsAppUrl(hero.whatsappMessage);

  useEffect(() => {
    if (!open) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [open]);

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200/70 bg-white/85 backdrop-blur-xl supports-[backdrop-filter]:bg-white/75">
      <div className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between gap-3 px-4 sm:px-6 lg:h-[4.5rem] lg:px-8">
        {/* Logo / nama usaha */}
        <a
          href="#beranda"
          onClick={() => setOpen(false)}
          className="group flex min-w-0 items-center gap-2.5"
          aria-label={`${business.name} — kembali ke beranda`}
        >
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-linear-to-br from-brand-500 to-brand-700 text-white shadow-md shadow-brand-500/25 transition-transform duration-300 group-hover:-rotate-3 group-hover:scale-105">
            <WashingMachine className="h-5 w-5" aria-hidden="true" />
          </span>
          <span className="flex min-w-0 flex-col leading-none">
            <span className="truncate text-lg font-extrabold tracking-tight text-slate-900">
              {business.name}
            </span>
            <span className="mt-1 hidden text-[11px] font-semibold text-brand-600 sm:block">
              {business.tagline}
            </span>
          </span>
        </a>

        {/* Navigasi desktop */}
        <nav className="hidden items-center gap-0.5 lg:flex" aria-label="Navigasi utama">
          {nav.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="rounded-xl px-3.5 py-2 text-sm font-semibold text-slate-600 transition-colors duration-200 hover:bg-brand-50 hover:text-brand-700"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex shrink-0 items-center gap-2">
          <a
            href={waUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden items-center gap-2 rounded-xl bg-wa px-4 py-2.5 text-sm font-bold text-white shadow-sm shadow-wa/30 transition-all duration-200 hover:-translate-y-0.5 hover:bg-wa-hover hover:shadow-md active:translate-y-0 sm:inline-flex"
          >
            <WhatsAppIcon className="h-[18px] w-[18px]" />
            <span>Pesan Sekarang</span>
          </a>

          <button
            type="button"
            onClick={() => setOpen((value) => !value)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Tutup menu navigasi" : "Buka menu navigasi"}
            className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-700 transition-colors duration-200 hover:border-brand-200 hover:bg-brand-50 hover:text-brand-700 lg:hidden"
          >
            {open ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Menu mobile */}
      {open ? (
        <div
          id="mobile-menu"
          className="menu-enter border-t border-slate-200/70 bg-white/95 backdrop-blur-xl lg:hidden"
        >
          <nav
            aria-label="Navigasi mobile"
            className="mx-auto flex w-full max-w-6xl flex-col gap-1 px-4 py-4 sm:px-6"
          >
            {nav.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="flex min-h-11 items-center rounded-xl px-4 py-3 text-base font-semibold text-slate-700 transition-colors duration-200 hover:bg-brand-50 hover:text-brand-700"
              >
                {item.label}
              </a>
            ))}
            <a
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setOpen(false)}
              className="mt-3 inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-wa px-4 py-3 text-base font-bold text-white shadow-sm shadow-wa/30 transition-colors duration-200 hover:bg-wa-hover"
            >
              <WhatsAppIcon className="h-5 w-5" />
              Pesan via WhatsApp
            </a>
          </nav>
        </div>
      ) : null}
    </header>
  );
}
