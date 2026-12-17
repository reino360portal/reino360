'use client';

import { useEffect, useState } from 'react';
import { useLang } from '../lib/i18n';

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
  const { t } = useLang();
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
        setMensagem(t('push.erroVerificar'));
      }
    })();
  }, []);

  async function inscrever() {
    setMensagem('');
    try {
      const permissao = await Notification.requestPermission();
      if (permissao !== 'granted') {
        setMensagem(t('push.erroPermissao'));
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
      setMensagem(t('push.erroAtivar'));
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
      setMensagem(t('push.erroCancelar'));
    }
  }

  if (estado === 'carregando') return null;
  if (estado === 'sem-suporte') return null;

  return (
    <section className="card" aria-label={t('push.titulo')}>
      <h3>{t('push.titulo')}</h3>
      <p>{t('push.texto')}</p>
      {estado === 'inscrito' && (
        <>
          <p>
            <strong>{t('push.inscrito')}</strong> {t('push.inscritoTexto')}
          </p>
          <button className="btn secondary" type="button" onClick={cancelar}>
            {t('push.parar')}
          </button>
        </>
      )}
      {estado === 'nao-inscrito' && (
        <button className="btn" type="button" onClick={inscrever}>
          {t('push.quero')}
        </button>
      )}
      {estado === 'sem-chave' && (
        <p className="muted">{t('push.configurando')}</p>
      )}
      {mensagem && <p className="muted">{mensagem}</p>}
    </section>
  );
}
