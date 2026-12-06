'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';

// TV Online na página inicial, logo abaixo da capa (a Rádio Online
// fica num cantinho da própria capa — components/RadioCapa.tsx —
// pedido do Waldir em 2026-12-06: ao abrir o portal, a pessoa já vê
// a rádio na capa). O player começa a tocar SOZINHO, sem som
// (autoplay com som é bloqueado pelos navegadores); o botão "Ouvir
// com som" liga o áudio. Ao ligar o som da TV, um evento avisa a
// rádio da capa para silenciar, e vice-versa — nunca tocam os dois
// ao mesmo tempo.
export default function RadioTvOnline({ tvEmbedUrl }: { tvEmbedUrl: string }) {
  const tvRef = useRef<HTMLIFrameElement>(null);
  const [somTv, setSomTv] = useState(false);

  function enviar(func: string, args: unknown[] = []) {
    const iframe = tvRef.current;
    if (!iframe?.contentWindow) return;
    iframe.contentWindow.postMessage(
      JSON.stringify({ event: 'command', func, args }),
      '*',
    );
  }

  function ligarTv() {
    enviar('unMute');
    enviar('setVolume', [100]);
    setSomTv(true);
    window.dispatchEvent(new Event('reino360-tv-som'));
  }

  function desligarTv() {
    enviar('mute');
    setSomTv(false);
  }

  // Se ligarem o som da rádio da capa, a TV silencia.
  useEffect(() => {
    function radioComSom() {
      enviar('mute');
      setSomTv(false);
    }
    window.addEventListener('reino360-radio-som', radioComSom);
    return () => window.removeEventListener('reino360-radio-som', radioComSom);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  function alternarTv() {
    if (somTv) desligarTv();
    else ligarTv();
  }

  return (
    <section className="radio-tv" aria-label="TV online do Reino360">
      <div className="radio-tv-card radio-tv-card-unica">
        <h2>📺 TV Online</h2>
        <div className="video-wrap">
          <iframe
            ref={tvRef}
            src={tvEmbedUrl}
            title="TV Online Reino360 — Cura Interior, Pr. WLenz"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        </div>
        <div className="radio-tv-som">
          <button type="button" className="btn btn-som-mini" onClick={alternarTv}>
            {somTv ? '🔇 Silenciar' : '🔊 Ouvir com som'}
          </button>
        </div>
        <p>
          A TV já entra tocando a pregação em destaque. Toque em
          &ldquo;Ouvir com som&rdquo; para assistir com áudio.
        </p>
        <p>
          <Link className="btn" href="/tv">Ver a TV completa</Link>
        </p>
      </div>
    </section>
  );
}
