import Image from "next/image";
import { Cta } from "@/components/cta";
import { PageHero } from "@/components/page-hero";
import { Eyebrow } from "@/components/riso-graphics";
import { spaceFeatures, spaceGallery, whatsappHref } from "@/data/cemique";
import { fallbackLng } from "@/i18n/util";
import { getT } from "@/i18n/server";
import { buildPageMetadata } from "@/seo/metadata";

export async function generateMetadata() {
  const t = await getT(fallbackLng);
  return buildPageMetadata({
    routeId: "espaco",
    lang: fallbackLng,
    defaults: { title: t("seo.espaco.title"), description: t("seo.espaco.description") },
    file: "src/app/(root)/espaco/page.tsx",
  });
}

const accessibilityPillars = [
  {
    title: "Acessibilidade física",
    description:
      "Ambientes com circulação planejada, mobiliário coletivo e configurações flexíveis, buscando atender às diferentes necessidades dos participantes.",
  },
  {
    title: "Respeito ao seu ritmo",
    description:
      "Você não precisa saber pintar, conhecer alguém ou se sentir obrigado a interagir. Cada participante tem liberdade para vivenciar a experiência da maneira que se sentir mais confortável.",
  },
  {
    title: "Acolhimento e inclusão",
    description:
      "Valorizamos as diferenças e buscamos proporcionar um ambiente de respeito, livre de julgamentos e de cobranças relacionadas ao desempenho artístico.",
  },
];

function ModularMark({ index }: { index: number }) {
  if (index === 0) {
    return (
      <div aria-hidden="true" className="flex h-12 items-end gap-1.5">
        <span className="h-8 w-4 border border-riso-ink/30 bg-riso-paper" />
        <span className="h-12 w-4 bg-riso-cyan" />
        <span className="h-6 w-4 bg-riso-yellow" />
        <span className="h-10 w-4 border border-riso-ink/30 bg-riso-paper" />
      </div>
    );
  }

  if (index === 1) {
    return (
      <div aria-hidden="true" className="relative h-12 w-24">
        <span className="absolute left-0 top-1 h-9 w-14 rounded-full bg-riso-magenta/80 mix-blend-multiply" />
        <span className="absolute left-6 top-3 h-9 w-14 rounded-full bg-riso-cyan/85 mix-blend-multiply" />
        <span className="absolute left-12 top-0 h-8 w-11 rounded-full bg-riso-yellow/90 mix-blend-multiply" />
      </div>
    );
  }

  return (
    <div aria-hidden="true" className="relative h-12 w-20">
      <span className="absolute left-0 top-0 h-10 w-10 border border-riso-ink/30 bg-riso-paper" />
      <span className="absolute left-5 top-4 h-8 w-12 bg-riso-yellow" />
      <span className="absolute left-10 top-0 h-2 w-10 bg-riso-cyan" />
      <span className="absolute left-3 top-9 h-1.5 w-12 bg-riso-magenta" />
    </div>
  );
}

function AccessibilityMark({ index }: { index: number }) {
  if (index === 0) {
    return (
      <div aria-hidden="true" className="flex h-10 items-center gap-1.5">
        <span className="h-3 w-7 bg-riso-cyan" />
        <span className="h-3 w-7 bg-riso-yellow" />
        <span className="h-3 w-7 bg-riso-magenta/80" />
        <span className="h-3 w-10 border border-riso-ink/30 bg-riso-paper" />
      </div>
    );
  }

  if (index === 1) {
    return (
      <div aria-hidden="true" className="flex h-10 items-end gap-1.5">
        <span className="h-5 w-3 bg-riso-cyan" />
        <span className="h-8 w-3 bg-riso-magenta/80" />
        <span className="h-10 w-3 bg-riso-yellow" />
        <span className="h-6 w-3 border border-riso-ink/30 bg-riso-paper" />
      </div>
    );
  }

  return (
    <div aria-hidden="true" className="relative h-10 w-20">
      <span className="absolute left-0 top-0 h-8 w-12 rounded-full bg-riso-cyan/80 mix-blend-multiply" />
      <span className="absolute left-7 top-2 h-8 w-12 rounded-full bg-riso-magenta/75 mix-blend-multiply" />
      <span className="absolute left-3 top-5 h-2 w-14 bg-riso-yellow" />
    </div>
  );
}

