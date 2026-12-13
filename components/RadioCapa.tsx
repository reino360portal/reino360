'use client';

import { useEffect, useRef, useState } from 'react';
import {
  VERSICULO_RADIO_POSTER,
  youtubeNocookieEmbedUrl,
} from '../lib/media';
import { useVersiculoRadio } from '../lib/useVersiculoRadio';
import { useLang } from '../lib/i18n';

// Rádio Online num cantinho da CAPA principal (pedido do Waldir em
// 2026-12-06): no mesmo lugar onde ficava o Devocional do Dia (canto
// inferior esquerdo da capa), em formato 16:9 — a pessoa abre o portal
// e já vê a rádio na capa, tocando. O player começa SOZINHO, sem som
// (autoplay com som é bloqueado pelos navegadores); o som liga sozinho
// no primeiro toque da pessoa em qualquer lugar do portal, e o
// botãozinho sob o player também liga/desliga o som. Se a TV (mais
// abaixo na página) for ouvida, ela avisa por evento e a rádio
// silencia, para nunca tocar os dois ao mesmo tempo. A cada 15 min de
// louvor tocando, entra um vídeo curto de versículo por cima do player
// (lib/useVersiculoRadio.ts) e o louvor retoma em seguida.
export default function RadioCapa({
  radioEmbedUrl,
}: {
  radioEmbedUrl: string;
}) {
  const iframeRef = useRef<HTMLIFrameElement>(null);
  const { t } = useLang();
  const mexeuNoSom = useRef(false);
  const ouvindoRef = useRef(false);
  const [ouvindo, setOuvindo] = useState(false);
  const [src, setSrc] = useState(radioEmbedUrl);

  function enviar(func: string, args: unknown[] = []) {
    const iframe = iframeRef.current;
    if (!iframe?.contentWindow) return;
    iframe.contentWindow.postMessage(
      JSON.stringify({ event: 'command', func, args }),
      '*',
    );
  }

  // Versículo narrado: a cada 15 min de louvor, o vídeo do versículo
  // cobre o player (o iframe segue montado e pausado atrás). Se a TV
  // ligar o som, o hook silencia o versículo e avisa aqui para a rádio
  // silenciar junto (onSomDesligado).
  const {
    versiculoAtivo,
    versiculoUrl,
    versiculoRef,
    aoTerminarVersiculo,
    aplicarSomVersiculo,
    entradaId,
  } = useVersiculoRadio({
    iframeRef,
    somLigado: () => ouvindoRef.current,
    onSomDesligado: () => {
      enviar('mute');
      ouvindoRef.current = false;
      setOuvindo(false);
    },
  });

  // Primeira música da fila sorteada pelo hook: troca o src inicial
  // pela entrada da fila (as seguintes são carregadas pelo hook, no
  // mesmo player, via loadVideoById).
  useEffect(() => {
    if (!entradaId) return;
    const url = youtubeNocookieEmbedUrl(entradaId, {
      autoplay: true,
      mute: true,
      jsapi: true,
    });
    if (url) setSrc(url);
  }, [entradaId]);

  function ligarSom() {
    enviar('playVideo');
    enviar('unMute');
    enviar('setVolume', [100]);
    ouvindoRef.current = true;
    setOuvindo(true);
    aplicarSomVersiculo(true);
    window.dispatchEvent(new Event('reino360-radio-som'));
  }

  // Quando o player (re)carrega — na abertura e na troca do src
  // inicial pela primeira música da fila — reaplica o estado do som:
  // sem isto, o toque que ligou o som se perdia na recarga do player
  // e a rádio ficava muda com o botão mostrando "Silenciar"
  // (queixa do Waldir em 2026-12-13).
  function aoCarregarPlayer() {
    window.setTimeout(() => {
      enviar('playVideo');
      if (ouvindoRef.current) {
        enviar('unMute');
        enviar('setVolume', [100]);
      }
    }, 500);
  }

  function desligarSom() {
    enviar('mute');
    ouvindoRef.current = false;
    setOuvindo(false);
    aplicarSomVersiculo(false);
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

  function alternarSom() {
    mexeuNoSom.current = true;
    if (ouvindo) desligarSom();
    else ligarSom();
  }

  return (
    <div className="radio-capa">
      <p className="radio-capa-titulo">{t('radioCapa.titulo')}</p>
      <div className="radio-capa-player">
        <iframe
          ref={iframeRef}
          src={src}
          onLoad={aoCarregarPlayer}
          title="Rádio Online Reino360 — Louvores Gospel"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        />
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
      <button type="button" className="radio-capa-botao" onClick={alternarSom}>
        {ouvindo ? t('comum.silenciar') : t('comum.toqueParaOuvir')}
      </button>
    </div>
  );
}
