'use client';

import { useEffect, useRef, useState } from 'react';
import { getDevocionalAtual, type DevocionalVideo } from '../lib/devocional';

// Devocional do Dia num cantinho da capa principal (pedido do Waldir):
// um cartãozinho bem pequeno embaixo, no lado esquerdo da capa, abaixo
// da escrita e acima da fileira de ícones. O vídeo começa a tocar
// SOZINHO (sem som) quando a pessoa abre o site — autoplay com som é
// bloqueado pelos navegadores, então o som liga no botãozinho
// "Ouvir com som" ou tocando no vídeo. Se ainda não houver devocional
// publicado, não renderiza nada e a capa fica limpa como antes.
export default function DevocionalCapa() {
  const [devocional, setDevocional] = useState<DevocionalVideo | null>(null);
  const [comSom, setComSom] = useState(false);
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

  function alternarSom() {
    const v = videoRef.current;
    if (!v) return;
    v.muted = !v.muted;
    if (!v.muted) {
      v.volume = 1;
      v.play().catch(() => {});
    }
    setComSom(!v.muted);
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
      <button type="button" className="devocional-capa-som" onClick={alternarSom}>
        {comSom ? 'Silenciar' : 'Ouvir com som'}
      </button>
      <p className="devocional-capa-nome">{devocional.titulo}</p>
    </div>
  );
}
