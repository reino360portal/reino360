'use client';

import { useRef, useState } from 'react';
import Link from 'next/link';

// Mini-player da TV na página inicial: o vídeo "1 Hora de Hinos da
// Harpa Cristã" toca sozinho, sem som (autoplay com som é bloqueado
// pelos navegadores) e em loop. O botão "Ouvir com som" tira o mudo do
// vídeo pelo controle da API do YouTube (enablejsapi=1 + postMessage):
// o botão de alto-falante fica escondido dentro dos controles do
// player do YouTube e o visitante não achava. Depois de ligado, o
// botão vira "Silenciar" e desliga o som ao tocar de novo.
export default function MiniPlayer({ embedUrl }: { embedUrl: string }) {
  const iframeRef = useRef<HTMLIFrameElement>(null);
  const [comSom, setComSom] = useState(false);

  function enviarComando(func: string, args: unknown[] = []) {
    const iframe = iframeRef.current;
    if (!iframe?.contentWindow) return;
    iframe.contentWindow.postMessage(
      JSON.stringify({ event: 'command', func, args }),
      '*',
    );
  }

  function alternarSom() {
    if (comSom) {
      enviarComando('mute');
      setComSom(false);
    } else {
      enviarComando('unMute');
      enviarComando('setVolume', [100]);
      setComSom(true);
    }
  }

  return (
    <section className="mini-player" aria-label="Tocando agora na TV Reino360">
      <div className="mini-player-video">
        <div className="video-wrap">
          <iframe
            ref={iframeRef}
            src={embedUrl}
            title="Tocando agora — 1 Hora de Hinos da Harpa Cristã"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        </div>
        <div className="mini-player-som">
          <button type="button" className="btn btn-som-mini" onClick={alternarSom}>
            {comSom ? '🔇 Silenciar' : '🔊 Ouvir com som'}
          </button>
        </div>
      </div>
      <div className="mini-player-texto">
        <h2>▶ Tocando agora — Hinos da Harpa Cristã</h2>
        <p>
          O vídeo já está tocando, sem som. Para ouvir, toque no
          botãozinho &ldquo;Ouvir com som&rdquo; logo abaixo do vídeo.
        </p>
        <p>
          <Link className="btn" href="/tv">Ver TV completa</Link>
        </p>
      </div>
    </section>
  );
}
