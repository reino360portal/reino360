'use client';

import { createContext, useContext, useEffect, useState } from 'react';
import type { ReactNode } from 'react';

// Versão em inglês do Reino360 (pedido do Waldir em 2026-12-13, mesmo
// modelo do Puro Sangue): um site, dois idiomas. Seletor BR | EN no
// topo; na primeira visita, quem está com o celular em inglês entra
// direto em inglês (detecção automática); a escolha fica guardada no
// aparelho (localStorage 'reino360_lang'). O que é TEXTO DO SISTEMA
// (menus, páginas, botões) traduz; o que cada igreja/usuário escreve
// (avisos, notícias, estudos) fica no idioma em que foi escrito.

export type Lang = 'pt' | 'en';

const PT: Record<string, string> = {
  // Menu principal
  'menu.inicio': 'Início',
  'menu.igrejas': 'Igrejas',
  'menu.tv': 'TV',
  'menu.radio': 'Rádio',
  'menu.podcast': 'Podcast',
  'menu.estudos': 'Estudos',
  'menu.noticias': 'Notícias',
  'menu.artigos': 'Artigos',
  'menu.produtos': 'Produtos',
  'menu.livro': 'Livro',
  'menu.anuncios': 'Anúncios',
  'menu.aconselhamento': 'Aconselhamento',
  'menu.chat': 'Chat da comunidade',
  'menu.criar': 'Criar página da igreja',
  'menu.painel': 'Painel da igreja',
  'menu.entrar': 'Entrar',
  // Rodapé
  'footer.tagline': 'Reino360 — Unindo igrejas e famílias através do amor de Cristo.',
  'footer.free': 'Visitante é grátis. A igreja paga para criar sua página no portal.',
  'footer.termos': 'Termos de Uso',
  'footer.privacidade': 'Política de Privacidade',
  // Comuns
  'comum.ouvirComSom': '🔊 Ouvir com som',
  'comum.silenciar': '🔇 Silenciar',
  'comum.toqueParaOuvir': '🔊 Toque para ouvir',
  'comum.exemplo': 'Exemplo',
  // Rádio na capa
  'radioCapa.titulo': '📻 Rádio Online',
  // TV na página inicial
  'tvMini.titulo': '📺 TV Online',
  'tvMini.texto': 'A TV já entra tocando a pregação em destaque. Toque em "Ouvir com som" para assistir com áudio.',
  'tvMini.verCompleta': 'Ver a TV completa',
  // Instalar o aplicativo
  'instalar.titulo': 'Instale o aplicativo',
  'instalar.texto': 'TV, rádio, versículo do dia e os avisos da sua igreja. É grátis.',
  'instalar.instalado': '✓ Aplicativo instalado',
  'instalar.botao': 'Instalar aplicativo',
  // Página inicial — seções
  'home.ultimasNoticias': 'Últimas Notícias',
  'home.comoUsar': 'Como usar o Reino360',
  // Página de Podcast
  'podcast.titulo': 'Podcast Reino360',
  'podcast.intro': 'Conversas de fé, família e vida cristã — em áudio e em vídeo.',
  'podcast.recomendados': 'Podcasts evangélicos que recomendamos',
  'podcast.recomendadosNota': 'Selecionamos podcasts cristãos queridos do YouTube para você ouvir aqui mesmo. Os episódios tocam pelo player oficial do YouTube e continuam nos canais dos criadores — todo o crédito é deles.',
  'podcast.canal': 'Canal',
  'podcast.episodios': 'Episódios',
  'podcast.gravar': 'Gravar um episódio',
  'podcast.exemplosNota': 'Alguns episódios abaixo são exemplos — a igreja pode trocá-los pelos próprios no painel.',
  // Página de TV
  'tv.titulo': 'TV Reino360',
  'tv.intro': 'Assista aos cultos e às pregações ao vivo e gravados, direto no portal.',
  'tv.pregacao': 'Pregação — Pr. WLenz',
  'tv.tocandoAgora': 'Tocando agora, sem som e repetindo sem parar — toque no botão "Ouvir com som" para ouvir.',
  'tv.aoVivo': 'Transmissão ao vivo',
  'tv.semAoVivo': 'Nenhuma transmissão ao vivo no momento',
  'tv.semAoVivoTexto': 'Quando a igreja entrar ao vivo no YouTube, a transmissão aparece aqui. A igreja configura o link do ao vivo no painel, na aba "TV, Rádio e Podcast".',
  'tv.gravados': 'Vídeos gravados',
  'tv.harpa': 'Hinos da Harpa Cristã',
  'tv.harpaNota': 'Hinos antigos da Harpa Cristã, de domínio público — letra e melodia livres de direitos autorais. As gravações pertencem aos canais que as produziram e são exibidas aqui pelo player oficial do YouTube.',
  'tv.harpaTocando': 'Tocando agora, sem som — toque no botão "Ouvir com som" para ouvir.',
  'tv.exemplosNota': 'Os vídeos abaixo são exemplos — a igreja pode trocá-los pelos próprios cultos e pregações no painel.',
  'tv.abrirAoVivo': 'Abrir transmissão ao vivo',
  'radio.blocoYoutube': 'Louvor no YouTube — músicas inteiras',
  'radio.blocoHarpa': 'Harpa Cristã — 1 hora de hinos',
  'radio.blocoAntigos': 'Louvores Antigos — letra na tela',
  'radio.blocoSpotify': 'Louvor no Spotify',
  'radio.indisponivel': 'Vídeo indisponível no momento.',
  'radio.tocandoAgora': 'Louvores tocando agora',
  'radio.pausaNota': '✨ De três em três louvores, a rádio faz uma pausa: um recado do portal ou um versículo para meditar.',
  'radio.quandoIgreja': 'Quando uma igreja estiver transmitindo ao vivo, a transmissão dela aparece neste espaço.',
  // Página de Rádio
  'radio.titulo': 'Rádio Reino360',
  'radio.intro': 'Louvores, devocionais e programas ao vivo e gravados, direto no portal.',
  'radio.noAr': 'NO AR — Louvores tocando agora',
  'radio.explicacao': 'A rádio do portal está no ar: louvores tocando sem parar. Ela já entra tocando sem som — toque no botão para ouvir.',
  'radio.ouvirComSom': '🔊 Ouvir com som',
  // Página de Notícias
  'noticias.titulo': 'Notícias do mundo gospel',
  // Página do Livro
  'livro.comprar': 'Comprar pelo Pix',
};

