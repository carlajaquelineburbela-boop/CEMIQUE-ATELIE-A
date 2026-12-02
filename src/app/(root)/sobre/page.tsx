import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { PageHero } from "@/components/page-hero";
import { CmykCircles, Eyebrow } from "@/components/riso-graphics";
import { fallbackLng } from "@/i18n/util";
import { getT } from "@/i18n/server";
import { buildPageMetadata } from "@/seo/metadata";

export async function generateMetadata() {
  const t = await getT(fallbackLng);
  return buildPageMetadata({
    routeId: "sobre",
    lang: fallbackLng,
    defaults: { title: t("seo.sobre.title"), description: t("seo.sobre.description") },
    file: "src/app/(root)/sobre/page.tsx",
  });
}

const purpose = [
  {
    number: "01",
    title: "Socialização",
    text: "Criar oportunidades de encontro e convivência através de experiências artísticas compartilhadas.",
    tone: "bg-riso-cyan",
  },
  {
    number: "02",
    title: "Construção de vínculos",
    text: "Estimular conexões que possam se desenvolver naturalmente a partir de interesses e experiências em comum.",
    tone: "bg-riso-magenta",
  },
  {
    number: "03",
    title: "Expressão e acolhimento",
    text: "Oferecer um ambiente confortável para experimentar, criar e se expressar sem julgamentos.",
    tone: "bg-riso-yellow",
  },
];

export default async function SobrePage() {
  return (
    <>
      <PageHero
        eyebrow="Sobre o CEMIQUE"
        title={<>Um ateliê para criar e conviver.</>}
        intro={
          <>
            <p>
              O CEMIQUE é um ateliê de pintura para jovens adultos. Aqui, a arte é uma forma de
              expressão, convivência e criação de vínculos.
            </p>
            <p>
              Não é uma escola de técnica: é um espaço para experimentar, aprender e criar no seu
              ritmo.
            </p>
          </>
        }
        tone="yellow"
        aside={
          <div className="mx-auto w-full max-w-sm">
            <div className="relative overflow-hidden border border-riso-ink/15 bg-riso-paper">
              <Image
                src="/images/hero-atelie.webp"
                alt="Materiais de pintura sobre a mesa do ateliê"
                width={1400}
                height={1750}
                sizes="(max-width: 1024px) 92vw, 32vw"
                className="aspect-[4/5] w-full object-cover"
              />
            </div>
          </div>
        }
      />

      {/* NOME */}
      <section className="bg-riso-paper py-14 text-riso-ink md:py-20">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 md:px-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
          <div>
            <Eyebrow tone="magenta">A origem do nome</Eyebrow>
            <h2 className="mt-4 max-w-2xl text-[clamp(1.9rem,4vw,2.9rem)] font-bold leading-[1.12] tracking-[-0.02em]">
              O nome vem das cores.
            </h2>
            <div className="mt-5 max-w-xl space-y-4 text-[15px] leading-relaxed text-riso-ink/75">
              <p>
                O CEMIQUE se inspira no CMYK, o sistema de cores da impressão: ciano, magenta,
                amarelo e preto.
              </p>
              <p className="text-riso-ink/90">
                Assim como as cores se misturam para criar novas tonalidades, acreditamos que o
                encontro entre diferentes pessoas pode gerar novas experiências, conexões e
                possibilidades.
              </p>
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-[380px]">
            <div aria-hidden="true" className="absolute -left-3 -top-3 h-full w-full bg-riso-yellow riso-texture" />
            <div className="relative bg-riso-paper p-5">
              <CmykCircles />
              <p className="mt-3 text-center text-xs leading-relaxed text-riso-ink/75">
                Ciano, magenta e amarelo: juntos, criam novas cores.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* PROPÓSITO */}
      <section className="border-y border-riso-ink/15 bg-riso-paper py-14 text-riso-ink md:py-20">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <Eyebrow tone="cyan">Nosso propósito</Eyebrow>
          <h2 className="mt-3 max-w-3xl text-[clamp(1.9rem,4vw,2.9rem)] font-bold leading-[1.12] tracking-[-0.02em]">
            Criar conexões através da arte.
          </h2>
          <p className="mt-4 max-w-3xl text-[15px] leading-relaxed text-riso-ink/75">
            O CEMIQUE acredita no potencial da pintura como ponto de partida para a expressão, a
            socialização e a construção de vínculos. Nosso propósito é proporcionar experiências
            acolhedoras que aproximem pessoas e incentivem a criatividade, respeitando o ritmo e as
            particularidades de cada participante.
          </p>

          <div className="mt-8 grid gap-8 md:grid-cols-3">
            {purpose.map((item) => (
              <article key={item.number} className="border-t-2 border-riso-ink/20 pt-5">
                <span className="relative inline-flex">
                  <span aria-hidden="true" className="absolute -left-1.5 -top-1.5 h-9 w-9 bg-riso-navy" />
                  <span className={`relative flex h-9 w-9 items-center justify-center text-sm font-medium text-riso-ink ${item.tone}`}>
                    {item.number}
                  </span>
                </span>
                <h3 className="mt-4 text-lg font-medium leading-snug">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-riso-ink/75">{item.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* AMBIENTE */}
      <section className="bg-riso-paper pb-16 text-riso-ink md:pb-24">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 md:px-8 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
          <div className="relative mx-auto w-full max-w-lg">
            <div className="overflow-hidden border border-riso-ink/15 bg-riso-paper p-2">
              <Image
                src="/images/espaco-convivencia.webp"
                alt="Canto de convivência do ateliê com poltronas, plantas e trabalhos na parede"
                width={1400}
                height={1050}
                sizes="(max-width: 1024px) 92vw, 45vw"
                className="aspect-[4/3] w-full object-cover"
              />
            </div>
            <div className="absolute -bottom-5 right-4 bg-riso-yellow px-4 py-3 text-riso-ink">
              <p className="text-xs font-medium leading-tight">venha como estiver.</p>
            </div>
          </div>

          <div>
            <Eyebrow tone="orange">O ambiente</Eyebrow>
            <h2 className="mt-4 text-[clamp(1.9rem,4vw,2.9rem)] font-bold leading-[1.12] tracking-[-0.02em]">
              Um espaço confortável para criar.
            </h2>
            <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-riso-ink/75">
              Mesas grandes, materiais à mão e áreas para circular e conversar. O espaço é feito
              para usar e compartilhar.
            </p>
            <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-riso-ink/75">
              A experiência começa na chegada: escolha um lugar, pegue os materiais e sinta-se à
              vontade.
            </p>
            <Link
              href="/espaco"
              className="mt-6 inline-flex items-center gap-1.5 text-sm font-medium text-riso-ink underline decoration-riso-ink/30 underline-offset-4 transition-colors hover:decoration-riso-ink"
            >
              Ver o espaço
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
