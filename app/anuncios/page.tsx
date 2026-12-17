'use client';

import { useState } from 'react';
import { PACOTES_ANUNCIO, type PacoteAnuncio } from '../../lib/anuncios';
import { useLang } from '../../lib/i18n';
import { PIX_COMPROVANTE_EMAIL } from '../../lib/pix';

// Página de anúncios pagos do Reino360. Preços definidos por Waldir em
// 2026-12-05: destaque na página inicial R$ 299/mês, menos destaque
// R$ 199/mês e página interna R$ 99/mês. Pagamento via Pix (QR Code +
// copia e cola); a liberação é manual: o anunciante envia o comprovante e
// o material do anúncio (imagem e link) para reino360oficial@gmail.com.
function PixAnuncio({ pacote }: { pacote: PacoteAnuncio }) {
  const { lang, t } = useLang();
  const [copiado, setCopiado] = useState(false);
  const [falhou, setFalhou] = useState(false);

  async function copiar() {
    // Mesmo padrão robusto da página de cadastro da igreja: tenta a área
    // de transferência moderna; no celular ela pode ser bloqueada, então
    // usa o método antigo (textarea + execCommand) e, se nada funcionar,
    // avisa para copiar o código à mão.
    try {
      await navigator.clipboard.writeText(pacote.copiaECola);
      setCopiado(true);
      setTimeout(() => setCopiado(false), 3000);
      return;
    } catch {
      // continua para o método alternativo
    }
    try {
      const area = document.createElement('textarea');
      area.value = pacote.copiaECola;
      area.style.position = 'fixed';
      area.style.opacity = '0';
      document.body.appendChild(area);
      area.focus();
      area.select();
      document.execCommand('copy');
      document.body.removeChild(area);
      setCopiado(true);
      setTimeout(() => setCopiado(false), 3000);
    } catch {
      setFalhou(true);
    }
  }

  return (
    <div className="pix-box">
      <h3>{t('pix.pagamento')} — {lang === 'en' ? pacote.nome_en : pacote.nome} ({lang === 'en' ? pacote.valor_en : pacote.valor})</h3>
      <p>{t('pix.escanear')}</p>
      <img src={pacote.qr} alt={`QR Code Pix do pacote ${pacote.nome}`} width={220} height={220} />
      <p>
        <button className="btn" type="button" onClick={copiar}>
          {copiado ? t('pix.copiado') : t('pix.copiar')}
        </button>
      </p>
      {falhou && <p className="error">{t('pix.falhou')}</p>}
      <p className="pix-codigo" onClick={(e) => {
        const range = document.createRange();
        range.selectNodeContents(e.currentTarget);
        const sel = window.getSelection();
        sel?.removeAllRanges();
        sel?.addRange(range);
      }}>{pacote.copiaECola}</p>
    </div>
  );
}

export default function AnunciosPage() {
  const { lang, t } = useLang();
  const en = lang === 'en';
  return (
    <>
      <h1>{t('anuncios.titulo')}</h1>
      <p className="lead">{t('anuncios.lead')}</p>

      {/* Anúncio da casa enquanto nenhum espaço foi vendido (decisão do
          Waldir em 2026-12-12): o livro dele ocupa o exemplo de destaque
          e também serve de amostra de como um anúncio aparece no portal. */}
      <p>
        <a href="/livro" aria-label="Comprar o livro A Guerra Que o Mundo Não Viu">
          <img
            src="/anuncio-livro-destaque.jpg"
            alt="A Guerra Que o Mundo Não Viu — compre aqui"
            style={{ width: '100%', height: 'auto', borderRadius: 12, display: 'block' }}
          />
        </a>
      </p>

      <h2>{t('anuncios.como')}</h2>
      <ol>
        <li>{t('anuncios.passo1')}</li>
        <li>{t('anuncios.passo2')}</li>
        <li>
          {t('anuncios.passo3a')}{' '}
          {PIX_COMPROVANTE_EMAIL} {t('anuncios.passo3b')}
        </li>
      </ol>

      <h2>{t('anuncios.pacotes')}</h2>
      <div className="grid">
        {PACOTES_ANUNCIO.map((pacote) => (
          <div className="card" key={pacote.id}>
            <h3>{en ? pacote.nome_en : pacote.nome}</h3>
            <p className="price">{en ? pacote.valor_en : pacote.valor}</p>
            <p>
              <strong>{t('anuncios.ondeAparece')}</strong> {en ? pacote.onde_en : pacote.onde}
            </p>
            <p>{en ? pacote.descricao_en : pacote.descricao}</p>
            <ul>
              {(en ? pacote.inclui_en : pacote.inclui).map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      {PACOTES_ANUNCIO.map((pacote) => (
        <PixAnuncio key={pacote.id} pacote={pacote} />
      ))}

      <p className="muted">
        {t('anuncios.duvidas')} {PIX_COMPROVANTE_EMAIL}.
      </p>
    </>
  );
}
