"use client";

import { useMemo, useState } from "react";
import { ArrowUpRight, CheckCircle2, Info } from "lucide-react";
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { roomRental } from "@/data/cemique";
import { cn } from "@/lib/utils";

type ReservaForm = {
  responsavel: string;
  email: string;
  telefone: string;
  data: string;
  horario: string;
  horas: string;
  participantes: string;
  atividade: string;
  observacoes: string;
};

type FieldErrors = Partial<Record<keyof ReservaForm, string>>;

const initialForm: ReservaForm = {
  responsavel: "",
  email: "",
  telefone: "",
  data: "",
  horario: "",
  horas: "2",
  participantes: "4",
  atividade: "",
  observacoes: "",
};

const inputClass =
  "mt-1.5 w-full rounded-xl border border-riso-ink/15 bg-riso-paper px-3.5 py-2.5 text-sm text-riso-ink placeholder:text-riso-ink/45 transition-colors focus:border-riso-cyan focus:outline-none focus:ring-2 focus:ring-riso-cyan/15";

const brl = (value: number) =>
  value.toLocaleString("pt-BR", { style: "currency", currency: "BRL", maximumFractionDigits: 0 });

function formatDate(value: string) {
  if (!value) return "";
  return new Date(`${value}T12:00:00`).toLocaleDateString("pt-BR", {
    day: "2-digit",
    month: "long",
    year: "numeric",
  });
}

function validate(form: ReservaForm): FieldErrors {
  const errors: FieldErrors = {};
  if (form.responsavel.trim().length < 3) {
    errors.responsavel = "Informe o nome de quem será responsável pela reserva.";
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(form.email.trim())) {
    errors.email = "Informe um e-mail válido.";
  }
  if (form.telefone.replace(/\D/g, "").length < 10) {
    errors.telefone = "Informe um telefone com DDD.";
  }
  if (!form.data) errors.data = "Escolha a data desejada.";
  if (!form.horario) errors.horario = "Escolha o horário de início.";
  const hours = Number(form.horas);
  if (!Number.isInteger(hours) || hours < 1 || hours > 8) {
    errors.horas = "Escolha entre 1 e 8 horas.";
  }
  const participants = Number(form.participantes);
  if (!Number.isInteger(participants) || participants < 1) {
    errors.participantes = "Informe pelo menos uma pessoa.";
  } else if (participants > roomRental.maxParticipants) {
    errors.participantes = `A sala comporta até ${roomRental.maxParticipants} pessoas.`;
  }
  if (!form.atividade.trim()) {
    errors.atividade = "Conte brevemente o que você pretende fazer.";
  }
  return errors;
}

