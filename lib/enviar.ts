// ---------- Envio pelo WhatsApp (com um toque) ----------
// Não há disparo automático: a igreja toca no botão e o WhatsApp abre com
// a mensagem pronta — ela escolhe o grupo ou o contato e envia. O disparo
// automático agendado precisaria da API do WhatsApp Business, que não
// está ligada. Mensagens em texto simples, sem emoji.

import { getVersiculoDoDia } from './versiculo-do-dia';

// Mensagem pronta do versículo do dia, com o nome da igreja.
export function mensagemVersiculoDoDia(
  igrejaNome: string,
  data: Date = new Date(),
): string {
  const v = getVersiculoDoDia(data);
  return [
    `Versículo do dia — ${igrejaNome}`,
    `Palavra: ${v.palavra}`,
    '',
    `“${v.texto}”`,
    v.referencia,
    '',
    'Reino360',
  ].join('\n');
}

// Mensagem pronta de um aviso do mural, com o nome da igreja.
export function mensagemAviso(
  igrejaNome: string,
  titulo: string,
  conteudo: string,
): string {
  return [`Aviso — ${igrejaNome}`, titulo, '', conteudo].join('\n');
}

// Normaliza um telefone brasileiro para o wa.me: só dígitos. Com 10 ou
// 11 dígitos (DDD + número), prefixa o DDI 55. Com 12 ou 13 dígitos
// começando com 55, usa como está. Qualquer outro formato retorna null.
export function normalizarTelefoneWaMe(
  telefone: string | null | undefined,
): string | null {
  if (!telefone) return null;
  const digitos = telefone.replace(/\D/g, '');
  if (digitos.length === 10 || digitos.length === 11) return `55${digitos}`;
  if (
    (digitos.length === 12 || digitos.length === 13) &&
    digitos.startsWith('55')
  ) {
    return digitos;
  }
  return null;
}

// Link do WhatsApp com a mensagem pronta. Com telefone, abre a conversa
// com o membro; sem telefone, abre o WhatsApp para a igreja escolher o
// grupo ou o contato.
export function linkWhatsApp(
  mensagem: string,
  telefoneWaMe?: string | null,
): string {
  const texto = encodeURIComponent(mensagem);
  return telefoneWaMe
    ? `https://wa.me/${telefoneWaMe}?text=${texto}`
    : `https://wa.me/?text=${texto}`;
}
