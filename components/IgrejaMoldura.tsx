'use client';

import Link from 'next/link';
import { useLang } from '../lib/i18n';

// Moldura da página pública da igreja (/igrejas/[slug]): só os textos
// do sistema (selos, botões, seção de eventos e nota final). O nome, a
// descrição, o tema do ano e os textos dos eventos são conteúdo da
// igreja e ficam no idioma em que foram escritos.
export function SeloTipo({ tipo }: { tipo?: string | null }) {
  const { t } = useLang();
  if ((tipo ?? 'igreja') !== 'associacao') return null;
  return <span className="tipo-badge">{t('igrejas.associacao')}</span>;
}

export function SeloAoVivo() {
  const { t } = useLang();
  return <span className="live-badge">{t('comum.aoVivo')}</span>;
}

export function BotaoCultoAoVivo({ slug }: { slug: string }) {
  const { t } = useLang();
  return (
    <p>
      <Link className="btn" href={`/tv?igreja=${slug}`}>
        {t('igreja.assistirCulto')}
      </Link>
    </p>
  );
}

export interface EventoResumo {
  id: string;
  title: string;
  starts_at: string;
  location?: string | null;
  description?: string | null;
}

export function EventosIgreja({ events }: { events: EventoResumo[] }) {
  const { lang, t } = useLang();
  const locale = lang === 'en' ? 'en-US' : 'pt-BR';
  return (
    <>
      <h2>{t('igreja.eventos')}</h2>
      {events.length === 0 ? (
        <p className="muted">{t('igreja.semEventos')}</p>
      ) : (
        <div className="grid">
          {events.map((e) => (
            <div className="card" key={e.id}>
              <h3>{e.title}</h3>
              <p>{new Date(e.starts_at).toLocaleString(locale)}</p>
              {e.location && <p>{e.location}</p>}
              {e.description && <p>{e.description}</p>}
            </div>
          ))}
        </div>
      )}
    </>
  );
}

export function NotaPaginaIgreja({ tipo }: { tipo?: string | null }) {
  const { t } = useLang();
  return (
    <p className="muted">
      {(tipo ?? 'igreja') === 'associacao' ? t('igreja.notaAssoc') : t('igreja.notaIgreja')}
    </p>
  );
}
