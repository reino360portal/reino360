'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { loadLiveTvChannels, type LiveTvChannel } from '../lib/media';

// Aviso "AO VIVO AGORA" da página inicial: lista as igrejas com o canal de
// TV ligado (is_live=true, marcado pela igreja no painel). Se nenhuma
// estiver ao vivo, a seção não aparece.
export default function AoVivoAgora() {
  const [lives, setLives] = useState<LiveTvChannel[] | null>(null);

  useEffect(() => {
    loadLiveTvChannels().then(setLives);
  }, []);

  if (!lives || lives.length === 0) return null;

  return (
    <section className="live-now" aria-label="Igrejas ao vivo agora">
      <h2>
        <span className="live-dot" aria-hidden="true" /> AO VIVO AGORA
      </h2>
      <div className="live-now-list">
        {lives.map((l) => (
          <div className="live-now-item" key={l.channel.id}>
            <div>
              <strong>{l.churchName}</strong>
              {l.churchCity && <span className="muted"> — {l.churchCity}</span>}
              {l.channel.title && <p className="muted">{l.channel.title}</p>}
            </div>
            <Link
              className="btn"
              href={l.churchSlug ? `/tv?igreja=${l.churchSlug}` : '/tv'}
            >
              Assistir ao vivo
            </Link>
          </div>
        ))}
      </div>
    </section>
  );
}
