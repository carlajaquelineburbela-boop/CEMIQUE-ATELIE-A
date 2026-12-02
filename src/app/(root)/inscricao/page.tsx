import { Check, MessageCircle, ShieldCheck } from "lucide-react";
import { Cta } from "@/components/cta";
import { PageHero } from "@/components/page-hero";
import { InscricaoFormFromQuery } from "@/components/inscricao-form-from-query";
import { Eyebrow } from "@/components/riso-graphics";
import { contact, whatsappHref } from "@/data/cemique";
import { fallbackLng } from "@/i18n/util";
import { getT } from "@/i18n/server";
import { buildPageMetadata } from "@/seo/metadata";

export async function generateMetadata() {
  const t = await getT(fallbackLng);
  return buildPageMetadata({
    routeId: "inscricao",
    lang: fallbackLng,
    defaults: { title: t("seo.inscricao.title"), description: t("seo.inscricao.description") },
    file: "src/app/(root)/inscricao/page.tsx",
  });
}

export default async function InscricaoPage() {
  const whatsapp = whatsappHref();

  return (
    <>
      <PageHero
        eyebrow="Inscrição"
        title={<>Faça sua pré-inscrição.</>}
        intro={
          <p>
            Escolha a atividade e a modalidade, preencha seus dados e veja como confirmar sua
            participação com o ateliê.
          </p>
        }
        tone="green"
        surface="solid"
        aside={
          <div className="mx-auto w-full max-w-sm rounded-3xl border border-riso-ink/15 bg-riso-paper p-6 shadow-soft">
            <p className="text-xs font-medium text-riso-ink/70">Informações rápidas</p>
            <ul className="mt-3 space-y-3 text-sm leading-relaxed text-riso-ink/80">
              <li className="flex items-start gap-2">
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-riso-green" aria-hidden="true" />
                Materiais inclusos nas atividades.
              </li>
              <li className="flex items-start gap-2">
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-riso-green" aria-hidden="true" />
                Não é preciso ter experiência.
              </li>
              <li className="flex items-start gap-2">
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-riso-green" aria-hidden="true" />
                A vaga é confirmada pelo ateliê.
              </li>
            </ul>
          </div>
        }
      />

      <section className="bg-riso-paper py-12 text-riso-ink md:py-16">
        <div className="mx-auto grid max-w-7xl gap-8 px-5 md:px-8 lg:grid-cols-[1.35fr_0.65fr] lg:items-start">
          <div id="formulario" className="scroll-mt-28 rounded-3xl border border-riso-ink/15 bg-riso-paper p-5 shadow-soft sm:p-7">
            <div className="border-b border-riso-ink/15 pb-5">
              <Eyebrow tone="magenta">Formulário de inscrição</Eyebrow>
              <h2 className="mt-2 text-2xl font-bold leading-tight tracking-[-0.02em] sm:text-3xl">
                Preencha seus dados.
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-riso-ink/75">
                Escolha a atividade e a modalidade; o resto é rápido.
              </p>
            </div>
            <div className="mt-5">
              <InscricaoFormFromQuery />
            </div>
          </div>

          <aside className="space-y-4">
            <div className="rounded-3xl border border-riso-ink/15 bg-riso-paper p-5 shadow-lift">
              <Eyebrow tone="cyan">Como confirmar</Eyebrow>
              <ol className="mt-3 space-y-3 text-sm leading-relaxed text-riso-ink/80">
                <li className="flex gap-3">
                  <span className="font-medium text-riso-ink/70">01</span>
                  Preencha o formulário e confira o resumo da atividade.
                </li>
                <li className="flex gap-3">
                  <span className="font-medium text-riso-ink/70">02</span>
                  Envie o resumo pelo WhatsApp ou fale pelos canais no rodapé.
                </li>
                <li className="flex gap-3">
                  <span className="font-medium text-riso-ink/70">03</span>
                  O ateliê confirma a vaga, o valor e as condições.
                </li>
              </ol>
              <div className="mt-5 border-t border-riso-ink/15 pt-4">
                <p className="text-xs leading-relaxed text-riso-ink/70">
                  WhatsApp do ateliê: <strong className="font-medium">{contact.whatsappDisplay}</strong>.
                  Consulte também os canais no rodapé.
                </p>
                <Cta
                  href={whatsapp ?? "#contato"}
                  variant="ghost"
                  size="sm"
                  className="mt-3 w-full"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  Falar com o ateliê
                </Cta>
              </div>
            </div>

            <div className="rounded-3xl bg-riso-yellow riso-texture p-5 text-riso-ink">
              <div className="flex items-center gap-2">
                <ShieldCheck className="h-4 w-4" aria-hidden="true" />
                <p className="text-sm font-medium">Sem cobrança online</p>
              </div>
              <p className="mt-2 text-xs leading-relaxed text-riso-ink/85">
                Este site não processa pagamentos nem reserva vaga automaticamente. A inscrição é
                confirmada diretamente com o CEMIQUE.
              </p>
            </div>

          </aside>
        </div>
      </section>

      <section className="border-t border-riso-ink/20 bg-riso-cyan riso-texture text-riso-ink">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-6 px-5 py-12 md:flex-row md:items-center md:px-8 md:py-16">
          <div>
            <Eyebrow tone="navy">Antes de enviar</Eyebrow>
            <h2 className="mt-3 text-[clamp(1.7rem,3.6vw,2.5rem)] font-bold leading-[1.12] tracking-[-0.02em]">
              Ainda com dúvidas?
            </h2>
            <p className="mt-3 max-w-xl text-[15px] leading-relaxed text-riso-ink/85">
              Veja as perguntas frequentes ou fale com o ateliê. A inscrição só é confirmada
              depois desse contato.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Cta href="/#faq" variant="navy" size="md">
              Ver perguntas frequentes
            </Cta>
            <Cta href={whatsapp ?? "#contato"} variant="ghost" size="md">
              Falar no WhatsApp
            </Cta>
          </div>
        </div>
      </section>
    </>
  );
}
