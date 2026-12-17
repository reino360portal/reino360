'use client';

import Link from 'next/link';
import { PLANS, type ChurchPlan } from '../lib/types';
import { useLang } from '../lib/i18n';

// Moldura do diretório /igrejas (cliente): título, filtros e cartões.
// Nome, cidade e endereço das igrejas são dados delas (não traduzem);
// plano usa os nomes bilíngues de lib/types.
export interface IgrejaResumo {
  id: string;
  name: string;
  slug: string;
  city?: string | null;
  state?: string | null;
  plan: ChurchPlan;
  tipo?: string | null;
  aoVivo: boolean;
}

export default function IgrejasLista({
  churches,
  filtro,
}: {
  churches: IgrejaResumo[];
  filtro: 'todas' | 'igreja' | 'associacao';
}) {
  const { t } = useLang();
  return (
    <>
      <h1>{t('igrejas.titulo')}</h1>
      <p>{t('igrejas.intro')}</p>
      <p className="filtro-chips">
        <Link className={filtro === 'todas' ? 'chip ativo' : 'chip'} href="/igrejas">{t('igrejas.todas')}</Link>{' '}
        <Link className={filtro === 'igreja' ? 'chip ativo' : 'chip'} href="/igrejas?tipo=igreja">{t('igrejas.igrejas')}</Link>{' '}
        <Link className={filtro === 'associacao' ? 'chip ativo' : 'chip'} href="/igrejas?tipo=associacao">{t('igrejas.associacoes')}</Link>
      </p>
      {churches.length === 0 ? (
        <p className="notice">
          {filtro === 'associacao' ? t('igrejas.nenhumaAssoc') : t('igrejas.nenhumaIgreja')}{' '}
          <Link href="/cadastrar-igreja">{filtro === 'associacao' ? t('igrejas.criarMinhaAssoc') : t('igrejas.criarMinhaIgreja')}</Link>.
        </p>
      ) : (
        <div className="grid">
          {churches.map((c) => (
            <div className="card" key={c.id}>
              <h3>
                {c.name}{' '}
                {(c.tipo ?? 'igreja') === 'associacao' && (
                  <span className="tipo-badge">{t('igrejas.associacao')}</span>
                )}{' '}
                {c.aoVivo && (
                  <span className="live-badge">{t('comum.aoVivo')}</span>
                )}
              </h3>
              <p>{[c.city, c.state].filter(Boolean).join(' — ')}</p>
              <p className="muted">{t('igrejas.plano')} {PLANS[c.plan].name}</p>
              <Link className="btn" href={`/igrejas/${c.slug}`}>{t('igrejas.verPagina')}</Link>{' '}
              {c.aoVivo && (
                <Link className="btn secondary" href={`/tv?igreja=${c.slug}`}>
                  {t('igrejas.assistirAoVivo')}
                </Link>
              )}
            </div>
          ))}
        </div>
      )}
    </>
  );
}