export default async function EspacoPage() {
  const whatsapp = whatsappHref();

  return (
    <>
      <PageHero
        eyebrow="O espaço"
        title={<>Um espaço para criar e se conectar.</>}
        intro={
          <p>
            Pensado para acolher diferentes formas de expressão, o CEMIQUE reúne ambientes que
            convidam à criatividade, à convivência e à troca de experiências. Um lugar para se sentir
            à vontade, experimentar e criar no seu próprio ritmo.
          </p>
        }
        tone="cyan"
        asideBackdrop={false}
        aside={
          <div className="relative mx-auto w-full max-w-[560px] lg:max-w-none">
            <div aria-hidden="true" className="absolute -left-3 -top-3 h-24 w-24 bg-riso-yellow" />
            <div aria-hidden="true" className="absolute -bottom-4 right-8 h-16 w-36 bg-riso-cyan" />
            <div
              aria-hidden="true"
              className="absolute -right-3 top-10 h-28 w-12 border border-riso-ink/20 bg-riso-paper"
            />
            <div className="relative border border-riso-ink/25 bg-riso-paper p-2">
              <div className="relative aspect-[4/3] overflow-hidden">
                <Image
                  src="/images/espaco-hero.webp"
                  alt="Interior do ateliê com mesas coletivas de madeira, vegetação e luz natural"
                  fill
                  priority
                  sizes="(max-width: 1024px) 92vw, 40vw"
                  className="object-cover"
                />
              </div>
            </div>
            <div aria-hidden="true" className="absolute -bottom-3 left-6 flex gap-1.5">
              <span className="h-2.5 w-8 bg-riso-magenta" />
              <span className="h-2.5 w-5 bg-riso-cyan" />
              <span className="h-2.5 w-10 bg-riso-yellow" />
            </div>
          </div>
        }
      />

      <section className="bg-riso-paper pb-16 text-riso-ink md:pb-24">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <Eyebrow tone="cyan">Por dentro do ateliê</Eyebrow>
              <h2 className="mt-3 text-[clamp(1.9rem,4vw,2.9rem)] font-bold leading-[1.12] tracking-[-0.02em]">
                Explore nossos cantinhos.
              </h2>
            </div>
            <p className="max-w-md text-sm leading-relaxed text-riso-ink/75">
              Cada cantinho do CEMIQUE foi pensado para proporcionar diferentes momentos de criação,
              convivência e troca de experiências. Conheça os espaços que fazem parte dessa mistura.
            </p>
          </div>

          <div className="mt-8 grid gap-6 sm:grid-cols-2">
            {spaceGallery.map((item) => (
              <figure key={item.src} className="border border-riso-ink/15 bg-riso-paper">
                <div className="relative aspect-[4/3]">
                  <Image
                    src={item.src}
                    alt={item.alt}
                    width={1400}
                    height={1050}
                    sizes="(max-width: 640px) 92vw, 46vw"
                    className="h-full w-full object-cover"
                  />
                </div>
                <figcaption className="p-5">
                  <h3 className="text-lg font-semibold leading-snug">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-riso-ink/75">{item.description}</p>
                </figcaption>
              </figure>
            ))}
          </div>

          <div className="mt-10 grid gap-6 border-t border-riso-ink/15 pt-8 md:grid-cols-[0.8fr_1.2fr] md:items-center">
            <div className="relative">
              <div
                aria-hidden="true"
                className="absolute -left-2 -top-2 h-full w-full bg-riso-yellow riso-texture"
              />
              <div className="relative overflow-hidden border border-riso-ink/20 bg-riso-paper">
                <Image
                  src="/images/estante-secagem.webp"
                  alt="Estante de madeira com telas em secagem e materiais artísticos, integrada ao ateliê"
                  width={900}
                  height={675}
                  sizes="(max-width: 768px) 92vw, 34vw"
                  className="aspect-[4/3] h-full w-full object-cover"
                />
              </div>
            </div>
            <div>
              <Eyebrow tone="magenta">Armazenamento</Eyebrow>
              <h3 className="mt-2 text-[clamp(1.4rem,3vw,2rem)] font-bold leading-[1.15] tracking-[-0.02em]">
                Sua arte tem seu próprio tempo.
              </h3>
              <p className="mt-3 max-w-xl text-sm leading-relaxed text-riso-ink/75">
                Algumas criações precisam de um tempinho a mais. Por isso, contamos com um espaço
                destinado à secagem e ao armazenamento temporário de pinturas. Você pode deixar sua
                obra em segurança no ateliê e retirá-la quando estiver pronta ou continuar sua criação
                em um próximo encontro.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="border-y border-riso-ink/20 bg-riso-cyan riso-texture text-riso-ink">
        <div className="mx-auto max-w-7xl px-5 py-12 md:px-8 md:py-16">
          <Eyebrow tone="navy">Arquitetura modular</Eyebrow>
          <h2 className="mt-3 max-w-3xl text-[clamp(1.8rem,4vw,2.7rem)] font-bold leading-[1.12] tracking-[-0.02em]">
            Um espaço que se transforma com você.
          </h2>
          <p className="mt-4 max-w-3xl text-sm leading-relaxed text-riso-ink/85">
            A arquitetura do CEMIQUE acompanha as diferentes formas de criar e conviver. Com
            divisórias modulares e ambientes flexíveis, o ateliê pode se transformar de acordo com as
            necessidades de cada experiência.
          </p>

          <div className="mt-8 grid gap-8 md:grid-cols-3">
            {spaceFeatures.map((feature, index) => (
              <div key={feature.title}>
                <ModularMark index={index} />
                <h3 className="mt-3 text-lg font-semibold">{feature.title}</h3>
                <p className="mt-2 max-w-sm text-sm leading-relaxed text-riso-ink/85">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-riso-paper text-riso-ink">
        <div className="mx-auto max-w-7xl px-5 py-14 md:px-8 md:py-20">
          <div className="max-w-3xl">
            <Eyebrow tone="cyan">Acessibilidade e inclusão</Eyebrow>
            <h2 className="mt-3 text-[clamp(1.8rem,4vw,2.7rem)] font-bold leading-[1.12] tracking-[-0.02em]">
              Um espaço pensado para acolher.
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-riso-ink/75 md:text-[15px]">
              Acreditamos que a arte é para todos. Por isso, o CEMIQUE busca proporcionar experiências
              acolhedoras, respeitando as diferentes necessidades, habilidades e formas de expressão de
              cada participante.
            </p>
          </div>

          <div className="mt-9 grid gap-8 md:grid-cols-3">
            {accessibilityPillars.map((pillar, index) => (
              <div key={pillar.title}>
                <AccessibilityMark index={index} />
                <h3 className="mt-3 text-lg font-semibold">{pillar.title}</h3>
                <p className="mt-2 max-w-sm text-sm leading-relaxed text-riso-ink/75">
                  {pillar.description}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-10 flex flex-col gap-5 border-t border-riso-ink/15 pt-6 sm:flex-row sm:items-center sm:justify-between">
            <p className="max-w-2xl text-sm leading-relaxed text-riso-ink/75">
              Precisa de alguma adaptação para participar das nossas atividades? Converse com a nossa
              equipe antes da sua visita.
            </p>
            <Cta
              href={whatsapp ?? "#contato"}
              variant="navy"
              size="sm"
              className="shrink-0"
            >
              Converse com a gente
            </Cta>
          </div>
        </div>
      </section>
    </>
  );
}
