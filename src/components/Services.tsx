import { ArrowRight, Check, Flame } from "lucide-react";
import { buildWhatsAppUrl, siteConfig } from "@/config/site";
import { SectionHeading } from "./SectionHeading";
import { WhatsAppIcon } from "./WhatsAppIcon";

export function Services() {
  const { eyebrow, title, subtitle, note, items } = siteConfig.services;

  return (
    <section
      id="layanan"
      className="relative overflow-hidden bg-slate-50 py-16 sm:py-20 lg:py-24"
    >
      {/* Dekorasi latar */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -right-24 top-10 h-72 w-72 rounded-full bg-brand-100/70 blur-3xl" />
        <div className="absolute -left-24 bottom-0 h-72 w-72 rounded-full bg-accent-100/60 blur-3xl" />
      </div>

      <div className="relative mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading eyebrow={eyebrow} title={title} subtitle={subtitle} />

        <div className="mt-12 grid grid-cols-1 items-stretch gap-6 md:grid-cols-3 lg:gap-7">
          {items.map((pkg) => {
            const Icon = pkg.icon;
            const isPopular = Boolean(pkg.isPopular);

            return (
              <article
                key={pkg.id}
                className={`reveal relative flex flex-col rounded-3xl p-6 transition-all duration-300 hover:-translate-y-1.5 sm:p-7 ${
                  isPopular
                    ? "bg-linear-to-b from-brand-600 to-brand-800 text-white shadow-xl shadow-brand-700/30 ring-1 ring-brand-500 md:-my-3 md:py-10"
                    : "border border-slate-200/90 bg-white text-slate-900 shadow-sm hover:border-brand-200 hover:shadow-xl hover:shadow-brand-600/10"
                }`}
              >
                {isPopular ? (
                  <span className="absolute -top-3.5 left-1/2 inline-flex -translate-x-1/2 items-center gap-1.5 rounded-full bg-accent-400 px-4 py-1.5 text-xs font-extrabold uppercase tracking-wide text-accent-900 shadow-lg shadow-accent-500/30 ring-4 ring-slate-50">
                    <Flame className="h-3.5 w-3.5" aria-hidden="true" />
                    {pkg.popularLabel ?? "Paling Laris"}
                  </span>
                ) : null}

                <div className="flex items-center justify-between gap-3">
                  <div
                    className={`flex h-12 w-12 items-center justify-center rounded-2xl ${
                      isPopular
                        ? "bg-white/15 text-white ring-1 ring-white/20"
                        : "bg-brand-50 text-brand-600 ring-1 ring-brand-100"
                    }`}
                  >
                    <Icon className="h-6 w-6" aria-hidden="true" />
                  </div>
                  <span
                    className={`rounded-full px-3 py-1 text-xs font-semibold ${
                      isPopular
                        ? "bg-white/15 text-brand-50"
                        : "bg-slate-100 text-slate-600"
                    }`}
                  >
                    {pkg.estimate}
                  </span>
                </div>

                <h3
                  className={`mt-5 text-xl font-extrabold tracking-tight ${
                    isPopular ? "text-white" : "text-slate-900"
                  }`}
                >
                  {pkg.name}
                </h3>
                <p
                  className={`mt-2 text-sm leading-relaxed ${
                    isPopular ? "text-brand-100" : "text-slate-600"
                  }`}
                >
                  {pkg.description}
                </p>

                <div className="mt-6 flex items-end gap-1.5">
                  <span
                    className={`text-[2.15rem] font-extrabold leading-none tracking-tight ${
                      isPopular ? "text-white" : "text-slate-900"
                    }`}
                  >
                    {pkg.price}
                  </span>
                  <span
                    className={`pb-1 text-sm font-semibold ${
                      isPopular ? "text-brand-200" : "text-slate-500"
                    }`}
                  >
                    {pkg.unit}
                  </span>
                </div>

                <div
                  aria-hidden="true"
                  className={`my-6 h-px w-full ${
                    isPopular ? "bg-white/15" : "bg-slate-200/80"
                  }`}
                />

                <ul className="flex flex-1 flex-col gap-3.5">
                  {pkg.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-2.5 text-sm">
                      <span
                        className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full ${
                          isPopular
                            ? "bg-white/20 text-white"
                            : "bg-brand-50 text-brand-600"
                        }`}
                      >
                        <Check className="h-3.5 w-3.5" strokeWidth={3} aria-hidden="true" />
                      </span>
                      <span className={isPopular ? "text-brand-50" : "text-slate-700"}>
                        {feature}
                      </span>
                    </li>
                  ))}
                </ul>

                <a
                  href={buildWhatsAppUrl(pkg.whatsappMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Pesan paket ${pkg.name} via WhatsApp`}
                  className={`group mt-8 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-2xl px-5 py-3.5 text-sm font-bold transition-all duration-200 hover:-translate-y-0.5 active:translate-y-0 ${
                    isPopular
                      ? "bg-white text-brand-700 shadow-lg shadow-brand-900/20 hover:bg-brand-50"
                      : "bg-slate-900 text-white hover:bg-wa"
                  }`}
                >
                  <WhatsAppIcon className="h-5 w-5" />
                  Pesan Paket Ini
                  <ArrowRight
                    className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </a>
              </article>
            );
          })}
        </div>

        <p className="mt-10 text-center text-sm leading-relaxed text-slate-500 sm:mt-12">
          {note}
        </p>
      </div>
    </section>
  );
}
