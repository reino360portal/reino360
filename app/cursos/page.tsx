'use client';

import { useLang } from '../../lib/i18n';

// Cursos e Capacitação: materiais de formação para a igreja.
// O primeiro material é o Projeto de Crescimento da Igreja, um plano de
// trabalho mês a mês — ambicioso, não uma promessa de resultado.
export default function CursosPage() {
  const { t } = useLang();
  return (
    <>
      <h1>{t('cursos.titulo')}</h1>
      <p className="lead">{t('cursos.lead')}</p>
      <div className="grid">
        <div className="card">
          <h3>{t('cursos.projetoTitulo')}</h3>
          <p>{t('cursos.projetoTexto')}</p>
          <p className="muted">{t('cursos.projetoMeta')}</p>
          <a
            className="btn"
            href="/cursos/projeto-crescimento-igreja.pdf"
            target="_blank"
            rel="noreferrer"
          >
            {t('cursos.abrirMaterial')}
          </a>
        </div>
      </div>

      <h2>{t('cursos.emBreve')}</h2>
      <p>{t('cursos.emBreveTexto')}</p>
      <p className="muted">{t('cursos.emBreveNota')}</p>
    </>
  );
}
