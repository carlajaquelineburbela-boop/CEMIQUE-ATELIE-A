"use client";

import { useMemo, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Info, MessageCircle, Pencil } from "lucide-react";
import {
  activities,
  activityBySlug,
  allowedModalities,
  modalityLabels,
  whatsappHref,
  type Activity,
  type ModalityValue,
} from "@/data/cemique";
import { enviarPreInscricao } from "@/lib/pre-inscricao";
import { cn } from "@/lib/utils";

type FormState = {
  nome: string;
  email: string;
  telefone: string;
  atividade: string;
  modalidade: ModalityValue | "";
};

type FieldErrors = Partial<Record<keyof FormState, string>>;

type Confirmation = {
  form: FormState;
  activity: Activity;
};

const planContext = {
  rascunho: { name: "Rascunho", credits: 4, hours: 6, price: "R$ 220/mês" },
  artista: { name: "Artista", credits: 8, hours: 12, price: "R$ 400/mês" },
  galeria: { name: "Galeria", credits: 12, hours: 18, price: "R$ 540/mês" },
} as const;

type PlanSlug = keyof typeof planContext;

const subscribeToPlan = () => () => {};

function getPlanSlug(): PlanSlug | null {
  if (typeof window === "undefined") return null;
  const slug = new URLSearchParams(window.location.search).get("plano");
  return slug && slug in planContext ? (slug as PlanSlug) : null;
}

const inputClass =
  "mt-1.5 w-full rounded-xl border border-riso-ink/15 bg-riso-paper px-3.5 py-3 text-sm text-riso-ink placeholder:text-riso-ink/45 transition-colors focus:border-riso-cyan focus:outline-none focus:ring-2 focus:ring-riso-cyan/15";

function validate(form: FormState): FieldErrors {
  const errors: FieldErrors = {};
  if (!form.nome.trim() || form.nome.trim().length < 3) {
    errors.nome = "Conte como você quer ser chamado (pelo menos 3 letras).";
  }
  if (!form.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(form.email.trim())) {
    errors.email = "Informe um e-mail válido para contato.";
  }
  const digits = form.telefone.replace(/\D/g, "");
  if (digits.length < 10 || digits.length > 13) {
    errors.telefone = "Informe um telefone com DDD, por exemplo (11) 90000-0000.";
  }
  if (!form.atividade) {
    errors.atividade = "Escolha a atividade em que você quer se inscrever.";
  }
  if (!form.modalidade) {
    errors.modalidade = "Escolha a modalidade de participação.";
  }
  return errors;
}

function modalityHelper(activity?: Activity): string {
  if (!activity) return "Selecione uma atividade para ver as modalidades disponíveis.";
  if (activity.kind === "evento") {
    return "Evento mensal com inscrição e pagamento próprios. Não consome créditos dos planos.";
  }
  return `${activity.priceLabel}. Cada crédito equivale a 1h30 de oficina.`;
}

