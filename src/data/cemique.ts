/**
 * Conteúdo editável do site do CEMIQUE.
 *
 * Tudo o que ainda não foi confirmado pelo ateliê está reunido aqui e aparece
 * na interface como provisório: endereço, telefone, Instagram, datas, valores,
 * vagas e regras de modalidade. Substitua os campos vazios e as datas
 * demonstrativas quando os dados reais existirem. Nenhum dado de contato é
 * inventado no código.
 */

export const site = {
  name: "CEMIQUE",
  tagline: "Pintura, encontro e expressão.",
  shortPitch:
    "Ateliê de pintura para jovens adultos com oficinas, eventos e planos mensais. Materiais inclusos e espaço para criar sem experiência prévia.",
  mission:
    "A pintura é uma forma de expressão, convivência e criação de vínculos. O CEMIQUE oferece um espaço acolhedor para experimentar, aprender e passar tempo com outras pessoas.",
};

export type ActivityKind = "oficina" | "evento";
export type ActivityModalities = "avulso" | "plano" | "ambos";
export type RisoTone = "cyan" | "magenta" | "yellow" | "paper";

export type Activity = {
  slug: string;
  title: string;
  kind: ActivityKind;
  theme?: string;
  description: string;
  technique: string;
  techniqueKey?: string;
  dateISO: string;
  dateLabel: string;
  monthKey: string;
  monthLabel: string;
  time: string;
  duration: string;
  credits: number;
  seats: { taken: number; total: number };
  materials: string;
  priceLabel: string;
  modalities: ActivityModalities;
  image?: { src: string; alt: string };
  tone: RisoTone;
  highlight?: boolean;
  event?: {
    location: string;
    included: string[];
    subscriberPrice: string;
    subscriberDiscount: string;
    noCredits: boolean;
    noExperience: boolean;
  };
  note?: string;
  withdrawalNote?: string;
};

