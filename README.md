# Reino360 — versão para publicar na internet

Portal multi-igreja para igrejas cristãs, no domínio **reino360.com.br**
(domínio já registrado por 2 anos).

## Como funciona

- **Visitante é grátis:** passeia pelo portal, vê o diretório e a página
  pública de cada igreja e entra no chat da comunidade sem pagar.
- **Quem paga é a igreja:** para criar sua página dentro do portal, ela
  assina o **Pro (R$ 29,99/mês)** ou o **Master (R$ 59,99/mês)** e ganha o
  painel completo. Não há plano grátis para igrejas.
- Módulos: mural de avisos, chat interno e da comunidade, membros,
  visitantes e discipulado, pedidos de oração públicos/privados,
  agenda/eventos, biblioteca de sermões, finanças de dízimos e ofertas com
  totais e gráfico mensal, assistente pastoral com IA.
- Cada igreja só vê os próprios dados (separação por igreja no banco).

## O que você precisa

1. Uma conta no **Supabase** (banco de dados + login) — plano grátis.
2. Uma conta no **GitHub** (para guardar o código) — grátis.
3. Uma conta na **Vercel** (para publicar o site) — plano grátis para começar.
4. O domínio **reino360.com.br** já registrado no Registro.br.

## Passo 1 — Criar o projeto no Supabase

1. Entre em supabase.com e crie um projeto novo (escolha a região mais
   perto do Brasil, ex.: São Paulo, se aparecer).
2. No menu do projeto, abra **SQL Editor** e cole todo o conteúdo do
   arquivo `supabase/schema.sql` deste projeto. Clique em **Run**.
3. Em **Project Settings → API**, copie:
   - `Project URL`
   - `anon public` (chave pública)
   - `service_role` (chave secreta — só no servidor, nunca no navegador)

## Passo 2 — Colocar o código no GitHub

1. Crie um repositório novo no GitHub (pode ser privado).
2. Suba esta pasta inteira para ele (sem a pasta `node_modules` e sem o
   arquivo `.env.local`).

## Passo 3 — Publicar na Vercel

1. Entre em vercel.com e clique em **Add New → Project**.
2. Importe o repositório do GitHub.
3. Em **Environment Variables**, crie:
   - `NEXT_PUBLIC_SUPABASE_URL` = a Project URL do Supabase
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY` = a chave `anon public`
   - `SUPABASE_SERVICE_ROLE_KEY` = a chave `service_role`
4. Clique em **Deploy**. A Vercel vai dar um endereço provisório
   (algo como `reino360.vercel.app`). Teste o site nele primeiro.

## Passo 4 — Apontar o domínio reino360.com.br

1. Na Vercel, abra o projeto → **Settings → Domains** → adicione
   `reino360.com.br` (e `www.reino360.com.br`, se quiser).
2. A Vercel vai mostrar quais registros DNS criar (geralmente um registro
   `A` e um `CNAME`).
3. No Registro.br, entre na conta, abra o domínio `reino360.com.br` →
   **Alterar DNS** e coloque os registros que a Vercel pediu.
4. Aguarde a propagação do DNS (pode levar de minutos a algumas horas).
   Depois, `https://reino360.com.br` abre o portal.

## Testar em casa antes de publicar

```bash
npm install
cp .env.example .env.local   # preencha com as chaves do Supabase
npm run dev                  # abre em http://localhost:3000
npm run build                # testa se o projeto compila
```

## Pendente — não está implementado (para depois)

- **TV, Rádio e Podcast — rodar a migration no Supabase:** as tabelas
  `media_channels`, `media_items` e `podcast_episodes` estão no arquivo
  `supabase/migrations/001_tv_radio_podcast.sql`. Rode esse SQL no SQL
  Editor do Supabase para as páginas `/tv`, `/radio` e `/podcast`
  carregarem o conteúdo cadastrado (antes disso, elas mostram exemplos).
- **Upload de podcast para a nuvem:** o estúdio da página `/podcast`
  grava no navegador e salva o episódio só neste navegador; o arquivo
  precisa ser baixado. Para publicar para todos, suba o arquivo
  (YouTube, Google Drive ou outro) e cadastre o link no painel, na aba
  "TV, Rádio e Podcast".
- **Cobrança das igrejas (Pro/Master):** o cadastro cria a igreja com
  status `pendente`. Falta ligar o pagamento (PIX/cartão, ex.: Mercado
  Pago ou Stripe) e mudar o status para `ativa` quando o pagamento
  confirmar.
- **Estudos bíblicos pagos e produtos com custo para o visitante:** a
  tabela `bible_studies` já tem a coluna `is_paid`, mas o bloqueio e o
  pagamento ainda não foram feitos.
- **Assistente pastoral com IA:** o painel já tem a tela, mas ainda não
  chama nenhum provedor de IA. Falta configurar a chave (ex.: OpenAI) no
  servidor e criar a rota de API.
- **E-mail de confirmação de cadastro:** o Supabase já envia o e-mail de
  confirmação; revise o texto e o remetente nas configurações de Auth.

## Segurança

- Nunca coloque chaves reais no Git nem no `.env.example`.
- A `service_role` só vai nas variáveis de ambiente da Vercel, nunca no
  código do navegador.
- Os dados de cada igreja são separados por `church_id` e pelas políticas
  de segurança (RLS) do `supabase/schema.sql`.
