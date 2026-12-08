'use client';

import { useEffect, useRef, useState } from 'react';
import { embaralharRadio, youtubeNocookieEmbedUrl } from '../lib/media';

// Rádio Online num cantinho da CAPA principal (pedido do Waldir em
// 2026-12-06): no mesmo lugar onde ficava o Devocional do Dia (canto
// inferior esquerdo da capa), em formato 16:9 — a pessoa abre o portal
// e já vê a rádio na capa, tocando. O player começa SOZINHO, sem som
// (autoplay com som é bloqueado pelos navegadores); o som liga sozinho
// no primeiro toque da pessoa em qualquer lugar do portal, e o
// botãozinho sob o player também liga/desliga o som. Se a TV (mais
// abaixo na página) for ouvida, ela avisa por evento e a rádio
// silencia, para nunca tocar os dois ao mesmo tempo.
export default function RadioCapa({
  radioEmbedUrl,
  radioVideoIds,
}: {
  radioEmbedUrl: string;
  // IDs da programação da rádio: quando presentes, a entrada é sorteada
  // a cada visita (vídeo inicial + ponto de início aleatórios).
  radioVideoIds?: string[];
}) {
  const iframeRef = useRef<HTMLIFrameElement>(null);
  const mexeuNoSom = useRef(false);
  const [ouvindo, setOuvindo] = useState(false);
  const [src, setSrc] = useState(radioEmbedUrl);

  // Entrada sorteada da rádio (pedido do Waldir em 2026-12-08): roda só
  // no aparelho da pessoa, uma vez, ao abrir o portal.
  useEffect(() => {
    if (!radioVideoIds || radioVideoIds.length === 0) return;
    const sorteio = embaralharRadio(radioVideoIds);
    const url = youtubeNocookieEmbedUrl(sorteio.id, {
      autoplay: true,
      mute: true,
      loop: true,
      jsapi: true,
      playlistIds: sorteio.restantes,
      startSeconds: sorteio.inicio,
    });
    if (url) setSrc(url);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  function enviar(func: string, args: unknown[] = []) {
    const iframe = iframeRef.current;
    if (!iframe?.contentWindow) return;
    iframe.contentWindow.postMessage(
      JSON.stringify({ event: 'command', func, args }),
      '*',
    );
  }

  function ligarSom() {
    enviar('unMute');
    enviar('setVolume', [100]);
    setOuvindo(true);
    window.dispatchEvent(new Event('reino360-radio-som'));
  }

  function desligarSom() {
    enviar('mute');
    setOuvindo(false);
  }

  // Som liga sozinho no primeiro toque da pessoa no portal.
  useEffect(() => {
    function primeiroToque() {
      if (!mexeuNoSom.current) ligarSom();
      document.removeEventListener('pointerdown', primeiroToque);
    }
    document.addEventListener('pointerdown', primeiroToque);
    return () => document.removeEventListener('pointerdown', primeiroToque);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Se ligarem o som da TV, a rádio silencia.
  useEffect(() => {
    function tvComSom() {
      enviar('mute');
      setOuvindo(false);
    }
    window.addEventListener('reino360-tv-som', tvComSom);
    return () => window.removeEventListener('reino360-tv-som', tvComSom);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  function alternarSom() {
    mexeuNoSom.current = true;
    if (ouvindo) desligarSom();
    else ligarSom();
  }

  return (
    <div className="radio-capa">
      <p className="radio-capa-titulo">📻 Rádio Online</p>
      <div className="radio-capa-player">
        <iframe
          ref={iframeRef}
          src={src}
          title="Rádio Online Reino360 — Louvores Gospel"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        />
      </div>
      <button type="button" className="radio-capa-botao" onClick={alternarSom}>
        {ouvindo ? '🔇 Silenciar' : '🔊 Toque para ouvir'}
      </button>
    </div>
  );
}
