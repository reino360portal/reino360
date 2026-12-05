'use client';

import { useEffect, useState } from 'react';
import VersiculoDoDia from './VersiculoDoDia';
import { getDevocionalAtual, type DevocionalVideo } from '../lib/devocional';

// Devocional do Dia da página inicial: quando há um vídeo devocional
// publicado (tabela devocional_videos, via Supabase), ele aparece no
// lugar do Versículo do Dia. Enquanto nenhum devocional é publicado —
// ou enquanto a consulta carrega — a seção mostra o Versículo do Dia,
// exatamente como era antes (o site não muda até a primeira publicação).
export default function DevocionalDoDia() {
  const [devocional, setDevocional] = useState<DevocionalVideo | null>(null);
  const [carregou, setCarregou] = useState(false);

  useEffect(() => {
    getDevocionalAtual()
      .then((atual) => {
        setDevocional(atual);
        setCarregou(true);
      })
      .catch(() => setCarregou(true));
  }, []);

  if (!carregou || !devocional) return <VersiculoDoDia />;

  // A data vem como AAAA-MM-DD; montar a data local evita que o fuso
  // horário jogue o dia para trás ou para frente na exibição.
  const [ano, mes, dia] = devocional.data.split('-').map(Number);
  const dataFormatada = new Date(ano, mes - 1, dia).toLocaleDateString(
    'pt-BR',
    { day: 'numeric', month: 'long', year: 'numeric' },
  );

  return (
    <section className="tutorial-video" aria-label="Devocional do dia">
      <div className="tutorial-video-video">
        <div className="video-wrap-vertical">
          <video
            src={devocional.video_url}
            poster={devocional.capa_url ?? undefined}
            controls
            preload="metadata"
            playsInline
            title={devocional.titulo}
          />
        </div>
      </div>
      <div className="tutorial-video-texto">
        <h2>📖 Devocional do Dia</h2>
        <p>{dataFormatada}</p>
        <p>
          <strong>{devocional.titulo}</strong>
        </p>
        {devocional.versiculo && (
          <p>&ldquo;{devocional.versiculo}&rdquo;</p>
        )}
        <p>Assista à mensagem de hoje e compartilhe com quem você ama.</p>
      </div>
    </section>
  );
}