export function SalaReservaDialog() {
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState<ReservaForm>(initialForm);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [confirmation, setConfirmation] = useState<ReservaForm | null>(null);

  const hours = Number(form.horas) || 0;
  const total = useMemo(() => hours * roomRental.pricePerHour, [hours]);

  function update<K extends keyof ReservaForm>(key: K, value: ReservaForm[K]) {
    setForm((current) => ({ ...current, [key]: value }));
    setErrors((current) => ({ ...current, [key]: undefined }));
  }

  function handleOpenChange(next: boolean) {
    setOpen(next);
    if (!next) setConfirmation(null);
  }

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const nextErrors = validate(form);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;
    setConfirmation({ ...form });
  }

  function reset() {
    setConfirmation(null);
    setForm(initialForm);
    setErrors({});
  }

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogTrigger asChild>
        <button
          type="button"
          className="inline-flex items-center gap-2 bg-riso-navy px-5 py-3 text-sm font-medium text-riso-paper transition-colors hover:bg-riso-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-riso-cyan"
        >
          Reservar espaço
          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
        </button>
      </DialogTrigger>

      <DialogContent className="max-h-[90vh] w-[calc(100vw-2rem)] max-w-3xl overflow-y-auto border-riso-ink/15 bg-riso-paper p-5 text-riso-ink sm:rounded-3xl sm:p-7">
        <DialogHeader>
          <DialogTitle className="text-2xl font-bold leading-tight tracking-[-0.02em]">
            {confirmation ? "Pré-reserva preparada." : "Reserve a sala do CEMIQUE."}
          </DialogTitle>
          <DialogDescription className="text-sm leading-relaxed text-riso-ink/65">
            {confirmation
              ? "Confira o resumo da solicitação demonstrativa."
              : "Preencha os dados da sua atividade. A reserva é confirmada pelo ateliê."}
          </DialogDescription>
        </DialogHeader>

        {confirmation ? (
          <div className="mt-2 space-y-4">
            <div className="flex items-start gap-3 border border-riso-cyan/35 bg-riso-cyan/10 p-4">
              <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-riso-cyan" aria-hidden="true" />
              <div>
                <h3 className="text-sm font-semibold">Tudo pronto para sua solicitação.</h3>
                <p className="mt-1 text-xs leading-relaxed text-riso-ink/70">
                  Este formulário é demonstrativo: nenhuma reserva foi confirmada e nenhuma cobrança
                  foi realizada. O ateliê fará a confirmação e o alinhamento dos detalhes.
                </p>
              </div>
            </div>

            <dl className="grid gap-x-6 gap-y-3 border-y border-riso-ink/15 py-4 text-sm sm:grid-cols-2">
              <div>
                <dt className="text-[11px] text-riso-ink/55">Responsável</dt>
                <dd className="mt-0.5 font-medium">{confirmation.responsavel}</dd>
              </div>
              <div>
                <dt className="text-[11px] text-riso-ink/55">Contato</dt>
                <dd className="mt-0.5 break-words">{confirmation.email} · {confirmation.telefone}</dd>
              </div>
              <div>
                <dt className="text-[11px] text-riso-ink/55">Data e horário</dt>
                <dd className="mt-0.5 font-medium">
                  {formatDate(confirmation.data)} · {confirmation.horario}
                </dd>
              </div>
              <div>
                <dt className="text-[11px] text-riso-ink/55">Duração</dt>
                <dd className="mt-0.5">{confirmation.horas} {Number(confirmation.horas) === 1 ? "hora" : "horas"}</dd>
              </div>
              <div>
                <dt className="text-[11px] text-riso-ink/55">Participantes</dt>
                <dd className="mt-0.5">{confirmation.participantes} pessoas</dd>
              </div>
              <div>
                <dt className="text-[11px] text-riso-ink/55">Valor estimado</dt>
                <dd className="mt-0.5 font-semibold">
                  {brl(Number(confirmation.horas) * roomRental.pricePerHour)}
                </dd>
              </div>
              <div className="sm:col-span-2">
                <dt className="text-[11px] text-riso-ink/55">Atividade pretendida</dt>
                <dd className="mt-0.5 text-riso-ink/80">{confirmation.atividade}</dd>
              </div>
              {confirmation.observacoes ? (
                <div className="sm:col-span-2">
                  <dt className="text-[11px] text-riso-ink/55">Observações</dt>
                  <dd className="mt-0.5 text-riso-ink/80">{confirmation.observacoes}</dd>
                </div>
              ) : null}
            </dl>

            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={reset}
                className="border border-riso-ink/20 px-4 py-2.5 text-sm font-medium transition-colors hover:border-riso-ink hover:bg-riso-ink hover:text-riso-paper"
              >
                Fazer nova solicitação
              </button>
              <DialogClose asChild>
                <button
                  type="button"
                  className="bg-riso-navy px-4 py-2.5 text-sm font-medium text-riso-paper transition-colors hover:bg-riso-ink"
                >
                  Fechar
                </button>
              </DialogClose>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} noValidate className="mt-2 space-y-4">
            <div className="flex items-start gap-3 border-l-4 border-riso-cyan bg-riso-cyan/10 px-3.5 py-3">
              <Info className="mt-0.5 h-4 w-4 shrink-0 text-riso-ink/65" aria-hidden="true" />
              <p className="text-xs leading-relaxed text-riso-ink/70">
                <strong className="font-medium text-riso-ink">Reserva demonstrativa.</strong> Nenhuma
                cobrança é realizada neste site. Capacidade máxima da sala:{" "}
                {roomRental.maxParticipants} pessoas.
              </p>
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              <div className="sm:col-span-2">
                <label htmlFor="reserva-responsavel" className="text-xs font-medium text-riso-ink/65">
                  Nome do responsável <span className="text-riso-magenta-deep">*</span>
                </label>
                <input
                  id="reserva-responsavel"
                  value={form.responsavel}
                  onChange={(event) => update("responsavel", event.target.value)}
                  autoComplete="name"
                  placeholder="Quem vai organizar o encontro?"
                  aria-invalid={Boolean(errors.responsavel)}
                  className={cn(inputClass, errors.responsavel && "border-riso-maroon")}
                />
                {errors.responsavel ? <p className="mt-1 text-xs text-riso-maroon">{errors.responsavel}</p> : null}
              </div>

              <div>
                <label htmlFor="reserva-email" className="text-xs font-medium text-riso-ink/65">
                  E-mail <span className="text-riso-magenta-deep">*</span>
                </label>
                <input
                  id="reserva-email"
                  type="email"
                  value={form.email}
                  onChange={(event) => update("email", event.target.value)}
                  autoComplete="email"
                  placeholder="voce@email.com"
                  aria-invalid={Boolean(errors.email)}
                  className={cn(inputClass, errors.email && "border-riso-maroon")}
                />
                {errors.email ? <p className="mt-1 text-xs text-riso-maroon">{errors.email}</p> : null}
              </div>

              <div>
                <label htmlFor="reserva-telefone" className="text-xs font-medium text-riso-ink/65">
                  Telefone / WhatsApp <span className="text-riso-magenta-deep">*</span>
                </label>
                <input
                  id="reserva-telefone"
                  type="tel"
                  value={form.telefone}
                  onChange={(event) => update("telefone", event.target.value)}
                  autoComplete="tel"
                  placeholder="(41) 90000-0000"
                  aria-invalid={Boolean(errors.telefone)}
                  className={cn(inputClass, errors.telefone && "border-riso-maroon")}
                />
                {errors.telefone ? <p className="mt-1 text-xs text-riso-maroon">{errors.telefone}</p> : null}
              </div>

              <div>
                <label htmlFor="reserva-data" className="text-xs font-medium text-riso-ink/65">
                  Data desejada <span className="text-riso-magenta-deep">*</span>
                </label>
                <input
                  id="reserva-data"
                  type="date"
                  value={form.data}
                  onChange={(event) => update("data", event.target.value)}
                  aria-invalid={Boolean(errors.data)}
                  className={cn(inputClass, errors.data && "border-riso-maroon")}
                />
                {errors.data ? <p className="mt-1 text-xs text-riso-maroon">{errors.data}</p> : null}
              </div>

              <div>
                <label htmlFor="reserva-horario" className="text-xs font-medium text-riso-ink/65">
                  Horário desejado <span className="text-riso-magenta-deep">*</span>
                </label>
                <input
                  id="reserva-horario"
                  type="time"
                  value={form.horario}
                  onChange={(event) => update("horario", event.target.value)}
                  aria-invalid={Boolean(errors.horario)}
                  className={cn(inputClass, errors.horario && "border-riso-maroon")}
                />
                {errors.horario ? <p className="mt-1 text-xs text-riso-maroon">{errors.horario}</p> : null}
              </div>

              <div>
                <label htmlFor="reserva-horas" className="text-xs font-medium text-riso-ink/65">
                  Quantidade de horas <span className="text-riso-magenta-deep">*</span>
                </label>
                <select
                  id="reserva-horas"
                  value={form.horas}
                  onChange={(event) => update("horas", event.target.value)}
                  className={inputClass}
                >
                  {[1, 2, 3, 4, 5, 6, 7, 8].map((value) => (
                    <option key={value} value={value}>
                      {value} {value === 1 ? "hora" : "horas"}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="reserva-participantes" className="text-xs font-medium text-riso-ink/65">
                  Número de participantes <span className="text-riso-magenta-deep">*</span>
                </label>
                <input
                  id="reserva-participantes"
                  type="number"
                  min={1}
                  max={roomRental.maxParticipants}
                  value={form.participantes}
                  onChange={(event) => update("participantes", event.target.value)}
                  aria-invalid={Boolean(errors.participantes)}
                  className={cn(inputClass, errors.participantes && "border-riso-maroon")}
                />
                {errors.participantes ? <p className="mt-1 text-xs text-riso-maroon">{errors.participantes}</p> : null}
              </div>

              <div className="sm:col-span-2">
                <label htmlFor="reserva-atividade" className="text-xs font-medium text-riso-ink/65">
                  Breve descrição da atividade <span className="text-riso-magenta-deep">*</span>
                </label>
                <textarea
                  id="reserva-atividade"
                  rows={3}
                  value={form.atividade}
                  onChange={(event) => update("atividade", event.target.value)}
                  placeholder="Conte o que o grupo pretende criar ou celebrar."
                  aria-invalid={Boolean(errors.atividade)}
                  className={cn(inputClass, "resize-y", errors.atividade && "border-riso-maroon")}
                />
                {errors.atividade ? <p className="mt-1 text-xs text-riso-maroon">{errors.atividade}</p> : null}
              </div>

              <div className="sm:col-span-2">
                <label htmlFor="reserva-observacoes" className="text-xs font-medium text-riso-ink/65">
                  Necessidades específicas ou observações <span className="font-normal text-riso-ink/45">(opcional)</span>
                </label>
                <textarea
                  id="reserva-observacoes"
                  rows={2}
                  value={form.observacoes}
                  onChange={(event) => update("observacoes", event.target.value)}
                  placeholder="Acessibilidade, materiais específicos, horários alternativos..."
                  className={cn(inputClass, "resize-y")}
                />
              </div>
            </div>

            <div className="flex flex-col gap-3 border-t border-riso-ink/15 pt-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="text-[11px] text-riso-ink/55">Valor estimado da reserva</p>
                <p className="text-2xl font-bold leading-tight">{brl(total)}</p>
                <p className="text-[11px] text-riso-ink/55">
                  {brl(roomRental.pricePerHour)} por hora · valor da sala, não por participante.
                </p>
              </div>
              <button
                type="submit"
                className="inline-flex items-center justify-center gap-2 bg-riso-navy px-5 py-3 text-sm font-medium text-riso-paper transition-colors hover:bg-riso-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-riso-cyan"
              >
                Solicitar reserva
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <p className="text-[11px] leading-relaxed text-riso-ink/55">
              O aluguel de salas não utiliza créditos dos planos mensais. A solicitação é demonstrativa
              e será confirmada diretamente com o ateliê.
            </p>
          </form>
        )}
      </DialogContent>
    </Dialog>
  );
}
