import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Check, Heart, Paintbrush, Plus, Users } from "lucide-react";
import { Cta } from "@/components/cta";
import { CmykCircles, Eyebrow } from "@/components/riso-graphics";
import { JsonLd } from "@/components/seo/json-ld";
import { activities, faqs, whatsappHref } from "@/data/cemique";
import { getT } from "@/i18n/server";
import { languagePath } from "@/i18n/util";
import { organizationJsonLd, websiteJsonLd } from "@/seo/jsonld";
import { buildPageMetadata } from "@/seo/metadata";
export async function homeMetadata(lang: string, file: string) {
  const t = await getT(lang);
  return buildPageMetadata({
    routeId: "home",
    lang,
    defaults: {
      title: t("seo.home.title"),
      description: t("seo.home.description")
    },
    file
  });
}
const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((faq) => ({
    "@type": "Question",
    name: faq.question,
    acceptedAnswer: { "@type": "Answer", text: faq.answer },
  })),
};

const highlight = activities.filter(activity => activity.highlight).slice(0, 3);
const experienceCards = [{
  key: "oficinas",
  label: "Oficinas de pintura",
  description: "Experimente diferentes técnicas de pintura, desenvolva sua criatividade e compartilhe momentos com outras pessoas, independentemente da sua experiência artística.",
  image: "/images/oficina-pintura.webp",
  alt: "Adultos pintando ao redor de uma mesa comprida no ateliê",
  href: "/experiencias#oficinas",
  accent: "bg-riso-cyan"
}, {
  key: "eventos",
  label: "Eventos mensais",
  description: "Encontros temáticos mensais que proporcionam novas experiências artísticas e oportunidades de criar conexões.",
  image: "/images/evento-especial.webp",
  alt: "Grupo de pessoas pintando junto em um evento noturno no ateliê",
  href: "/experiencias#eventos",
  accent: "bg-riso-magenta"
}, {
  key: "salas",
  label: "Aluguel de salas",
  description: "Reserve um espaço do CEMIQUE para desenvolver projetos artísticos ou compartilhar experiências em grupo.",
  image: "/images/aluguel-salas.webp",
  alt: "Sala do ateliê preparada com mesas, telas e materiais para um grupo",
  href: "/experiencias#salas",
  accent: "bg-riso-orange"
}];

