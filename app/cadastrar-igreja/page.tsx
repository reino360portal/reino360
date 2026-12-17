'use client';

import { useEffect, useState } from 'react';
import { getSupabase, isSupabaseConfigured } from '../../lib/supabase';
import { slugify, type ChurchPlan, type ChurchTipo } from '../../lib/types';
import { PIX_PLANOS, PIX_COMPROVANTE_EMAIL, PIX_CHAVE } from '../../lib/pix';
import PagamentoAutomaticoAsaas from '../../components/PagamentoAutomaticoAsaas';
import { useLang } from '../../lib/i18n';

// Criar a página da igreja: só para igrejas pagantes (Pro ou Master).
// O pagamento é via Pix (QR Code + copia e cola) e a liberação do plano é
// manual: a igreja envia o comprovante para reino360oficial@gmail.com.
// O cadastro cria a igreja com plan_status "pendente" até a assinatura ser confirmada.
function PixPagamento({ plan }: { plan: ChurchPlan }) {
  const { lang, t } = useLang();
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
      <h2>{t('cadastro.pagamentoPlano')} {pix.nome} ({lang === 'en' ? pix.valor_en : pix.valor})</h2>
      <p>{t('pix.escanear')}</p>
      <img src={pix.qr} alt={`QR Code Pix do plano ${pix.nome}`} width={220} height={220} />
      <p>
        <button className="btn" type="button" onClick={copiar}>
          {copiado ? t('pix.copiado') : t('pix.copiar')}
        </button>
      </p>
      {falhou && <p className="error">{t('pix.falhou')}</p>}
      <p className="pix-codigo" onClick={(e) => {
        const range = document.createRange();
        range.selectNodeContents(e.currentTarget);
        const sel = window.getSelection();
        sel?.removeAllRanges();
        sel?.addRange(range);
      }}>{pix.copiaECola}</p>
      <p className="muted">
        <strong>{t('cadastro.chaveTitulo')}</strong> {t('cadastro.chaveTextoA')}{' '}
        <strong>{PIX_CHAVE}</strong>{t('cadastro.chaveTextoB')}
      </p>
      <p className="muted">
        {t('cadastro.comprovanteA')} {PIX_COMPROVANTE_EMAIL} {t('cadastro.comprovanteB')}
      </p>
    </div>
  );
}

export default function CadastrarIgrejaPage() {
  const { lang, t } = useLang();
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
      setError(t('cadastro.erroBanco'));
      return;
    }
    const supabase = getSupabase();
    const { data: userData } = await supabase.auth.getUser();
    if (!userData.user) {
      setError(t('cadastro.erroEntrar'));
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
    if (err) setError(err.message);
    else setDone(true);
  }

  if (done) {
    return (
      <>
        <h1>{t('cadastro.criadaTitulo')}</h1>
        <p className="notice">
          {tipo === 'associacao' ? t('cadastro.criadaAssoc') : t('cadastro.criadaIgreja')} {t('cadastro.criadaMeio')}{' '}
          {PIX_COMPROVANTE_EMAIL} {t('cadastro.criadaComNome')} {tipo === 'associacao' ? t('cadastro.daAssoc') : t('cadastro.daIgreja')}{t('cadastro.criadaFim')}
        </p>
        <PagamentoAutomaticoAsaas slug={slugify(name)} nomeIgreja={name} plan={plan} />
        <PixPagamento plan={plan} />
      </>
    );
  }

  return (
    <>
      <h1>{t('cadastro.titulo')}</h1>
      <p>{t('cadastro.intro')}</p>
      <form onSubmit={submit}>
        <label>
          {t('cadastro.tipo')}
          <select value={tipo} onChange={(e) => setTipo(e.target.value as ChurchTipo)}>
            <option value="igreja">{t('cadastro.igreja')}</option>
            <option value="associacao">{t('cadastro.associacao')}</option>
          </select>
        </label>
        <label>{tipo === 'associacao' ? t('cadastro.nomeAssoc') : t('cadastro.nomeIgreja')}<input value={name} onChange={(e) => setName(e.target.value)} required /></label>
        <label>{t('cadastro.cidade')}<input value={city} onChange={(e) => setCity(e.target.value)} /></label>
        <label>{t('cadastro.uf')}<input value={state} onChange={(e) => setState(e.target.value)} maxLength={2} /></label>
        <label>{t('cadastro.endereco')}<input value={address} onChange={(e) => setAddress(e.target.value)} /></label>
        <label>{t('cadastro.descricao')}<textarea value={description} onChange={(e) => setDescription(e.target.value)} rows={3} /></label>
        <label>
          {t('cadastro.plano')}
          <select value={plan} onChange={(e) => setPlan(e.target.value as ChurchPlan)}>
            <option value="pro">Pro — {lang === 'en' ? 'R$ 29.99/month' : 'R$ 29,99/mês'}</option>
            <option value="master">Master — {lang === 'en' ? 'R$ 59.99/month' : 'R$ 59,99/mês'}</option>
          </select>
        </label>
        {error && <p className="error">{error}</p>}
        <button className="btn" type="submit">{t('cadastro.criarPagina')}</button>
      </form>
      <PixPagamento plan={plan} />
      <p className="muted">{t('cadastro.precisaLogin')}</p>
    </>
  );
}
