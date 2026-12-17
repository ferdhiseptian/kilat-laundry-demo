import { Clock, ExternalLink, MapPin } from "lucide-react";
import { buildWhatsAppUrl, siteConfig } from "@/config/site";
import { SectionHeading } from "./SectionHeading";
import { WhatsAppIcon } from "./WhatsAppIcon";

export function Location() {
  const {
    eyebrow,
    title,
    subtitle,
    address,
    hours,
    whatsappNote,
    whatsappMessage,
    googleMapsLink,
    embedUrl,
  } = siteConfig.location;

  return (
    <section id="lokasi" className="bg-white py-16 sm:py-20 lg:py-24">
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading eyebrow={eyebrow} title={title} subtitle={subtitle} />

        <div className="reveal mt-10 grid overflow-hidden rounded-3xl border border-slate-200/90 bg-white shadow-xl shadow-slate-900/5 sm:mt-12 lg:grid-cols-[0.95fr_1.05fr]">
          {/* Info kontak & jam buka */}
          <div className="flex flex-col justify-between gap-8 p-6 sm:p-8 lg:p-10">
            <div className="space-y-7">
              <div className="flex gap-4">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-brand-50 text-brand-600 ring-1 ring-brand-100">
                  <MapPin className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <h3 className="text-xs font-extrabold uppercase tracking-[0.14em] text-slate-400">
                    Alamat Outlet
                  </h3>
                  <p className="mt-1.5 text-base font-semibold leading-relaxed text-slate-800">
                    {address}
                  </p>
                  <a
                    href={googleMapsLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-2.5 inline-flex items-center gap-1.5 text-sm font-bold text-brand-600 transition-colors duration-200 hover:text-brand-700"
                  >
                    Buka di Google Maps
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>

              <div className="flex gap-4">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-brand-50 text-brand-600 ring-1 ring-brand-100">
                  <Clock className="h-5 w-5" aria-hidden="true" />
                </span>
                <div className="min-w-0 flex-1">
                  <h3 className="text-xs font-extrabold uppercase tracking-[0.14em] text-slate-400">
                    Jam Buka
                  </h3>
                  <dl className="mt-2 divide-y divide-slate-100 rounded-2xl bg-slate-50 px-4">
                    {hours.map((item) => (
                      <div
                        key={item.day}
                        className="flex items-center justify-between gap-4 py-2.5 text-sm"
                      >
                        <dt className="font-semibold text-slate-700">{item.day}</dt>
                        <dd className="font-bold text-slate-900">{item.time}</dd>
                      </div>
                    ))}
                  </dl>
                </div>
              </div>
            </div>

            <div>
              <p className="text-sm leading-relaxed text-slate-600">{whatsappNote}</p>
              <a
                href={buildWhatsAppUrl(whatsappMessage)}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-2xl bg-wa px-5 py-3.5 text-sm font-bold text-white shadow-md shadow-wa/25 transition-all duration-200 hover:-translate-y-0.5 hover:bg-wa-hover active:translate-y-0 sm:w-auto"
              >
                <WhatsAppIcon className="h-5 w-5" />
                Tanya Lokasi via WhatsApp
              </a>
            </div>
          </div>

          {/* Peta Google Maps */}
          <div className="relative min-h-[320px] border-t border-slate-200 bg-slate-100 lg:min-h-[480px] lg:border-l lg:border-t-0">
            <iframe
              src={embedUrl}
              title={`Peta lokasi ${siteConfig.business.name}`}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
              className="absolute inset-0 h-full w-full border-0"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