export function InscricaoForm({
  defaultActivitySlug,
  compact = false,
  onDone,
}: {
  defaultActivitySlug?: string;
  compact?: boolean;
  onDone?: () => void;
}) {
  const initialActivity = defaultActivitySlug ? activityBySlug(defaultActivitySlug) : undefined;
  const [form, setForm] = useState<FormState>({
    nome: "",
    email: "",
    telefone: "",
    atividade: initialActivity?.slug ?? "",
    modalidade: initialActivity ? (allowedModalities(initialActivity)[0] as ModalityValue) : "",
  });
  const [errors, setErrors] = useState<FieldErrors>({});
  const [confirmation, setConfirmation] = useState<Confirmation | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const selectedPlan = useSyncExternalStore(subscribeToPlan, getPlanSlug, () => null);

  const selectedActivity = useMemo(() => activityBySlug(form.atividade), [form.atividade]);
  const allowed = selectedActivity
    ? allowedModalities(selectedActivity)
    : (Object.keys(modalityLabels) as ModalityValue[]);

  function update<K extends keyof FormState>(key: K, value: FormState[K]) {
    setForm((current) => ({ ...current, [key]: value }));
    setErrors((current) => ({ ...current, [key]: undefined }));
  }

  function handleActivityChange(slug: string) {
    const activity = activityBySlug(slug);
    const nextAllowed = activity ? allowedModalities(activity) : (Object.keys(modalityLabels) as ModalityValue[]);
    setForm((current) => ({
      ...current,
      atividade: slug,
      modalidade:
        current.modalidade && nextAllowed.includes(current.modalidade as ModalityValue)
          ? current.modalidade
          : selectedPlan && nextAllowed.includes("plano")
            ? "plano"
            : (nextAllowed[0] ?? ""),
    }));
    setErrors((current) => ({ ...current, atividade: undefined, modalidade: undefined }));
  }

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const nextErrors = validate(form);
    const activity = activityBySlug(form.atividade);
    if (!activity) nextErrors.atividade = "Escolha uma atividade válida da programação.";
    if (Object.keys(nextErrors).length > 0 || !activity) {
      setErrors(nextErrors);
      setConfirmation(null);
      return;
    }

    setErrors({});
    setSubmitError(null);
    setSubmitting(true);
    try {
      await enviarPreInscricao({
        nome: form.nome,
        email: form.email,
        telefone: form.telefone,
        atividadeSlug: form.atividade,
        modalidade: form.modalidade,
      });
      setConfirmation({ form: { ...form }, activity });
    } catch {
      setSubmitError(
        "Não foi possível preparar sua confirmação agora. Tente de novo ou fale com o ateliê pelos canais no rodapé.",
      );
    } finally {
      setSubmitting(false);
    }
  }

  function reset() {
    setConfirmation(null);
    setForm({
      nome: "",
      email: "",
      telefone: "",
      atividade: initialActivity?.slug ?? "",
      modalidade: initialActivity ? (allowedModalities(initialActivity)[0] as ModalityValue) : "",
    });
    setErrors({});
    setSubmitError(null);
    onDone?.();
  }

  if (confirmation) {
    return <ConfirmationPanel confirmation={confirmation} onEdit={() => setConfirmation(null)} onReset={reset} compact={compact} />;
  }

  return (
    <form onSubmit={handleSubmit} noValidate className={cn("relative", compact ? "space-y-4" : "space-y-5")}>
      <div className="flex items-start gap-3 rounded-2xl border border-riso-ink/15 border-l-4 border-l-riso-cyan bg-riso-paper px-3.5 py-3">
        <Info className="mt-0.5 h-4 w-4 shrink-0 text-riso-ink/65" aria-hidden="true" />
        <p className="text-xs leading-relaxed text-riso-ink/65">
          Este formulário registra uma <strong className="font-medium text-riso-ink">pré-inscrição</strong> no
          navegador. A vaga só é confirmada pelo contato do ateliê.
        </p>
      </div>

      {selectedPlan ? (
        <div className="rounded-2xl border border-riso-ink/15 border-l-4 border-l-riso-magenta bg-riso-paper px-3.5 py-3">
          <p className="text-[11px] font-medium text-riso-ink/65">Plano selecionado</p>
          <p className="mt-0.5 text-sm font-semibold text-riso-ink">
            {planContext[selectedPlan].name} · {planContext[selectedPlan].credits} créditos/mês
          </p>
          <p className="mt-1 text-xs leading-relaxed text-riso-ink/70">
            {planContext[selectedPlan].hours} horas de oficina por mês ·{" "}
            {planContext[selectedPlan].price}. Escolha uma oficina abaixo para usar seus créditos.
          </p>
        </div>
      ) : null}

      <div className={cn("grid gap-4", compact ? "grid-cols-1" : "sm:grid-cols-2")}>
        <div>
          <label htmlFor="nome" className="text-xs font-medium text-riso-ink/65">
            Nome <span className="text-riso-magenta-deep">*</span>
          </label>
          <input
            id="nome"
            name="nome"
            type="text"
            autoComplete="name"
            value={form.nome}
            onChange={(event) => update("nome", event.target.value)}
            placeholder="Como você quer ser chamado"
            aria-invalid={Boolean(errors.nome)}
            aria-describedby={errors.nome ? "erro-nome" : undefined}
            className={cn(inputClass, errors.nome && "border-riso-maroon")}
          />
          {errors.nome ? (
            <p id="erro-nome" role="alert" className="mt-1 text-xs text-riso-maroon">
              {errors.nome}
            </p>
          ) : null}
        </div>

        <div>
          <label htmlFor="telefone" className="text-xs font-medium text-riso-ink/65">
            Telefone / WhatsApp <span className="text-riso-magenta-deep">*</span>
          </label>
          <input
            id="telefone"
            name="telefone"
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            value={form.telefone}
            onChange={(event) => update("telefone", event.target.value)}
            placeholder="(00) 00000-0000"
            aria-invalid={Boolean(errors.telefone)}
            aria-describedby={errors.telefone ? "erro-telefone" : undefined}
            className={cn(inputClass, errors.telefone && "border-riso-maroon")}
          />
          {errors.telefone ? (
            <p id="erro-telefone" role="alert" className="mt-1 text-xs text-riso-maroon">
              {errors.telefone}
            </p>
          ) : null}
        </div>
      </div>

      <div>
        <label htmlFor="email" className="text-xs font-medium text-riso-ink/65">
          E-mail <span className="text-riso-magenta-deep">*</span>
        </label>
        <input
          id="email"
          name="email"
          type="email"
          autoComplete="email"
          value={form.email}
          onChange={(event) => update("email", event.target.value)}
          placeholder="voce@email.com"
          aria-invalid={Boolean(errors.email)}
          aria-describedby={errors.email ? "erro-email" : undefined}
          className={cn(inputClass, errors.email && "border-riso-maroon")}
        />
        {errors.email ? (
          <p id="erro-email" role="alert" className="mt-1 text-xs text-riso-maroon">
            {errors.email}
          </p>
        ) : null}
      </div>

      <div>
        <label htmlFor="atividade" className="text-xs font-medium text-riso-ink/65">
          Atividade desejada <span className="text-riso-magenta-deep">*</span>
        </label>
        <select
          id="atividade"
          name="atividade"
          value={form.atividade}
          onChange={(event) => handleActivityChange(event.target.value)}
          aria-invalid={Boolean(errors.atividade)}
          aria-describedby={errors.atividade ? "erro-atividade" : "ajuda-atividade"}
          className={cn(inputClass, errors.atividade && "border-riso-maroon")}
        >
          <option value="">Escolha uma atividade</option>
          {activities.map((activity) => (
            <option key={activity.slug} value={activity.slug}>
              {activity.dateLabel} · {activity.title}
              {activity.theme ? ` — ${activity.theme}` : ""} (
              {activity.kind === "oficina" ? "oficina" : "evento"})
            </option>
          ))}
        </select>
        <p id="ajuda-atividade" className="mt-1 text-xs leading-relaxed text-riso-ink/65">
          {modalityHelper(selectedActivity)}
        </p>
        {errors.atividade ? (
          <p id="erro-atividade" role="alert" className="mt-1 text-xs text-riso-maroon">
            {errors.atividade}
          </p>
        ) : null}
      </div>

      <div>
        <label htmlFor="modalidade" className="text-xs font-medium text-riso-ink/65">
          Modalidade de participação <span className="text-riso-magenta-deep">*</span>
        </label>
        <select
          id="modalidade"
          name="modalidade"
          value={form.modalidade}
          onChange={(event) => update("modalidade", event.target.value as ModalityValue)}
          aria-invalid={Boolean(errors.modalidade)}
          aria-describedby={errors.modalidade ? "erro-modalidade" : undefined}
          className={cn(inputClass, errors.modalidade && "border-riso-maroon")}
        >
          <option value="">Escolha a modalidade</option>
          {allowed.map((value) => (
            <option key={value} value={value}>
              {modalityLabels[value]}
            </option>
          ))}
        </select>
        {errors.modalidade ? (
          <p id="erro-modalidade" role="alert" className="mt-1 text-xs text-riso-maroon">
            {errors.modalidade}
          </p>
        ) : null}
      </div>

      {submitError ? (
        <p role="alert" className="rounded-2xl border border-riso-maroon/40 bg-riso-paper px-3.5 py-2.5 text-xs leading-relaxed text-riso-maroon">
          {submitError}
        </p>
      ) : null}

      <div className="flex flex-col gap-3 border-t border-riso-ink/10 pt-4 sm:flex-row sm:items-center sm:justify-between">
        <p className="max-w-xs text-[11px] leading-relaxed text-riso-ink/65">
          Seus dados ficam neste navegador e não são enviados automaticamente ao ateliê.
        </p>
        <button
          type="submit"
          disabled={submitting}
          className="inline-flex items-center justify-center gap-2 rounded-full bg-riso-navy px-5 py-3 text-sm font-medium text-riso-paper transition-colors hover:bg-riso-ink disabled:cursor-wait disabled:opacity-70"
        >
          {submitting ? "Preparando confirmação..." : "Ver confirmação"}
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>
    </form>
  );
}

