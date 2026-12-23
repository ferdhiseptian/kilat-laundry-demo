import Image from "next/image";
import { ArrowDownRight } from "lucide-react";
import { buildWhatsAppUrl, siteConfig } from "@/config/site";
import { OpenStatusBadge } from "./OpenStatusBadge";
import { WhatsAppIcon } from "./WhatsAppIcon";

export function Hero() {
  const { hero } = siteConfig;
  const waUrl = buildWhatsAppUrl(hero.whatsappMessage);

  return (
    <section
      id="beranda"
      className="scroll-mt-16 border-b border-[#E2E8EE] bg-[#F7F9FB]"
    >
      <div className="mx-auto grid w-full max-w-6xl items-center gap-10 px-4 py-12 sm:px-6 sm:py-16 lg:grid-cols-[1.05fr_0.95fr] lg:gap-12 lg:px-8 lg:py-20">
        <div>
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm">
            <span className="font-medium text-brand-700">{hero.cityLabel}</span>
            <span aria-hidden="true" className="hidden text-[#CBD5E1] sm:inline">
              /
            </span>
            <OpenStatusBadge />
          </div>

          <h1
            id="konten-utama"
            tabIndex={-1}
            className="mt-5 font-display text-4xl font-semibold leading-[1.08] tracking-tight text-[#111827] focus:outline-none sm:text-5xl lg:text-[3.4rem]"
          >
            {hero.headline}
          </h1>

          <p className="mt-5 max-w-[54ch] text-base leading-relaxed text-[#4B5563] sm:text-lg">
            {hero.subheadline}
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
            <a
              href="#kalkulator"
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-lg bg-brand-700 px-6 py-3 text-sm font-semibold text-white transition-[background-color,transform] duration-150 ease-out hover:bg-brand-800 active:scale-[0.97]"
            >
              <span>{hero.primaryCta}</span>
              <ArrowDownRight className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
            </a>
            <a
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-lg border border-[#CBD5E1] bg-white px-6 py-3 text-sm font-semibold text-[#111827] transition-[background-color,border-color,transform] duration-150 ease-out hover:border-brand-300 hover:bg-brand-50 active:scale-[0.97]"
            >
              <WhatsAppIcon className="h-4 w-4 text-wa" />
              <span>{hero.secondaryCta}</span>
            </a>
          </div>

          <p className="mt-8 border-t border-[#E2E8EE] pt-5 text-sm text-[#4B5563]">
            {hero.factLine}
          </p>
        </div>

        <figure className="rounded-2xl border border-[#E2E8EE] bg-white p-2 shadow-sm">
          <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl bg-[#EAF0F2]">
            <Image
              src={hero.image}
              alt={hero.imageAlt}
              fill
              priority
              fetchPriority="high"
              sizes="(min-width: 1024px) 46vw, 100vw"
              className="object-cover"
            />
          </div>
          <figcaption className="px-2 pb-1.5 pt-3 text-xs font-medium text-[#4B5563]">
            {hero.imageCaption}
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
