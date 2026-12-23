import { getTranslations } from "next-intl/server";
import { IconWhatsApp } from "@/components/ui/Icons";
import { whatsappUrl } from "@/lib/whatsapp";

export async function WhatsAppButton() {
  const t = await getTranslations("WhatsApp");
  return (
    <a
      href={whatsappUrl(t("defaultMessage"))}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={t("label")}
      className="on-dark bg-whatsapp fixed right-4 bottom-4 z-40 grid size-[60px] place-items-center rounded-full text-white shadow-[0_8px_24px_rgba(0,0,0,.45)] transition-transform hover:scale-105 md:right-6 md:bottom-6"
    >
      <IconWhatsApp className="size-8" />
    </a>
  );
}