const howItWorks = [{
  number: "01",
  title: "Escolha sua experiência",
  description: "Oficina, evento mensal ou aluguel de sala.",
  tone: "bg-riso-yellow"
}, {
  number: "02",
  title: "Faça sua inscrição",
  description: "Pelo site ou pelo WhatsApp.",
  tone: "bg-riso-magenta"
}, {
  number: "03",
  title: "Chegue, respire e pinte",
  description: "Aproveite a experiência no CEMIQUE.",
  tone: "bg-riso-paper"
}];
export async function HomeContent({
  lang
}: {
  lang: string;
}) {
  const programacao = languagePath(lang, "/programacao");
  const experiencias = languagePath(lang, "/experiencias");
  const inscricao = languagePath(lang, "/inscricao");
  const sobre = languagePath(lang, "/sobre");
  const espaco = languagePath(lang, "/espaco");
  const whatsapp = whatsappHref();
  return <>
      <JsonLd data={[websiteJsonLd(lang), organizationJsonLd(lang), faqJsonLd]} />

      {/* HERO */}
      <section className="relative overflow-hidden bg-riso-paper text-riso-ink">
        <div className="relative mx-auto grid max-w-7xl gap-12 px-5 pb-16 pt-10 md:px-8 md:pb-24 md:pt-16 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
          <div>
            <span className="inline-flex items-center rounded-full bg-riso-yellow px-3.5 py-1.5 text-xs font-medium text-riso-ink">
              CEMIQUE · Ateliê de pintura
            </span>

            <h1 className="mt-6 max-w-2xl text-[clamp(2.35rem,5.2vw,4rem)] font-bold leading-[1.06] tracking-[-0.025em]">
              Pintura, encontro e o que nasce da mistura.
            </h1>

            <p className="mt-5 max-w-xl text-[15px] leading-relaxed text-riso-ink/75 md:text-base">
              Um espaço para experimentar a pintura, conhecer novas pessoas e criar sem a pressão de
              acertar. Aqui, a arte é o ponto de partida para novas conexões.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Cta href={programacao} variant="navy" size="lg" icon>
                Ver programação
              </Cta>
              <Cta href={whatsapp ?? "#contato"} variant="ghost" size="lg">
                Falar no WhatsApp
              </Cta>
            </div>

            <ul className="mt-8 flex flex-wrap gap-x-5 gap-y-2 text-sm text-riso-ink/75">
              <li className="flex items-center gap-2">
                <span aria-hidden="true" className="h-3 w-3 shrink-0 rounded-full bg-riso-cyan" />
                Materiais inclusos.
              </li>
              <li className="flex items-center gap-2">
                <span aria-hidden="true" className="h-3 w-3 shrink-0 bg-riso-magenta" />
                Não precisa saber pintar.
              </li>
              <li className="flex items-center gap-2">
                <span aria-hidden="true" className="h-3 w-3 shrink-0 rotate-45 bg-riso-yellow" />
                Liberdade para criar.
              </li>
            </ul>
          </div>

          <div className="relative mx-auto w-full max-w-[560px] lg:max-w-none">
            <div aria-hidden="true" className="absolute -left-3 -top-3 h-full w-full rounded-[3rem_1.5rem_3rem_1.5rem] bg-riso-cyan riso-texture" />
            <div className="relative overflow-hidden rounded-[3rem_1.5rem_3rem_1.5rem] border border-riso-ink/15 bg-riso-paper shadow-soft">
              <div className="relative aspect-[16/10]">
                <Image src="/images/hero-atelie.webp" alt="Mesa do ateliê com tubos de tinta, pincéis, papéis e flores em luz natural" width={1600} height={900} priority sizes="(max-width: 1024px) 92vw, 46vw" className="h-full w-full object-cover" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* MANIFESTO */}
      <section className="border-y border-riso-ink/20 bg-riso-yellow riso-texture text-riso-ink">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 py-16 md:px-8 md:py-24 lg:grid-cols-[1.15fr_0.85fr] lg:items-center">
          <div>
            <Eyebrow tone="magenta">A proposta do ateliê</Eyebrow>
            <h2 className="mt-4 max-w-2xl text-[clamp(1.9rem,4vw,2.9rem)] font-bold leading-[1.12] tracking-[-0.02em]">
              A tinta mistura. As pessoas também.
            </h2>
            <div className="mt-5 max-w-2xl text-[15px] leading-relaxed text-riso-ink/85">
              <p>
                O CEMIQUE nasceu da ideia de que criar junto transforma a experiência. Aqui, a pintura
                é uma forma de expressão e também de encontro, proporcionando momentos de
                experimentação, convivência e construção de vínculos.
              </p>
            </div>
            <Link href={sobre} className="mt-6 inline-flex items-center gap-1.5 text-sm font-medium text-riso-ink underline decoration-riso-ink/35 underline-offset-4 transition-colors hover:decoration-riso-ink">
              Conhecer o CEMIQUE
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="flex justify-center">
            <div className="w-full max-w-[360px] rounded-[2.5rem] border border-riso-ink/15 bg-riso-paper p-6 shadow-soft">
              <CmykCircles />
              <p className="mt-4 text-center text-xs leading-relaxed text-riso-ink/75">
                Ciano, magenta e amarelo: misturados, criam novas cores.
              </p>
            </div>
          </div>
        </div>

        <div className="mx-auto grid max-w-7xl gap-6 px-5 pb-14 md:grid-cols-3 md:px-8 md:pb-20">
          {[{
          icon: Paintbrush,
          title: "Expressão",
          text: "Use a pintura para dizer o que quiser, sem certo ou errado."
        }, {
          icon: Heart,
          title: "Acolhimento",
          text: "Chegue sem experiência e seja recebido com calma."
        }, {
          icon: Users,
          title: "Vínculo",
          text: "Pinte com outras pessoas e conheça gente nova."
        }].map(pillar => <div key={pillar.title} className="flex items-start gap-3">
              <pillar.icon className="mt-0.5 h-5 w-5 shrink-0 text-riso-ink/70" aria-hidden="true" />
              <div>
                <h3 className="text-sm font-medium">{pillar.title}</h3>
                <p className="mt-1 text-sm leading-relaxed text-riso-ink/80">{pillar.text}</p>
              </div>
            </div>)}
        </div>
      </section>

      {/* EXPERIÊNCIAS */}
      <section className="bg-riso-paper py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
            <div>
              <Eyebrow tone="cyan">Experiências</Eyebrow>
              <h2 className="mt-4 max-w-2xl text-[clamp(1.9rem,4vw,2.9rem)] font-bold leading-[1.12] tracking-[-0.02em]">
                Escolha como participar.
              </h2>
            </div>
            <Link href={experiencias} className="inline-flex items-center gap-1.5 self-start text-sm font-medium text-riso-ink/75 transition-colors hover:text-riso-ink md:self-auto">
              Ver todas as experiências
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-9 grid gap-5 md:grid-cols-3">
            {experienceCards.map(card => <Link key={card.key} href={card.href} className="group flex flex-col overflow-hidden rounded-3xl border border-riso-ink/15 bg-riso-paper shadow-lift transition-all duration-300 hover:-translate-y-0.5 hover:shadow-soft">
                <div className="relative aspect-[16/10] overflow-hidden">
                  <Image src={card.image} alt={card.alt} width={1200} height={750} sizes="(max-width: 768px) 92vw, 30vw" className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.02]" />
                </div>
                <div className="flex flex-1 flex-col p-5 sm:p-6">
                  <span aria-hidden="true" className={`h-1.5 w-9 rounded-full ${card.accent}`} />
                  <h3 className="mt-3 text-xl font-bold leading-snug">{card.label}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-riso-ink/75">{card.description}</p>
                  <div className="mt-auto pt-5">
                    <span className="inline-flex w-fit items-center gap-1.5 rounded-full border border-riso-ink/20 px-3.5 py-2 text-sm font-medium text-riso-ink transition-colors group-hover:bg-riso-ink group-hover:text-riso-paper">
                      Saber mais
                      <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
                    </span>
                  </div>
                </div>
              </Link>)}
          </div>
        </div>
      </section>

      {/* COMO FUNCIONA */}
      <section className="bg-riso-cyan riso-texture py-12 text-riso-ink md:py-16">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <h2 className="max-w-xl text-[clamp(1.7rem,3.4vw,2.4rem)] font-bold leading-[1.12] tracking-[-0.02em]">
              Como funciona o ateliê
            </h2>
            <div aria-hidden="true" className="hidden items-center gap-2 sm:flex">
              <span className="h-2.5 w-2.5 rounded-full border-2 border-riso-ink/50" />
              <span className="h-2.5 w-9 rounded-full bg-riso-magenta" />
              <span className="h-2.5 w-2.5 rounded-full bg-riso-yellow" />
            </div>
          </div>

          <ol className="mt-8 grid gap-7 md:grid-cols-3 md:gap-6">
            {howItWorks.map(step => <li key={step.number} className="border-t-2 border-riso-ink/25 pt-5">
                <span className="relative inline-flex">
                  <span aria-hidden="true" className="absolute -left-1.5 -top-1.5 h-10 w-10 rounded-full bg-riso-navy" />
                  <span className={`relative flex h-10 w-10 items-center justify-center rounded-full border border-riso-ink/15 text-sm font-medium text-riso-ink ${step.tone}`}>
                    {step.number}
                  </span>
                </span>
                <h3 className="mt-4 text-lg font-medium leading-snug">{step.title}</h3>
                <p className="mt-2 max-w-xs text-sm leading-relaxed text-riso-ink/90">{step.description}</p>
              </li>)}
          </ol>

          <div className="mt-8 flex sm:justify-end">
            <Cta href={inscricao} variant="navy" size="md">
              Fazer minha inscrição
            </Cta>
          </div>
        </div>
      </section>

      {/* PROGRAMAÇÃO */}
      <section className="bg-riso-paper py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
            <div>
              <Eyebrow tone="orange">Agenda</Eyebrow>
              <h2 className="mt-4 max-w-2xl text-[clamp(1.9rem,4vw,2.9rem)] font-bold leading-[1.12] tracking-[-0.02em]">
                A agenda está pegando forma.
              </h2>
            </div>
            <Cta href={programacao} variant="navy" size="md">
              Ver programação completa
            </Cta>
          </div>

          <div className="mt-8 divide-y divide-riso-ink/15 border-y border-riso-ink/15">
            {highlight.map(activity => <Link key={activity.slug} href={`${programacao}#${activity.slug}`} className="group grid gap-3 py-5 transition-colors hover:text-riso-ink sm:grid-cols-[135px_1fr_auto] sm:items-center sm:gap-6">
                <div className={`inline-flex w-fit flex-col rounded-xl px-3 py-2 text-riso-ink ${activity.kind === "oficina" ? "bg-riso-cyan" : "bg-riso-magenta"}`}>
                  <p className="text-sm font-medium">{activity.dateLabel}</p>
                  <p className="mt-0.5 text-xs text-riso-ink/80">
                    {activity.time} · {activity.duration}
                  </p>
                </div>
                <div>
                  <div className="flex flex-wrap items-center gap-2 text-xs text-riso-ink/70">
                    <span>{activity.kind === "oficina" ? "Oficina" : "Evento mensal"}</span>
                    <span aria-hidden="true">·</span>
                    <span>{activity.theme ?? activity.technique}</span>
                  </div>
                  <h3 className="mt-1 text-lg font-medium leading-snug transition-colors group-hover:text-riso-magenta-deep">
                    {activity.title}
                  </h3>
                  <p className="mt-1 text-sm text-riso-ink/70">
                    {activity.priceLabel} · {activity.seats.total - activity.seats.taken} vagas
                  </p>
                </div>
                <span className="hidden h-9 w-9 items-center justify-center rounded-full border border-riso-ink/20 text-riso-ink/70 transition-colors group-hover:border-riso-ink group-hover:bg-riso-ink group-hover:text-riso-paper sm:flex">
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </span>
              </Link>)}
          </div>
        </div>
      </section>

      {/* ESPAÇO */}
      <section className="border-y border-riso-ink/20 bg-riso-orange riso-texture py-16 text-riso-ink md:py-24">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 md:px-8 lg:grid-cols-[1fr_1fr] lg:items-center">
          <div className="relative mx-auto w-full max-w-lg lg:order-1 lg:max-w-none">
            <div className="overflow-hidden rounded-[2.5rem_1rem_2.5rem_1rem] border border-riso-ink/15 bg-riso-paper p-2">
              <div className="relative aspect-[4/3] overflow-hidden rounded-[2rem_0.75rem_2rem_0.75rem]">
                <Image src="/images/espaco-mesas.webp" alt="Mesas grandes de madeira no salão do ateliê, com cavaletes e trabalhos apoiados" width={1200} height={900} sizes="(max-width: 1024px) 92vw, 45vw" className="h-full w-full object-cover" />
              </div>
            </div>
            <div className="absolute -bottom-6 right-4 w-40 overflow-hidden rounded-2xl border-4 border-riso-paper bg-riso-paper sm:w-48">
              <div className="relative aspect-square">
                <Image src="/images/espaco-convivencia.webp" alt="Canto de convivência do ateliê com poltronas, plantas e trabalhos na parede" width={800} height={800} sizes="200px" className="h-full w-full object-cover" />
              </div>
            </div>
          </div>

          <div className="order-2">
            <Eyebrow tone="navy">O ateliê</Eyebrow>
            <h2 className="mt-4 max-w-xl text-[clamp(1.9rem,4vw,2.9rem)] font-bold leading-[1.12] tracking-[-0.02em]">
              Um espaço para pintar junto.
            </h2>
            <p className="mt-4 max-w-md text-[15px] leading-relaxed text-riso-ink/85">
              Mesas grandes, materiais à mão e áreas para conversar. O ambiente é pensado para você
              experimentar, errar e refazer no seu ritmo.
            </p>
            <ul className="mt-6 grid gap-2 text-sm text-riso-ink/85 sm:grid-cols-2">
              {["Mesas de pintura", "Materiais artísticos", "Área de convivência", "Grupos pequenos"].map(item => <li key={item} className="flex items-center gap-2">
                    <Check className="h-4 w-4" aria-hidden="true" />
                    {item}
                  </li>)}
            </ul>
            <div className="mt-7">
              <Cta href={espaco} variant="navy" size="md">
                Conhecer o espaço
              </Cta>
            </div>
          </div>
        </div>
      </section>

      {/* PERGUNTAS FREQUENTES */}
      <section id="faq" className="scroll-mt-24 bg-riso-paper py-14 text-riso-ink md:py-20">
        <div className="mx-auto grid max-w-7xl gap-10 px-5 md:px-8 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <Eyebrow tone="magenta">Dúvidas frequentes</Eyebrow>
            <h2 className="mt-3 text-[clamp(1.9rem,4vw,2.9rem)] font-bold leading-[1.12] tracking-[-0.02em]">
              Antes de pegar no pincel...
            </h2>
            <p className="mt-4 max-w-md text-[15px] leading-relaxed text-riso-ink/75">
              Ficou com alguma dúvida? A gente te ajuda! Se não encontrar sua resposta por aqui, é só
              conversar com a nossa equipe.
            </p>
          </div>

          <div className="divide-y divide-riso-ink/15 border-y border-riso-ink/15">
            {faqs.map((faq) => (
              <details key={faq.question} className="group">
                <summary className="flex cursor-pointer list-none items-start justify-between gap-4 py-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-riso-cyan [&::-webkit-details-marker]:hidden">
                  <h3 className="text-base font-medium leading-snug sm:text-lg">{faq.question}</h3>
                  <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-riso-ink/20 transition-transform group-open:rotate-45">
                    <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                </summary>
                <p className="max-w-2xl pb-4 pr-8 text-sm leading-relaxed text-riso-ink/75">
                  {faq.answer}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </>;
}