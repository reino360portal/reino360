'use client';

import { useEffect, useRef, useState } from 'react';
import MediaPlayer from '../../components/MediaPlayer';
import {
  DEFAULT_SPOTIFY_PLAYLIST_TITLE,
  DEFAULT_SPOTIFY_PLAYLIST_URL,
  DEFAULT_YOUTUBE_MUSIC_TITLE,
  DEFAULT_YOUTUBE_MUSIC_URL,
  VERSICULO_RADIO_POSTER,
  loadChannel,
  loadMediaItems,
  spotifyEmbedUrl,
  youtubeMusicEmbedUrl,
  youtubeNocookieEmbedUrl,
} from '../../lib/media';
import { useVersiculoRadio } from '../../lib/useVersiculoRadio';
import { useLang } from '../../lib/i18n';
import { getChurchBySlug } from '../../lib/churches';
import type { MediaChannel, MediaItem } from '../../lib/types';

// Rádio online do Reino360: áudio ao vivo (stream) + programas gravados.
// Para ouvir a rádio de uma igreja específica, use /radio?igreja=slug-da-igreja.
export default function RadioPage({ searchParams }: { searchParams?: { igreja?: string } }) {
  const [channel, setChannel] = useState<MediaChannel | null>(null);
  const [audios, setAudios] = useState<MediaItem[]>([]);
  const [churchName, setChurchName] = useState('');
  const [comSom, setComSom] = useState(false);
  const { lang, t } = useLang();
  const comSomRef = useRef(false);
  const playerRef = useRef<HTMLIFrameElement>(null);
  const mountRef = useRef<HTMLDivElement>(null);

  // Versículo/anúncio e a fila de louvores são resolvidos mais abaixo,
  // depois de saber se o player usa a programação do portal ou o
  // vídeo de uma igreja (filaAtiva).

  // Botão "Ouvir com som" do player principal. Na programação do
  // portal, quem comanda é a API oficial do YouTube (hook da rádio);
  // com vídeo de igreja, o controle é por postMessage no iframe.
  function alternarSom() {
    if (isDefaultYoutube) {
      definirSom(!comSom);
      comSomRef.current = !comSom;
      aplicarSomVersiculo(!comSom);
      setComSom(!comSom);
      return;
    }
    const iframe = playerRef.current;
    if (!iframe?.contentWindow) return;
    const func = comSom ? 'mute' : 'unMute';
    iframe.contentWindow.postMessage(
      JSON.stringify({ event: 'command', func, args: [] }),
      '*',
    );
    if (!comSom) {
      iframe.contentWindow.postMessage(
        JSON.stringify({ event: 'command', func: 'playVideo', args: [] }),
        '*',
      );
      iframe.contentWindow.postMessage(
        JSON.stringify({ event: 'command', func: 'setVolume', args: [100] }),
        '*',
      );
    }
    comSomRef.current = !comSom;
    aplicarSomVersiculo(!comSom);
    setComSom(!comSom);
  }

  // Quando o player (re)carrega — na abertura e quando a fila sorteia
  // a primeira música e o src muda — reaplica o estado do som: sem
  // isto, o toque em "Ouvir com som" se perdia na recarga do player
  // e a rádio ficava muda (queixa do Waldir em 2026-12-13).
  function aoCarregarPlayer() {
    window.setTimeout(() => {
      const iframe = playerRef.current;
      if (!iframe?.contentWindow) return;
      iframe.contentWindow.postMessage(
        JSON.stringify({ event: 'command', func: 'playVideo', args: [] }),
        '*',
      );
      if (comSomRef.current) {
        iframe.contentWindow.postMessage(
          JSON.stringify({ event: 'command', func: 'unMute', args: [] }),
          '*',
        );
        iframe.contentWindow.postMessage(
          JSON.stringify({ event: 'command', func: 'setVolume', args: [100] }),
          '*',
        );
      }
    }, 500);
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
        loadChannel('radio', churchId),
        loadMediaItems('audio', churchId),
      ]);
      setChannel(ch);
      setAudios(items);
    })();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const hasExamples = audios.some((a) => a.is_example);
  // Vídeo de louvor do YouTube: o da igreja, se configurado no painel;
  // senão, o vídeo de exemplo do portal (louvores inteiros em sequência).
  const isDefaultYoutube = !channel?.youtube_music_url;
  const youtubeMusicUrl = youtubeMusicEmbedUrl(
    channel?.youtube_music_url || DEFAULT_YOUTUBE_MUSIC_URL,
  );
  // Fila de louvores música por música + intervalos na escala do
  // Waldir (2 louvores → anúncio; 2 → versículo; 2 → versículo;
  // 2 → anúncio...): só comanda o player na programação padrão do
  // portal; com vídeo de igreja, o player toca o vídeo dela como antes.
  const {
    versiculoAtivo,
    versiculoUrl,
    versiculoRef,
    aoTerminarVersiculo,
    aplicarSomVersiculo,
    definirSom,
  } = useVersiculoRadio({
    mountRef,
    somLigado: () => comSomRef.current,
    filaAtiva: isDefaultYoutube,
    // Modo EN: fila em inglês e sem intervalos em português.
    en: lang === 'en',
  });
  // Player principal da rádio (topo da página): quando NÃO há
  // transmissão ao vivo de uma igreja, a rádio do portal fica NO AR
  // com os louvores do YouTube tocando sozinhos (sem som; o botão
  // "Ouvir com som" liga o áudio) — nada de "fora do ar", que era a
  // primeira coisa que o visitante via (queixa do Waldir, 2026-12-06).
  // Na programação do portal, o player é criado pela API oficial do
  // YouTube (hook da rádio) já na primeira música da fila sorteada;
  // com vídeo de igreja configurado, o iframe toca o vídeo dela em
  // loop, como antes.
  const radioAoVivoUrl = isDefaultYoutube
    ? null
    : youtubeNocookieEmbedUrl(
        channel?.youtube_music_url || DEFAULT_YOUTUBE_MUSIC_URL,
        {
          autoplay: true,
          mute: true,
          loop: true,
          jsapi: true,
        },
      );
  const igrejaAoVivo = Boolean(channel?.is_live && channel.live_url);
  // Playlist de louvor do Spotify: a da igreja, se configurada no painel;
  // senão, a playlist de exemplo do portal.
  const isDefaultSpotify = !channel?.spotify_playlist_url;
  const spotifyUrl = spotifyEmbedUrl(
    channel?.spotify_playlist_url || DEFAULT_SPOTIFY_PLAYLIST_URL,
  );
  // Seções fixas do portal: Harpa Cristã e louvores antigos no YouTube.
  const harpaUrl = youtubeMusicEmbedUrl(
    'https://www.youtube.com/watch?v=PpNn04prHro',
  );
  const antigosUrl = youtubeMusicEmbedUrl(
    'https://www.youtube.com/watch?v=9CPo0xRHFyk',
  );

  return (
    <>
      <h1>{t('radio.titulo')} {churchName ? `— ${churchName}` : ''}</h1>
      <p>{t('radio.intro')}</p>

      <h2>
        {igrejaAoVivo ? (
          <>
            <span className="live-badge">● NO AR</span>{' '}
            {channel?.title ? `— ${channel.title}` : ''}
          </>
        ) : (
          <>
            <span className="live-badge">● NO AR</span> — {t('radio.tocandoAgora')}
          </>
        )}
      </h2>
      {igrejaAoVivo ? (
        <div className="card">
          <p>Aperte o play para ouvir a rádio ao vivo.</p>
          <MediaPlayer url={channel!.live_url!} kind="audio" title={channel?.title || 'Rádio ao vivo'} />
        </div>
      ) : isDefaultYoutube || radioAoVivoUrl ? (
        <div className="card">
          <p>
            {t('radio.explicacao')}
          </p>
          <div className="video-wrap">
            {isDefaultYoutube ? (
              <div className="yt-mount-wrap">
                <div ref={mountRef} />
              </div>
            ) : (
              <iframe
                ref={playerRef}
                src={radioAoVivoUrl!}
                onLoad={aoCarregarPlayer}
                title="Rádio Reino360 — Louvores tocando agora"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            )}
            <div className="radio-capa-fixa" aria-hidden="true" />
            {versiculoAtivo && (
              <div
                className="versiculo-radio"
                style={{ backgroundImage: `url(${VERSICULO_RADIO_POSTER})` }}
              >
                <video
                  key={versiculoUrl}
                  ref={versiculoRef}
                  src={versiculoUrl}
                  poster={VERSICULO_RADIO_POSTER}
                  autoPlay
                  playsInline
                  onEnded={aoTerminarVersiculo}
                  onError={aoTerminarVersiculo}
                />
              </div>
            )}
          </div>
          <p>
            <button type="button" className="btn" onClick={alternarSom}>
              {comSom ? t('comum.silenciar') : t('comum.ouvirComSom')}
            </button>
          </p>
          <p className="muted">
            {t('radio.pausaNota')}
          </p>
          <p className="muted">
            {t('radio.quandoIgreja')}
          </p>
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

      {igrejaAoVivo && (
        <>
          <h2>{t('radio.blocoYoutube')}</h2>
          <div className="card">
            <h3>
              {isDefaultYoutube
                ? DEFAULT_YOUTUBE_MUSIC_TITLE
                : 'Louvor da igreja no YouTube'}
            </h3>
            <p>
              São louvores completos em sequência, sem precisar entrar em nenhuma
              conta: é só apertar o play e deixar tocando. A igreja pode trocar
              pelo próprio vídeo de louvor no painel, na aba &ldquo;TV, Rádio e
              Podcast&rdquo;.
            </p>
            {youtubeMusicUrl ? (
              <div className="video-wrap">
                <iframe
                  src={youtubeMusicUrl}
                  title="Louvor no YouTube — músicas inteiras"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              </div>
            ) : (
              <p className="muted">{t('radio.indisponivel')}</p>
            )}
          </div>
        </>
      )}

      <h2>{t('radio.blocoHarpa')}</h2>
      <div className="card">
        <h3>Hinos da Harpa Cristã</h3>
        <p>
          Os hinos que marcaram gerações, em sequência: aperte o play e deixe
          tocando na sua casa, no trabalho ou na igreja.
        </p>
        {harpaUrl ? (
          <div className="video-wrap">
            <iframe
              src={harpaUrl}
              title="Harpa Cristã — 1 hora de hinos"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          </div>
        ) : (
          <p className="muted">{t('radio.indisponivel')}</p>
        )}
      </div>

      <h2>{t('radio.blocoAntigos')}</h2>
      <div className="card">
        <h3>Louvores antigos com letra</h3>
        <p>
          Louvores antigos e inesquecíveis, com a letra na tela para você
          cantar junto e adorar.
        </p>
        {antigosUrl ? (
          <div className="video-wrap">
            <iframe
              src={antigosUrl}
              title="Louvores Antigos — letra na tela"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          </div>
        ) : (
          <p className="muted">{t('radio.indisponivel')}</p>
        )}
      </div>

      <h2>{t('radio.blocoSpotify')}</h2>
      <div className="card">
        <h3>
          {isDefaultSpotify
            ? DEFAULT_SPOTIFY_PLAYLIST_TITLE
            : 'Playlist de louvor da igreja'}
        </h3>
        <p>
          Aperte o play para ouvir louvores e adoração. Para ouvir a playlist
          inteira, é só ter uma conta no Spotify (grátis). A igreja pode
          trocar pela própria playlist no painel, na aba &ldquo;TV, Rádio e
          Podcast&rdquo;.
        </p>
        {spotifyUrl ? (
          <iframe
            className="spotify-embed"
            src={spotifyUrl}
            width="100%"
            height="380"
            frameBorder="0"
            allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
            loading="lazy"
            title="Playlist de louvor no Spotify"
          />
        ) : (
          <p className="muted">Playlist do Spotify indisponível no momento.</p>
        )}
      </div>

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
