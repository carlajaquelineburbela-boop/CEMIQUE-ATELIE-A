/**
 * Ponto único de integração com o sistema de agendamento.
 *
 * Hoje esta função apenas devolve o resultado local usado pela confirmação:
 * o site não envia dados para nenhum servidor. Quando o agendamento real for
 * conectado (por exemplo, uma função de backend no Enter Cloud), basta trocar
 * o corpo desta função por essa chamada e manter o mesmo contrato para o
 * formulário continuar funcionando.
 */
export type PreInscricaoPayload = {
  nome: string;
  email: string;
  telefone: string;
  atividadeSlug: string;
  modalidade: string;
};

export type PreInscricaoResult = {
  delivery: "local";
  schedulingConnected: false;
};

export async function enviarPreInscricao(
  payload: PreInscricaoPayload,
): Promise<PreInscricaoResult> {
  void payload;
  return { delivery: "local", schedulingConnected: false };
}
