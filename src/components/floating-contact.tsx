import { MessageCircle } from "lucide-react";
import { whatsappHref } from "@/data/cemique";

export function FloatingContact() {
  const href = whatsappHref();
  return (
    <a
      href={href ?? "#contato"}
      target={href ? "_blank" : undefined}
      rel={href ? "noreferrer" : undefined}
      aria-label={href ? "Falar com o CEMIQUE pelo WhatsApp" : "Ver canais de contato do CEMIQUE"}
      className="floating-contact fixed bottom-4 right-4 z-40 inline-flex items-center gap-2 rounded-full bg-riso-yellow px-4 py-3 text-sm font-medium text-riso-ink shadow-lift transition-colors hover:bg-riso-paper sm:bottom-6 sm:right-6 lg:hidden"
    >
      <MessageCircle className="h-4 w-4" aria-hidden="true" />
      WhatsApp
    </a>
  );
}
