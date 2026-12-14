'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { getSupabase, isSupabaseConfigured } from '../../lib/supabase';
import {
  type PerfilMensageiro,
  type Conversa,
  iniciais,
  horaCurta,
  urlBase64ParaUint8,
  REGRAS_MENSAGEIRO,
} from '../../lib/mensageiro';

interface ItemConversa {
  conversa: Conversa;
  nome: string;
  usuario: string | null;
  ultimaTexto: string | null;
  ultimaHora: string | null;
  naoLidas: number;
}

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: string }>;
}

export default function MensagensHomePage() {
  const router = useRouter();
  const [estado, setEstado] = useState<'carregando' | 'fora' | 'sem-perfil' | 'dentro'>('carregando');
  const [perfil, setPerfil] = useState<PerfilMensageiro | null>(null);
  const [itens, setItens] = useState<ItemConversa[]>([]);
  const [erro, setErro] = useState('');
  const installPrompt = useRef<BeforeInstallPromptEvent | null>(null);
  const [podeInstalar, setPodeInstalar] = useState(false);

  // Formulário de criação do perfil
  const [nome, setNome] = useState('');
  const [usuario, setUsuario] = useState('');
  const [aceite, setAceite] = useState(false);
  const [salvando, setSalvando] = useState(false);

  useEffect(() => {
    const handler = (e: Event) => {
      e.preventDefault();
      installPrompt.current = e as BeforeInstallPromptEvent;
      setPodeInstalar(true);
    };
    window.addEventListener('beforeinstallprompt', handler);
    if ('serviceWorker' in navigator) {
      navigator.serviceWorker.register('/sw.js').catch(() => {});
    }
    return () => window.removeEventListener('beforeinstallprompt', handler);
  }, []);

  const carregar = useCallback(async () => {
    if (!isSupabaseConfigured()) {
      setErro('O mensageiro ainda não foi ativado.');
      setEstado('fora');
      return;
    }
    const supabase = getSupabase();
    const { data: sess } = await supabase.auth.getSession();
    if (!sess.session) {
      setEstado('fora');
      return;
    }
    const meuId = sess.session.user.id;
    const { data: meuPerfil } = await supabase
      .from('perfis_mensageiro')
      .select('*')
      .eq('id', meuId)
      .maybeSingle();
    if (!meuPerfil) {
      setEstado('sem-perfil');
      return;
    }
    setPerfil(meuPerfil as PerfilMensageiro);
    setEstado('dentro');

    const { data: minhas } = await supabase
      .from('participantes')
      .select('conversa_id, ultima_leitura')
      .eq('perfil_id', meuId);
    if (!minhas || minhas.length === 0) {
      setItens([]);
      return;
    }
    const ids = minhas.map((m) => m.conversa_id);
    const leitura = new Map(minhas.map((m) => [m.conversa_id, m.ultima_leitura]));
    const { data: conversas } = await supabase.from('conversas').select('*').in('id', ids);
    const lista: ItemConversa[] = [];
    for (const c of (conversas || []) as Conversa[]) {
      let nomeExib = c.titulo || 'Conversa';
      let usuarioExib: string | null = null;
      if (c.tipo === 'direta') {
        const { data: outros } = await supabase
          .from('participantes')
          .select('perfil_id')
          .eq('conversa_id', c.id)
          .neq('perfil_id', meuId);
        const outroId = outros?.[0]?.perfil_id;
        if (outroId) {
          const { data: p } = await supabase
            .from('perfis_mensageiro')
            .select('nome, usuario')
            .eq('id', outroId)
            .maybeSingle();
          if (p) {
            nomeExib = p.nome;
            usuarioExib = p.usuario;
          }
        }
      }
      const { data: ult } = await supabase
        .from('mensagens_mensageiro')
        .select('texto, criada_em, autor_id')
        .eq('conversa_id', c.id)
        .eq('apagada', false)
        .order('criada_em', { ascending: false })
        .limit(1)
        .maybeSingle();
      const { count } = await supabase
        .from('mensagens_mensageiro')
        .select('id', { count: 'exact', head: true })
        .eq('conversa_id', c.id)
        .neq('autor_id', meuId)
        .gt('criada_em', leitura.get(c.id) || '1970-01-01');
      lista.push({
        conversa: c,
        nome: nomeExib,
        usuario: usuarioExib,
        ultimaTexto: ult ? (ult.autor_id === meuId ? `Você: ${ult.texto}` : ult.texto) : null,
        ultimaHora: ult ? ult.criada_em : null,
        naoLidas: count || 0,
      });
    }
    lista.sort((a, b) => {
      if (a.conversa.tipo === 'grupo' && b.conversa.tipo !== 'grupo') return -1;
      if (b.conversa.tipo === 'grupo' && a.conversa.tipo !== 'grupo') return 1;
      return (b.ultimaHora || '').localeCompare(a.ultimaHora || '');
    });
    setItens(lista);
  }, []);

  useEffect(() => {
    carregar();
  }, [carregar]);

  async function instalar() {
    if (installPrompt.current) {
      await installPrompt.current.prompt();
      const escolha = await installPrompt.current.userChoice;
      if (escolha.outcome === 'accepted') setPodeInstalar(false);
    }
  }

  async function criarPerfil(e: React.FormEvent) {
    e.preventDefault();
    setErro('');
    const u = usuario.trim().toLowerCase();
    if (!/^[a-z0-9_.]{3,30}$/.test(u)) {
      setErro('O @usuário precisa ter de 3 a 30 caracteres: só letras minúsculas, números, ponto ou _.');
      return;
    }
    if (!aceite) {
      setErro('Para criar a conta, é preciso aceitar as regras do mensageiro.');
      return;
    }
    setSalvando(true);
    const supabase = getSupabase();
    const { data: sess } = await supabase.auth.getSession();
    if (!sess.session) {
      setSalvando(false);
      setEstado('fora');
      return;
    }
    const { error } = await supabase.from('perfis_mensageiro').insert({
      id: sess.session.user.id,
      nome: nome.trim(),
      usuario: u,
      aceitou_termos_em: new Date().toISOString(),
    });
    if (error) {
      setErro(
        error.message.includes('perfis_mensageiro_usuario_key') ||
          error.message.includes('duplicate')
          ? 'Esse @usuário já existe. Escolha outro.'
          : `Não foi possível criar o perfil: ${error.message}`,
      );
      setSalvando(false);
      return;
    }
    setSalvando(false);
    carregar();
  }

  async function ativarNotificacoes() {
    try {
      const chave = process.env.NEXT_PUBLIC_VAPID_PUBLIC_KEY || '';
      if (!chave || !('serviceWorker' in navigator) || !('PushManager' in window)) {
        setErro('Este aparelho não aceita notificações do mensageiro.');
        return;
      }
      const permissao = await Notification.requestPermission();
      if (permissao !== 'granted') {
        setErro('Você não autorizou as notificações.');
        return;
      }
      const registro = await navigator.serviceWorker.register('/sw.js');
      const sub = await registro.pushManager.subscribe({
        userVisibleOnly: true,
        applicationServerKey: urlBase64ParaUint8(chave) as BufferSource,
      });
      const json = sub.toJSON();
      const supabase = getSupabase();
      if (perfil && json.keys) {
        await supabase.from('mensagens_push').upsert(
          {
            perfil_id: perfil.id,
            endpoint: sub.endpoint,
            p256dh: json.keys.p256dh,
            auth: json.keys.auth,
          },
          { onConflict: 'endpoint' },
        );
      }
      setErro('');
      alert('Notificações ativadas! Você será avisado quando chegar mensagem nova.');
    } catch {
      setErro('Não foi possível ativar as notificações neste aparelho.');
    }
  }

  async function sair() {
    await getSupabase().auth.signOut();
    setPerfil(null);
    setEstado('fora');
  }

  if (estado === 'carregando') {
    return (
      <div className="msg-app">
        <div className="msg-corpo">
          <p className="muted">Carregando o Reino360 Mensagens...</p>
        </div>
      </div>
    );
  }

  if (estado === 'fora') {
    return (
      <div className="msg-app">
        <div className="msg-corpo msg-inicial">
          <img src="/icon-mensagens-512.png" alt="Reino360 Mensagens" className="msg-logo" />
          <h1>Reino360 Mensagens</h1>
          <p>
            O mensageiro cristão do Reino360: converse com irmãos e irmãs de todo
            o Brasil, participe do grupo geral e faça novas amizades na fé.
          </p>
          <p className="muted">Grátis, aberto a qualquer pessoa. Baixe pelo site — sem loja de aplicativos.</p>
          {erro && <p className="error">{erro}</p>}
          <div className="msg-botoes">
            <Link className="btn" href="/mensagens/entrar">
              Entrar / Criar conta
            </Link>
            {podeInstalar && (
              <button className="btn secondary" type="button" onClick={instalar}>
                📲 Instalar o aplicativo
              </button>
            )}
          </div>
          <p className="muted msg-dica-instalar">
            No iPhone: toque em Compartilhar e depois em "Adicionar à Tela de Início".
          </p>
        </div>
      </div>
    );
  }

  if (estado === 'sem-perfil') {
    return (
      <div className="msg-app">
        <header className="msg-topo">
          <strong>Reino360 Mensagens</strong>
        </header>
        <div className="msg-corpo msg-form">
          <h1>Crie seu perfil</h1>
          <p className="muted">Falta só escolher seu nome e seu @usuário no mensageiro.</p>
          <form onSubmit={criarPerfil}>
            <label>
              Seu nome
              <input value={nome} onChange={(e) => setNome(e.target.value)} required maxLength={60} />
            </label>
            <label>
              @usuário (como as pessoas te encontram)
              <input
                value={usuario}
                onChange={(e) => setUsuario(e.target.value.toLowerCase())}
                required
                placeholder="ex.: maria.silva"
              />
            </label>
            <div className="msg-regras">
              <strong>Regras do Reino360 Mensagens</strong>
              <ul>
                {REGRAS_MENSAGEIRO.map((r) => (
                  <li key={r}>{r}</li>
                ))}
              </ul>
              <label className="mostrar-senha">
                <input type="checkbox" checked={aceite} onChange={(e) => setAceite(e.target.checked)} />{' '}
                Li e aceito as regras
              </label>
            </div>
            {erro && <p className="error">{erro}</p>}
            <button className="btn" type="submit" disabled={salvando}>
              {salvando ? 'Criando...' : 'Criar meu perfil'}
            </button>{' '}
            <button className="btn secondary" type="button" onClick={sair}>
              Sair
            </button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="msg-app">
      <header className="msg-topo">
        <strong>💬 Reino360 Mensagens</strong>
        <span className="msg-topo-acoes">
          {podeInstalar && (
            <button type="button" className="msg-icone-btn" onClick={instalar} title="Instalar o aplicativo">
              📲
            </button>
          )}
          <button type="button" className="msg-icone-btn" onClick={ativarNotificacoes} title="Ativar notificações">
            🔔
          </button>
          <button type="button" className="msg-icone-btn" onClick={sair} title="Sair">
            🚪
          </button>
        </span>
      </header>
      <div className="msg-corpo">
        <p className="muted msg-ola">
          Olá, {perfil?.nome} · @{perfil?.usuario}
        </p>
        {erro && <p className="error">{erro}</p>}
        <Link className="btn msg-nova" href="/mensagens/buscar">
          ➕ Nova conversa
        </Link>
        {itens.length === 0 ? (
          <p className="muted">Nenhuma conversa ainda. Toque em "Nova conversa" para começar.</p>
        ) : (
          <ul className="msg-lista">
            {itens.map((item) => (
              <li key={item.conversa.id}>
                <button
                  type="button"
                  className="msg-item"
                  onClick={() => router.push(`/mensagens/conversa/${item.conversa.id}`)}
                >
                  <span className="msg-avatar">{item.conversa.tipo === 'grupo' ? '👥' : iniciais(item.nome)}</span>
                  <span className="msg-item-texto">
                    <span className="msg-item-nome">
                      {item.nome}
                      {item.usuario ? <span className="muted"> @{item.usuario}</span> : null}
                    </span>
                    <span className="msg-item-ultima">{item.ultimaTexto || 'Toque para conversar'}</span>
                  </span>
                  <span className="msg-item-lado">
                    {item.ultimaHora && <span className="msg-item-hora">{horaCurta(item.ultimaHora)}</span>}
                    {item.naoLidas > 0 && <span className="msg-badge">{item.naoLidas}</span>}
                  </span>
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
