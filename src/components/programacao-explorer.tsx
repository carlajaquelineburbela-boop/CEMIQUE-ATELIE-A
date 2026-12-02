"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import {
  ArrowUpRight,
  CalendarDays,
  ChevronDown,
  Clock,
  FilterX,
  MapPin,
  Package,
  Ticket,
  Users,
  X,
} from "lucide-react";
import { Cta } from "@/components/cta";
import { InscricaoForm } from "@/components/inscricao-form";
import { Eyebrow } from "@/components/riso-graphics";
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import {
  activities,
  activityBySlug,
  activityFilters,
  whatsappHref,
  type Activity,
} from "@/data/cemique";
import { cn } from "@/lib/utils";

type DialogMode = "detalhes" | "inscricao";

const kindLabel = (activity: Activity) =>
  activity.kind === "oficina" ? "Oficina de pintura" : "Evento mensal";

const toneBg: Record<string, string> = {
  cyan: "bg-riso-cyan",
  magenta: "bg-riso-magenta",
  yellow: "bg-riso-yellow",
  paper: "bg-riso-paper",
};

function ActivityVisual({ activity, className }: { activity: Activity; className?: string }) {
  if (activity.image) {
    return (
      <div className={cn("relative aspect-[4/3] overflow-hidden bg-riso-paper", className)}>
        <Image
          src={activity.image.src}
          alt={activity.image.alt}
          fill
          sizes="(max-width: 768px) 92vw, (max-width: 1200px) 45vw, 30vw"
          className="object-cover"
        />
      </div>
    );
  }

  return (
    <div
      className={cn(
        "relative aspect-[4/3] overflow-hidden riso-texture text-riso-ink",
        toneBg[activity.tone] ?? toneBg.cyan,
        className,
      )}
    >
      <div className="relative flex h-full flex-col justify-between p-5">
        <span className="text-xs font-medium text-riso-ink/80">{kindLabel(activity)}</span>
        <div>
          <p className="text-xs font-medium text-riso-ink/70">{activity.theme ?? activity.technique}</p>
          <p className="mt-1 text-2xl font-bold leading-tight tracking-[-0.02em]">{activity.title}</p>
        </div>
      </div>
    </div>
  );
}

function DetailRow({ icon: Icon, label, value }: { icon: typeof CalendarDays; label: string; value: string }) {
  return (
    <div className="flex items-start gap-2.5">
      <Icon className="mt-0.5 h-4 w-4 shrink-0 text-riso-ink/70" aria-hidden="true" />
      <div>
        <dt className="text-[11px] font-medium text-riso-ink/70">{label}</dt>
        <dd className="text-sm leading-relaxed text-riso-ink/85">{value}</dd>
      </div>
    </div>
  );
}