export const activities: Activity[] = [
  {
    slug: "pintura-com-guache",
    title: "Pintura com guache",
    kind: "oficina",
    theme: "Primeiras camadas",
    description:
      "Explore as possibilidades das cores, misturas e sobreposições utilizando tinta guache sobre tela.",
    technique: "Pintura com guache",
    techniqueKey: "guache",
    dateISO: "2026-12-03",
    dateLabel: "3 dez 2026",
    monthKey: "2026-12",
    monthLabel: "Dezembro 2026",
    time: "10h",
    duration: "1h30",
    credits: 1,
    seats: { taken: 7, total: 12 },
    materials: "Materiais inclusos.",
    priceLabel: "R$ 65 ou 1 crédito",
    modalities: "ambos",
    image: { src: "/images/oficina-pintura.webp", alt: "Pessoas pintando em uma mesa do ateliê" },
    tone: "yellow",
    highlight: true,
  },
  {
    slug: "pintura-em-aquarela",
    title: "Pintura em aquarela",
    kind: "oficina",
    theme: "Paisagens afetivas",
    description:
      "Experimente a transparência, a fluidez e as misturas da aquarela, utilizando paisagens e memórias como possíveis inspirações.",
    technique: "Pintura em aquarela",
    techniqueKey: "aquarela",
    dateISO: "2026-12-05",
    dateLabel: "5 dez 2026",
    monthKey: "2026-12",
    monthLabel: "Dezembro 2026",
    time: "14h30",
    duration: "1h30",
    credits: 1,
    seats: { taken: 4, total: 10 },
    materials: "Materiais inclusos.",
    priceLabel: "R$ 65 ou 1 crédito",
    modalities: "ambos",
    image: { src: "/images/hero-atelie.webp", alt: "Pincéis, tintas e papéis sobre a mesa do ateliê" },
    tone: "cyan",
    highlight: true,
  },
  {
    slug: "pintura-com-giz-pastel",
    title: "Pintura com giz pastel",
    kind: "oficina",
    theme: "Entre cores e sentimentos",
    description:
      "Explore texturas, gestos e combinações de cores como formas de expressão pessoal.",
    technique: "Pintura com giz pastel",
    techniqueKey: "giz-pastel",
    dateISO: "2026-12-08",
    dateLabel: "8 dez 2026",
    monthKey: "2026-12",
    monthLabel: "Dezembro 2026",
    time: "19h",
    duration: "1h30",
    credits: 1,
    seats: { taken: 5, total: 12 },
    materials: "Materiais inclusos.",
    priceLabel: "R$ 65 ou 1 crédito",
    modalities: "ambos",
    image: { src: "/images/espaco-materiais.webp", alt: "Materiais e pigmentos sobre uma prateleira do ateliê" },
    tone: "magenta",
    highlight: true,
  },
  {
    slug: "pintura-a-oleo",
    title: "Pintura a óleo",
    kind: "oficina",
    theme: "Memórias em cores",
    description:
      "Experimente a riqueza das cores, as possibilidades de mistura e a construção de composições utilizando tinta a óleo.",
    technique: "Pintura a óleo",
    techniqueKey: "oleo",
    dateISO: "2026-12-10",
    dateLabel: "10 dez 2026",
    monthKey: "2026-12",
    monthLabel: "Dezembro 2026",
    time: "10h",
    duration: "3h",
    credits: 2,
    seats: { taken: 3, total: 8 },
    materials: "Materiais inclusos.",
    priceLabel: "R$ 130 ou 2 créditos",
    modalities: "ambos",
    image: { src: "/images/aluguel-salas.webp", alt: "Cavaletes e telas preparados em uma sala do ateliê" },
    tone: "paper",
    note:
      "Devido ao tempo de secagem da tinta a óleo, sua obra poderá permanecer no ateliê para retirada posterior ou continuidade em uma próxima oficina.",
    withdrawalNote:
      "Você será avisado pelo WhatsApp quando sua pintura estiver disponível para retirada.",
  },
  {
    slug: "pintura-acrilica",
    title: "Pintura acrílica",
    kind: "oficina",
    theme: "Retrato sem rosto",
    description:
      "Explore formas, cores e elementos que representam identidades e experiências sem a necessidade de reproduzir um rosto.",
    technique: "Pintura acrílica",
    techniqueKey: "acrilica",
    dateISO: "2026-12-15",
    dateLabel: "15 dez 2026",
    monthKey: "2026-12",
    monthLabel: "Dezembro 2026",
    time: "19h",
    duration: "1h30",
    credits: 1,
    seats: { taken: 6, total: 12 },
    materials: "Materiais inclusos.",
    priceLabel: "R$ 65 ou 1 crédito",
    modalities: "ambos",
    image: { src: "/images/espaco-mesas.webp", alt: "Mesas e telas preparadas para uma oficina no ateliê" },
    tone: "cyan",
  },
  {
    slug: "pintura-com-tecnica-mista",
    title: "Pintura com técnica mista",
    kind: "oficina",
    theme: "Pigmentos e colagens",
    description:
      "Experimente diferentes materiais, recortes, tintas e sobreposições na construção de uma composição livre.",
    technique: "Pintura com técnica mista",
    techniqueKey: "mista",
    dateISO: "2026-12-17",
    dateLabel: "17 dez 2026",
    monthKey: "2026-12",
    monthLabel: "Dezembro 2026",
    time: "14h30",
    duration: "1h30",
    credits: 1,
    seats: { taken: 2, total: 10 },
    materials: "Materiais inclusos.",
    priceLabel: "R$ 65 ou 1 crédito",
    modalities: "ambos",
    image: { src: "/images/espaco-convivencia.webp", alt: "Ambiente de convivência do ateliê com trabalhos na parede" },
    tone: "yellow",
  },
  {
    slug: "pintando-por-ai",
    title: "Pintando por aí",
    kind: "evento",
    description:
      "Que tal levar a criatividade para fora do ateliê? Vamos explorar as cores da natureza, experimentar novas formas de expressão e compartilhar um piquenique coletivo. Um encontro para criar, conhecer pessoas e aproveitar novas experiências em meio à natureza.",
    technique: "Pintura ao ar livre",
    dateISO: "2026-12-12",
    dateLabel: "12 dez 2026",
    monthKey: "2026-12",
    monthLabel: "Dezembro 2026",
    time: "Horário a confirmar",
    duration: "3 horas",
    credits: 0,
    seats: { taken: 8, total: 20 },
    materials: "Materiais de pintura, piquenique e ecobag inclusos.",
    priceLabel: "R$ 110",
    modalities: "avulso",
    image: {
      src: "/images/pintando-por-ai.webp",
      alt: "Jovens adultos pintando e fazendo piquenique ao ar livre no Parque Barigui",
    },
    tone: "magenta",
    highlight: true,
    event: {
      location: "Parque Barigui — Curitiba, PR",
      included: [
        "Materiais de pintura.",
        "Experiência artística ao ar livre.",
        "Piquenique coletivo.",
        "Ecobag exclusiva do CEMIQUE.",
      ],
      subscriberPrice: "R$ 88",
      subscriberDiscount: "20% de desconto para assinantes Artista e Galeria",
      noCredits: true,
      noExperience: true,
    },
  },
];

