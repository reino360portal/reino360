'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { getSupabase } from '../../../lib/supabase';
import { type PerfilMensageiro, iniciais } from '../../../lib/mensageiro';

export default function BuscarPessoasPage() {
  const router = useRouter();
  const [busca, setBusca] = useState('');
  const [resultados, setResultados] = useState<PerfilMensageiro[]>([]);
  const [meuId, setMeuId] = useState('');
  const [erro, setErro] = useState('');
  const [abrindo, setAbrindo] = useState('');

  useEffect(() => {
    (async () => {
      const supabase = getSupabase();
      const { data: sess } = await supabase.auth.getSession();
      if (!sess.session) {
        router.push('/mensagens/entrar');
        return;
      }
      setMeuId(sess.session.user.id);
      const { data } = await supabase
        .from('perfis_mensageiro')
        .select('*')
        .neq('id', sess.session.user.id)
        .eq('banido', false)
        .order('nome')
        .limit(30);
      setResultados((data || []) as PerfilMensageiro[]);
    })();
  }, [router]);

  useEffect(() => {
    if (!meuId) return;
    const termo = busca.trim();
    const timer = setTimeout(async () => {
      const supabase = getSupabase();
      let q = supabase
        .from('perfis_mensageiro')
        .select('*')
        .neq('id', meuId)
        .eq('banido', false)
        .order('nome')
        .limit(30);
      if (termo) q = q.or(`nome.ilike.%${termo}%,usuario.ilike.%${termo}%`);
      const { data } = await q;
      setResultados((data || []) as PerfilMensageiro[]);
    }, 300);
    return () => clearTimeout(timer);
  }, [busca, meuId]);

  async function conversar(outro: PerfilMensageiro) {
    setErro('');
    setAbrindo(outro.id);
    const supabase = getSupabase();
    const { data: bloqueios } = await supabase
      .from('bloqueios')
      .select('bloqueado_id')
      .eq('bloqueador_id', meuId)
      .eq('bloqueado_id', outro.id);
    if (bloqueios && bloqueios.length > 0) {
      setErro('Você bloqueou esta pessoa. Para conversar, desbloqueie na conversa antiga.');
      setAbrindo('');
      return;
    }
    const { data, error } = await supabase.rpc('criar_conversa_direta', { p_outro: outro.id });
    if (error || !data) {
      setErro('Não foi possível abrir a conversa. Tente de novo.');
      setAbrindo('');
      return;
    }
    router.push(`/mensagens/conversa/${data}`);
  }

  return (
    <div className="msg-app">
      <header className="msg-topo">
        <Link href="/mensagens" className="msg-topo-voltar">←</Link>
        <strong>Nova conversa</strong>
      </header>
      <div className="msg-corpo">
        <input
          className="msg-busca"
          value={busca}
          onChange={(e) => setBusca(e.target.value)}
          placeholder="Buscar pelo nome ou @usuário..."
        />
        {erro && <p className="error">{erro}</p>}
        {resultados.length === 0 ? (
          <p className="muted">Nenhuma pessoa encontrada.</p>
        ) : (
          <ul className="msg-lista">
            {resultados.map((p) => (
              <li key={p.id}>
                <button type="button" className="msg-item" onClick={() => conversar(p)} disabled={abrindo === p.id}>
                  <span className="msg-avatar">{iniciais(p.nome)}</span>
                  <span className="msg-item-texto">
                    <span className="msg-item-nome">{p.nome}</span>
                    <span className="msg-item-ultima">@{p.usuario}</span>
                  </span>
                  {abrindo === p.id && <span className="muted">abrindo...</span>}
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
