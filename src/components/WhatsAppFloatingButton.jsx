import { whatsappLink } from "@/lib/whatsapp";
import WhatsAppIcon from "@/components/WhatsAppIcon";

export default function WhatsAppFloatingButton({ copy }) {
  return (
    <a
      href={whatsappLink(copy.whatsapp.defaultMessage)}
      target="_blank"
      rel="noopener noreferrer"
      data-track="floating"
      aria-label={`${copy.whatsapp.floatingLabel} ${copy.whatsapp.newTabHint}`}
      className="fixed bottom-5 right-5 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-whatsapp text-ink shadow-lg transition-transform hover:scale-105 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink focus-visible:ring-4 focus-visible:ring-white sm:bottom-8 sm:right-8"
    >
      <WhatsAppIcon className="h-7 w-7" />
    </a>
  );
}