export const activityFilters = {
  kinds: [
    { value: "todas", label: "Todas as atividades" },
    { value: "oficina", label: "Oficinas de pintura" },
    { value: "evento", label: "Evento mensal" },
  ],
  dates: [
    { value: "todas", label: "Todas as datas" },
    { value: "2026-12-03", label: "3 dez 2026" },
    { value: "2026-12-05", label: "5 dez 2026" },
    { value: "2026-12-08", label: "8 dez 2026" },
    { value: "2026-12-10", label: "10 dez 2026" },
    { value: "2026-12-12", label: "12 dez 2026" },
    { value: "2026-12-15", label: "15 dez 2026" },
    { value: "2026-12-17", label: "17 dez 2026" },
  ],
  techniques: [
    { value: "todas", label: "Todas as técnicas" },
    { value: "guache", label: "Guache" },
    { value: "aquarela", label: "Aquarela" },
    { value: "giz-pastel", label: "Giz pastel" },
    { value: "oleo", label: "Óleo" },
    { value: "acrilica", label: "Acrílica" },
    { value: "mista", label: "Técnica mista" },
  ],
};

export const modalityLabels = {
  avulso: "Participação avulsa",
  plano: "Plano de créditos",
  orientacao: "Quero orientação do ateliê",
} as const;

export type ModalityValue = keyof typeof modalityLabels;

export function allowedModalities(activity: Activity): ModalityValue[] {
  if (activity.modalities === "avulso") return ["avulso", "orientacao"];
  if (activity.modalities === "plano") return ["plano", "orientacao"];
  return ["avulso", "plano", "orientacao"];
}

export type Service = {
  slug: string;
  number: string;
  title: string;
  kicker: string;
  description: string;
  bullets: string[];
  cta: { label: string; href: string };
  image?: { src: string; alt: string };
  tone: RisoTone;
};

