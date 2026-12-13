'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import type { RefObject } from 'react';
import {
  ANUNCIO_RADIO_URL,
  RADIO_MUSICAS,
  VERSICULOS_RADIO_URLS,
} from './media';
import type { MusicaRadio } from './media';

// Rádio MÚSICA POR MÚSICA (pedido do Waldir em 2026-12-12): o site
// comanda a fila de louvores (RADIO_MUSICAS) — cada música é um vídeo
// do YouTube carregado por vez no MESMO player (loadVideoById). Quando
// uma música termina (evento ENDED do player; ou, como trava de
// segurança, o tempo dela + margem), o site carrega a próxima.
// A cada 3 músicas, em vez da próxima, entra um INTERVALO por cima do
// player: 3 músicas → ANÚNCIO da rádio; mais 3 → VERSÍCULO; e repete.
// Assim o intervalo cai sempre no vão entre uma música e outra, nunca
// no meio — que era a queixa dele com os vídeos longos de coletânea.
//
// O nome do hook ficou o histórico (useVersiculoRadio) porque os dois
// players (capa e /radio) já o usam; a API pública é a mesma, com o
// acréscimo de `entradaId` (a primeira música da fila sorteada, que o
// componente usa para montar o src inicial do iframe).

function embaralharMusicas(): MusicaRadio[] {
  const fila = [...RADIO_MUSICAS];
  for (let i = fila.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [fila[i], fila[j]] = [fila[j], fila[i]];
  }
  return fila;
}

