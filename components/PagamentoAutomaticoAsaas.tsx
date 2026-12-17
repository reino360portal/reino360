'use client';

import { useEffect, useState } from 'react';
import { getSupabase } from '../lib/supabase';
import { useLang } from '../lib/i18n';
import type { ChurchPlan } from '../lib/types';

// Pagamento automático via Asaas: só aparece quando o servidor confirma
// que a integração está configurada (GET /api/asaas/status). Cria a
// assinatura mensal e mostra o Pix gerado pelo Asaas (QR Code + copia e
// cola da primeira cobrança). Quando o pagamento cai, o webhook ativa o
// plano sozinho — sem precisar enviar comprovante. Usado na tela de
// sucesso do cadastro e no painel (enquanto o plano estiver pendente).
export interface PixAsaas {
  copiaECola: string;
  qrCodeImagem: string;
}

export default function PagamentoAutomaticoAsaas({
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
  const [cpfCnpj, setCpfCnpj] = useState('');
  const { t } = useLang();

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
    const doc = cpfCnpj.replace(/\D/g, '');
    if (doc.length !== 11 && doc.length !== 14) {
      setErro(t('asaas.erroDoc'));
      return;
    }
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
          cpfCnpj: doc,
          plano: plan,
          slug,
        }),
      });
      const data = (await resp.json()) as {
        error?: string;
        pix?: PixAsaas | null;
      };
      if (!resp.ok || !data.pix) {
        throw new Error(data.error || t('asaas.erroGerar'));
      }
      setPix(data.pix);
    } catch (err) {
      setErro(
        err instanceof Error
          ? err.message
          : t('asaas.erroGerar2'),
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
      setErro(t('asaas.erroCopiar'));
    }
  }

  if (!disponivel) return null;

  return (
    <div className="pix-box">
      <h2>{t('asaas.titulo')}</h2>
      <p>{t('asaas.texto')}</p>
      {!pix && (
        <>
          <label>
            {t('asaas.cpfLabel')}
            <input
              value={cpfCnpj}
              onChange={(e) => setCpfCnpj(e.target.value)}
              placeholder={t('asaas.placeholder')}
              inputMode="numeric"
            />
          </label>
          <p>
            <button className="btn" type="button" onClick={gerar} disabled={gerando}>
              {gerando ? t('asaas.gerando') : t('asaas.gerar')}
            </button>
          </p>
        </>
      )}
      {erro && <p className="error">{erro}</p>}
      {pix && (
        <>
          <img
            src={`data:image/png;base64,${pix.qrCodeImagem}`}
            alt="QR Code Pix"
            width={220}
            height={220}
          />
          <p>
            <button className="btn" type="button" onClick={copiar}>
              {copiado ? t('pix.copiado') : t('pix.copiar')}
            </button>
          </p>
          <p className="pix-codigo">{pix.copiaECola}</p>
          <p className="muted">{t('asaas.nota')}</p>
        </>
      )}
    </div>
  );
}