export const services: Service[] = [
  {
    slug: "oficinas",
    number: "01",
    title: "Oficinas de pintura",
    kicker: "Oficinas de pintura",
    description:
      "Aulas e encontros com diferentes técnicas de pintura, pensados para quem quer começar ou desenvolver a prática. Não é preciso experiência prévia.",
    bullets: ["Turmas pequenas", "Materiais inclusos", "Para iniciantes"],
    cta: { label: "Ver oficinas na programação", href: "/programacao" },
    image: { src: "/images/oficina-pintura.webp", alt: "Participantes pintando em uma oficina do CEMIQUE" },
    tone: "yellow",
  },
  {
    slug: "eventos",
    number: "02",
    title: "Eventos mensais",
    kicker: "Encontros temáticos",
    description:
      "Eventos de pintura com música e tempo para conversar. Uma opção leve para ir sozinho ou com amigos, sem compromisso.",
    bullets: ["Programação própria", "Para ir sozinho ou acompanhado", "Materiais inclusos"],
    cta: { label: "Ver eventos na programação", href: "/programacao" },
    image: { src: "/images/evento-especial.webp", alt: "Encontro noturno de pintura coletiva no ateliê" },
    tone: "magenta",
  },
  {
    slug: "salas",
    number: "03",
    title: "Aluguel de salas",
    kicker: "Seu grupo no ateliê",
    description:
      "Alugue o espaço para aulas, encontros de equipe ou celebrações. A configuração e os materiais são combinados conforme a sua proposta.",
    bullets: ["Uso por período", "Configuração a combinar", "Condições sob consulta"],
    cta: { label: "Conversar sobre o espaço", href: "#contato" },
    image: { src: "/images/aluguel-salas.webp", alt: "Sala do ateliê preparada com mesas, telas e materiais para um grupo" },
    tone: "cyan",
  },
  {
    slug: "planos",
    number: "04",
    title: "Planos de créditos",
    kicker: "Planos mensais",
    description:
      "Use créditos mensais para participar das atividades elegíveis, com flexibilidade para encaixar a pintura na sua rotina.",
    bullets: ["Planos Rascunho, Artista e Galeria", "4, 8 ou 12 créditos mensais", "A partir de R$ 220/mês"],
    cta: { label: "Comparar os planos", href: "/experiencias#planos" },
    tone: "paper",
  },
  {
    slug: "avulso",
    number: "05",
    title: "Participação avulsa",
    kicker: "Uma atividade por vez",
    description:
      "Participe de uma oficina ou evento sem contratar plano. A inscrição é feita por atividade, sujeita às vagas.",
    bullets: ["Inscrição por atividade", "Depende das vagas", "Ideal para começar"],
    cta: { label: "Encontrar uma atividade", href: "/programacao" },
    tone: "yellow",
  },
];

export type Plan = {
  credits: number;
  name: string;
  pitch: string;
  bullets: string[];
  tone: RisoTone;
  featured?: boolean;
};

export const plans: Plan[] = [
  {
    credits: 4,
    name: "Rascunho",
    pitch: "Para manter um encontro por mês e experimentar sem compromisso.",
    bullets: [
      "4 créditos mensais",
      "Atividades elegíveis da programação",
      "Materiais inclusos nas oficinas",
      "Escolha conforme as vagas",
    ],
    tone: "cyan" as RisoTone,
  },
  {
    credits: 8,
    name: "Artista",
    pitch: "Para pintar com mais frequência e variar as técnicas.",
    bullets: [
      "8 créditos mensais",
      "Atividades elegíveis da programação",
      "Materiais inclusos nas oficinas",
      "Escolha conforme as vagas",
    ],
    tone: "yellow" as RisoTone,
    featured: true,
  },
  {
    credits: 12,
    name: "Galeria",
    pitch: "Para quem quer fazer da pintura um hábito e participar dos encontros coletivos.",
    bullets: [
      "12 créditos mensais",
      "Atividades elegíveis da programação",
      "Materiais inclusos nas oficinas",
      "Escolha conforme as vagas",
    ],
    tone: "paper" as RisoTone,
  },
];

export const processSteps = [
  {
    number: "01",
    title: "Escolha sua atividade",
    description:
      "Veja a programação, a técnica, a data e o que está incluso. Se você gostar da proposta, já pode se inscrever.",
    tone: "cyan" as RisoTone,
  },
  {
    number: "02",
    title: "Envie sua inscrição",
    description:
      "Preencha seus dados e confirme os detalhes com o ateliê pelo WhatsApp ou pelos canais no rodapé.",
    tone: "yellow" as RisoTone,
  },
  {
    number: "03",
    title: "Conheça o espaço",
    description:
      "Na chegada, você conhece a mesa, os materiais e quem vai orientar a atividade. Não precisa levar nada.",
    tone: "magenta" as RisoTone,
  },
  {
    number: "04",
    title: "Pinte e converse",
    description:
      "Aproveite o encontro, experimente novas técnicas e compartilhe o processo com o grupo.",
    tone: "paper" as RisoTone,
  },
  {
    number: "05",
    title: "Volte quando quiser",
    description:
      "Conheça as próximas atividades e os planos de créditos se quiser pintar com mais frequência.",
    tone: "cyan" as RisoTone,
  },
];

