'use client';

import { useEffect, useState } from 'react';
import { getSupabase, isSupabaseConfigured } from '../../lib/supabase';
import { slugify, type ChurchPlan, type ChurchTipo } from '../../lib/types';
import { PIX_PLANOS, PIX_COMPROVANTE_EMAIL, PIX_CHAVE } from '../../lib/pix';

// Criar a página da igreja: só para igrejas pagantes (Pro ou Master).
// O pagamento é via Pix (QR Code + copia e cola) e a liberação do plano é
// manual: a igreja envia o comprovante para reino360oficial@gmail.com.
// O cadastro cria a igreja com plan_status "pendente" até a assinatura ser confirmada.
function PixPagamento({ plan }: { plan: ChurchPlan }) {
  const pix = PIX_PLANOS[plan];
  const [copiado, setCopiado] = useState(false);
  const [falhou, setFalhou] = useState(false);

  async function copiar() {
    // Tenta a área de transferência moderna; no celular ela pode ser
    // bloqueada, então usa o método antigo (textarea + execCommand) e,
    // se nada funcionar, avisa para copiar o código à mão.
    try {
      await navigator.clipboard.writeText(pix.copiaECola);
      setCopiado(true);
      setTimeout(() => setCopiado(false), 3000);
      return;
    } catch {
      // continua para o método alternativo
    }
    try {
      const area = document.createElement('textarea');
      area.value = pix.copiaECola;
      area.style.position = 'fixed';
      area.style.opacity = '0';
      document.body.appendChild(area);
      area.focus();
      area.select();
      document.execCommand('copy');
      document.body.removeChild(area);
      setCopiado(true);
      setTimeout(() => setCopiado(false), 3000);
    } catch {
      setFalhou(true);
    }
  }

  return (
    <div className="pix-box">
      <h2>Pagamento via Pix — Plano {pix.nome} ({pix.valor})</h2>
      <p>Escaneie o QR Code com o aplicativo do seu banco ou copie o código abaixo:</p>
      <img src={pix.qr} alt={`QR Code Pix do plano ${pix.nome}`} width={220} height={220} />
      <p>
        <button className="btn" type="button" onClick={copiar}>
          {copiado ? 'Código copiado!' : 'Copiar código Pix'}
        </button>
      </p>
      {falhou && <p className="error">Não consegui copiar automaticamente. Aperte e segure o código abaixo, toque em &ldquo;Selecionar tudo&rdquo; e depois em &ldquo;Copiar&rdquo;.</p>}
      <p className="pix-codigo" onClick={(e) => {
        const range = document.createRange();
        range.selectNodeContents(e.currentTarget);
        const sel = window.getSelection();
        sel?.removeAllRanges();
        sel?.addRange(range);
      }}>{pix.copiaECola}</p>
      <p className="muted">
        <strong>Não conseguiu escanear o QR Code nem colar o código?</strong> Pague
        pela chave Pix (e-mail) <strong>{PIX_CHAVE}</strong>: no aplicativo do seu
        banco, toque em Pix &rarr; Pagar com chave, digite a chave e o valor do
        plano, e escreva o nome da sua igreja na descrição do pagamento.
      </p>
      <p className="muted">
        Depois de pagar, envie o comprovante para {PIX_COMPROVANTE_EMAIL} com o
        nome da igreja, para liberarmos o painel completo.
      </p>
    </div>
  );
}

// Pagamento automático via Asaas: só aparece quando o servidor confirma
// que a integração está configurada (GET /api/asaas/status). Cria a
// assinatura mensal e mostra o Pix gerado pelo Asaas (QR Code + copia e
// cola da primeira cobrança). Quando o pagamento cai, o webhook ativa o
// plano sozinho — sem precisar enviar comprovante. O Pix manual acima
// continua como alternativa.
interface PixAsaas {
  copiaECola: string;
  qrCodeImagem: string;
}