export function useVersiculoRadio(options: {
  iframeRef: RefObject<HTMLIFrameElement>;
  // Getter do estado atual do som da rádio no componente dono do player.
  somLigado: () => boolean;
  // Chamado quando a TV liga o som (evento 'reino360-tv-som'): o hook
  // já silencia o vídeo do intervalo; o componente usa o callback para
  // sincronizar o próprio estado de som (e o iframe).
  onSomDesligado?: () => void;
  // Quando false, a fila não comanda o player (ex.: /radio exibindo o
  // vídeo de louvor configurado por uma igreja). Padrão: true.
  filaAtiva?: boolean;
}) {
  const { iframeRef, somLigado, onSomDesligado } = options;
  const filaAtiva = options.filaAtiva !== false;
  const [versiculoAtivo, setVersiculoAtivo] = useState(false);
  const [versiculoUrl, setVersiculoUrl] = useState(VERSICULOS_RADIO_URLS[0]);
  const [entradaId, setEntradaId] = useState<string | null>(null);
  const versiculoRef = useRef<HTMLVideoElement>(null);

  const ativoRef = useRef(false);
  const filaRef = useRef<MusicaRadio[]>([]);
  const posRef = useRef(0);
  const musicasRef = useRef(0);
  const intervaloRef = useRef(0);
  const versiculoIdxRef = useRef(0);
  const cargaRef = useRef(0);
  const timerRef = useRef<number | null>(null);
  // Vigilância da fila (correção de 2026-12-13): no celular, com a
  // tela apagada ou o app em segundo plano, o aviso de "a música
  // acabou" do YouTube e o timer de segurança podem se perder — a
  // contagem parava e os intervalos (anúncio/versículo) sumiam: o
  // Waldir ouviu a rádio por mais de 1 hora e só passou 1 anúncio e
  // nenhum versículo. Agora um vigia pergunta a posição do player a
  // cada 15s: se a música já passou do fim, avança; e o tempo tocado
  // desde o último intervalo também conta — aos 15 minutos de louvor
  // contínuo, o próximo fim de música vira intervalo de qualquer jeito.
  const musicaAtualRef = useRef<MusicaRadio | null>(null);
  const tocandoRef = useRef(0);
  const ultimoTempoRef = useRef(-1);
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

  const limparTimer = useCallback(() => {
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
      timerRef.current = null;
    }
  }, []);

  // Trava por tempo: se o evento ENDED não chegar (aba em segundo
  // plano, evento perdido), a fila anda sozinha quando a música
  // deveria ter acabado (+10s de margem).
  const armarTimer = useCallback(
    (duracaoSeg: number) => {
      limparTimer();
      const token = cargaRef.current;
      timerRef.current = window.setTimeout(() => {
        if (cargaRef.current !== token) return;
        avancarRef.current();
      }, (duracaoSeg + 10) * 1000);
    },
    [limparTimer],
  );

  const carregar = useCallback(
    (musica: MusicaRadio) => {
      cargaRef.current += 1;
      musicaAtualRef.current = musica;
      ultimoTempoRef.current = -1;
      enviar('loadVideoById', [
        { videoId: musica.id, startSeconds: 0 },
      ]);
      armarTimer(musica.duracao_seg);
    },
    [enviar, armarTimer],
  );

  const proximaMusica = useCallback((): MusicaRadio => {
    posRef.current += 1;
    if (posRef.current >= filaRef.current.length) {
      filaRef.current = embaralharMusicas();
      posRef.current = 0;
    }
    return filaRef.current[posRef.current];
  }, []);

  // Intervalo: um é o anúncio, o seguinte é o versículo (rodando a
  // lista), e alterna. O player do YouTube já terminou a música —
  // o vídeo do intervalo cobre a tela e, ao acabar, a fila continua.
  const dispararIntervalo = useCallback(() => {
    musicasRef.current = 0;
    tocandoRef.current = 0;
    const vezDoAnuncio = intervaloRef.current % 2 === 0;
    intervaloRef.current += 1;
    let url: string;
    if (vezDoAnuncio) {
      url = ANUNCIO_RADIO_URL;
    } else {
      url =
        VERSICULOS_RADIO_URLS[
          versiculoIdxRef.current % VERSICULOS_RADIO_URLS.length
        ];
      versiculoIdxRef.current += 1;
    }
    ativoRef.current = true;
    setVersiculoUrl(url);
    setVersiculoAtivo(true);
  }, []);

  // Uma música acabou: conta, e a cada 3 (ou 15 minutos de louvor
  // contínuo, o que vier primeiro) entra o intervalo em vez da
  // próxima música.
  const avancar = useCallback(() => {
    if (ativoRef.current) return;
    limparTimer();
    musicasRef.current += 1;
    if (musicasRef.current >= 3 || tocandoRef.current >= 900) {
      dispararIntervalo();
    } else {
      carregar(proximaMusica());
    }
  }, [limparTimer, dispararIntervalo, carregar, proximaMusica]);
  const avancarRef = useRef(avancar);
  avancarRef.current = avancar;

  // Fim (ou erro) do vídeo do intervalo: some o intervalo e a fila
  // carrega a próxima música.
  const aoTerminarVersiculo = useCallback(() => {
    if (!ativoRef.current) return;
    ativoRef.current = false;
    setVersiculoAtivo(false);
    carregar(proximaMusica());
  }, [carregar, proximaMusica]);

  // Montagem: sorteia a fila e entrega a primeira música ao componente
  // (que monta o src inicial do iframe com ela). A trava por tempo da
  // primeira música é armada aqui, porque ela não passa por carregar().
  useEffect(() => {
    if (!filaAtiva) return;
    filaRef.current = embaralharMusicas();
    posRef.current = 0;
    musicasRef.current = 0;
    tocandoRef.current = 0;
    const primeira = filaRef.current[0];
    musicaAtualRef.current = primeira;
    ultimoTempoRef.current = -1;
    setEntradaId(primeira.id);
    cargaRef.current += 1;
    armarTimer(primeira.duracao_seg);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [filaAtiva]);

  // Handshake "listening" + escuta dos eventos do player: ENDED (0)
  // avança a fila; onError pula a música com problema (sem contá-la).
  useEffect(() => {
    if (!filaAtiva) return;
    function handshake() {
      const iframe = iframeRef.current;
      if (!iframe?.contentWindow) return;
      iframe.contentWindow.postMessage(
        JSON.stringify({ event: 'listening', id: 'reino360-radio' }),
        '*',
      );
    }
    handshake();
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
      if (ativoRef.current) return;
      if (data.event === 'infoDelivery') {
        // Resposta do vigia (getCurrentTime): acumula o tempo de
        // louvor desde o último intervalo e, se a música já chegou
        // ao fim, avança mesmo que o evento ENDED tenha se perdido.
        const info = data.info as number | { currentTime?: number } | undefined;
        const tempo = typeof info === 'number' ? info : info?.currentTime;
        if (typeof tempo === 'number' && Number.isFinite(tempo)) {
          const anterior = ultimoTempoRef.current;
          if (anterior >= 0 && tempo > anterior) {
            tocandoRef.current += Math.min(tempo - anterior, 40);
          }
          ultimoTempoRef.current = tempo;
          const atual = musicaAtualRef.current;
          if (atual && tempo >= atual.duracao_seg - 2) {
            avancarRef.current();
          }
        }
        return;
      }
      if (data.event === 'onStateChange' && data.info === 0) {
        avancarRef.current();
      } else if (data.event === 'onError') {
        limparTimer();
        carregar(proximaMusica());
      }
    }
    window.addEventListener('message', aoReceberMensagem);
    return () => {
      window.clearInterval(handshakeTimer);
      window.removeEventListener('message', aoReceberMensagem);
    };
  }, [iframeRef, filaAtiva, carregar, proximaMusica, limparTimer]);

  // Vigia da fila: a cada 15s pergunta a posição do player (a
  // resposta chega como infoDelivery na escuta acima) e pergunta na
  // hora quando a pessoa volta para o app/aba — assim a fila anda
  // mesmo se o evento de fim de música se perder no celular.
  useEffect(() => {
    if (!filaAtiva) return;
    function perguntar() {
      if (ativoRef.current) return;
      enviar('getCurrentTime');
    }
    const vigia = window.setInterval(perguntar, 15000);
    function aoVoltar() {
      if (document.visibilityState === 'visible') perguntar();
    }
    document.addEventListener('visibilitychange', aoVoltar);
    return () => {
      window.clearInterval(vigia);
      document.removeEventListener('visibilitychange', aoVoltar);
    };
  }, [filaAtiva, enviar]);

  // Intervalo entrou: aplica o som atual da rádio no vídeo e garante a
  // reprodução (se o navegador bloquear autoplay com som, toca mudo).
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
          // sem reprodução possível: a trava abaixo retoma a fila
        });
      });
    }
    // Trava de segurança: se o vídeo do intervalo travar, a fila
    // retoma sozinha em vez de ficar parada para sempre.
    const limite = window.setTimeout(aoTerminarVersiculo, 60000);
    return () => window.clearTimeout(limite);
  }, [versiculoAtivo, versiculoUrl, aoTerminarVersiculo]);

  // Se ligarem o som da TV, o intervalo silencia junto (nunca tocam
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
  // intervalo, para o vídeo acompanhar na hora.
  const aplicarSomVersiculo = useCallback((ligado: boolean) => {
    if (versiculoRef.current) versiculoRef.current.muted = !ligado;
  }, []);

  return {
    versiculoAtivo,
    versiculoUrl,
    versiculoRef,
    aoTerminarVersiculo,
    aplicarSomVersiculo,
    entradaId,
  };
}
