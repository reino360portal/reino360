'use client';

import { useEffect, useState } from 'react';
import MediaPlayer from '../../components/MediaPlayer';
import PodcastStudio from '../../components/PodcastStudio';
import {
  formatDuration,
  loadLocalEpisodes,
  loadPodcastEpisodes,
  PODCASTS_RECOMENDADOS,
  removeLocalEpisode,
  youtubeNocookieEmbedUrl,
  type LocalEpisode,
} from '../../lib/media';
import type { PodcastEpisode } from '../../lib/types';

// Podcast do Reino360: episódios em áudio e vídeo + estúdio de gravação.
export default function PodcastPage() {
  const [episodes, setEpisodes] = useState<PodcastEpisode[]>([]);
  const [local, setLocal] = useState<LocalEpisode[]>([]);

  useEffect(() => {
    loadPodcastEpisodes().then(setEpisodes);
    setLocal(loadLocalEpisodes());
  }, []);

  const hasExamples = episodes.some((e) => e.is_example);

  return (
    <>
      <h1>Podcast Reino360</h1>
      <p>Conversas de fé, família e vida cristã — em áudio e em vídeo.</p>

      <h2>Episódios</h2>
      {hasExamples && (
        <p className="muted">
          Alguns episódios abaixo são exemplos — a igreja pode trocá-los pelos
          próprios no painel.
        </p>
      )}
      <div className="grid">
        {episodes.map((e) => (
          <div className="card" key={e.id}>
            <MediaPlayer url={e.media_url} kind={e.media_kind} title={e.title} />
            <h3>{e.title}</h3>
            {e.duration_seconds != null && (
              <p className="muted">{formatDuration(e.duration_seconds)}</p>
            )}
            {e.description && <p>{e.description}</p>}
            {e.is_example && <p className="muted">Exemplo</p>}
          </div>
        ))}
      </div>

      <h2>Podcasts evangélicos que recomendamos</h2>
      <p className="muted">
        Selecionamos podcasts cristãos queridos do YouTube para você ouvir
        aqui mesmo. Os episódios tocam pelo player oficial do YouTube e
        continuam nos canais dos criadores — todo o crédito é deles.
      </p>
      <div className="grid">
        {PODCASTS_RECOMENDADOS.map((p) => {
          const embed = youtubeNocookieEmbedUrl(p.video_id);
          return (
            <div className="card" key={p.video_id}>
              {embed && (
                <div className="video-wrap">
                  <iframe
                    src={embed}
                    title={`${p.nome} — ${p.episodio}`}
                    allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                    loading="lazy"
                  />
                </div>
              )}
              <h3>{p.nome}</h3>
              <p>{p.episodio}</p>
              <p className="muted">{p.descricao}</p>
              <p className="muted">
                Canal: <a href={p.canal_url} target="_blank" rel="noreferrer">{p.canal}</a>
              </p>
            </div>
          );
        })}
      </div>

      {local.length > 0 && (
        <>
          <h2>Gravados neste navegador</h2>
          <p className="muted">
            Episódios gravados no estúdio abaixo. Eles ficam só neste navegador —
            baixe o arquivo para guardar a gravação.
          </p>
          <div className="grid">
            {local.map((e) => (
              <div className="card" key={e.id}>
                <h3>{e.title}</h3>
                <p className="muted">
                  {formatDuration(e.duration_seconds)} —{' '}
                  {new Date(e.published_at).toLocaleDateString('pt-BR')} —{' '}
                  {e.media_kind === 'video' ? 'com vídeo' : 'só áudio'}
                </p>
                <p>{e.description}</p>
                <button
                  className="btn secondary"
                  type="button"
                  onClick={() => setLocal(removeLocalEpisode(e.id))}
                >
                  Remover da lista
                </button>
              </div>
            ))}
          </div>
        </>
      )}

      <h2>Gravar um episódio</h2>
      <PodcastStudio
        onSaved={(ep) => setLocal((prev) => [ep, ...prev.filter((p) => p.id !== ep.id)])}
      />
    </>
  );
}
