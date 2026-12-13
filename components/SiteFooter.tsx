'use client';

import { useLang } from '../lib/i18n';

// Rodapé do portal (textos traduzidos pela versão em inglês).
export default function SiteFooter() {
  const { t } = useLang();
  return (
    <footer className="site">
      <p>{t('footer.tagline')}</p>
      <p className="muted">{t('footer.free')}</p>
      <p className="muted">
        <a href="/termos">{t('footer.termos')}</a> · <a href="/privacidade">{t('footer.privacidade')}</a>
      </p>
    </footer>
  );
}
