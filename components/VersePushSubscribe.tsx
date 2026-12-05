'use client';

import { useEffect, useState } from 'react';

// Inscrição para receber o Versículo do Dia todo dia de manhã por
// notificação do aplicativo (push). O visitante toca no botão, permite
// as notificações e o portal envia o versículo às 07:00 (Campo Grande)
// com o link para abrir o site. Dá para parar quando quiser.
type Estado =
  | 'carregando'
  | 'sem-suporte'
  | 'sem-chave'
  | 'inscrito'
  | 'nao-inscrito'
  | 'erro';

const CHAVE_PUBLICA = process.env.NEXT_PUBLIC_VAPID_PUBLIC_KEY || '';

function chaveParaUint8Array(chave: string): Uint8Array {
  const base64 = chave.replace(/-/g, '+').replace(/_/g, '/');
  const preenchida = base64 + '='.repeat((4 - (base64.length % 4)) % 4);
  const binaria = window.atob(preenchida);
  const bytes = new Uint8Array(binaria.length);
  for (let i = 0; i < binaria.length; i++) bytes[i] = binaria.charCodeAt(i);
  return bytes;
}

export default function VersePushSubscribe() {
  const [estado, setEstado] = useState<Estado>('carregando');
  const [mensagem, setMensagem] = useState('');

  useEffect(() => {
    (async () => {
      if (!('serviceWorker' in navigator) || !('PushManager' in window)) {
        setEstado('sem-suporte');
        return;
      }
      if (!CHAVE_PUBLICA) {
        setEstado('sem-chave');
        return;
      }
      try {
        const registro = await navigator.serviceWorker.register('/sw.js');
        const inscricao = await registro.pushManager.getSubscription();
        setEstado(inscricao ? 'inscrito' : 'nao-inscrito');
      } catch {
        setEstado('erro');
        setMensagem('Não foi possível verificar a inscrição neste navegador.');
      }
    })();
  }, []);

  async function inscrever() {
    setMensagem('');
    try {
      const permissao = await Notification.requestPermission();
      if (permissao !== 'granted') {
        setMensagem(
          'Para receber o versículo, permita as notificações do Reino360 nas configurações do navegador.',
        );
        return;
      }
      const registro = await navigator.serviceWorker.register('/sw.js');
      const inscricao = await registro.pushManager.subscribe({
        userVisibleOnly: true,
        applicationServerKey: chaveParaUint8Array(
          CHAVE_PUBLICA,
        ) as BufferSource,
      });
      const resposta = await fetch('/api/push/subscribe', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(inscricao),
      });
      if (!resposta.ok) throw new Error('falha ao salvar');
      setEstado('inscrito');
    } catch {
      setEstado('erro');
      setMensagem(
        'Não foi possível ativar as notificações. Tente de novo mais tarde.',
      );
    }
  }

  async function cancelar() {
    setMensagem('');
    try {
      const registro = await navigator.serviceWorker.ready;
      const inscricao = await registro.pushManager.getSubscription();
      if (inscricao) {
        await fetch('/api/push/subscribe', {
          method: 'DELETE',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ endpoint: inscricao.endpoint }),
        });
        await inscricao.unsubscribe();
      }
      setEstado('nao-inscrito');
    } catch {
      setMensagem('Não foi possível cancelar agora. Tente de novo mais tarde.');
    }
  }

  if (estado === 'carregando') return null;
  if (estado === 'sem-suporte') return null;

  return (
    <section className="card" aria-label="Receber o versículo do dia">
      <h3>Receba o versículo do dia no celular</h3>
      <p>
        Todo dia de manhã, às 07:00, chega uma notificação com o versículo do
        dia e o link para abrir o portal. É grátis e você pode parar quando
        quiser.
      </p>
      {estado === 'inscrito' && (
        <>
          <p>
            <strong>Você já está inscrito.</strong> O versículo de amanhã de
            manhã chega aqui no seu celular.
          </p>
          <button className="btn secondary" type="button" onClick={cancelar}>
            Parar de receber
          </button>
        </>
      )}
      {estado === 'nao-inscrito' && (
        <button className="btn" type="button" onClick={inscrever}>
          Quero receber o versículo do dia
        </button>
      )}
      {estado === 'sem-chave' && (
        <p className="muted">
          As notificações ainda estão sendo configuradas. Volte em breve.
        </p>
      )}
      {mensagem && <p className="muted">{mensagem}</p>}
    </section>
  );
}