const EN: Record<string, string> = {
  'menu.inicio': 'Home',
  'menu.igrejas': 'Churches',
  'menu.tv': 'TV',
  'menu.radio': 'Radio',
  'menu.podcast': 'Podcast',
  'menu.estudos': 'Studies',
  'menu.noticias': 'News',
  'menu.artigos': 'Articles',
  'menu.produtos': 'Products',
  'menu.livro': 'Book',
  'menu.anuncios': 'Ads',
  'menu.aconselhamento': 'Counseling',
  'menu.chat': 'Community chat',
  'menu.criar': 'Create your church page',
  'menu.painel': 'Church dashboard',
  'menu.entrar': 'Sign in',
  'footer.tagline': 'Reino360 — Uniting churches and families through the love of Christ.',
  'footer.free': 'Free for visitors. Churches pay to create their page on the portal.',
  'footer.termos': 'Terms of Use',
  'footer.privacidade': 'Privacy Policy',
  'comum.ouvirComSom': '🔊 Listen with sound',
  'comum.silenciar': '🔇 Mute',
  'comum.toqueParaOuvir': '🔊 Tap to listen',
  'comum.exemplo': 'Example',
  'radioCapa.titulo': '📻 Online Radio',
  'tvMini.titulo': '📺 Online TV',
  'tvMini.texto': 'The TV starts playing the featured sermon right away. Tap "Listen with sound" to watch with audio.',
  'tvMini.verCompleta': 'Watch the full TV',
  'instalar.titulo': 'Install the app',
  'instalar.texto': 'TV, radio, verse of the day and your church announcements. It is free.',
  'instalar.instalado': '✓ App installed',
  'instalar.botao': 'Install app',
  'home.ultimasNoticias': 'Latest News',
  'home.comoUsar': 'How to use Reino360',
  'podcast.titulo': 'Reino360 Podcast',
  'podcast.intro': 'Conversations about faith, family and Christian life — in audio and video.',
  'podcast.recomendados': 'Christian podcasts we recommend',
  'podcast.recomendadosNota': 'We picked beloved Christian podcasts from YouTube for you to listen to right here. Episodes play through the official YouTube player and stay on the creators’ channels — all credit goes to them.',
  'podcast.canal': 'Channel',
  'podcast.episodios': 'Episodes',
  'podcast.gravar': 'Record an episode',
  'podcast.exemplosNota': 'Some episodes below are examples — the church can replace them with its own in the dashboard.',
  'tv.titulo': 'Reino360 TV',
  'tv.intro': 'Watch services and sermons, live and recorded, right here on the portal.',
  'tv.pregacao': 'Sermon — Pr. WLenz',
  'tv.tocandoAgora': 'Playing now, muted and looping — tap the "Listen with sound" button to hear it.',
  'tv.aoVivo': 'Live broadcast',
  'tv.semAoVivo': 'No live broadcast right now',
  'tv.semAoVivoTexto': 'When the church goes live on YouTube, the broadcast shows up here. The church sets the live link in the dashboard, under the "TV, Radio and Podcast" tab.',
  'tv.gravados': 'Recorded videos',
  'tv.harpa': 'Christian Harp Hymns',
  'tv.harpaNota': 'Old hymns from the Harpa Cristã (Brazilian Christian hymnal), in the public domain — lyrics and melody free of copyright. The recordings belong to the channels that produced them and are shown here through the official YouTube player.',
  'tv.harpaTocando': 'Playing now, muted — tap the "Listen with sound" button to hear it.',
  'tv.exemplosNota': 'The videos below are examples — the church can replace them with its own services and sermons in the dashboard.',
  'tv.abrirAoVivo': 'Open the live broadcast',
  'radio.blocoYoutube': 'Worship on YouTube — full songs',
  'radio.blocoHarpa': 'Christian Harp — 1 hour of hymns',
  'radio.blocoAntigos': 'Old Worship Songs — lyrics on screen',
  'radio.blocoSpotify': 'Worship on Spotify',
  'radio.indisponivel': 'Video unavailable right now.',
  'radio.tocandoAgora': 'Worship playing now',
  'radio.pausaNota': '✨ Every three songs, the radio takes a break: a message from the portal or a verse to meditate on.',
  'radio.quandoIgreja': 'When a church is broadcasting live, its broadcast appears in this space.',
  'radio.titulo': 'Reino360 Radio',
  'radio.intro': 'Worship, devotionals and programs, live and recorded, right here on the portal.',
  'radio.noAr': 'ON AIR — Worship playing now',
  'radio.explicacao': 'The portal radio is on air: worship playing non-stop. It starts playing muted — tap the button to listen.',
  'radio.ouvirComSom': '🔊 Listen with sound',
  'noticias.titulo': 'Gospel world news',
  'livro.comprar': 'Buy with Pix',
};

