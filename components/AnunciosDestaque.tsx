'use client';

import Link from 'next/link';
import { useLang } from '../lib/i18n';

// Espaços de anúncios pagos na página inicial (preços definidos por Waldir
// em 2026-12-05): 1 banner grande de destaque (R$ 299/mês) e 2 cartões
// menores (R$ 199/mês). Por enquanto os 3 espaços estão vazios e linkam
// para /anuncios. Para publicar um anúncio real depois, passe a imagem, o
// título e o link do anunciante nas props (destaque e menores): o espaço
// passa a mostrar a imagem do anunciante em vez de "Faça seu anúncio aqui".
export interface AnuncioSlot {
  imagem: string;
  titulo: string;
  link: string;
}

function CartaoMenor({ anuncio }: { anuncio?: AnuncioSlot }) {
  const { t } = useLang();
  if (anuncio) {
    return (
      <a className="anuncio-card anuncio-preenchido" href={anuncio.link}>
        <img src={anuncio.imagem} alt={anuncio.titulo} />
      </a>
    );
  }
  return (
    <Link className="anuncio-card" href="/anuncios">
      <span className="anuncio-titulo">{t('destaque.anuncieAqui')}</span>
      <span className="anuncio-preco">{t('destaque.precoMenor')}</span>
    </Link>
  );
}

export default function AnunciosDestaque({
  destaque,
  menores = [],
}: {
  destaque?: AnuncioSlot;
  menores?: AnuncioSlot[];
}) {
  const { t } = useLang();
  return (
    <section className="anuncios-destaque" aria-label="Anúncios em destaque">
      {destaque ? (
        <a className="anuncio-banner anuncio-preenchido" href={destaque.link}>
          <img src={destaque.imagem} alt={destaque.titulo} />
        </a>
      ) : (
        <Link className="anuncio-banner" href="/anuncios">
          <span className="anuncio-titulo">{t('destaque.facaAnuncio')}</span>
          <span className="anuncio-preco">{t('destaque.preco')}</span>
        </Link>
      )}
      <div className="anuncio-menores">
        <CartaoMenor anuncio={menores[0]} />
        <CartaoMenor anuncio={menores[1]} />
      </div>
    </section>
  );
}
