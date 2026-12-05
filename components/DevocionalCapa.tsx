'use client';

import { useEffect, useState } from 'react';
import { getDevocionalAtual, type DevocionalVideo } from '../lib/devocional';

// Devocional do Dia num cantinho da capa principal (pedido do Waldir):
// um cartãozinho no canto superior direito da capa com o vídeo do dia.
// Se ainda não houver devocional publicado, não renderiza nada e a
// capa fica limpa como antes. A seção do Versículo do Dia continua
// existindo mais abaixo na página.
export default function DevocionalCapa() {
  const [devocional, setDevocional] = useState<DevocionalVideo | null>(null);

  useEffect(() => {
    let ativo = true;
    getDevocionalAtual().then((d) => {
      if (ativo) setDevocional(d);
    });
    return () => {
      ativo = false;
    };
  }, []);

  if (!devocional) return null;

  return (
    <div className="devocional-capa">
      <p className="devocional-capa-titulo">Devocional do Dia</p>
      <video
        controls
        playsInline
        preload="metadata"
        poster={devocional.capa_url ?? undefined}
        src={devocional.video_url}
      />
      <p className="devocional-capa-nome">{devocional.titulo}</p>
    </div>
  );
}
