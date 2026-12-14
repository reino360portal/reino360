'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import { getSupabase } from '../../../../lib/supabase';
import { type Mensagem, iniciais, horaCurta } from '../../../../lib/mensageiro';

interface MsgComAutor extends Mensagem {
  autorNome?: string;
}

export default function ConversaPage() {
  const params = useParams();
  const router = useRouter();
  const conversaId = String(params.id);
  const [meuId, setMeuId] = useState('');
  const [titulo, setTitulo] = useState('Conversa');
  const [ehGrupo, setEhGrupo] = useState(false);
  const [outroId, setOutroId] = useState<string | null>(null);
  const [mensagens, setMensagens] = useState<MsgComAutor[]>([]);
  const [texto, setTexto] = useState('');
  const [erro, setErro] = useState('');
  const [enviando, setEnviando] = useState(false);
  const [mostrarDenuncia, setMostrarDenuncia] = useState(false);
  const [motivo, setMotivo] = useState('');
  const [avisoModeracao, setAvisoModeracao] = useState('');
  const fimRef = useRef<HTMLDivElement>(null);
  const nomesRef = useRef<Map<string, string>>(new Map());

  const marcarLida = useCallback(
    async (uid: string) => {
      const supabase = getSupabase();
      await supabase
        .from('participantes')
        .update({ ultima_leitura: new Date().toISOString() })
        .eq('conversa_id', conversaId)
        .eq('perfil_id', uid);
    },
    [conversaId],
  );

  const nomeAutor = useCallback(async (autorId: string): Promise<string> => {
    if (nomesRef.current.has(autorId)) return nomesRef.current.get(autorId)!;
    const supabase = getSupabase();
    const { data } = await supabase.from('perfis_mensageiro').select('nome').eq('id', autorId).maybeSingle();
    const nome = data?.nome || 'Irmão(ã)';
    nomesRef.current.set(autorId, nome);
    return nome;
  }, []);

  useEffect(() => {
    (async () => {
      const supabase = getSupabase();
      const { data: sess } = await supabase.auth.getSession();
      if (!sess.session) {
        router.push('/mensagens/entrar');
        return;
      }
      const uid = sess.session.user.id;
      setMeuId(uid);

      const { data: conversa } = await supabase.from('conversas').select('*').eq('id', conversaId).maybeSingle();
      if (!conversa) {
        setErro('Conversa não encontrada.');
        return;
      }
      setEhGrupo(conversa.tipo === 'grupo');
      if (conversa.tipo === 'grupo') {
        setTitulo(`👥 ${conversa.titulo || 'Grupo'}`);
      } else {
        const { data: outros } = await supabase
          .from('participantes')
          .select('perfil_id')
          .eq('conversa_id', conversaId)
          .neq('perfil_id', uid);
        const oid = outros?.[0]?.perfil_id || null;
        setOutroId(oid);
        if (oid) setTitulo(await nomeAutor(oid));
      }

      const { data: msgs } = await supabase
        .from('mensagens_mensageiro')
        .select('*')
        .eq('conversa_id', conversaId)
        .order('criada_em', { ascending: true })
        .limit(200);
      const lista: MsgComAutor[] = [];
      for (const m of (msgs || []) as Mensagem[]) {
        lista.push({ ...m, autorNome: conversa.tipo === 'grupo' ? await nomeAutor(m.autor_id) : undefined });
      }
      setMensagens(lista);
      await marcarLida(uid);

      const canal = supabase
        .channel(`conversa-${conversaId}`)
        .on(
          'postgres_changes',
          { event: 'INSERT', schema: 'public', table: 'mensagens_mensageiro', filter: `conversa_id=eq.${conversaId}` },
          async (payload) => {
            const nova = payload.new as Mensagem;
            const nome = conversa.tipo === 'grupo' ? await nomeAutor(nova.autor_id) : undefined;
            setMensagens((atual) => (atual.some((m) => m.id === nova.id) ? atual : [...atual, { ...nova, autorNome: nome }]));
            if (nova.autor_id !== uid) await marcarLida(uid);
          },
        )
        .subscribe();
      return () => {
        supabase.removeChannel(canal);
      };
    })();
  }, [conversaId, router, marcarLida, nomeAutor]);

  useEffect(() => {
    fimRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [mensagens]);

  async function enviar(e: React.FormEvent) {
    e.preventDefault();
    const t = texto.trim();
    if (!t || !meuId) return;
    setErro('');
    setEnviando(true);
    const supabase = getSupabase();
    const { error } = await supabase.from('mensagens_mensageiro').insert({
      conversa_id: conversaId,
      autor_id: meuId,
      texto: t,
    });
    if (error) {
      setErro('Não foi possível enviar. Pode ser bloqueio, banimento ou falha de conexão.');
      setEnviando(false);
      return;
    }
    setTexto('');
    setEnviando(false);
    // Avisa os outros participantes por notificação (melhor esforço).
    try {
      const { data: sess } = await supabase.auth.getSession();
      if (sess.session) {
        await fetch('/api/mensagens/avisos', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${sess.session.access_token}`,
          },
          body: JSON.stringify({ conversa_id: conversaId, texto: t }),
        });
      }
    } catch {
      // Notificação é bônus; a mensagem já foi enviada.
    }
  }

  async function denunciar() {
    if (!outroId) return;
    const supabase = getSupabase();
    const { error } = await supabase.from('denuncias').insert({
      denunciante_id: meuId,
      denunciado_id: outroId,
      motivo: motivo.trim() || null,
    });
    if (error) {
      setErro('Não foi possível registrar a denúncia.');
      return;
    }
    setMostrarDenuncia(false);
    setMotivo('');
    setAvisoModeracao('Denúncia enviada. A equipe do Reino360 vai analisar. Obrigado por ajudar a cuidar do ambiente.');
  }

  async function bloquear() {
    if (!outroId) return;
    const supabase = getSupabase();
    const { error } = await supabase.from('bloqueios').insert({
      bloqueador_id: meuId,
      bloqueado_id: outroId,
    });
    if (error) {
      setErro('Não foi possível bloquear.');
      return;
    }
    router.push('/mensagens');
  }

  return (
    <div className="msg-app">
      <header className="msg-topo">
        <Link href="/mensagens" className="msg-topo-voltar">←</Link>
        <strong className="msg-topo-titulo">{titulo}</strong>
        {!ehGrupo && outroId && (
          <span className="msg-topo-acoes">
            <button type="button" className="msg-icone-btn" title="Denunciar" onClick={() => setMostrarDenuncia((v) => !v)}>
              ⚠️
            </button>
            <button type="button" className="msg-icone-btn" title="Bloquear" onClick={bloquear}>
              🚫
            </button>
          </span>
        )}
      </header>

      {mostrarDenuncia && (
        <div className="msg-denuncia">
          <p>Denunciar esta pessoa para a equipe do Reino360:</p>
          <input value={motivo} onChange={(e) => setMotivo(e.target.value)} placeholder="Motivo (opcional)" />
          <div>
            <button type="button" className="btn" onClick={denunciar}>
              Enviar denúncia
            </button>{' '}
            <button type="button" className="btn secondary" onClick={() => setMostrarDenuncia(false)}>
              Cancelar
            </button>
          </div>
        </div>
      )}
      {avisoModeracao && <p className="notice msg-aviso-mod">{avisoModeracao}</p>}
      {erro && <p className="error msg-aviso-mod">{erro}</p>}

      <div className="msg-fio">
        {mensagens.length === 0 && <p className="muted msg-vazio">Nenhuma mensagem ainda. Diga um "a paz do Senhor" para começar. 🙏</p>}
        {mensagens.map((m) => (
          <div key={m.id} className={m.autor_id === meuId ? 'msg-linha minha' : 'msg-linha'}>
            <div className={m.autor_id === meuId ? 'msg-bolha minha' : 'msg-bolha'}>
              {ehGrupo && m.autor_id !== meuId && <span className="msg-autor">{m.autorNome}</span>}
              <span>{m.apagada ? 'Mensagem apagada.' : m.texto}</span>
              <span className="msg-hora">{horaCurta(m.criada_em)}</span>
            </div>
          </div>
        ))}
        <div ref={fimRef} />
      </div>

      <form className="msg-enviar" onSubmit={enviar}>
        <input
          value={texto}
          onChange={(e) => setTexto(e.target.value)}
          placeholder="Escreva uma mensagem..."
          maxLength={2000}
        />
        <button className="btn" type="submit" disabled={enviando || !texto.trim()}>
          Enviar
        </button>
      </form>
    </div>
  );
}