export function ProgramacaoExplorer() {
  const [kind, setKind] = useState("todas");
  const [date, setDate] = useState("todas");
  const [technique, setTechnique] = useState("todas");
  const [openSlug, setOpenSlug] = useState<string | null>(null);
  const [dialogMode, setDialogMode] = useState<DialogMode>("detalhes");

  const filtered = useMemo(
    () =>
      activities.filter((activity) => {
        if (kind !== "todas" && activity.kind !== kind) return false;
        if (date !== "todas" && activity.dateISO !== date) return false;
        if (technique !== "todas" && activity.techniqueKey !== technique) return false;
        return true;
      }),
    [kind, date, technique],
  );

  const selected = openSlug ? activityBySlug(openSlug) : undefined;
  const hasFilters = kind !== "todas" || date !== "todas" || technique !== "todas";

  function clearFilters() {
    setKind("todas");
    setDate("todas");
    setTechnique("todas");
  }

  function openDetails(slug: string) {
    setOpenSlug(slug);
    setDialogMode("detalhes");
  }

  function openEnrollment(slug: string) {
    setOpenSlug(slug);
    setDialogMode("inscricao");
  }

  function closeDialog() {
    setOpenSlug(null);
    setDialogMode("detalhes");
  }

  const selectClass =
    "w-full appearance-none rounded-xl border border-riso-ink/20 bg-riso-paper px-3 py-2.5 pr-9 text-sm text-riso-ink focus:border-riso-navy focus:outline-none focus:ring-2 focus:ring-riso-navy/20";

  return (
    <div className="mx-auto max-w-7xl px-5 py-10 md:px-8 md:py-14">
      <div className="max-w-3xl">
        <Eyebrow tone="magenta">Agenda do ateliê</Eyebrow>
        <h2 className="mt-3 text-[clamp(1.8rem,3.6vw,2.6rem)] font-bold leading-[1.12] tracking-[-0.02em]">
          Encontre seu próximo momento de criação.
        </h2>
        <p className="mt-3 max-w-2xl text-[15px] leading-relaxed text-riso-ink/75">
          Os temas são pontos de partida, não regras. Aqui, você tem liberdade para experimentar,
          seguir suas próprias ideias e criar no seu ritmo.
        </p>
      </div>

      <div className="mt-6 rounded-3xl border border-riso-ink/15 bg-riso-paper p-4 shadow-lift">
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-[1fr_1fr_1fr_auto] lg:items-end">
          <div>
            <label htmlFor="filtro-tipo" className="text-[11px] font-medium text-riso-ink/70">
              Tipo de atividade
            </label>
            <div className="relative mt-1.5">
              <select id="filtro-tipo" value={kind} onChange={(event) => setKind(event.target.value)} className={selectClass}>
                {activityFilters.kinds.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
              <ChevronDown className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-riso-ink/70" aria-hidden="true" />
            </div>
          </div>

          <div>
            <label htmlFor="filtro-data" className="text-[11px] font-medium text-riso-ink/70">
              Data
            </label>
            <div className="relative mt-1.5">
              <select id="filtro-data" value={date} onChange={(event) => setDate(event.target.value)} className={selectClass}>
                {activityFilters.dates.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
              <ChevronDown className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-riso-ink/70" aria-hidden="true" />
            </div>
          </div>

          <div>
            <label htmlFor="filtro-tecnica" className="text-[11px] font-medium text-riso-ink/70">
              Técnica de pintura
            </label>
            <div className="relative mt-1.5">
              <select id="filtro-tecnica" value={technique} onChange={(event) => setTechnique(event.target.value)} className={selectClass}>
                {activityFilters.techniques.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
              <ChevronDown className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-riso-ink/70" aria-hidden="true" />
            </div>
          </div>

          <button
            type="button"
            onClick={clearFilters}
            disabled={!hasFilters}
            className="inline-flex h-[46px] items-center justify-center gap-2 rounded-full border border-riso-ink/20 px-4 text-sm font-medium text-riso-ink/75 transition-colors hover:border-riso-ink hover:bg-riso-ink hover:text-riso-paper disabled:cursor-not-allowed disabled:opacity-40"
          >
            <FilterX className="h-4 w-4" aria-hidden="true" />
            Limpar
          </button>
        </div>

        <p aria-live="polite" className="mt-3 border-t border-riso-ink/15 pt-3 text-xs text-riso-ink/70">
          {filtered.length} {filtered.length === 1 ? "atividade encontrada" : "atividades encontradas"} na
          programação.
        </p>
      </div>

      {filtered.length === 0 ? (
        <div className="mt-8 overflow-hidden rounded-3xl border border-riso-ink/20 bg-riso-yellow riso-texture px-6 py-14 text-center text-riso-ink">
          <p className="text-2xl font-bold">Nenhuma atividade com esses filtros.</p>
          <p className="mx-auto mt-2 max-w-md text-sm text-riso-ink/85">
            Tente outra data ou técnica. A agenda também pode estar em atualização.
          </p>
          <button
            type="button"
            onClick={clearFilters}
            className="mt-5 inline-flex items-center gap-2 rounded-full bg-riso-navy px-4 py-2.5 text-sm font-medium text-riso-paper"
          >
            Ver toda a programação
          </button>
        </div>
      ) : (
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((activity) => {
            const isEvent = activity.kind === "evento";
            const free = Math.max(activity.seats.total - activity.seats.taken, 0);
            const freePercent = Math.round((free / activity.seats.total) * 100);
            return (
              <article
                key={activity.slug}
                id={activity.slug}
                className={cn(
                  "flex scroll-mt-28 flex-col overflow-hidden rounded-3xl bg-riso-paper transition-shadow hover:shadow-soft",
                  isEvent
                    ? "border-2 border-riso-magenta shadow-soft"
                    : "border border-riso-ink/15 shadow-lift",
                )}
              >
                <button
                  type="button"
                  onClick={() => openDetails(activity.slug)}
                  className="relative block w-full text-left focus-visible:outline-riso-navy"
                  aria-label={`Ver detalhes de ${activity.title}`}
                >
                  <ActivityVisual activity={activity} />
                  {isEvent ? (
                    <span className="absolute left-3 top-3 bg-riso-magenta px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wide text-riso-ink">
                      Evento mensal
                    </span>
                  ) : null}
                </button>

                <div className="flex flex-1 flex-col p-5">
                  {isEvent ? (
                    <div className="rounded-lg bg-riso-magenta px-3 py-2 text-riso-ink">
                      <p className="text-[11px] font-semibold uppercase tracking-wide">Evento mensal</p>
                      <p className="mt-0.5 text-xs">Uma experiência fora do ateliê, com inscrição própria.</p>
                    </div>
                  ) : (
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="inline-flex rounded-full bg-riso-cyan px-2.5 py-1 text-[11px] font-medium text-riso-ink">
                        Oficina de pintura
                      </span>
                      <span className="inline-flex rounded-full bg-riso-yellow px-2.5 py-1 text-[11px] font-medium text-riso-ink">
                        {activity.credits} {activity.credits > 1 ? "créditos" : "crédito"}
                      </span>
                    </div>
                  )}

                  <h3 className="mt-3 text-xl font-bold leading-snug tracking-[-0.01em]">{activity.title}</h3>

                  {activity.theme ? (
                    <div className="mt-3 border-l-2 border-riso-cyan pl-3">
                      <p className="text-[10px] font-medium uppercase tracking-wide text-riso-ink/55">
                        Tema sugerido
                      </p>
                      <p className="mt-0.5 text-sm font-medium text-riso-ink">{activity.theme}</p>
                    </div>
                  ) : null}

                  <p className="mt-3 line-clamp-4 text-sm leading-relaxed text-riso-ink/75">
                    {activity.description}
                  </p>

                  <dl className="mt-4 space-y-2.5 border-t border-riso-ink/15 pt-3">
                    <DetailRow
                      icon={CalendarDays}
                      label="Data e horário"
                      value={`${activity.dateLabel} · ${activity.time}`}
                    />
                    {isEvent ? (
                      <DetailRow icon={MapPin} label="Local" value={activity.event?.location ?? "Parque Barigui, Curitiba"} />
                    ) : null}
                    <DetailRow icon={Clock} label="Duração" value={activity.duration} />
                    <DetailRow icon={Ticket} label="Valor" value={activity.priceLabel} />
                    <DetailRow
                      icon={Package}
                      label={isEvent ? "Incluso" : "Materiais"}
                      value={activity.materials}
                    />
                  </dl>

                  {isEvent ? (
                    <div className="mt-3 rounded-lg border-l-4 border-riso-magenta bg-riso-magenta/10 px-3 py-2">
                      <p className="text-[11px] font-medium text-riso-ink">
                        {activity.event?.subscriberDiscount}
                      </p>
                      <p className="mt-0.5 text-[11px] text-riso-ink/75">
                        {activity.event?.subscriberPrice}. Inscrição e pagamento próprios, sem uso de créditos.
                      </p>
                    </div>
                  ) : null}

                  {activity.note ? (
                    <p className="mt-3 border-l-4 border-riso-yellow bg-riso-yellow/20 px-3 py-2 text-[11px] leading-relaxed text-riso-ink/80">
                      {activity.note}
                    </p>
                  ) : null}

                  <div className="mt-4">
                    <div className="flex items-center justify-between gap-2 text-[11px]">
                      <span className="font-medium text-riso-ink/65">Vagas</span>
                      <span className="text-riso-ink/75">
                        {free} de {activity.seats.total} disponíveis
                      </span>
                    </div>
                    <div className="mt-1.5 h-1.5 w-full rounded-full bg-riso-ink/10" aria-hidden="true">
                      <div
                        className={cn("h-full rounded-full", isEvent ? "bg-riso-magenta" : "bg-riso-cyan")}
                        style={{ width: `${freePercent}%` }}
                      />
                    </div>
                  </div>

                  <div className="mt-auto flex gap-2 pt-5">
                    <button
                      type="button"
                      onClick={() => openDetails(activity.slug)}
                      className="flex-1 rounded-full border border-riso-ink/20 px-3 py-2.5 text-xs font-medium text-riso-ink transition-colors hover:bg-riso-ink hover:text-riso-paper"
                    >
                      Detalhes
                    </button>
                    <button
                      type="button"
                      onClick={() => openEnrollment(activity.slug)}
                      className={cn(
                        "flex-1 rounded-full px-3 py-2.5 text-xs font-medium transition-colors",
                        isEvent
                          ? "bg-riso-magenta text-riso-ink hover:bg-riso-magenta-deep hover:text-riso-paper"
                          : "bg-riso-navy text-riso-paper hover:bg-riso-ink",
                      )}
                    >
                      Inscrever-se
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}

      <div className="mt-10 flex flex-col justify-between gap-5 rounded-3xl border border-riso-ink/15 bg-riso-paper p-5 shadow-lift sm:flex-row sm:items-center">
        <div>
          <p className="text-sm font-medium">Não sabe por onde começar?</p>
          <p className="mt-1 max-w-xl text-sm leading-relaxed text-riso-ink/75">
            Conte o que você procura — uma primeira experiência, um encontro em grupo ou um plano
            recorrente — e o ateliê ajuda a escolher.
          </p>
        </div>
        <div className="flex shrink-0 flex-wrap gap-2">
          <Cta href={whatsappHref() ?? "#contato"} variant="ghost" size="sm">
            Falar no WhatsApp
          </Cta>
          <Cta href="/inscricao" variant="navy" size="sm">
            Fazer inscrição
          </Cta>
        </div>
      </div>

      <Dialog
        open={Boolean(selected)}
        onOpenChange={(next) => {
          if (!next) closeDialog();
        }}
      >
        <DialogContent className="max-h-[92vh] w-[calc(100vw-1.25rem)] max-w-2xl gap-0 overflow-y-auto rounded-3xl border border-riso-ink/15 bg-riso-paper p-0 text-riso-ink shadow-soft sm:max-w-3xl [&>button]:hidden">
          <DialogTitle className="sr-only">
            {selected ? `${selected.title} — ${kindLabel(selected)}` : "Atividade do CEMIQUE"}
          </DialogTitle>
          <DialogDescription className="sr-only">
            Detalhes da atividade selecionada, materiais, vagas e formulário de inscrição.
          </DialogDescription>
          <div className="sticky top-0 z-20 flex h-0 justify-end">
            <DialogClose
              aria-label="Fechar detalhes"
              className="mr-3 mt-3 inline-flex h-10 w-10 items-center justify-center rounded-full border border-riso-ink/15 bg-riso-paper/95 text-riso-ink shadow-lift backdrop-blur transition-colors hover:bg-riso-ink hover:text-riso-paper"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </DialogClose>
          </div>

          {selected ? (
            <div>
              <div className="relative overflow-hidden rounded-t-3xl">
                <ActivityVisual activity={selected} className="rounded-none" />
                {selected.kind === "evento" ? (
                  <span className="absolute left-3 top-3 bg-riso-magenta px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wide text-riso-ink">
                    Evento mensal
                  </span>
                ) : null}
              </div>
              <div className="p-5 sm:p-6">
                {dialogMode === "detalhes" ? (
                  <>
                    <div className="flex flex-wrap items-center gap-2 text-xs text-riso-ink/70">
                      <span>{kindLabel(selected)}</span>
                      {selected.credits > 0 ? (
                        <>
                          <span aria-hidden="true">·</span>
                          <span>{selected.credits} {selected.credits > 1 ? "créditos" : "crédito"}</span>
                        </>
                      ) : null}
                    </div>
                    <h3 className="mt-2 text-[clamp(1.6rem,3.4vw,2.2rem)] font-bold leading-[1.12] tracking-[-0.02em]">
                      {selected.title}
                    </h3>

                    {selected.theme ? (
                      <div className="mt-3 border-l-2 border-riso-cyan pl-3">
                        <p className="text-[10px] font-medium uppercase tracking-wide text-riso-ink/55">Tema sugerido</p>
                        <p className="mt-0.5 text-sm font-medium">{selected.theme}</p>
                      </div>
                    ) : null}

                    <p className="mt-3 text-sm leading-relaxed text-riso-ink/80">{selected.description}</p>

                    <dl className="mt-5 grid gap-4 border-y border-riso-ink/15 py-4 sm:grid-cols-2">
                      <DetailRow icon={CalendarDays} label="Data" value={selected.dateLabel} />
                      <DetailRow
                        icon={Clock}
                        label="Horário e duração"
                        value={`${selected.time} · ${selected.duration}`}
                      />
                      {selected.kind === "evento" ? (
                        <DetailRow
                          icon={MapPin}
                          label="Local"
                          value={selected.event?.location ?? "Parque Barigui, Curitiba"}
                        />
                      ) : null}
                      <DetailRow icon={Ticket} label="Valor" value={selected.priceLabel} />
                      {selected.kind === "evento" ? (
                        <DetailRow
                          icon={Users}
                          label="Assinantes Artista e Galeria"
                          value={selected.event?.subscriberPrice ?? "R$ 88"}
                        />
                      ) : null}
                      <DetailRow
                        icon={Users}
                        label="Vagas"
                        value={`${Math.max(selected.seats.total - selected.seats.taken, 0)} de ${selected.seats.total}`}
                      />
                      <DetailRow icon={Package} label="Materiais" value={selected.materials} />
                    </dl>

                    {selected.kind === "evento" && selected.event ? (
                      <div className="mt-4 rounded-xl border border-riso-magenta/40 bg-riso-magenta/10 p-4">
                        <p className="text-xs font-semibold uppercase tracking-wide text-riso-ink">
                          {selected.event.subscriberDiscount}
                        </p>
                        <p className="mt-1 text-xs text-riso-ink/75">
                          Valor para assinantes: {selected.event.subscriberPrice}. O evento mensal não
                          utiliza créditos dos planos mensais e possui inscrição e pagamento próprios.
                        </p>
                        <ul className="mt-3 space-y-1.5 text-sm text-riso-ink/85">
                          {selected.event.included.map((item) => (
                            <li key={item} className="flex items-start gap-2">
                              <span className="mt-1.5 h-1.5 w-1.5 shrink-0 bg-riso-magenta" aria-hidden="true" />
                              {item}
                            </li>
                          ))}
                        </ul>
                        {selected.event.noExperience ? (
                          <p className="mt-3 text-xs text-riso-ink/75">
                            Não é necessário possuir experiência prévia em pintura.
                          </p>
                        ) : null}
                      </div>
                    ) : null}

                    {selected.note ? (
                      <div className="mt-4 border-l-4 border-riso-yellow bg-riso-yellow/20 px-3 py-2">
                        <p className="text-xs leading-relaxed text-riso-ink/80">{selected.note}</p>
                        {selected.withdrawalNote ? (
                          <p className="mt-1 text-xs leading-relaxed text-riso-ink/80">
                            {selected.withdrawalNote}
                          </p>
                        ) : null}
                      </div>
                    ) : null}

                    <div className="mt-5 flex flex-col gap-2 sm:flex-row">
                      <button
                        type="button"
                        onClick={() => setDialogMode("inscricao")}
                        className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-riso-navy px-4 py-3 text-sm font-medium text-riso-paper transition-colors hover:bg-riso-ink"
                      >
                        Quero me inscrever
                        <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                      </button>
                      <a
                        href={whatsappHref(
                          `Olá! Tenho interesse na atividade "${selected.title}" (${selected.dateLabel}). Pode me contar mais?`,
                        ) ?? "#contato"}
                        target={whatsappHref() ? "_blank" : undefined}
                        rel={whatsappHref() ? "noreferrer" : undefined}
                        className="inline-flex items-center justify-center rounded-full border border-riso-ink/20 px-4 py-3 text-sm font-medium text-riso-ink transition-colors hover:bg-riso-ink hover:text-riso-paper"
                      >
                        Tirar dúvidas
                      </a>
                    </div>
                  </>
                ) : (
                  <>
                    <p className="text-xs font-medium text-riso-ink/70">Inscrição</p>
                    <h3 className="mt-1 text-[clamp(1.5rem,3.2vw,2rem)] font-bold leading-[1.12] tracking-[-0.02em]">
                      {selected.title}
                    </h3>
                    <p className="mt-1 text-sm text-riso-ink/70">
                      {selected.dateLabel} · {selected.time} · {selected.duration}
                      {selected.theme ? ` · ${selected.theme}` : ""}
                    </p>
                    <div className="mt-5">
                      <InscricaoForm key={selected.slug} defaultActivitySlug={selected.slug} compact />
                    </div>
                  </>
                )}
              </div>
            </div>
          ) : null}
        </DialogContent>
      </Dialog>
    </div>
  );
}
