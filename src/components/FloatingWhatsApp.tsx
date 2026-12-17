import { buildWhatsAppUrl, siteConfig } from "@/config/site";
import { WhatsAppIcon } from "./WhatsAppIcon";

export function FloatingWhatsApp() {
  const { hero } = siteConfig;

  return (
    <a
      href={buildWhatsAppUrl(hero.whatsappMessage)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat dengan kami via WhatsApp"
      className="group fixed bottom-5 right-4 z-50 inline-flex items-center rounded-full bg-wa p-3.5 text-white shadow-xl shadow-wa/35 ring-4 ring-white/70 transition-all duration-200 hover:-translate-y-1 hover:bg-wa-hover hover:shadow-2xl hover:shadow-wa/45 active:translate-y-0 sm:bottom-6 sm:right-6"
    >
      <span
        aria-hidden="true"
        className="wa-pulse pointer-events-none absolute inset-0 -z-10 rounded-full bg-wa"
      />
      <WhatsAppIcon className="h-7 w-7" />
      <span className="pointer-events-none hidden max-w-0 overflow-hidden whitespace-nowrap text-sm font-bold opacity-0 transition-all duration-300 group-hover:max-w-[120px] group-hover:pr-2 group-hover:opacity-100 group-focus-visible:max-w-[120px] group-focus-visible:pr-2 group-focus-visible:opacity-100 sm:inline-block">
        Chat Kami
      </span>
    </a>
  );
}