export const spaceGallery = [
  {
    title: "Recepção",
    description:
      "O primeiro contato com o CEMIQUE. Um espaço de acolhimento, orientação e preparação para as experiências do ateliê.",
    src: "/images/fachada-cemique.webp",
    alt: "Fachada e entrada do ateliê CEMIQUE, com plantas e luz natural",
  },
  {
    title: "Área de convivência",
    description:
      "Um cantinho para relaxar, conversar, conhecer novas pessoas e aproveitar o tempo antes ou depois das oficinas.",
    src: "/images/convivencia.webp",
    alt: "Área de convivência com mesas de madeira, plantas e trabalhos nas paredes",
  },
  {
    title: "Salas de pintura",
    description:
      "Ambientes preparados para a experimentação artística, com mesas coletivas, materiais disponíveis e liberdade para criar no seu próprio ritmo.",
    src: "/images/salas-pintura.webp",
    alt: "Sala de pintura com mesas, cavaletes e materiais artísticos",
  },
  {
    title: "Espaços para grupos",
    description:
      "Ambientes reserváveis para experiências coletivas, encontros e desenvolvimento de projetos artísticos em grupo.",
    src: "/images/espacos-grupos.webp",
    alt: "Espaço flexível com mesas coletivas, divisórias modulares e materiais para atividades em grupo",
  },
];

export const spaceFeatures = [
  {
    title: "Ambientes flexíveis",
    description:
      "Divisórias modulares permitem adaptar a configuração das salas para diferentes atividades e propostas artísticas.",
  },
  {
    title: "Criação coletiva",
    description:
      "A disposição das mesas e dos mobiliários favorece a troca de experiências, a interação espontânea e o compartilhamento de ideias.",
  },
  {
    title: "Conforto e autonomia",
    description:
      "Os ambientes são organizados para que cada participante tenha liberdade para criar, interagir e aproveitar a experiência no seu próprio ritmo.",
  },
];

export const faqs = [
  {
    question: "Preciso ter experiência em pintura?",
    answer:
      "Não! As oficinas são abertas a diferentes níveis de experiência. Nossa equipe estará disponível para auxiliar você com os materiais e as técnicas de pintura, respeitando seu ritmo e sua liberdade criativa.",
  },
  {
    question: "Posso participar sem conhecer ninguém?",
    answer:
      "Claro! Você não precisa vir acompanhado. O CEMIQUE é um espaço para conhecer novas pessoas e compartilhar experiências, sem a obrigação de interagir o tempo todo.",
  },
  {
    question: "Como funcionam as oficinas?",
    answer:
      "Nossas oficinas começam com um momento de respiração e focalização, seguido pela apresentação da técnica e pela pintura livre, com orientação técnica sempre que necessário.",
  },
  {
    question: "Preciso seguir o tema sugerido da oficina?",
    answer:
      "Não. Os temas são apenas sugestões para estimular a criatividade. Você tem liberdade para desenvolver suas próprias ideias e experimentar diferentes possibilidades dentro da técnica escolhida.",
  },
  {
    question: "Os materiais estão inclusos?",
    answer:
      "Sim! O CEMIQUE disponibiliza os materiais necessários para a realização das oficinas. Você também pode trazer seus próprios materiais, caso prefira.",
  },
  {
    question: "Como funcionam os planos de créditos?",
    answer:
      "Os planos Rascunho, Artista e Galeria disponibilizam, respectivamente, 4, 8 e 12 créditos mensais. Cada crédito corresponde a 1h30 de oficina. As oficinas de 3 horas utilizam 2 créditos. Você pode distribuir seus créditos entre as atividades disponíveis na programação.",
  },
  {
    question: "Posso participar sem contratar um plano?",
    answer:
      "Sim! A modalidade Sketch permite participar de oficinas avulsas, sem compromisso mensal. As oficinas de 1h30 custam R$ 65 e as de 3 horas custam R$ 130.",
  },
  {
    question: "Como faço minha inscrição?",
    answer:
      "Escolha uma atividade na página de programação e siga as etapas de inscrição pelo site. Você também pode realizar seu agendamento através do WhatsApp do CEMIQUE.",
  },
  {
    question: "Posso deixar minha pintura no ateliê?",
    answer:
      "Sim! As obras que precisam de mais tempo de secagem, como as pinturas a óleo, podem permanecer temporariamente no ateliê para retirada posterior ou continuidade em uma próxima oficina.",
  },
  {
    question: "Os eventos mensais estão inclusos nos planos?",
    answer:
      "Os eventos mensais possuem inscrições e valores independentes dos créditos mensais. Entretanto, os assinantes dos planos Artista e Galeria recebem 20% de desconto nessas experiências.",
  },
  {
    question: "Posso reservar uma sala para meu grupo?",
    answer:
      "Sim! O CEMIQUE disponibiliza espaços para atividades artísticas em grupo, pelo valor de R$ 150 por hora, com materiais e limpeza após a utilização inclusos.",
  },
  {
    question: "O ateliê é acessível?",
    answer:
      "O CEMIQUE busca proporcionar experiências inclusivas e acolhedoras. Caso você tenha alguma necessidade específica de acessibilidade ou adaptação, converse com nossa equipe antes da sua visita.",
  },
];

