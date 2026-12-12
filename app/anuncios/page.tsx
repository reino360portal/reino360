'use client';

import { useState } from 'react';
import { PACOTES_ANUNCIO, type PacoteAnuncio } from '../../lib/anuncios';
import { PIX_COMPROVANTE_EMAIL } from '../../lib/pix';

// Página de anúncios pagos do Reino360. Preços definidos por Waldir em
// 2026-12-05: destaque na página inicial R$ 299/mês, menos destaque
// R$ 199/mês e página interna R$ 99/mês. Pagamento via Pix (QR Code +
// copia e cola); a liberação é manual: o anunciante envia o comprovante e
// o material do anúncio (imagem e link) para reino360oficial@gmail.com.
function PixAnuncio({ pacote }: { pacote: PacoteAnuncio }) {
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
      <h3>Pagamento via Pix — {pacote.nome} ({pacote.valor})</h3>
      <p>Escaneie o QR Code com o aplicativo do seu banco ou copie o código abaixo:</p>
      <img src={pacote.qr} alt={`QR Code Pix do pacote ${pacote.nome}`} width={220} height={220} />
      <p>
        <button className="btn" type="button" onClick={copiar}>
          {copiado ? 'Código copiado!' : 'Copiar código Pix'}
        </button>
      </p>
      {falhou && <p className="error">Não consegui copiar automaticamente. Aperte e segure o código abaixo, toque em &ldquo;Selecionar tudo&rdquo; e depois em &ldquo;Copiar&rdquo;.</p>}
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
  return (
    <>
      <h1>Anuncie no Reino360</h1>
      <p className="lead">
        O Reino360 é o portal das igrejas: visitantes de todo o Brasil passam
        por aqui todos os dias para assistir à TV, ouvir a rádio, ler estudos
        e notícias, ver produtos e acompanhar as igrejas do portal. Coloque a
        sua marca, o seu produto ou o seu evento diante desse público.
      </p>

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

      <h2>Como anunciar</h2>
      <ol>
        <li>Escolha o pacote abaixo.</li>
        <li>Pague via Pix pelo QR Code ou pelo código copia e cola.</li>
        <li>
          Envie o comprovante e o material do anúncio (imagem e link) para{' '}
          {PIX_COMPROVANTE_EMAIL} com o nome do anunciante. Depois da
          confirmação do pagamento, o seu anúncio entra no ar por 30 dias.
        </li>
      </ol>

      <h2>Pacotes</h2>
      <div className="grid">
        {PACOTES_ANUNCIO.map((pacote) => (
          <div className="card" key={pacote.id}>
            <h3>{pacote.nome}</h3>
            <p className="price">{pacote.valor}</p>
            <p>
              <strong>Onde aparece:</strong> {pacote.onde}
            </p>
            <p>{pacote.descricao}</p>
            <ul>
              {pacote.inclui.map((item) => (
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
        Dúvidas sobre os anúncios? Escreva para {PIX_COMPROVANTE_EMAIL}.
      </p>
    </>
  );
}
