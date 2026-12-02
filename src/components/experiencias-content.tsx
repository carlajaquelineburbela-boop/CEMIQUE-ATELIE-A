import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, CalendarDays, Check, Clock, MapPin } from "lucide-react";
import { PageHero } from "@/components/page-hero";
import { SalaReservaDialog } from "@/components/sala-reserva-dialog";
import { Eyebrow } from "@/components/riso-graphics";
import { activityBySlug, roomRental } from "@/data/cemique";
import { languagePath } from "@/i18n/util";

export function ExperienciasContent({ lang }: { lang: string }) {
  const programacao = languagePath(lang, "/programacao");
  const inscricao = languagePath(lang, "/inscricao");
  const monthlyEvent = activityBySlug("pintando-por-ai")!;
  const eventDate = new Intl.DateTimeFormat("pt-BR", {
    day: "2-digit",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(`${monthlyEvent.dateISO}T12:00:00Z`));
  const eventInscription = `${inscricao}?atividade=${monthlyEvent.slug}#formulario`;

  const experiences = [
    {
      slug: "oficinas",
      number: "01",
      label: "Oficinas",
      title: "Oficinas de pintura",
      description:
        "Experiências que combinam pintura, expressão artística e socialização. As oficinas começam com exercícios de respiração e focalização, proporcionando um momento de presença e tranquilidade. Em seguida, a pintura acontece de forma livre, estimulando a experimentação, a criatividade e a interação entre os participantes.",
      benefits: [
        "Exercícios iniciais de respiração e focalização.",
        "Liberdade de criação e expressão artística.",
        "Orientação técnica quando necessário.",
        "Materiais do ateliê disponíveis.",
        "Não é necessário ter experiência prévia.",
        "Participação avulsa ou por planos mensais.",
      ],
      cta: "Conhecer as oficinas",
      href: "#planos",
      image: "/images/oficina-pintura.webp",
      alt: "Pessoas pintando juntas em uma mesa do ateliê",
      accent: "bg-riso-cyan",
    },
    {
      slug: "eventos",
      number: "02",
      label: "Eventos",
      title: "Eventos mensais",
      description:
        "Encontros temáticos realizados mensalmente, com propostas artísticas diferenciadas que estimulam a experimentação, a convivência e a construção de novos vínculos.",
      benefits: [
        "Uma nova experiência a cada mês.",
        "Atividades coletivas e temáticas.",
        "Oportunidades de conhecer novas pessoas.",
        "Inscrição conforme a programação.",
      ],
      cta: "Conhecer os eventos",
      href: "#evento-do-mes",
      image: "/images/evento-especial.webp",
      alt: "Grupo de pessoas pintando em um encontro especial no ateliê",
      accent: "bg-riso-magenta",
    },
    {
      slug: "salas",
      number: "03",
      label: "Salas",
      title: "Aluguel de salas",
      description:
        "Reserve um espaço do CEMIQUE para compartilhar experiências artísticas em grupo, desenvolver projetos coletivos e aproveitar momentos de criatividade e convivência.",
      benefits: [
        "Espaço reservado para grupos.",
        "Materiais do ateliê.",
        "Limpeza após a utilização.",
      ],
      cta: "Reservar espaço",
      href: "#aluguel-salas",
      image: "/images/aluguel-salas.webp",
      alt: "Sala do ateliê preparada com mesas e materiais para um grupo",
      accent: "bg-riso-yellow",
      price: "R$ 150",
      unit: "/hora",
    },
  ];

  const planOptions = [
    {
      slug: "sketch",
      number: "01",
      name: "Sketch",
      pricePrefix: "A partir de",
      price: "R$ 65",
      unit: "por oficina",
      description:
        "Participação avulsa, sem mensalidade. Oficinas de 1h30 por R$ 65 ou de 3h por R$ 130.",
      benefits: [
        "Uma oficina de pintura.",
        "Reserva antecipada.",
        "Avental CEMIQUE.",
        "Materiais do ateliê.",
      ],
      cta: "Escolher oficina",
      href: programacao,
      accent: "bg-riso-ink",
      accentText: "text-riso-paper",
      dot: "bg-riso-ink",
      badge: null,
    },
    {
      slug: "rascunho",
      number: "02",
      name: "Rascunho",
      pricePrefix: null,
      price: "R$ 220",
      unit: "/mês",
      description: "Para incluir a pintura na sua rotina e explorar novas experiências.",
      benefits: [
        "4 créditos mensais.",
        "Equivalente a 6 horas de oficina.",
        "Reserva antecipada.",
        "Avental CEMIQUE.",
        "Materiais do ateliê.",
      ],
      cta: "Escolher plano",
      href: `${inscricao}?plano=rascunho`,
      accent: "bg-riso-cyan",
      accentText: "text-riso-ink",
      dot: "bg-riso-cyan",
      badge: null,
    },
    {
      slug: "artista",
      number: "03",
      name: "Artista",
      pricePrefix: null,
      price: "R$ 400",
      unit: "/mês",
      description:
        "Para explorar sua criatividade com mais frequência e fortalecer novas conexões.",
      benefits: [
        "8 créditos mensais.",
        "Equivalente a 12 horas de oficina.",
        "Reserva antecipada.",
        "Avental CEMIQUE.",
        "Materiais do ateliê.",
        "20% de desconto em eventos mensais.",
      ],
      cta: "Escolher plano",
      href: `${inscricao}?plano=artista`,
      accent: "bg-riso-magenta",
      accentText: "text-riso-ink",
      dot: "bg-riso-magenta",
      badge: "20% OFF em eventos",
    },
    {
      slug: "galeria",
      number: "04",
      name: "Galeria",
      pricePrefix: null,
      price: "R$ 540",
      unit: "/mês",
      description: "Para transformar a arte e a convivência em parte do seu cotidiano.",
      benefits: [
        "12 créditos mensais.",
        "Equivalente a 18 horas de oficina.",
        "Reserva antecipada.",
        "Avental CEMIQUE.",
        "Materiais do ateliê.",
        "20% de desconto em eventos mensais.",
        "Prioridade nas reservas.",
      ],
      cta: "Escolher plano",
      href: `${inscricao}?plano=galeria`,
      accent: "bg-riso-yellow",
      accentText: "text-riso-ink",
      dot: "bg-riso-yellow",
      badge: "20% OFF + prioridade",
    },
  ];

  return (
    <>
      <PageHero
        eyebrow="Experiências"
        title={<>Três formas de entrar na mistura.</>}
        intro={
          <p>
            Oficinas de pintura, eventos mensais e espaços para compartilhar experiências.
            Descubra diferentes maneiras de criar, experimentar e se conectar através da arte.
          </p>
        }
        tone="orange"
        aside={
          <div className="mx-auto w-full max-w-sm border border-riso-ink/20 bg-riso-paper p-5">
            <p className="text-xs font-medium text-riso-ink/70">O que você encontra</p>
            <ul className="mt-3 divide-y divide-riso-ink/15">
              {experiences.map((experience, index) => (
                <li key={experience.slug}>
                  <Link
                    href={`#${experience.slug}`}
                    className="group flex items-center gap-3 py-3 text-sm font-medium transition-colors hover:text-riso-magenta-deep"
                  >
                    <span className="text-xs text-riso-ink/60">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span className="flex-1">{experience.title}</span>
                    <ArrowUpRight
                      className="h-4 w-4 text-riso-ink/60 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        }
      />

      {/* EXPERIÊNCIAS */}
      <section className="bg-riso-paper py-4 text-riso-ink md:py-8">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          {experiences.map((experience, index) => (
            <article
              key={experience.slug}
              id={experience.slug}
              className="grid scroll-mt-28 gap-8 border-t border-riso-ink/15 py-10 first:border-t-0 md:grid-cols-2 md:items-center md:gap-14 md:py-14"
            >
              <div className={`relative ${index % 2 === 1 ? "md:order-2" : ""}`}>
                <div
                  aria-hidden="true"
                  className={`absolute -left-3 -top-3 h-full w-full riso-texture ${experience.accent}`}
                />
                <div className="relative overflow-hidden border border-riso-ink/15 bg-riso-paper">
                  <Image
                    src={experience.image}
                    alt={experience.alt}
                    width={1200}
                    height={900}
                    sizes="(max-width: 768px) 92vw, 45vw"
                    className="aspect-[4/3] w-full object-cover"
                  />
                </div>
              </div>

              <div className={index % 2 === 1 ? "md:order-1" : ""}>
                <div className="flex items-center gap-3">
                  <span
                    className={`flex h-8 w-8 items-center justify-center text-xs font-medium ${experience.accent} ${
                      experience.accent === "bg-riso-ink" ? "text-riso-paper" : "text-riso-ink"
                    }`}
                  >
                    {experience.number}
                  </span>
                  <p className="text-xs font-medium text-riso-ink/70">{experience.label}</p>
                </div>

                <h2 className="mt-4 text-[clamp(1.7rem,3.4vw,2.5rem)] font-bold leading-[1.12] tracking-[-0.02em]">
                  {experience.title}
                </h2>

                {experience.price ? (
                  <p className="mt-3 flex items-baseline text-riso-ink">
                    <span className="text-3xl font-bold">{experience.price}</span>
                    <span className={`text-sm font-medium ${experience.unit.startsWith("/") ? "" : "ml-1"}`}>
                      {experience.unit}
                    </span>
                  </p>
                ) : null}

                <p className="mt-3 max-w-xl text-[15px] leading-relaxed text-riso-ink/75">
                  {experience.description}
                </p>

                <ul className="mt-5 grid gap-x-5 gap-y-2 text-sm text-riso-ink/75 sm:grid-cols-2">
                  {experience.benefits.map((benefit) => (
                    <li key={benefit} className="flex items-start gap-2">
                      <span
                        aria-hidden="true"
                        className={`mt-1.5 h-1.5 w-1.5 shrink-0 ${experience.accent}`}
                      />
                      <span>{benefit}</span>
                    </li>
                  ))}
                </ul>

                <Link
                  href={experience.href}
                  className="mt-6 inline-flex items-center gap-2 border border-riso-ink bg-riso-ink px-4 py-2.5 text-sm font-medium text-riso-paper transition-colors hover:bg-riso-paper hover:text-riso-ink"
                >
                  {experience.cta}
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* PLANOS E OFICINA AVULSA */}
      <section
        id="planos"
        className="scroll-mt-28 border-t border-riso-ink/15 bg-riso-paper py-14 text-riso-ink md:py-20"
      >
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <div className="max-w-2xl">
            <Eyebrow tone="magenta">Planos e oficina avulsa</Eyebrow>
            <h2 className="mt-3 text-[clamp(1.9rem,4vw,2.9rem)] font-bold leading-[1.12] tracking-[-0.02em]">
              Pinte no seu ritmo.
            </h2>
            <p className="mt-3 text-[15px] leading-relaxed text-riso-ink/75">
              Seja para experimentar algo novo ou transformar a pintura em parte da sua rotina,
              escolha a modalidade que mais combina com você.
            </p>
          </div>

          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {planOptions.map((plan) => (
              <article
                key={plan.slug}
                className="flex flex-col border border-riso-ink/15 bg-riso-paper"
              >
                <div
                  className={`flex min-h-[82px] items-start justify-between gap-3 px-4 py-3 ${plan.accent} ${plan.accentText}`}
                >
                  <div>
                    <p className="text-[10px] font-medium opacity-70">{plan.number}</p>
                    <h3 className="mt-1 text-xl font-bold leading-none">{plan.name}</h3>
                  </div>
                  {plan.badge ? (
                    <span className="max-w-[92px] bg-riso-paper/90 px-2 py-1 text-right text-[10px] font-medium leading-tight text-riso-ink">
                      {plan.badge}
                    </span>
                  ) : null}
                </div>

                <div className="flex flex-1 flex-col p-5">
                  {plan.pricePrefix ? (
                    <p className="text-[10px] font-medium uppercase tracking-[0.14em] text-riso-ink/55">
                      {plan.pricePrefix}
                    </p>
                  ) : null}
                  <p className="mt-1 flex items-baseline text-riso-ink">
                    <span className="text-3xl font-bold">{plan.price}</span>
                    <span className={`text-xs font-medium text-riso-ink/65 ${plan.unit.startsWith("/") ? "" : "ml-1"}`}>
                      {plan.unit}
                    </span>
                  </p>

                  <p className="mt-3 min-h-[4.5rem] text-sm leading-relaxed text-riso-ink/75">
                    {plan.description}
                  </p>

                  <ul className="mt-4 space-y-2 text-sm">
                    {plan.benefits.map((benefit) => {
                      const emphasized =
                        benefit.startsWith("20%") || benefit.startsWith("Prioridade");
                      return (
                        <li key={benefit} className="flex items-start gap-2">
                          <span
                            aria-hidden="true"
                            className={`mt-1.5 h-1.5 w-1.5 shrink-0 ${plan.dot}`}
                          />
                          <span
                            className={
                              emphasized ? "font-medium text-riso-ink" : "text-riso-ink/75"
                            }
                          >
                            {benefit}
                          </span>
                        </li>
                      );
                    })}
                  </ul>

                  <div className="mt-auto pt-5">
                    <Link
                      href={plan.href}
                      className="flex w-full items-center justify-center border border-riso-ink bg-riso-ink px-4 py-2.5 text-sm font-medium text-riso-paper transition-colors hover:bg-riso-paper hover:text-riso-ink"
                    >
                      {plan.cta}
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>

          <div className="mt-8 grid gap-4 border-t border-riso-ink/15 pt-5 md:grid-cols-[0.8fr_1.2fr] md:gap-10">
            <h3 className="text-base font-semibold leading-snug">Como funcionam os créditos?</h3>
            <div className="space-y-2 text-sm leading-relaxed text-riso-ink/75">
              <p>
                Cada crédito corresponde a 1h30 de oficina. Você pode distribuir seus créditos entre
                diferentes técnicas e experiências, utilizando 1 crédito nas oficinas regulares ou 2
                créditos nas oficinas estendidas. Assim, você organiza seus momentos de criação no seu
                próprio ritmo.
              </p>
              <p>
                Os eventos mensais possuem valores e inscrições independentes, não utilizando os
                créditos mensais.
              </p>
            </div>
          </div>

          <p className="mt-5 max-w-3xl text-xs leading-relaxed text-riso-ink/65">
            Contratação demonstrativa: nenhuma cobrança é realizada neste site.
          </p>
        </div>
      </section>

      {/* EVENTO MENSAL */}
      <section
        id="evento-do-mes"
        className="scroll-mt-28 border-t border-riso-ink/15 bg-riso-paper py-14 text-riso-ink md:py-20"
      >
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <div className="max-w-2xl">
            <Eyebrow tone="magenta">Evento mensal</Eyebrow>
            <h2 className="mt-3 text-[clamp(1.9rem,4vw,2.9rem)] font-bold leading-[1.12] tracking-[-0.02em]">
              Uma nova experiência a cada mês.
            </h2>
            <p className="mt-3 text-[15px] leading-relaxed text-riso-ink/75">
              Todo mês, uma nova oportunidade de sair da rotina, experimentar diferentes formas de
              criar e compartilhar momentos especiais com outras pessoas.
            </p>
          </div>

          <div className="mt-8 grid gap-8 lg:grid-cols-[1.02fr_0.98fr] lg:items-start">
            <div className="overflow-hidden border border-riso-ink/15 bg-riso-paper">
              <Image
                src={monthlyEvent.image?.src ?? "/images/pintando-por-ai.webp"}
                alt={monthlyEvent.image?.alt ?? "Jovens adultos pintando e fazendo piquenique ao ar livre"}
                width={1400}
                height={1050}
                sizes="(max-width: 1024px) 92vw, 46vw"
                className="aspect-[4/3] w-full object-cover"
              />
              <div aria-hidden="true" className="h-1.5 bg-riso-magenta" />
            </div>

            <div>
              <h3 className="text-[clamp(1.6rem,3vw,2.2rem)] font-bold leading-tight tracking-[-0.02em]">
                {monthlyEvent.title}
              </h3>
              <p className="mt-1 text-sm font-medium text-riso-ink/70">
                Pintura ao ar livre no Parque Barigui, com piquenique.
              </p>

              <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-riso-ink/75">
                {monthlyEvent.description}
              </p>

              <dl className="mt-6 grid gap-x-6 gap-y-3 border-y border-riso-ink/15 py-4 text-sm sm:grid-cols-2">
                <div className="flex items-start gap-2">
                  <CalendarDays className="mt-0.5 h-4 w-4 shrink-0 text-riso-magenta-deep" aria-hidden="true" />
                  <div>
                    <dt className="text-[11px] text-riso-ink/55">Data</dt>
                    <dd className="mt-0.5">{eventDate}.</dd>
                  </div>
                </div>
                <div className="flex items-start gap-2">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-riso-magenta-deep" aria-hidden="true" />
                  <div>
                    <dt className="text-[11px] text-riso-ink/55">Local</dt>
                    <dd className="mt-0.5">{monthlyEvent.event?.location}</dd>
                  </div>
                </div>
                <div className="flex items-start gap-2">
                  <Clock className="mt-0.5 h-4 w-4 shrink-0 text-riso-magenta-deep" aria-hidden="true" />
                  <div>
                    <dt className="text-[11px] text-riso-ink/55">Duração</dt>
                    <dd className="mt-0.5">{monthlyEvent.duration}</dd>
                  </div>
                </div>
                <div className="flex items-start gap-2">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-riso-magenta-deep" aria-hidden="true" />
                  <div>
                    <dt className="text-[11px] text-riso-ink/55">Experiência</dt>
                    <dd className="mt-0.5">Não é necessário ter experiência em pintura.</dd>
                  </div>
                </div>
              </dl>

              <div className="mt-5">
                <h4 className="text-xs font-semibold uppercase tracking-[0.12em] text-riso-ink/60">
                  O que está incluso
                </h4>
                <ul className="mt-3 grid gap-2 text-sm text-riso-ink/80 sm:grid-cols-2">
                  {monthlyEvent.event?.included.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-riso-magenta-deep" aria-hidden="true" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 border-y border-riso-magenta/40 py-4">
                <div className="flex flex-wrap items-end justify-between gap-3">
                  <div>
                    <p className="text-[11px] uppercase tracking-[0.12em] text-riso-ink/55">
                      Valor da experiência
                    </p>
                    <p className="mt-1 text-2xl font-bold leading-tight">
                      {monthlyEvent.priceLabel}
                      <span className="ml-1 text-sm font-medium text-riso-ink/65">por pessoa</span>
                    </p>
                  </div>
                  <span className="bg-riso-magenta px-2.5 py-1 text-[11px] font-semibold text-riso-ink">
                    20% OFF
                  </span>
                </div>
                <p className="mt-2 text-sm text-riso-ink/80">
                  Valor para assinantes <strong className="font-semibold">Artista e Galeria</strong>:{" "}
                  {monthlyEvent.event?.subscriberPrice} por pessoa.
                </p>
                <p className="mt-1 text-xs text-riso-ink/60">{monthlyEvent.event?.subscriberDiscount}.</p>
                <p className="mt-3 text-xs leading-relaxed text-riso-ink/60">
                  Os eventos mensais possuem inscrições e valores independentes dos créditos mensais.
                </p>
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-4">
                <Link
                  href={eventInscription}
                  className="inline-flex items-center gap-2 bg-riso-magenta px-5 py-3 text-sm font-medium text-riso-ink transition-colors hover:bg-riso-maroon hover:text-riso-paper"
                >
                  Quero participar
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link
                  href="#planos"
                  className="text-sm font-medium underline decoration-riso-magenta/50 underline-offset-4 transition-colors hover:text-riso-magenta-deep"
                >
                  Conheça nossos planos
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ALUGUEL DE SALAS */}
      <section
        id="aluguel-salas"
        className="scroll-mt-28 border-t border-riso-ink/15 bg-riso-paper py-14 text-riso-ink md:py-20"
      >
        <div className="mx-auto grid max-w-7xl gap-10 px-5 md:px-8 lg:grid-cols-[1.02fr_0.98fr] lg:items-center">
          <div>
            <Eyebrow tone="cyan">Aluguel de salas</Eyebrow>
            <h2 className="mt-3 text-[clamp(1.9rem,4vw,2.9rem)] font-bold leading-[1.12] tracking-[-0.02em]">
              Criar junto é ainda melhor.
            </h2>
            <p className="mt-3 max-w-xl text-[15px] leading-relaxed text-riso-ink/75">
              Reúna seu grupo e transforme um momento juntos em uma experiência criativa. Os espaços
              do CEMIQUE também podem ser reservados para encontros, projetos artísticos e atividades
              coletivas.
            </p>

            <div className="mt-6">
              <h3 className="text-sm font-semibold">O que está incluso na reserva:</h3>
              <ul className="mt-3 grid gap-2 text-sm text-riso-ink/80 sm:grid-cols-2 lg:grid-cols-1">
                {roomRental.included.map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-riso-cyan" aria-hidden="true" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6 border-y border-riso-ink/15 py-4">
              <div className="flex flex-wrap items-end justify-between gap-3">
                <div>
                  <p className="text-[11px] uppercase tracking-[0.12em] text-riso-ink/55">
                    Valor da reserva
                  </p>
                  <p className="mt-1 text-2xl font-bold leading-tight">
                    R$ {roomRental.pricePerHour}
                    <span className="ml-1 text-sm font-medium text-riso-ink/65">por hora</span>
                  </p>
                </div>
                <span className="bg-riso-yellow px-2.5 py-1 text-[11px] font-semibold text-riso-ink">
                  Até {roomRental.maxParticipants} pessoas
                </span>
              </div>
              <p className="mt-2 text-xs leading-relaxed text-riso-ink/60">
                O valor corresponde à reserva da sala, e não ao valor individual por participante.
              </p>
            </div>

            <p className="mt-4 text-xs leading-relaxed text-riso-ink/60">
              O aluguel de salas não utiliza créditos dos planos mensais.
            </p>

            <div className="mt-6">
              <SalaReservaDialog />
            </div>
          </div>

          <div className="overflow-hidden border border-riso-ink/15 bg-riso-paper">
            <Image
              src="/images/salas-pintura.webp"
              alt="Sala de pintura do CEMIQUE preparada com mesas, cavaletes e materiais para um grupo"
              width={1400}
              height={1050}
              sizes="(max-width: 1024px) 92vw, 46vw"
              className="aspect-[4/3] w-full object-cover"
            />
            <div aria-hidden="true" className="h-1.5 bg-riso-yellow" />
          </div>
        </div>
      </section>
    </>
  );
}