const DICT: Record<Lang, Record<string, string>> = { pt: PT, en: EN };

interface LangCtx {
  lang: Lang;
  setLang: (l: Lang) => void;
  t: (key: string) => string;
}

const Ctx = createContext<LangCtx>({
  lang: 'pt',
  setLang: () => {},
  t: (key) => PT[key] ?? key,
});

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>('pt');

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem('reino360_lang');
      if (saved === 'en' || saved === 'pt') {
        setLangState(saved);
      } else if ((navigator.language || '').toLowerCase().startsWith('en')) {
        setLangState('en');
      }
    } catch {
      // sem localStorage: fica no padrão (pt)
    }
  }, []);

  function setLang(l: Lang) {
    setLangState(l);
    try {
      window.localStorage.setItem('reino360_lang', l);
    } catch {
      // guarda é opcional
    }
  }

  function t(key: string): string {
    return DICT[lang][key] ?? PT[key] ?? key;
  }

  return <Ctx.Provider value={{ lang, setLang, t }}>{children}</Ctx.Provider>;
}

export function useLang(): LangCtx {
  return useContext(Ctx);
}

// Seletor BR | EN (mesmo padrão visual do Puro Sangue).
export function LanguageToggle() {
  const { lang, setLang } = useLang();
  return (
    <div className="lang-toggle" role="group" aria-label="Idioma / Language">
      <button
        type="button"
        className={lang === 'pt' ? 'lang-btn lang-btn-ativo' : 'lang-btn'}
        onClick={() => setLang('pt')}
      >
        🇧🇷 BR
      </button>
      <button
        type="button"
        className={lang === 'en' ? 'lang-btn lang-btn-ativo' : 'lang-btn'}
        onClick={() => setLang('en')}
      >
        🇺🇸 EN
      </button>
    </div>
  );
}
