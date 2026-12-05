import { getSupabase, isSupabaseConfigured } from './supabase';

// ---------- Devocional do Dia ----------
// Vídeo devocional publicado todo dia pela rotina do portal: o arquivo
// fica no bucket "devocionais" do Storage e a linha nesta tabela guarda
// título, versículo e data. A página inicial mostra o devocional mais
// recente (data <= hoje); sem nenhum publicado, ela continua mostrando
// o Versículo do Dia (fallback no componente DevocionalDoDia).
// Depende da migration supabase/migrations/007_devocional_do_dia.sql.

export interface DevocionalVideo {
  id: string;
  titulo: string;
  versiculo: string | null;
  video_url: string;
  capa_url: string | null;
  data: string; // AAAA-MM-DD
  created_at: string;
}

// Data de hoje no fuso do visitante, no formato AAAA-MM-DD, para
// comparar com a coluna "data" (date) sem erro de fuso horário.
function hojeLocal(): string {
  const agora = new Date();
  const mes = String(agora.getMonth() + 1).padStart(2, '0');
  const dia = String(agora.getDate()).padStart(2, '0');
  return `${agora.getFullYear()}-${mes}-${dia}`;
}

// O devocional atual: a linha mais recente com data <= hoje.
// Devolve null se o Supabase não estiver configurado, se a tabela
// ainda não existir (migration 007 não rodada) ou se nada foi
// publicado até hoje.
export async function getDevocionalAtual(): Promise<DevocionalVideo | null> {
  if (!isSupabaseConfigured()) return null;
  try {
    const { data, error } = await getSupabase()
      .from('devocional_videos')
      .select('*')
      .lte('data', hojeLocal())
      .order('data', { ascending: false })
      .limit(1)
      .maybeSingle();
    if (error || !data) return null;
    return data as DevocionalVideo;
  } catch {
    return null;
  }
}
