import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Termos de Uso — Reino360',
  description: 'Termos de uso do portal Reino360: regras para visitantes, igrejas cadastradas, loja e serviços do portal.',
};

// Termos de Uso do portal Reino360.
export default function TermosPage() {
  return (
    <>
      <h1>Termos de Uso</h1>
      <p className="lead">
        Ao acessar o portal Reino360 (www.reino360.com.br), você concorda com estes
        termos. Leia com atenção — em caso de dúvida, fale com a gente pelo e-mail
        reino360oficial@gmail.com.
      </p>

      <article className="card">
        <h2>1. O que é o Reino360</h2>
        <p>
          O Reino360 é um portal cristão que reúne igrejas evangélicas em um só
          lugar, com TV, rádio, podcast, devocional diário, estudos bíblicos,
          notícias, pedidos de oração, aconselhamento pastoral e uma loja com
          produtos de parceiros.
        </p>
        <p>
          Para o <strong>visitante</strong>, o uso é gratuito: assistir, ouvir, ler,
          participar do chat da comunidade e enviar pedidos de oração e de
          aconselhamento. Para a <strong>igreja</strong> criar a própria página e
          usar o painel de gestão, é preciso assinar um dos planos pagos (Pro ou
          Master), com mensalidade paga via Pix e ativação após a confirmação do
          pagamento.
        </p>

        <h2>2. Conta e página da igreja</h2>
        <p>
          No cadastro, cada igreja define um código de acesso próprio, que dá acesso
          ao seu painel. A igreja é responsável por guardar esse código e por todas
          as informações que publica na sua página (avisos, eventos, membros,
          sermões e demais conteúdos).
        </p>
        <p>
          O cancelamento da assinatura pode ser solicitado a qualquer momento pelo
          e-mail reino360oficial@gmail.com e vale para o período seguinte; o acesso
          permanece ativo até o fim do período já pago.
        </p>

        <h2>3. Conteúdo publicado</h2>
        <p>
          Cada igreja é responsável pelo conteúdo que publica no portal. O Reino360
          pode remover, sem aviso prévio, conteúdo que viole a lei, estes termos ou
          que seja ofensivo a terceiros.
        </p>

        <h2>4. Loja e produtos de parceiros</h2>
        <p>
          Os produtos exibidos na loja do portal são vendidos por terceiros, por
          meio do TikTok Shop e de lojas parceiras, através de links de afiliado. A
          compra, o pagamento, a entrega, a troca e a garantia são de
          responsabilidade do vendedor e da plataforma onde a compra é concluída.
        </p>

        <h2>5. Oração e aconselhamento pastoral</h2>
        <p>
          Os pedidos de oração e de aconselhamento pastoral são tratados com sigilo
          pela igreja escolhida. O aconselhamento pastoral é um apoio espiritual e
          não substitui o acompanhamento de profissionais de saúde, psicólogos ou
          médicos.
        </p>

        <h2>6. Uso aceitável</h2>
        <p>
          É proibido usar o portal para fins ilícitos, enviar spam, tentar acessar
          dados ou painéis de outras igrejas, ou prejudicar o funcionamento do
          serviço.
        </p>

        <h2>7. Disponibilidade do serviço</h2>
        <p>
          Trabalhamos para manter o portal no ar e em constante melhoria, mas o
          serviço é oferecido &ldquo;como está&rdquo;, e interrupções pontuais podem
          acontecer por manutenção ou por fatores fora do nosso controle.
        </p>

        <h2>8. Alterações destes termos</h2>
        <p>
          Estes termos podem ser atualizados de tempos em tempos; a versão vigente
          é sempre a publicada nesta página. Última atualização: 7 de dezembro de
          2026.
        </p>
      </article>
    </>
  );
}
