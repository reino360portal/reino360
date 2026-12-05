'use client';

import { useEffect, useRef, useState } from 'react';
import { getDevocionalAtual, type DevocionalVideo } from '../lib/devocional';

// Devocional do Dia num cantinho da capa principal (pedido do Waldir):
// cartãozinho bem pequeno embaixo, no lado esquerdo da capa, com o
// título em cima e o nome do devocional embaixo, tudo dentro do cartão.
// O vídeo começa a tocar SOZINHO ao abrir o site. Os navegadores
// bloqueiam som automático, então ele começa sem som e o som liga
// sozinho no primeiro toque da pessoa em qualquer lugar do site
// (tocar no próprio vídeo também liga/desliga o som). Se ainda não
// houver devocional publicado, não renderiza nada.
export default function DevocionalCapa() {
  const [devocional, setDevocional] = useState<DevocionalVideo | null>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    let ativo = true;
    getDevocionalAtual().then((d) => {
      if (ativo) setDevocional(d);
    });
    return () => {
      ativo = false;
    };
  }, []);

  // Liga o som sozinho no primeiro toque da pessoa no site.
  useEffect(() => {
    if (!devocional) return;
    function ligarSom() {
      const v = videoRef.current;
      if (v && v.muted) {
        v.muted = false;
        v.volume = 1;
        v.play().catch(() => {});
      }
      document.removeEventListener('pointerdown', ligarSom);
    }
    document.addEventListener('pointerdown', ligarSom);
    return () => document.removeEventListener('pointerdown', ligarSom);
  }, [devocional]);

  function alternarSom() {
    const v = videoRef.current;
    if (!v) return;
    v.muted = !v.muted;
    if (!v.muted) {
      v.volume = 1;
      v.play().catch(() => {});
    }
  }

  if (!devocional) return null;

  return (
    <div className="devocional-capa">
      <p className="devocional-capa-titulo">Devocional do Dia</p>
      <video
        ref={videoRef}
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
        poster={devocional.capa_url ?? undefined}
        src={devocional.video_url}
        onClick={alternarSom}
      />
      <p className="devocional-capa-nome">{devocional.titulo}</p>
    </div>
  );
}
