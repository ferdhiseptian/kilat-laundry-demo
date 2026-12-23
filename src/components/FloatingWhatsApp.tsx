import { buildWhatsAppUrl, siteConfig } from "@/config/site";
import { WhatsAppIcon } from "./WhatsAppIcon";

export function FloatingWhatsApp() {
  const { hero, business } = siteConfig;

  return (
    <a
      href={buildWhatsAppUrl(hero.whatsappMessage)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Chat dengan ${business.name} via WhatsApp`}
      className="fixed bottom-4 right-4 z-30 inline-flex h-13 w-13 items-center justify-center rounded-full bg-wa text-white shadow-lg shadow-[#0B3331]/20 ring-2 ring-white transition-[background-color,transform] duration-150 ease-out hover:bg-wa-hover active:scale-[0.97] sm:bottom-6 sm:right-6"
    >
      <WhatsAppIcon className="h-6 w-6" />
    </a>
  );
}
