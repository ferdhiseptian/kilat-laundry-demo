"use client";

import { useState } from "react";
import { Check, Clock, Copy, ExternalLink, MapPin } from "lucide-react";
import { buildWhatsAppUrl, siteConfig } from "@/config/site";
import { OpenStatusBadge } from "./OpenStatusBadge";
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

  const [copied, setCopied] = useState(false);

  const handleCopyAddress = async () => {
    try {
      await navigator.clipboard.writeText(address);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section
      id="lokasi"
      className="bg-[#F7F9FB] py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading eyebrow={eyebrow} title={title} subtitle={subtitle} />

        <div className="mt-10 grid overflow-hidden rounded-2xl border border-[#DCE5EC] bg-white lg:grid-cols-[0.95fr_1.05fr]">
          <div className="flex flex-col justify-between gap-8 p-6 sm:p-8 lg:p-10">
            <div className="space-y-7">
              <div>
                <OpenStatusBadge />
              </div>

              <div className="flex gap-4">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#DCE5EC] bg-[#F7F9FB] text-brand-700">
                  <MapPin className="h-5 w-5" strokeWidth={1.6} aria-hidden="true" />
                </span>
                <div>
                  <h3 className="text-sm font-semibold text-[#111827]">
                    Alamat outlet
                  </h3>
                  <p className="mt-1 text-sm leading-relaxed text-[#374151] sm:text-[15px]">
                    {address}
                  </p>
                  <div className="mt-3 flex flex-wrap items-center gap-3">
                    <a
                      href={googleMapsLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-9 items-center gap-1.5 text-sm font-semibold text-brand-700 transition-colors duration-150 hover:text-brand-800"
                    >
                      <span>Buka di Google Maps</span>
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                    <button
                      type="button"
                      onClick={handleCopyAddress}
                      className="inline-flex min-h-9 items-center gap-1.5 rounded-lg border border-[#CBD5E1] bg-[#F7F9FB] px-3 py-1.5 text-xs font-semibold text-[#111827] transition-[background-color,transform] duration-150 hover:bg-brand-50 active:scale-[0.97]"
                    >
                      {copied ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-brand-700" aria-hidden="true" />
                          <span>Tersalin</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Salin alamat</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              </div>

              <div className="flex gap-4">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#DCE5EC] bg-[#F7F9FB] text-brand-700">
                  <Clock className="h-5 w-5" strokeWidth={1.6} aria-hidden="true" />
                </span>
                <div className="min-w-0 flex-1">
                  <h3 className="text-sm font-semibold text-[#111827]">
                    Jam operasional
                  </h3>
                  <dl className="mt-2 divide-y divide-[#E2E8EE] border-y border-[#E2E8EE]">
                    {hours.map((item) => (
                      <div
                        key={item.day}
                        className="flex items-center justify-between gap-4 py-2.5 text-sm"
                      >
                        <dt className="text-[#4B5563]">{item.day}</dt>
                        <dd className="font-semibold tabular-nums text-[#111827]">
                          {item.time}
                        </dd>
                      </div>
                    ))}
                  </dl>
                </div>
              </div>
            </div>

            <div className="border-t border-[#E2E8EE] pt-6">
              <p className="text-sm leading-relaxed text-[#4B5563]">
                {whatsappNote}
              </p>
              <a
                href={buildWhatsAppUrl(whatsappMessage)}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-lg bg-brand-700 px-5 py-3 text-sm font-semibold text-white transition-[background-color,transform] duration-150 ease-out hover:bg-brand-800 active:scale-[0.97] sm:w-auto"
              >
                <WhatsAppIcon className="h-4 w-4" />
                <span>Cek jangkauan via WhatsApp</span>
              </a>
            </div>
          </div>

          <div className="relative min-h-[320px] border-t border-[#E2E8EE] bg-[#EAF0F2] lg:min-h-[460px] lg:border-l lg:border-t-0">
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
