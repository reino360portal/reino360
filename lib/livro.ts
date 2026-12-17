// Livro do pastor Waldir Lenz vendido no portal Reino360.
// Preço definido por Waldir em 2026-12-05: R$ 39,90. O Waldir envia o
// livro ele mesmo para o endereço do comprador, após a confirmação do
// pagamento via Pix (chave do portal, reino360oficial@gmail.com). O
// payload segue o padrão BR Code (EMV); o CRC16-CCITT foi validado
// reproduzindo o payload Pro existente (termina em 63044DD0).

export const LIVRO = {
  titulo: 'A Guerra Que o Mundo Não Viu',
  autor: 'W. Lenz',
  editora: 'Ágape',
  paginas: 176,
  edicao: '1ª edição — 2023',
  edicao_en: '1st edition — 2023',
  isbn13: '978-6557241103',
  isbn10: '6557241109',
  preco: 'R$ 39,90',
  capa: '/livro-a-guerra-que-o-mundo-nao-viu.jpg',
  slogan: 'O desafio está lançado. É vencer ou vencer!',
  slogan_en: 'The challenge is on. Win or win!',
  sinopse:
    'A guerra que o mundo não viu é uma obra dedicada a compartilhar com o leitor as experiências espirituais do pastor W. Lenz. Com este livro, você será encorajado a vencer as suas próprias batalhas diárias e se colocar à disposição do Senhor para abençoar milhares de outras pessoas. Trata-se de uma ferramenta poderosa para fortalecer a sua fé e aprofundar a sua intimidade com Deus.',
  sinopse_en:
    'The War the World Did Not See shares Pastor W. Lenz’s spiritual experiences with the reader. With this book, you will be encouraged to win your own daily battles and make yourself available to the Lord to bless thousands of other people. It is a powerful tool to strengthen your faith and deepen your intimacy with God.',
};

export const LIVRO_PIX = {
  valor: 'R$ 39,90',
  qr: '/pix-livro.png',
  copiaECola:
    '00020226470014br.gov.bcb.pix0125reino360oficial@gmail.com520400005303986540539.905802BR5908REINO3606010SANTA ROSA62170513REINO360LIVRO630482BD',
};

export const LIVRO_PEDIDO_EMAIL = 'reino360oficial@gmail.com';
