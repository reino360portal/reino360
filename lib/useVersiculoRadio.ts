'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import type { RefObject } from 'react';
import {
  ANUNCIO_RADIO_URL,
  ANUNCIO_RADIO_URL_EN,
  RADIO_MUSICAS,
  RADIO_MUSICAS_EN,
  VERSICULOS_RADIO_URLS,
  VERSICULOS_RADIO_URLS_EN,
} from './media';
import type { MusicaRadio } from './media';

// Rádio MÚSICA POR MÚSICA (pedido do Waldir em 2026-12-12): o site
// comanda a fila de louvores (RADIO_MUSICAS) — cada música é um vídeo
// do YouTube carregado por vez no MESMO player. A cada 2 músicas entra
// um INTERVALO por cima do player, nesta escala (pedido do Waldir em
// 2026-12-13): 2 louvores → ANÚNCIO; 2 → VERSÍCULO; 2 → outro
// VERSÍCULO; 2 → ANÚNCIO de novo; e repete. Os versículos rodam a
// lista VERSICULOS_RADIO_URLS — versículo novo que ele manda entra
// na mesma escala sozinho. O intervalo cai sempre no vão entre uma
// música e outra, nunca no meio.
//
// CONTROLE DO PLAYER (correção de 2026-12-13): a primeira versão
// ouvia os eventos do player por postMessage solto — no celular os
// avisos de "a música acabou" se perdiam e os intervalos sumiam
// (o Waldir ouviu mais de 1 hora e não passou nenhum versículo).
// Agora o player é criado e comandado pela API OFICIAL do YouTube
// (YT.Player), que entrega o fim de cada música de forma confiável,
// e um vigia confere a posição do player a cada 15s como reforço.
//
// MODO EN (divisão por idioma, 2026-12-18): com a opção `en`, a fila
// é RADIO_MUSICAS_EN (só louvores em inglês) e os intervalos seguem
// a mesma escala, mas com o anúncio em inglês do Kingdom 360
// (ANUNCIO_RADIO_URL_EN) e os versículos em inglês
// (VERSICULOS_RADIO_URLS_EN) — os vídeos em português NÃO tocam no
// modo EN. No PT, a escala acima segue exatamente como sempre foi.

// Fila conforme o idioma ativo (divisão de 2026-12-18): EN usa só
// louvores em inglês (RADIO_MUSICAS_EN); PT usa a fila de sempre.
function embaralharMusicas(en: boolean): MusicaRadio[] {
  const fila = [...(en ? RADIO_MUSICAS_EN : RADIO_MUSICAS)];
  for (let i = fila.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [fila[i], fila[j]] = [fila[j], fila[i]];
  }
  return fila;
}

// Carrega a API oficial do YouTube uma vez só (singleton).
let apiPromise: Promise<any> | null = null;
function carregarApiYoutube(): Promise<any> {
  const w = window as any;
  if (w.YT?.Player) return Promise.resolve(w.YT);
  if (!apiPromise) {
    apiPromise = new Promise((resolve) => {
      const anterior = w.onYouTubeIframeAPIReady;
      w.onYouTubeIframeAPIReady = () => {
        if (typeof anterior === 'function') anterior();
        resolve(w.YT);
      };
      const tag = document.createElement('script');
      tag.src = 'https://www.youtube.com/iframe_api';
      document.head.appendChild(tag);
    });
  }
  return apiPromise;
}

