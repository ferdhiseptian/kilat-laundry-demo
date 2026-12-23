import { Clock, MapPin, WashingMachine } from "lucide-react";
import { buildWhatsAppUrl, siteConfig } from "@/config/site";
import { WhatsAppIcon } from "./WhatsAppIcon";

export function Footer() {
  const { business, nav, hero, location } = siteConfig;

  return (
    <footer className="border-t border-[#114A46] bg-[#0B3331] text-[#D1E7E4]">
      <div className="mx-auto w-full max-w-6xl px-4 pb-24 pt-14 sm:px-6 sm:pb-20 lg:px-8">
        <div className="grid gap-10 md:grid-cols-[1.4fr_0.8fr_1.2fr]">
          <div>
            <a
              href="#beranda"
              className="inline-flex items-center gap-2.5 text-white"
              aria-label={`${business.name}, kembali ke beranda`}
            >
              <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#114A46] text-brand-300 ring-1 ring-white/10">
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
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#A7CFC9]">
              {business.description}
            </p>
            <a
              href={buildWhatsAppUrl(hero.whatsappMessage)}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex min-h-10 items-center gap-2 rounded-lg bg-wa px-4 py-2 text-sm font-semibold text-white transition-[background-color,transform] duration-150 hover:bg-wa-hover active:scale-[0.97]"
            >
              <WhatsAppIcon className="h-4 w-4" />
              <span className="tabular-nums">{business.whatsappDisplay}</span>
            </a>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-white">Navigasi</h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {nav.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="text-[#A7CFC9] transition-colors duration-150 hover:text-white"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-white">Kontak</h3>
            <ul className="mt-4 space-y-3 text-sm text-[#A7CFC9]">
              <li className="flex gap-2.5">
                <MapPin
                  className="mt-0.5 h-4 w-4 shrink-0 text-brand-300"
                  strokeWidth={1.75}
                  aria-hidden="true"
                />
                <span>{location.address}</span>
              </li>
              <li className="flex gap-2.5">
                <Clock
                  className="mt-0.5 h-4 w-4 shrink-0 text-brand-300"
                  strokeWidth={1.75}
                  aria-hidden="true"
                />
                <span className="tabular-nums">
                  Senin - Jumat · {location.hours[0]?.time}
                </span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-2 border-t border-white/10 pt-6 text-center text-xs text-[#7FAEA7] sm:flex-row sm:text-left">
          <p>
            &copy; 2026 {business.name}. Seluruh hak cipta dilindungi.
          </p>
          <p>
            {business.tagline} · {business.city}
          </p>
        </div>
      </div>
    </footer>
  );
}