export const roomRental = {
  pricePerHour: 150,
  maxParticipants: 12,
  included: [
    "Sala reservada exclusivamente para o grupo durante o período contratado.",
    "Mesas e mobiliário para atividades artísticas.",
    "Materiais de pintura do ateliê.",
    "Limpeza após a utilização.",
  ],
} as const;

export const demo = {
  label: "Conteúdo demonstrativo",
  scheduleNote:
    "Datas, horários, valores e vagas desta programação são ilustrativos. O ateliê confirma as informações no contato.",
  dataNote:
    "Endereço, telefone, e-mail, Instagram e horários ainda estão em confirmação.",
};

export const contact = {
  whatsappNumber: "", // mantenha vazio até o número oficial ser confirmado
  whatsappDisplay: "(41) 9XXXX-XXXX",
  instagramHandle: "", // sem "@"; preencha quando a conta oficial for confirmada
  instagramDisplay: "@cemique.atelie",
  email: "", // preencha quando o endereço de e-mail for confirmado
  emailDisplay: "contato@cemique.com.br",
  addressLines: [] as string[],
  addressDisplay: "Rebouças — Curitiba, PR.",
  locationLong: "Rebouças — Curitiba, Paraná.",
  hoursDisplay:
    "Segunda a sexta: 10h às 21h · Sábados: 9h às 18h · Domingos: conforme a programação de eventos mensais.",
  hoursLines: [
    "Segunda a sexta: 10h às 21h.",
    "Sábados: 9h às 18h.",
    "Domingos: conforme a programação de eventos mensais.",
  ],
  mapsUrl: "",
  accessibilityNote:
    "As informações de acessibilidade física ainda estão em levantamento. Fale com o ateliê antes da inscrição para conversar sobre necessidades específicas.",
};

export const WHATSAPP_MESSAGE =
  "Olá! Vim pelo site do CEMIQUE e quero saber mais sobre as atividades.";

export function whatsappHref(message: string = WHATSAPP_MESSAGE): string | null {
  if (!contact.whatsappNumber) return null;
  return `https://wa.me/${contact.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export function instagramHref(): string | null {
  if (!contact.instagramHandle) return null;
  return `https://instagram.com/${contact.instagramHandle}`;
}

export function mailtoHref(): string | null {
  if (!contact.email) return null;
  return `mailto:${contact.email}`;
}

export function activityBySlug(slug: string): Activity | undefined {
  return activities.find((activity) => activity.slug === slug);
}

export const navigation = [
  { key: "nav.home", href: "/" },
  { key: "nav.about", href: "/sobre" },
  { key: "nav.experiences", href: "/experiencias" },
  { key: "nav.schedule", href: "/programacao" },
  { key: "nav.space", href: "/espaco" },
  { key: "nav.contact", href: "#contato" },
] as const;
