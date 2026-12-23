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
    <header className="sticky top-0 z-40 border-b border-[#E2E8EE] bg-[#F7F9FB]/95 backdrop-blur-md">
      <a
        href="#konten-utama"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:bg-brand-700 focus:px-4 focus:py-2.5 focus:text-sm focus:font-semibold focus:text-white"
      >
        Lewati ke konten utama
      </a>

      <div className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <a
          href="#beranda"
          onClick={() => setOpen(false)}
          className="flex shrink-0 items-center gap-2.5 text-[#111827] transition-opacity duration-150 hover:opacity-85"
          aria-label={`${business.name}, kembali ke beranda`}
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-brand-700 text-white">
            <WashingMachine
              className="h-[18px] w-[18px]"
              strokeWidth={1.75}
              aria-hidden="true"
            />
          </span>
          <span className="font-display text-lg font-bold tracking-tight">
            {business.name}
          </span>
        </a>

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Utama">
          {nav.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="rounded-lg px-3 py-2 text-sm font-medium text-[#374151] transition-colors duration-150 hover:bg-brand-50 hover:text-brand-800"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex shrink-0 items-center gap-2">
          <a
            href="#kalkulator"
            className="hidden min-h-10 items-center gap-2 rounded-lg bg-brand-700 px-4 py-2 text-sm font-semibold text-white transition-[background-color,transform] duration-150 ease-out hover:bg-brand-800 active:scale-[0.97] sm:inline-flex"
          >
            <span>Jemput Cucian</span>
          </a>

          <button
            type="button"
            onClick={() => setOpen((value) => !value)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Tutup menu navigasi" : "Buka menu navigasi"}
            className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-[#D4DDE6] bg-white text-[#111827] transition-[background-color,transform] duration-150 hover:bg-brand-50 active:scale-[0.97] lg:hidden"
          >
            {open ? (
              <X className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {open ? (
        <div
          id="mobile-menu"
          className="menu-enter border-t border-[#E2E8EE] bg-white lg:hidden"
        >
          <nav
            aria-label="Navigasi mobile"
            className="mx-auto flex w-full max-w-6xl flex-col gap-1 px-4 py-3 sm:px-6"
          >
            {nav.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="flex min-h-11 items-center rounded-lg px-3 py-2.5 text-base font-medium text-[#1F2937] transition-colors duration-150 hover:bg-brand-50 hover:text-brand-800"
              >
                {item.label}
              </a>
            ))}
            <a
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setOpen(false)}
              className="mt-2 inline-flex min-h-12 items-center justify-center gap-2 rounded-lg bg-brand-700 px-4 py-3 text-base font-semibold text-white transition-[background-color,transform] duration-150 hover:bg-brand-800 active:scale-[0.97]"
            >
              <WhatsAppIcon className="h-5 w-5" />
              <span>Chat WhatsApp</span>
            </a>
          </nav>
        </div>
      ) : null}
    </header>
  );
}
