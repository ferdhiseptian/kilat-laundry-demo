import { Clock, MapPin, WashingMachine } from "lucide-react";
import { buildWhatsAppUrl, siteConfig } from "@/config/site";
import { WhatsAppIcon } from "./WhatsAppIcon";

export function Footer() {
  const { business, nav, hero, location } = siteConfig;
  const year = new Date().getFullYear();

  return (
    <footer className="relative overflow-hidden bg-slate-950 text-slate-300">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute -left-24 top-0 h-64 w-64 rounded-full bg-brand-600/20 blur-3xl" />
        <div className="absolute -right-20 bottom-0 h-64 w-64 rounded-full bg-brand-500/10 blur-3xl" />
      </div>

      <div className="relative mx-auto w-full max-w-6xl px-4 pb-24 pt-14 sm:px-6 sm:pb-20 lg:px-8">
        <div className="grid gap-10 md:grid-cols-[1.4fr_0.8fr_1.2fr]">
          {/* Identitas */}
          <div>
            <a
              href="#beranda"
              className="inline-flex items-center gap-2.5"
              aria-label={`${business.name} — kembali ke beranda`}
            >
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-linear-to-br from-brand-500 to-brand-700 text-white shadow-md">
                <WashingMachine className="h-5 w-5" aria-hidden="true" />
              </span>
              <span className="text-lg font-extrabold tracking-tight text-white">
                {business.name}
              </span>
            </a>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-slate-400">
              {business.description}
            </p>
            <a
              href={buildWhatsAppUrl(hero.whatsappMessage)}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex items-center gap-2 rounded-xl bg-wa px-4 py-2.5 text-sm font-bold text-white transition-colors duration-200 hover:bg-wa-hover"
            >
              <WhatsAppIcon className="h-4 w-4" />
              {business.whatsappDisplay}
            </a>
          </div>

          {/* Navigasi */}
          <div>
            <h3 className="text-xs font-extrabold uppercase tracking-[0.14em] text-white">
              Navigasi
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {nav.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="text-slate-400 transition-colors duration-200 hover:text-white"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Kontak */}
          <div>
            <h3 className="text-xs font-extrabold uppercase tracking-[0.14em] text-white">
              Kontak
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-slate-400">
              <li className="flex gap-2.5">
                <MapPin
                  className="mt-0.5 h-4 w-4 shrink-0 text-brand-400"
                  aria-hidden="true"
                />
                <span>{location.address}</span>
              </li>
              <li className="flex gap-2.5">
                <Clock
                  className="mt-0.5 h-4 w-4 shrink-0 text-brand-400"
                  aria-hidden="true"
                />
                <span>Setiap hari • {location.hours[0]?.time}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-2 border-t border-white/10 pt-6 text-center text-xs text-slate-500 sm:flex-row sm:text-left">
          <p>
            &copy; {year} {business.name}. Seluruh hak cipta dilindungi.
          </p>
          <p>
            {business.tagline} &bull; {business.city}
          </p>
        </div>
      </div>
    </footer>
  );
}
