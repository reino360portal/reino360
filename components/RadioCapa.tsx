'use client';

import { useEffect, useRef, useState } from 'react';
import { VERSICULO_RADIO_POSTER } from '../lib/media';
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
// silencia, para nunca tocar os dois ao mesmo tempo. A fila de
// louvores e os intervalos (anúncio/versículo) são comandados pelo
// hook useVersiculoRadio, com o player criado pela API oficial do
// YouTube.
export default function RadioCapa() {
  const mountRef = useRef<HTMLDivElement>(null);
  const { lang, t } = useLang();
  const en = lang === 'en';
  const mexeuNoSom = useRef(false);
  const ouvindoRef = useRef(false);
  const [ouvindo, setOuvindo] = useState(false);

  const {
    versiculoAtivo,
    versiculoUrl,
    versiculoRef,
    aoTerminarVersiculo,
    aplicarSomVersiculo,
    definirSom,
  } = useVersiculoRadio({
    mountRef,
    somLigado: () => ouvindoRef.current,
    onSomDesligado: () => {
      ouvindoRef.current = false;
      setOuvindo(false);
    },
    // Modo EN: fila em inglês e sem intervalos em português.
    en,
  });

  function ligarSom() {
    definirSom(true);
    ouvindoRef.current = true;
    setOuvindo(true);
    aplicarSomVersiculo(true);
    window.dispatchEvent(new Event('reino360-radio-som'));
  }

  function desligarSom() {
    definirSom(false);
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
        <div className="yt-mount-wrap">
          <div ref={mountRef} />
        </div>
        <div
          className="radio-capa-fixa"
          aria-hidden="true"
          style={en ? { backgroundImage: "url('/capa-radio-en.jpg')" } : undefined}
        />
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
