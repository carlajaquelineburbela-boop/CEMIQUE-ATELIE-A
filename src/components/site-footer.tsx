import Link from "next/link";
import { Clock, Instagram, Mail, MapPin, MessageCircle } from "lucide-react";
import { CemiqueLogo } from "@/components/cemique-logo";
import { contact } from "@/data/cemique";
import { languagePath } from "@/i18n/util";

type SiteFooterProps = {
  lang: string;
};

export async function SiteFooter({ lang }: SiteFooterProps) {
  const home = languagePath(lang, "/");

  return (
    <footer id="contato" className="scroll-mt-24 bg-riso-navy text-riso-paper">
      <div className="mx-auto max-w-7xl px-5 pb-20 pt-8 md:px-8 md:pt-10 lg:pb-5">
        <div className="max-w-2xl">
          <h2 className="text-xl font-semibold leading-[1.15] tracking-[-0.02em] text-riso-paper sm:text-2xl">
            Toda conexão começa com um oi.
          </h2>
          <p className="mt-1.5 text-xs leading-relaxed text-riso-paper/65 sm:text-sm">
            Ficou com alguma dúvida ou quer conhecer melhor nossas experiências? Converse com a gente!
          </p>
        </div>

        <div className="mt-6 grid gap-6 md:mt-7 md:grid-cols-2 lg:grid-cols-[1.2fr_1fr_0.8fr_1.1fr] lg:gap-8">
          <div>
            <Link href={home} aria-label="CEMIQUE — Início" className="inline-flex">
              <CemiqueLogo imageClassName="h-10 w-auto" />
            </Link>
            <p className="mt-3 max-w-xs text-[13px] leading-relaxed text-riso-paper/70">
              Pintura, encontro e o que nasce da mistura.
            </p>
            <div aria-hidden="true" className="mt-4 flex gap-1.5">
              <span className="h-1.5 w-7 bg-riso-cyan" />
              <span className="h-1.5 w-7 bg-riso-magenta" />
              <span className="h-1.5 w-7 bg-riso-yellow" />
            </div>
          </div>

          <div>
            <h3 className="text-xs font-medium text-riso-paper/85">A gente está por aqui.</h3>
            <ul className="mt-3 space-y-2 text-xs">
              <li className="flex items-start gap-2">
                <MessageCircle className="mt-0.5 h-3.5 w-3.5 shrink-0 text-riso-cyan" aria-hidden="true" />
                <span>
                  <span className="block text-[10px] text-riso-paper/55">WhatsApp</span>
                  <span className="text-riso-paper/80">{contact.whatsappDisplay}</span>
                </span>
              </li>
              <li className="flex items-start gap-2">
                <Instagram className="mt-0.5 h-3.5 w-3.5 shrink-0 text-riso-magenta" aria-hidden="true" />
                <span>
                  <span className="block text-[10px] text-riso-paper/55">Instagram</span>
                  <span className="text-riso-paper/80">{contact.instagramDisplay}</span>
                </span>
              </li>
              <li className="flex items-start gap-2">
                <Mail className="mt-0.5 h-3.5 w-3.5 shrink-0 text-riso-yellow" aria-hidden="true" />
                <span>
                  <span className="block text-[10px] text-riso-paper/55">E-mail</span>
                  <span className="text-riso-paper/80">{contact.emailDisplay}</span>
                </span>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-medium text-riso-paper/85">Localização</h3>
            <div className="mt-3 flex items-start gap-2 text-xs">
              <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-riso-orange" aria-hidden="true" />
              <p className="text-riso-paper/80">{contact.addressDisplay}</p>
            </div>
          </div>

          <div>
            <h3 className="text-xs font-medium text-riso-paper/85">Horários de funcionamento</h3>
            <ul className="mt-3 space-y-1 text-xs">
              {contact.hoursLines.map((line) => (
                <li key={line} className="flex items-start gap-2">
                  <Clock className="mt-0.5 h-3.5 w-3.5 shrink-0 text-riso-paper/50" aria-hidden="true" />
                  <span className="text-riso-paper/80">{line}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <p className="mt-6 text-[10px] text-riso-paper/55">
          CEMIQUE Ateliê · 2026 · Projeto acadêmico.
        </p>
      </div>
    </footer>
  );
}
