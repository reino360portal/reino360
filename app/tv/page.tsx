'use client';

import { useEffect, useRef, useState } from 'react';
import MediaPlayer from '../../components/MediaPlayer';
import { loadChannel, loadMediaItems, youtubeEmbedUrl, youtubeNocookieEmbedUrl, PORTAL_VIDEOS, PREGACAO_DESTAQUE, HARPA_VIDEOS } from '../../lib/media';
import { getChurchBySlug } from '../../lib/churches';
import type { MediaChannel, MediaItem } from '../../lib/types';

// TV online do Reino360: transmissão ao vivo (YouTube) + vídeos gravados.
// Para ver a TV de uma igreja específica, use /tv?igreja=slug-da-igreja.
export default function TvPage({ searchParams }: { searchParams?: { igreja?: string } }) {
  const [channel, setChannel] = useState<MediaChannel | null>(null);
  const [videos, setVideos] = useState<MediaItem[]>([]);
  const [churchName, setChurchName] = useState('');

  // Som da pregação em destaque (topo da página): ela começa sozinha,
  // sem som e em loop contínuo — mesmo controle do mini-player da
  // página inicial e do primeiro vídeo da Harpa: botão visível
  // "Ouvir com som" (API do YouTube via postMessage), porque o botão
  // de alto-falante fica escondido dentro dos controles do player.
  const pregacaoSomRef = useRef<HTMLIFrameElement>(null);
  const [pregacaoComSom, setPregacaoComSom] = useState(false);

  function enviarComandoPregacao(func: string, args: unknown[] = []) {
    const iframe = pregacaoSomRef.current;
    if (!iframe?.contentWindow) return;
    iframe.contentWindow.postMessage(
      JSON.stringify({ event: 'command', func, args }),
      '*',
    );
  }

  function alternarSomPregacao() {
    if (pregacaoComSom) {
      enviarComandoPregacao('mute');
      setPregacaoComSom(false);
    } else {
      enviarComandoPregacao('unMute');
      enviarComandoPregacao('setVolume', [100]);
      setPregacaoComSom(true);
    }
  }

  // Embed da pregação em destaque: youtube-nocookie, autoplay mudo e
  // loop (loop=1 + playlist com o próprio ID, via youtubeNocookieEmbedUrl)
  // e jsapi para o botão "Ouvir com som" controlar o som.
  const pregacaoEmbed = youtubeNocookieEmbedUrl(PREGACAO_DESTAQUE.media_url, {
    autoplay: true,
    mute: true,
    loop: true,
    jsapi: true,
  });

  // Som do primeiro vídeo da Harpa (o que começa sozinho, sem som):
  // mesmo controle do mini-player da página inicial — botão visível
  // "Ouvir com som" (API do YouTube via postMessage), porque o botão
  // de alto-falante fica escondido dentro dos controles do player.
  const harpaSomRef = useRef<HTMLIFrameElement>(null);
  const [harpaComSom, setHarpaComSom] = useState(false);

  function enviarComandoHarpa(func: string, args: unknown[] = []) {
    const iframe = harpaSomRef.current;
    if (!iframe?.contentWindow) return;
    iframe.contentWindow.postMessage(
      JSON.stringify({ event: 'command', func, args }),
      '*',
    );
  }

  function alternarSomHarpa() {
    if (harpaComSom) {
      enviarComandoHarpa('mute');
      setHarpaComSom(false);
    } else {
      enviarComandoHarpa('unMute');
      enviarComandoHarpa('setVolume', [100]);
      setHarpaComSom(true);
    }
  }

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
        loadChannel('tv', churchId),
        loadMediaItems('video', churchId),
      ]);
      setChannel(ch);
      // Reels do portal (Pr WLenz) aparecem para todos os visitantes, com
      // ou sem ?igreja=: depois dos vídeos do banco, antes dos exemplos.
      const dbItems = items.filter((v) => !v.is_example);
      const examples = items.filter((v) => v.is_example);
      setVideos([...dbItems, ...PORTAL_VIDEOS, ...examples]);
    })();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const liveEmbed = channel?.is_live && channel.live_url ? youtubeEmbedUrl(channel.live_url) : null;
  const liveVideoFile =
    channel?.is_live && channel.live_url && !liveEmbed && /\.(mp4|webm|mov)(\?|$)/i.test(channel.live_url)
      ? channel.live_url
      : null;
  const hasExamples = videos.some((v) => v.is_example);

  return (
    <>
      <h1>TV Reino360 {churchName ? `— ${churchName}` : ''}</h1>
      <p>Assista aos cultos e às pregações ao vivo e gravados, direto no portal.</p>

      <h2>Pregação — Pr. WLenz</h2>
      <div className="card">
        {pregacaoEmbed && (
          <div className="video-wrap">
            <iframe
              ref={pregacaoSomRef}
              src={pregacaoEmbed}
              title={PREGACAO_DESTAQUE.title}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          </div>
        )}
        {/* Botão de som AO LADO do título (pedido do Waldir em
            2026-12-06): embaixo do texto as pessoas não achavam. */}
        <div className="destaque-titulo-linha">
          <h3>{PREGACAO_DESTAQUE.title}</h3>
          <button type="button" className="btn btn-som-destaque" onClick={alternarSomPregacao}>
            {pregacaoComSom ? '🔇 Silenciar' : '🔊 Ouvir com som'}
          </button>
        </div>
        <p className="muted">
          Tocando agora, sem som e repetindo sem parar — toque no botão
          &ldquo;Ouvir com som&rdquo; para ouvir.
        </p>
        {PREGACAO_DESTAQUE.description && <p>{PREGACAO_DESTAQUE.description}</p>}
      </div>

      <h2>
        {channel?.is_live ? (
          <span className="live-badge">● AO VIVO</span>
        ) : (
          'Transmissão ao vivo'
        )}{' '}
        {channel?.title ? `— ${channel.title}` : ''}
      </h2>
      {channel?.is_live && liveEmbed ? (
        <div className="video-wrap">
          <iframe
            src={liveEmbed}
            title={channel.title || 'Transmissão ao vivo'}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        </div>
      ) : channel?.is_live && liveVideoFile ? (
        <div className="video-wrap">
          <video src={liveVideoFile} controls autoPlay />
        </div>
      ) : channel?.is_live && channel.live_url ? (
        <p>
          <a className="btn" href={channel.live_url} target="_blank" rel="noreferrer">
            Abrir transmissão ao vivo
          </a>
        </p>
      ) : (
        <div className="card">
          <h3>Nenhuma transmissão ao vivo no momento</h3>
          <p>
            Quando a igreja entrar ao vivo no YouTube, a transmissão aparece aqui.
            A igreja configura o link do ao vivo no painel, na aba &ldquo;TV, Rádio
            e Podcast&rdquo;.
          </p>
        </div>
      )}

      <h2>Vídeos gravados</h2>
      {hasExamples && (
        <p className="muted">
          Os vídeos abaixo são exemplos — a igreja pode trocá-los pelos próprios
          cultos e pregações no painel.
        </p>
      )}
      <div className="grid">
        {videos.map((v) => (
          <div className="card" key={v.id}>
            <MediaPlayer url={v.media_url} kind="video" title={v.title} />
            <h3>{v.title}</h3>
            {v.duration_text && <p className="muted">{v.duration_text}</p>}
            {v.description && <p>{v.description}</p>}
            {v.is_example && <p className="muted">Exemplo</p>}
          </div>
        ))}
      </div>

      <h2>Hinos da Harpa Cristã</h2>
      <p className="muted">
        Hinos antigos da Harpa Cristã, de domínio público — letra e melodia
        livres de direitos autorais. As gravações pertencem aos canais que as
        produziram e são exibidas aqui pelo player oficial do YouTube.
      </p>
      <div className="grid">
        {HARPA_VIDEOS.map((v, i) => {
          // O primeiro vídeo da Harpa (1 Hora de Hinos) começa sozinho,
          // sem som — autoplay com som é bloqueado pelos navegadores.
          // jsapi: true permite o botão "Ouvir com som" controlar o
          // som por postMessage. Os outros vídeos só tocam quando a
          // pessoa clica.
          const embed = youtubeNocookieEmbedUrl(
            v.media_url,
            i === 0 ? { autoplay: true, mute: true, jsapi: true } : undefined,
          );
          return (
            <div className="card" key={v.id}>
              {embed ? (
                <div className="video-wrap">
                  <iframe
                    ref={i === 0 ? harpaSomRef : undefined}
                    src={embed}
                    title={v.title}
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  />
                </div>
              ) : (
                <MediaPlayer url={v.media_url} kind="video" title={v.title} />
              )}
              <h3>{v.title}</h3>
              {i === 0 && (
                <>
                  <p className="muted">
                    Tocando agora, sem som — toque no botão &ldquo;Ouvir com
                    som&rdquo; para ouvir.
                  </p>
                  <p>
                    <button
                      type="button"
                      className="btn"
                      onClick={alternarSomHarpa}
                    >
                      {harpaComSom ? '🔇 Silenciar' : '🔊 Ouvir com som'}
                    </button>
                  </p>
                </>
              )}
              {v.duration_text && <p className="muted">{v.duration_text}</p>}
              {v.description && <p>{v.description}</p>}
            </div>
          );
        })}
      </div>
    </>
  );
}
