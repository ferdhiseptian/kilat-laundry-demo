import { ArrowRight, Sparkles, Star } from "lucide-react";
import { buildWhatsAppUrl, siteConfig } from "@/config/site";
import { HeroVisual } from "./HeroVisual";
import { WhatsAppIcon } from "./WhatsAppIcon";

const avatarStyles = [
  "bg-brand-600 text-white",
  "bg-accent-400 text-accent-900",
  "bg-slate-800 text-white",
];

export function Hero() {
  const { hero, testimonials } = siteConfig;
  const waUrl = buildWhatsAppUrl(hero.whatsappMessage);

  return (
    <section
      id="beranda"
      className="relative overflow-hidden bg-linear-to-b from-brand-50 via-white to-white"
    >
      {/* Dekorasi latar */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -left-24 -top-24 h-72 w-72 rounded-full bg-brand-200/55 blur-3xl" />
        <div className="absolute -right-20 top-36 h-80 w-80 rounded-full bg-accent-200/40 blur-3xl" />
        <div className="absolute inset-x-0 top-0 h-full bg-[radial-gradient(ellipse_at_top,rgba(49,136,247,0.09),transparent_62%)]" />
      </div>

      <div className="relative mx-auto grid w-full max-w-6xl items-center gap-12 px-4 pb-12 pt-10 sm:px-6 sm:pb-14 sm:pt-14 lg:grid-cols-[1.05fr_0.95fr] lg:gap-10 lg:px-8 lg:pb-16 lg:pt-20">
        {/* Teks utama */}
        <div className="text-center lg:text-left">
          <p className="inline-flex max-w-full items-center gap-2 rounded-full border border-brand-200/70 bg-white/80 px-3.5 py-1.5 text-left text-xs font-bold text-brand-700 shadow-sm backdrop-blur sm:text-sm">
            <Sparkles className="h-4 w-4 shrink-0 text-accent-500" aria-hidden="true" />
            <span>{hero.badge}</span>
          </p>

          <h1 className="mt-5 text-4xl font-extrabold leading-[1.12] tracking-tight text-slate-900 sm:text-5xl lg:text-[3.4rem] lg:leading-[1.08]">
            {hero.headline}{" "}
            <span className="relative inline-block">
              <span className="bg-linear-to-r from-brand-600 via-brand-500 to-brand-700 bg-clip-text text-transparent">
                {hero.headlineAccent}
              </span>
              <svg
                className="absolute -bottom-2 left-0 h-2.5 w-full text-accent-400"
                viewBox="0 0 200 12"
                fill="none"
                preserveAspectRatio="none"
                aria-hidden="true"
              >
                <path
                  d="M2 9C40 3 85 2 125 5C155 7 180 8 198 4"
                  stroke="currentColor"
                  strokeWidth="4"
                  strokeLinecap="round"
                />
              </svg>
            </span>
          </h1>

          <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg lg:mx-0">
            {hero.subheadline}
          </p>

          {/* Tombol aksi */}
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center lg:justify-start">
            <a
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex min-h-[52px] items-center justify-center gap-2.5 rounded-2xl bg-wa px-6 py-3.5 text-base font-bold text-white shadow-lg shadow-wa/25 transition-all duration-200 hover:-translate-y-0.5 hover:bg-wa-hover hover:shadow-xl hover:shadow-wa/30 active:translate-y-0"
            >
              <WhatsAppIcon className="h-5 w-5" />
              {hero.primaryCta}
              <ArrowRight
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </a>
            <a
              href="#layanan"
              className="inline-flex min-h-[52px] items-center justify-center gap-2 rounded-2xl border border-slate-200 bg-white px-6 py-3.5 text-base font-bold text-slate-800 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-brand-300 hover:bg-brand-50 hover:text-brand-700 hover:shadow-md active:translate-y-0"
            >
              {hero.secondaryCta}
            </a>
          </div>

          {/* Bukti sosial */}
          <div className="mt-8 flex flex-col items-center gap-3 sm:flex-row sm:justify-center lg:justify-start">
            <div className="flex -space-x-2.5" aria-hidden="true">
              {testimonials.items.map((item, index) => (
                <span
                  key={item.name}
                  className={`flex h-10 w-10 items-center justify-center rounded-full text-xs font-extrabold ring-2 ring-white ${
                    avatarStyles[index % avatarStyles.length]
                  }`}
                >
                  {item.initials}
                </span>
              ))}
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-slate-900 text-[10px] font-extrabold text-white ring-2 ring-white">
                500+
              </span>
            </div>
            <div className="text-center sm:text-left">
              <div className="flex items-center justify-center gap-1.5 sm:justify-start">
                <span className="flex items-center gap-0.5 text-accent-400" aria-hidden="true">
                  {Array.from({ length: 5 }).map((_, index) => (
                    <Star key={index} className="h-4 w-4 fill-current" />
                  ))}
                </span>
                <span className="text-sm font-extrabold text-slate-900">
                  {hero.ratingValue}
                </span>
              </div>
              <p className="mt-0.5 text-sm text-slate-600">{hero.trustText}</p>
            </div>
          </div>
        </div>

        {/* Visual utama */}
        <div className="relative mx-auto w-full max-w-sm sm:max-w-md lg:max-w-none">
          <HeroVisual />
        </div>
      </div>

      {/* Strip statistik singkat */}
      <div className="relative mx-auto w-full max-w-6xl px-4 pb-12 sm:px-6 lg:px-8 lg:pb-16">
        <div className="grid grid-cols-1 divide-y divide-slate-200/80 rounded-3xl border border-slate-200/80 bg-white/90 p-2 shadow-sm backdrop-blur sm:grid-cols-3 sm:divide-x sm:divide-y-0">
          {hero.quickStats.map((stat) => (
            <div
              key={stat.label}
              className="flex flex-col items-center justify-center px-4 py-4 text-center sm:py-5"
            >
              <span className="text-2xl font-extrabold tracking-tight text-brand-700">
                {stat.value}
              </span>
              <span className="mt-1 text-sm text-slate-600">{stat.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
