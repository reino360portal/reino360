'use client';

import { useEffect, useState } from 'react';
import { getSupabase } from '../lib/supabase';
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
      setErro('Preencha o CPF (11 números) ou o CNPJ (14 números) de quem vai pagar — o sistema de pagamentos exige esse dado para gerar o Pix.');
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
        <>
          <label>
            CPF ou CNPJ de quem vai pagar
            <input
              value={cpfCnpj}
              onChange={(e) => setCpfCnpj(e.target.value)}
              placeholder="Somente números"
              inputMode="numeric"
            />
          </label>
          <p>
            <button className="btn" type="button" onClick={gerar} disabled={gerando}>
              {gerando ? 'Gerando o Pix...' : 'Gerar Pix da assinatura'}
            </button>
          </p>
        </>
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