export function useVersiculoRadio(options: {
  // Onde a API do YouTube monta o player (uma div vazia dentro do
  // invólucro do player; a API a substitui pelo iframe dela).
  mountRef: RefObject<HTMLDivElement>;
  // Getter do estado atual do som da rádio no componente dono do player.
  somLigado: () => boolean;
  // Chamado quando a TV liga o som (evento 'reino360-tv-som'): o hook
  // já silencia o player e o vídeo do intervalo; o componente usa o
  // callback para sincronizar o próprio botão de som.
  onSomDesligado?: () => void;
  // Quando false, a fila não cria o player (ex.: /radio exibindo o
  // vídeo de louvor configurado por uma igreja). Padrão: true.
  filaAtiva?: boolean;
  // Idioma ativo EN: fila de louvores em inglês e intervalo sempre
  // com o anúncio em inglês do Kingdom 360 (os versículos em
  // português não tocam no site americano — decisão dele em
  // 2026-12-18). Padrão: false (PT).
  en?: boolean;
}) {
  const { mountRef, somLigado, onSomDesligado } = options;
  const filaAtiva = options.filaAtiva !== false;
  const en = options.en === true;
  const [versiculoAtivo, setVersiculoAtivo] = useState(false);
  const [versiculoUrl, setVersiculoUrl] = useState(VERSICULOS_RADIO_URLS[0]);
  const versiculoRef = useRef<HTMLVideoElement>(null);

  const playerRef = useRef<any>(null);
  const ativoRef = useRef(false);
  const filaRef = useRef<MusicaRadio[]>([]);
  const posRef = useRef(0);
  const musicasRef = useRef(0);
  const intervaloRef = useRef(0);
  const versiculoIdxRef = useRef(0);
  const tocandoRef = useRef(0);
  const timerRef = useRef<number | null>(null);
  // Getters/callbacks sempre atuais, sem recriar os efeitos a cada render.
  const somLigadoRef = useRef(somLigado);
  somLigadoRef.current = somLigado;
  const onSomDesligadoRef = useRef(onSomDesligado);
  onSomDesligadoRef.current = onSomDesligado;
  const enRef = useRef(en);
  enRef.current = en;

  const limparTimer = useCallback(() => {
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
      timerRef.current = null;
    }
  }, []);

  const proximaMusica = useCallback((): MusicaRadio => {
    posRef.current += 1;
    if (posRef.current >= filaRef.current.length) {
      filaRef.current = embaralharMusicas(enRef.current);
      posRef.current = 0;
    }
    return filaRef.current[posRef.current];
  }, []);

  // Trava por tempo: se o aviso de fim de música não chegar, a fila
  // anda sozinha quando a música deveria ter acabado (+15s de margem).
  const armarTimer = useCallback(
    (duracaoSeg: number) => {
      limparTimer();
      timerRef.current = window.setTimeout(() => {
        avancarRef.current();
      }, (duracaoSeg + 15) * 1000);
    },
    [limparTimer],
  );

  const carregar = useCallback(
    (musica: MusicaRadio) => {
      const player = playerRef.current;
      if (player?.loadVideoById) {
        player.loadVideoById({ videoId: musica.id, startSeconds: 0 });
      }
      armarTimer(musica.duracao_seg);
    },
    [armarTimer],
  );

  // Intervalo na escala do Waldir: anúncio, versículo, versículo,
  // anúncio, versículo, versículo... (a cada 3 intervalos, o 1º é o
  // anúncio e os outros dois são versículos, rodando a lista).
  // O modo EN segue a mesma escala, com o anúncio e os versículos
  // em inglês (VERSICULOS_RADIO_URLS_EN).
  const dispararIntervalo = useCallback(() => {
    musicasRef.current = 0;
    tocandoRef.current = 0;
    if (enRef.current) {
      const vezDoAnuncioEn = intervaloRef.current % 3 === 0;
      intervaloRef.current += 1;
      let urlEn: string;
      if (vezDoAnuncioEn) {
        urlEn = ANUNCIO_RADIO_URL_EN;
      } else {
        urlEn =
          VERSICULOS_RADIO_URLS_EN[
            versiculoIdxRef.current % VERSICULOS_RADIO_URLS_EN.length
          ];
        versiculoIdxRef.current += 1;
      }
      ativoRef.current = true;
      setVersiculoUrl(urlEn);
      setVersiculoAtivo(true);
      return;
    }
    const vezDoAnuncio = intervaloRef.current % 3 === 0;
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

  // Uma música acabou: conta, e a cada 2 (ou 15 minutos de louvor
  // contínuo, o que vier primeiro) entra o intervalo em vez da
  // próxima música.
  const avancar = useCallback(() => {
    if (ativoRef.current) return;
    limparTimer();
    musicasRef.current += 1;
    // Ritmo dos intervalos: no PT, a cada 2 louvores (ou 15 min);
    // no EN, o anúncio em inglês entra a cada 4 louvores (ou 20
    // min) — pedido do Waldir em 2026-12-18.
    const limiteMusicas = enRef.current ? 4 : 2;
    const limiteTempo = enRef.current ? 1200 : 900;
    if (musicasRef.current >= limiteMusicas || tocandoRef.current >= limiteTempo) {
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

  // Criação do player pela API oficial, já na primeira música da
  // fila sorteada. Erro num vídeo: pula para a próxima sem contar.
  useEffect(() => {
    if (!filaAtiva) return;
    const mount = mountRef.current;
    if (!mount) return;
    let cancelado = false;
    filaRef.current = embaralharMusicas(en);
    posRef.current = 0;
    musicasRef.current = 0;
    tocandoRef.current = 0;
    const primeira = filaRef.current[0];
    carregarApiYoutube()
      .then((YT) => {
        if (cancelado || !mountRef.current) return;
        playerRef.current = new YT.Player(mount, {
          videoId: primeira.id,
          playerVars: {
            autoplay: 1,
            mute: 1,
            playsinline: 1,
            rel: 0,
          },
          events: {
            onReady: (e: any) => {
              e.target.mute();
              e.target.playVideo();
              armarTimer(primeira.duracao_seg);
            },
            onStateChange: (e: any) => {
              if (e.data === 0) avancarRef.current();
            },
            onError: () => {
              if (!ativoRef.current) carregar(proximaMusica());
            },
          },
        });
      })
      .catch(() => {
        // sem API (offline etc.): a página segue sem a fila
      });
    return () => {
      cancelado = true;
      try {
        playerRef.current?.destroy();
      } catch {
        // player já removido
      }
      playerRef.current = null;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [filaAtiva, en]);

  // Troca para EN no meio de um intervalo em português: encerra o
  // intervalo na hora, para nenhum vídeo em português tocar no modo
  // EN; a fila em inglês segue em sequência contínua.
  useEffect(() => {
    if (en && ativoRef.current) aoTerminarVersiculo();
  }, [en, aoTerminarVersiculo]);

  // Vigia: a cada 15s confere a posição real do player — acumula o
  // tempo de louvor tocando e avança se a música já passou do fim,
  // mesmo que o aviso de fim tenha se perdido.
  useEffect(() => {
    if (!filaAtiva) return;
    let ultimoTempo = -1;
    const vigia = window.setInterval(() => {
      const player = playerRef.current;
      if (!player?.getCurrentTime || ativoRef.current) return;
      try {
        const estado = player.getPlayerState();
        const tempo = player.getCurrentTime();
        const duracao = player.getDuration();
        if (estado === 1 && ultimoTempo >= 0 && tempo > ultimoTempo) {
          tocandoRef.current += Math.min(tempo - ultimoTempo, 40);
        }
        ultimoTempo = tempo;
        if (duracao > 0 && tempo >= duracao - 2) {
          avancarRef.current();
        }
      } catch {
        // player ainda não pronto
      }
    }, 15000);
    return () => window.clearInterval(vigia);
  }, [filaAtiva]);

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

  // Se ligarem o som da TV, a rádio silencia junto (nunca tocam dois
  // áudios ao mesmo tempo): o hook silencia o player e o intervalo, e
  // o componente sincroniza o próprio botão pelo callback.
  useEffect(() => {
    function tvComSom() {
      try {
        playerRef.current?.mute();
      } catch {
        // player ainda não pronto
      }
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

  // Liga/desliga o som do player (o componente dono do botão chama).
  const definirSom = useCallback((ligado: boolean) => {
    const player = playerRef.current;
    if (!player) return;
    try {
      if (ligado) {
        player.unMute();
        player.setVolume(100);
        player.playVideo();
      } else {
        player.mute();
      }
    } catch {
      // player ainda não pronto
    }
  }, []);

  return {
    versiculoAtivo,
    versiculoUrl,
    versiculoRef,
    aoTerminarVersiculo,
    aplicarSomVersiculo,
    definirSom,
  };
}
