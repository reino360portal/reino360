'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import type { RefObject } from 'react';
import {
  ANUNCIO_RADIO_URL,
  VERSICULOS_RADIO_URLS,
  VERSICULO_RADIO_INTERVALO_SEGUNDOS,
} from './media';

// Versículo narrado da rádio (pedido do Waldir em 2026-12-12): a cada
// VERSICULO_RADIO_INTERVALO_SEGUNDOS de louvor efetivamente tocando, o
// player do YouTube pausa e um vídeo curto de versículo (gravado por
// ele) aparece POR CIMA do player — o iframe continua montado atrás,
// pausado, para o louvor retomar do ponto em que parou. Como os vídeos
// da programação são compilações longas (vários louvores dentro de um
// vídeo só), o intervalo é por TEMPO de reprodução, não por música.
//
// Como o hook sabe que o louvor está tocando: pelo protocolo de eventos
// do embed do YouTube (enablejsapi=1). A página envia o handshake
// {"event":"listening","id":"reino360-radio"} para o iframe e passa a
// receber {"event":"onStateChange","info":N} (1=tocando, 2=pausado,
// 0=fim) e {"event":"infoDelivery","info":{playerState,...}}. Sem
// nenhum evento em 10s (autoplay bloqueado para a API, por exemplo),
// vale o fallback: presume-se tocando enquanto o componente estiver
// montado, com a aba visível e fora do modo versículo.
export function useVersiculoRadio(options: {
  iframeRef: RefObject<HTMLIFrameElement>;
  // Getter do estado atual do som da rádio no componente dono do player.
  somLigado: () => boolean;
  // Chamado quando a TV liga o som (evento 'reino360-tv-som'): o hook
  // já silencia o vídeo do versículo; o componente usa o callback para
  // sincronizar o próprio estado de som (e o iframe).
  onSomDesligado?: () => void;
}) {
  const { iframeRef, somLigado, onSomDesligado } = options;
  const [versiculoAtivo, setVersiculoAtivo] = useState(false);
  const [versiculoUrl, setVersiculoUrl] = useState(VERSICULOS_RADIO_URLS[0]);
  const versiculoRef = useRef<HTMLVideoElement>(null);

  const ativoRef = useRef(false);
  const tocandoRef = useRef(false);
  const recebeuEventoRef = useRef(false);
  const acumuladoRef = useRef(0);
  const indiceRef = useRef(0);
  // Conta os intervalos já exibidos: ímpar = vez do anúncio da rádio,
  // par = vez do versículo (alternância pedida em 2026-12-12).
  const intervaloRef = useRef(0);
  const montadoEmRef = useRef(Date.now());
  // Getters/callbacks sempre atuais, sem recriar os efeitos a cada render.
  const somLigadoRef = useRef(somLigado);
  somLigadoRef.current = somLigado;
  const onSomDesligadoRef = useRef(onSomDesligado);
  onSomDesligadoRef.current = onSomDesligado;

  const enviar = useCallback(
    (func: string, args: unknown[] = []) => {
      const iframe = iframeRef.current;
      if (!iframe?.contentWindow) return;
      iframe.contentWindow.postMessage(
        JSON.stringify({ event: 'command', func, args }),
        '*',
      );
    },
    [iframeRef],
  );

  const dispararVersiculo = useCallback(() => {
    if (ativoRef.current) return;
    // Intervalos alternados: um versículo, um anúncio, um versículo...
    const vezDoAnuncio = intervaloRef.current % 2 === 1;
    let url: string;
    if (vezDoAnuncio) {
      url = ANUNCIO_RADIO_URL;
    } else {
      if (VERSICULOS_RADIO_URLS.length === 0) return;
      url =
        VERSICULOS_RADIO_URLS[indiceRef.current % VERSICULOS_RADIO_URLS.length];
      indiceRef.current += 1;
    }
    intervaloRef.current += 1;
    enviar('pauseVideo');
    acumuladoRef.current = 0;
    ativoRef.current = true;
    setVersiculoUrl(url);
    setVersiculoAtivo(true);
  }, [enviar]);

  // Anúncio de abertura (pedido do Waldir em 2026-12-12): TODA vez que
  // alguém conecta a rádio, o anúncio aparece primeiro, antes dos
  // louvores seguirem. Dispara uma vez por montagem do player (cada
  // abertura de página = uma conexão). Depois dele, o próximo intervalo
  // cronometrado volta a ser um versículo (intervaloRef em 2).
  useEffect(() => {
    const timer = window.setTimeout(() => {
      if (ativoRef.current) return;
      intervaloRef.current = 2;
      enviar('pauseVideo');
      acumuladoRef.current = 0;
      ativoRef.current = true;
      setVersiculoUrl(ANUNCIO_RADIO_URL);
      setVersiculoAtivo(true);
    }, 2500);
    return () => window.clearTimeout(timer);
  }, [enviar]);

  // Fim (ou erro) do vídeo do versículo: some o versículo e o louvor
  // retoma do ponto em que pausou.
  const aoTerminarVersiculo = useCallback(() => {
    if (!ativoRef.current) return;
    ativoRef.current = false;
    acumuladoRef.current = 0;
    setVersiculoAtivo(false);
    enviar('playVideo');
  }, [enviar]);

  // Handshake "listening" + escuta dos eventos de estado do player.
  useEffect(() => {
    function handshake() {
      const iframe = iframeRef.current;
      if (!iframe?.contentWindow) return;
      iframe.contentWindow.postMessage(
        JSON.stringify({ event: 'listening', id: 'reino360-radio' }),
        '*',
      );
    }
    handshake();
    // Repete o handshake: o src do iframe pode trocar logo após a
    // montagem (entrada sorteada da rádio) e o player novo precisa
    // receber o "listening" para passar a enviar eventos.
    const handshakeTimer = window.setInterval(handshake, 4000);

    function aoReceberMensagem(event: MessageEvent) {
      if (
        event.origin !== 'https://www.youtube-nocookie.com' &&
        event.origin !== 'https://www.youtube.com'
      ) {
        return;
      }
      const iframe = iframeRef.current;
      if (iframe?.contentWindow && event.source !== iframe.contentWindow) {
        return;
      }
      if (typeof event.data !== 'string') return;
      let data: { event?: string; info?: unknown };
      try {
        data = JSON.parse(event.data) as { event?: string; info?: unknown };
      } catch {
        return;
      }
      if (data.event === 'onStateChange' && typeof data.info === 'number') {
        recebeuEventoRef.current = true;
        tocandoRef.current = data.info === 1;
      } else if (
        (data.event === 'infoDelivery' || data.event === 'initialDelivery') &&
        data.info &&
        typeof data.info === 'object'
      ) {
        const info = data.info as { playerState?: number };
        if (typeof info.playerState === 'number') {
          recebeuEventoRef.current = true;
          tocandoRef.current = info.playerState === 1;
        }
      }
    }
    window.addEventListener('message', aoReceberMensagem);
    return () => {
      window.clearInterval(handshakeTimer);
      window.removeEventListener('message', aoReceberMensagem);
    };
  }, [iframeRef]);

  // Contador: 1s por vez, só com a aba visível e fora do modo versículo.
  useEffect(() => {
    const timer = window.setInterval(() => {
      if (ativoRef.current) return;
      if (document.visibilityState !== 'visible') return;
      let tocando = tocandoRef.current;
      if (!recebeuEventoRef.current) {
        // Fallback: nenhum evento do player em 10s — a rádio faz
        // autoplay, então presume-se que está tocando.
        tocando = Date.now() - montadoEmRef.current > 10000;
      }
      if (!tocando) return;
      acumuladoRef.current += 1;
      if (acumuladoRef.current >= VERSICULO_RADIO_INTERVALO_SEGUNDOS) {
        dispararVersiculo();
      }
    }, 1000);
    return () => window.clearInterval(timer);
  }, [dispararVersiculo]);

  // Versículo entrou: aplica o som atual da rádio no vídeo e garante a
  // reprodução (se o navegador bloquear autoplay com som, toca mudo —
  // o importante é o versículo passar e o louvor retomar).
  useEffect(() => {
    if (!versiculoAtivo) return;
    const video = versiculoRef.current;
    if (!video) return;
    video.muted = !somLigadoRef.current();
    const tentativa = video.play();
    if (tentativa) {
      tentativa.catch(() => {
        video.muted = true;
        video.play().catch(() => {
          // sem reprodução possível: a trava de segurança abaixo retoma
        });
      });
    }
    // Trava de segurança: se o vídeo travar por qualquer motivo, o
    // louvor retoma sozinho em vez de ficar pausado para sempre.
    const limite = window.setTimeout(aoTerminarVersiculo, 60000);
    return () => window.clearTimeout(limite);
  }, [versiculoAtivo, versiculoUrl, aoTerminarVersiculo]);

  // Se ligarem o som da TV, o versículo silencia junto (nunca tocam
  // dois áudios ao mesmo tempo) e o componente sincroniza o estado.
  useEffect(() => {
    function tvComSom() {
      if (versiculoRef.current) versiculoRef.current.muted = true;
      onSomDesligadoRef.current?.();
    }
    window.addEventListener('reino360-tv-som', tvComSom);
    return () => window.removeEventListener('reino360-tv-som', tvComSom);
  }, []);

  // O componente chama quando o botão de som é alternado DURANTE o
  // versículo, para o vídeo acompanhar na hora.
  const aplicarSomVersiculo = useCallback((ligado: boolean) => {
    if (versiculoRef.current) versiculoRef.current.muted = !ligado;
  }, []);

  return {
    versiculoAtivo,
    versiculoUrl,
    versiculoRef,
    aoTerminarVersiculo,
    aplicarSomVersiculo,
  };
}
