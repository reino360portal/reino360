'use client';

import { useEffect, useState } from 'react';
import MediaPlayer from '../../components/MediaPlayer';
import { loadChannel, loadMediaItems } from '../../lib/media';
import { getChurchBySlug } from '../../lib/churches';
import type { MediaChannel, MediaItem } from '../../lib/types';

// Rádio online do Reino360: áudio ao vivo (stream) + programas gravados.
// Para ouvir a rádio de uma igreja específica, use /radio?igreja=slug-da-igreja.
export default function RadioPage({ searchParams }: { searchParams?: { igreja?: string } }) {
  const [channel, setChannel] = useState<MediaChannel | null>(null);
  const [audios, setAudios] = useState<MediaItem[]>([]);
  const [churchName, setChurchName] = useState('');

  useEffect(() => {
    (async () => {
      let churchId: string | null = null;
      if (searchParams?.igreja) {
        const c = await getChurchBySlug(searchParams.igreja);
        if (c) {
          churchId = c.id;
          setChurchName(c.name);
        }
      }
      const [ch, items] = await Promise.all([
        loadChannel('radio', churchId),
        loadMediaItems('audio', churchId),
      ]);
      setChannel(ch);
      setAudios(items);
    })();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const hasExamples = audios.some((a) => a.is_example);

  return (
    <>
      <h1>Rádio Reino360 {churchName ? `— ${churchName}` : ''}</h1>
      <p>Louvores, devocionais e programas ao vivo e gravados, direto no portal.</p>

      <h2>
        {channel?.is_live ? <span className="live-badge">● NO AR</span> : 'Rádio ao vivo'}{' '}
        {channel?.title ? `— ${channel.title}` : ''}
      </h2>
      {channel?.is_live && channel.live_url ? (
        <div className="card">
          <p>Aperte o play para ouvir a rádio ao vivo.</p>
          <MediaPlayer url={channel.live_url} kind="audio" title={channel.title || 'Rádio ao vivo'} />
        </div>
      ) : (
        <div className="card">
          <h3>Rádio fora do ar no momento</h3>
          <p>
            Quando a rádio estiver transmitindo, o player aparece aqui. A igreja
            configura o endereço da transmissão (stream) no painel, na aba
            &ldquo;TV, Rádio e Podcast&rdquo;.
          </p>
        </div>
      )}

      <h2>Programas gravados</h2>
      {hasExamples && (
        <p className="muted">
          Os áudios abaixo são exemplos — a igreja pode trocá-los pelos próprios
          programas no painel.
        </p>
      )}
      <div className="grid">
        {audios.map((a) => (
          <div className="card" key={a.id}>
            <h3>{a.title}</h3>
            {a.duration_text && <p className="muted">{a.duration_text}</p>}
            {a.description && <p>{a.description}</p>}
            <MediaPlayer url={a.media_url} kind="audio" title={a.title} />
            {a.is_example && <p className="muted">Exemplo</p>}
          </div>
        ))}
      </div>
    </>
  );
}