function ConfirmationPanel({
  confirmation,
  onEdit,
  onReset,
  compact,
}: {
  confirmation: Confirmation;
  onEdit: () => void;
  onReset: () => void;
  compact: boolean;
}) {
  const { activity, form } = confirmation;
  const summary = [
    "Olá! Quero confirmar minha pré-inscrição no CEMIQUE.",
    `Nome: ${form.nome}`,
    `E-mail: ${form.email}`,
    `Telefone: ${form.telefone}`,
    `Atividade: ${activity.title} — ${activity.dateLabel}, ${activity.time} (${activity.duration})`,
    `Valor: ${activity.priceLabel}`,
    ...(activity.credits > 0
      ? [`Créditos: ${activity.credits} ${activity.credits > 1 ? "créditos" : "crédito"}`]
      : []),
    `Modalidade: ${form.modalidade ? modalityLabels[form.modalidade as ModalityValue] : "a combinar"}`,
  ].join("\n");
  const whatsapp = whatsappHref(summary);
  const summaryRows: Array<[string, string]> = [
    ["Atividade", `${activity.title} · ${activity.kind === "oficina" ? "Oficina" : "Evento"}`],
    ["Data e horário", `${activity.dateLabel} · ${activity.time} · ${activity.duration}`],
    ...(activity.theme ? ([["Tema sugerido", activity.theme]] as Array<[string, string]>) : []),
    ["Valor", activity.priceLabel],
    ...(activity.credits > 0
      ? ([["Créditos", `${activity.credits} ${activity.credits > 1 ? "créditos" : "crédito"}`]] as Array<
          [string, string]
        >)
      : []),
    ["Modalidade", form.modalidade ? modalityLabels[form.modalidade as ModalityValue] : "A combinar"],
    ["Materiais", activity.materials],
    ["Nome", form.nome],
    ["E-mail", form.email],
    ["Telefone", form.telefone],
  ];

  return (
    <div className={cn("relative", compact ? "space-y-4" : "space-y-5")} aria-live="polite">
      <div className="flex items-start gap-4 rounded-2xl bg-riso-green p-4 text-riso-ink">
        <CheckCircle2 className="mt-0.5 h-7 w-7 shrink-0" aria-hidden="true" />
        <div>
          <p className="text-xs font-medium text-riso-ink">Pré-inscrição preenchida</p>
          <h3 className="mt-1 text-xl font-bold leading-tight">Agora é só confirmar.</h3>
          <p className="mt-2 text-xs leading-relaxed text-riso-ink">
            Seus dados <strong className="font-medium text-riso-ink">não foram enviados</strong> ao CEMIQUE e
            a vaga ainda não está reservada. Use o resumo abaixo para finalizar com o ateliê.
          </p>
        </div>
      </div>

      <dl className="divide-y divide-riso-ink/10 overflow-hidden rounded-2xl border border-riso-ink/10 bg-riso-paper">
        {summaryRows.map(([label, value]) => (
          <div key={label} className="grid gap-1 px-4 py-2.5 sm:grid-cols-[130px_1fr] sm:gap-3">
            <dt className="text-[11px] font-medium text-riso-ink/65">{label}</dt>
            <dd className="text-xs leading-relaxed text-riso-ink/80">{value}</dd>
          </div>
        ))}
      </dl>

      <div className="rounded-2xl border border-riso-ink/10 p-4">
        <p className="text-sm font-medium">Como finalizar</p>
        <ol className="mt-2.5 space-y-2 text-xs leading-relaxed text-riso-ink/65">
          <li className="flex gap-2">
            <span className="font-medium text-riso-ink/65">1.</span>
            {whatsapp
              ? "Envie o resumo pelo WhatsApp e confirme sua vaga com o ateliê."
              : "Use os canais no rodapé para falar com o ateliê. O canal de WhatsApp ainda está em configuração."}
          </li>
          <li className="flex gap-2">
            <span className="font-medium text-riso-ink/65">2.</span>
            Combine o pagamento e as condições da atividade diretamente com o ateliê.
          </li>
          <li className="flex gap-2">
            <span className="font-medium text-riso-ink/65">3.</span>
            Aguarde a confirmação do ateliê. A vaga só é garantida depois desse contato.
          </li>
        </ol>
      </div>

      <div className="flex flex-col gap-2 sm:flex-row">
        {whatsapp ? (
          <a
            href={whatsapp}
            target="_blank"
            rel="noreferrer"
            className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-riso-cyan px-4 py-3 text-sm font-medium text-riso-ink transition-colors hover:bg-riso-navy hover:text-riso-paper"
          >
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            Enviar resumo no WhatsApp
          </a>
        ) : (
          <Link
            href="#contato"
            className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-riso-cyan px-4 py-3 text-sm font-medium text-riso-ink transition-colors hover:bg-riso-navy hover:text-riso-paper"
          >
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            Ver canais de contato
          </Link>
        )}
        <button
          type="button"
          onClick={onEdit}
          className="inline-flex items-center justify-center gap-2 rounded-full border border-riso-ink/15 px-4 py-3 text-sm font-medium text-riso-ink transition-colors hover:bg-riso-ink hover:text-riso-paper"
        >
          <Pencil className="h-3.5 w-3.5" aria-hidden="true" />
          Corrigir dados
        </button>
        <button
          type="button"
          onClick={onReset}
          className="inline-flex items-center justify-center rounded-full px-4 py-3 text-sm font-medium text-riso-ink/65 transition-colors hover:text-riso-ink"
        >
          Nova inscrição
        </button>
      </div>
    </div>
  );
}
