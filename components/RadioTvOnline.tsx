'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';

// Rádio e TV online no topo da página inicial (pedido do Waldir em
// 2026-12-06, no lugar do Devocional do Dia — o devocional continua
// sendo produzido todo dia para o TikTok, só saiu da página inicial).
// Os dois players começam a tocar SOZINHOS, sem som (autoplay com som
// é bloqueado pelos navegadores). O som da RÁDIO liga sozinho no
// primeiro toque da pessoa em qualquer lugar do portal; cada player
// também tem o botão "Ouvir com som". Ligar o som de um player
// silencia o outro, para nunca tocar os dois ao mesmo tempo.
export default function RadioTvOnline({
  radioEmbedUrl,
  tvEmbedUrl,
}: {
  radioEmbedUrl: string;
  tvEmbedUrl: string;
}) {
  const radioRef = useRef<HTMLIFrameElement>(null);
  const tvRef = useRef<HTMLIFrameElement>(null);
  const mexeuNoSom = useRef(false);
  const [somRadio, setSomRadio] = useState(false);
  const [somTv, setSomTv] = useState(false);

  function enviar(
    ref: React.RefObject<HTMLIFrameElement | null>,
    func: string,
    args: unknown[] = [],
  ) {
    const iframe = ref.current;
    if (!iframe?.contentWindow) return;
    iframe.contentWindow.postMessage(
      JSON.stringify({ event: 'command', func, args }),
      '*',
    );
  }

  function ligarRadio() {
    enviar(radioRef, 'unMute');
    enviar(radioRef, 'setVolume', [100]);
    enviar(tvRef, 'mute');
    setSomRadio(true);
    setSomTv(false);
  }

  function ligarTv() {
    enviar(tvRef, 'unMute');
    enviar(tvRef, 'setVolume', [100]);
    enviar(radioRef, 'mute');
    setSomTv(true);
    setSomRadio(false);
  }

  // Som da rádio liga sozinho no primeiro toque no portal (se a pessoa
  // ainda não mexeu nos botões de som).
  useEffect(() => {
    function primeiroToque() {
      if (!mexeuNoSom.current) ligarRadio();
      document.removeEventListener('pointerdown', primeiroToque);
    }
    document.addEventListener('pointerdown', primeiroToque);
    return () => document.removeEventListener('pointerdown', primeiroToque);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  function alternarRadio() {
    mexeuNoSom.current = true;
    if (somRadio) {
      enviar(radioRef, 'mute');
      setSomRadio(false);
    } else {
      ligarRadio();
    }
  }

  function alternarTv() {
    mexeuNoSom.current = true;
    if (somTv) {
      enviar(tvRef, 'mute');
      setSomTv(false);
    } else {
      ligarTv();
    }
  }

  return (
    <section className="radio-tv" aria-label="Rádio e TV online do Reino360">
      <div className="radio-tv-card">
        <h2>📻 Rádio Online</h2>
        <div className="video-wrap">
          <iframe
            ref={radioRef}
            src={radioEmbedUrl}
            title="Rádio Online Reino360 — Louvores Gospel"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        </div>
        <div className="radio-tv-som">
          <button type="button" className="btn btn-som-mini" onClick={alternarRadio}>
            {somRadio ? '🔇 Silenciar' : '🔊 Ouvir com som'}
          </button>
        </div>
        <p>
          A rádio já entra tocando louvores. No seu primeiro toque no
          portal, o som liga sozinho.
        </p>
        <p>
          <Link className="btn" href="/radio">Abrir a rádio completa</Link>
        </p>
      </div>

      <div className="radio-tv-card">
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