function PagamentoAutomaticoAsaas({
  slug,
  nomeIgreja,
  plan,
}: {
  slug: string;
  nomeIgreja: string;
  plan: ChurchPlan;
}) {
  const [disponivel, setDisponivel] = useState(false);
  const [gerando, setGerando] = useState(false);
  const [erro, setErro] = useState('');
  const [pix, setPix] = useState<PixAsaas | null>(null);
  const [copiado, setCopiado] = useState(false);

  useEffect(() => {
    let ativo = true;
    fetch('/api/asaas/status')
      .then((r) => r.json())
      .then((d: { disponivel?: boolean }) => {
        if (ativo) setDisponivel(Boolean(d.disponivel));
      })
      .catch(() => {
        if (ativo) setDisponivel(false);
      });
    return () => {
      ativo = false;
    };
  }, []);

  async function gerar() {
    setGerando(true);
    setErro('');
    try {
      const supabase = getSupabase();
      const { data: userData } = await supabase.auth.getUser();
      const resp = await fetch('/api/asaas/assinatura', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          nome: nomeIgreja,
          email: userData.user?.email,
          plano: plan,
          slug,
        }),
      });
      const data = (await resp.json()) as {
        error?: string;
        pix?: PixAsaas | null;
      };
      if (!resp.ok || !data.pix) {
        throw new Error(data.error || 'Não foi possível gerar o Pix.');
      }
      setPix(data.pix);
    } catch (err) {
      setErro(
        err instanceof Error
          ? err.message
          : 'Não foi possível gerar o Pix automático.',
      );
    } finally {
      setGerando(false);
    }
  }

  async function copiar() {
    if (!pix) return;
    try {
      await navigator.clipboard.writeText(pix.copiaECola);
      setCopiado(true);
      setTimeout(() => setCopiado(false), 3000);
    } catch {
      setErro('Não consegui copiar automaticamente. Aperte e segure o código abaixo para copiar.');
    }
  }

  if (!disponivel) return null;

  return (
    <div className="pix-box">
      <h2>Pagamento automático (Pix) — ativação sem comprovante</h2>
      <p>
        Gere o Pix da assinatura pelo nosso sistema de pagamentos: assim que
        o pagamento for confirmado, o painel da sua igreja é ativado
        automaticamente, sem precisar enviar comprovante.
      </p>
      {!pix && (
        <p>
          <button className="btn" type="button" onClick={gerar} disabled={gerando}>
            {gerando ? 'Gerando o Pix...' : 'Gerar Pix da assinatura'}
          </button>
        </p>
      )}
      {erro && <p className="error">{erro}</p>}
      {pix && (
        <>
          <img
            src={`data:image/png;base64,${pix.qrCodeImagem}`}
            alt="QR Code Pix da assinatura gerado pelo Asaas"
            width={220}
            height={220}
          />
          <p>
            <button className="btn" type="button" onClick={copiar}>
              {copiado ? 'Código copiado!' : 'Copiar código Pix'}
            </button>
          </p>
          <p className="pix-codigo">{pix.copiaECola}</p>
          <p className="muted">
            Pague com o aplicativo do seu banco. A ativação acontece sozinha
            alguns minutos depois da confirmação do pagamento.
          </p>
        </>
      )}
    </div>
  );
}

export default function CadastrarIgrejaPage() {
  const [name, setName] = useState('');
  const [city, setCity] = useState('');
  const [state, setState] = useState('');
  const [address, setAddress] = useState('');
  const [description, setDescription] = useState('');
  const [tipo, setTipo] = useState<ChurchTipo>('igreja');
  const [plan, setPlan] = useState<ChurchPlan>('pro');
  const [done, setDone] = useState(false);
  const [error, setError] = useState('');

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setError('');
    if (!isSupabaseConfigured()) {
      setError('Banco ainda não configurado. Veja o README para conectar o Supabase.');
      return;
    }
    const supabase = getSupabase();
    const { data: userData } = await supabase.auth.getUser();
    if (!userData.user) {
      setError('Entre primeiro com a conta da igreja (página Entrar) e volte aqui.');
      return;
    }
    const { error: err } = await supabase.from('churches').insert({
      owner_id: userData.user.id,
      name,
      slug: slugify(name),
      city: city || null,
      state: state || null,
      address: address || null,
      description: description || null,
      plan,
      plan_status: 'pendente',
      tipo,
    });
    if (err) setError(err.message || 'Não foi possível criar a página. O nome pode já estar em uso.');
    else setDone(true);
  }

  if (done) {
    return (
      <>
        <h1>Página criada</h1>
        <p className="notice">
          {tipo === 'associacao' ? 'Sua associação foi cadastrada' : 'Sua igreja foi cadastrada'} com status pendente. Para ativar o painel
          completo, pague a assinatura do plano via Pix abaixo e envie o
          comprovante para {PIX_COMPROVANTE_EMAIL} com o nome da {tipo === 'associacao' ? 'associação' : 'igreja'}.
          Depois, acesse o Painel da igreja.
        </p>
        <PagamentoAutomaticoAsaas slug={slugify(name)} nomeIgreja={name} plan={plan} />
        <PixPagamento plan={plan} />
      </>
    );
  }

  return (
    <>
      <h1>Criar a página da igreja ou associação</h1>
      <p>Quem paga é a igreja ou a associação. Escolha o plano: Pro R$ 29,99/mês ou Master R$ 59,99/mês.</p>
      <form onSubmit={submit}>
        <label>
          Tipo de organização
          <select value={tipo} onChange={(e) => setTipo(e.target.value as ChurchTipo)}>
            <option value="igreja">Igreja</option>
            <option value="associacao">Associação</option>
          </select>
        </label>
        <label>{tipo === 'associacao' ? 'Nome da associação' : 'Nome da igreja'}<input value={name} onChange={(e) => setName(e.target.value)} required /></label>
        <label>Cidade<input value={city} onChange={(e) => setCity(e.target.value)} /></label>
        <label>UF<input value={state} onChange={(e) => setState(e.target.value)} maxLength={2} /></label>
        <label>Endereço<input value={address} onChange={(e) => setAddress(e.target.value)} /></label>
        <label>Descrição<textarea value={description} onChange={(e) => setDescription(e.target.value)} rows={3} /></label>
        <label>
          Plano
          <select value={plan} onChange={(e) => setPlan(e.target.value as ChurchPlan)}>
            <option value="pro">Pro — R$ 29,99/mês</option>
            <option value="master">Master — R$ 59,99/mês</option>
          </select>
        </label>
        {error && <p className="error">{error}</p>}
        <button className="btn" type="submit">Criar página</button>
      </form>
      <PixPagamento plan={plan} />
      <p className="muted">Você precisa estar logado com a conta da igreja antes de criar a página.</p>
    </>
  );
}
