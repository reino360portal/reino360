// Reino360 Mensagens — tipos e utilidades do mensageiro (Fase 1).

export interface PerfilMensageiro {
  id: string;
  nome: string;
  usuario: string;
  foto_url: string | null;
  banido: boolean;
  criado_em: string;
}

export interface Conversa {
  id: string;
  tipo: 'direta' | 'grupo';
  titulo: string | null;
  criada_em: string;
}

export interface Mensagem {
  id: string;
  conversa_id: string;
  autor_id: string;
  texto: string;
  criada_em: string;
  apagada: boolean;
}

export const GRUPO_GERAL_ID = '00000000-0000-0000-0000-000000000360';

export function iniciais(nome: string): string {
  const partes = nome.trim().split(/\s+/);
  const a = partes[0]?.[0] || '?';
  const b = partes.length > 1 ? partes[partes.length - 1][0] : '';
  return (a + b).toUpperCase();
}

export function horaCurta(iso: string): string {
  const d = new Date(iso);
  const hoje = new Date();
  const mesmoDia =
    d.getDate() === hoje.getDate() &&
    d.getMonth() === hoje.getMonth() &&
    d.getFullYear() === hoje.getFullYear();
  if (mesmoDia) {
    return d.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' });
  }
  return d.toLocaleDateString('pt-BR', { day: '2-digit', month: '2-digit' });
}

export function urlBase64ParaUint8(base64: string): Uint8Array {
  const padding = '='.repeat((4 - (base64.length % 4)) % 4);
  const b64 = (base64 + padding).replace(/-/g, '+').replace(/_/g, '/');
  const raw = atob(b64);
  const arr = new Uint8Array(raw.length);
  for (let i = 0; i < raw.length; i++) arr[i] = raw.charCodeAt(i);
  return arr;
}

// Regras exibidas no cadastro do mensageiro (aceite obrigatório).
export const REGRAS_MENSAGEIRO = [
  'Este é um ambiente cristão: trate todos com respeito.',
  'Proibido: ofensas, conteúdo adulto, spam, propaganda enganosa e pedir dinheiro a outros usuários.',
  'Quem quebrar as regras pode ter mensagens apagadas e a conta banida, sem aviso prévio.',
  'Viu algo errado? Use o botão Denunciar. Você também pode bloquear qualquer pessoa.',
  'Nunca compartilhe sua senha. A equipe do Reino360 nunca pede senha por mensagem.',
];
