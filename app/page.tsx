import Image from 'next/image';
import Link from 'next/link';
import LeadForm from '../components/LeadForm';
import { PLANS } from '../lib/types';

const MODULES = [
  { title: 'Mural de avisos', text: 'Comunicados da igreja para todos os membros.' },
  { title: 'Chat', text: 'Chat da comunidade (grátis) e chat interno da igreja.' },
  { title: 'Membros e discipulado', text: 'Cadastro de membros, visitantes e acompanhamento.' },
  { title: 'Pedidos de oração', text: 'Pedidos públicos e privados, com acompanhamento pastoral.' },
  { title: 'Agenda e eventos', text: 'Cultos e eventos publicados na página da igreja.' },
  { title: 'Biblioteca de sermões', text: 'Pregações, estudos e mensagens guardadas.' },
  { title: 'Finanças', text: 'Dízimos e ofertas com totais e gráfico mensal.' },
  { title: 'IA pastoral', text: 'Assistente para preparar sermões, devocionais e estudos.' },
];

export default function Home() {
  return (
    <>
      <Image
        className="hero-cover"
        src="/capa.jpg"
        alt="Reino360 — Ecossistema Cristão: unindo igrejas e famílias através do amor de Cristo"
        width={1672}
        height={941}
        priority
      />
      <section className="hero">
        <h1>Igrejas conectadas. Vidas transformadas.</h1>
        <p className="lead">
          Conectando pessoas, fortalecendo igrejas e expandindo o Reino de Deus.
        </p>
        <p>
          <Link className="btn" href="/cadastrar-igreja">Criar a página da minha igreja</Link>{' '}
          <Link className="btn secondary" href="/igrejas">Ver as igrejas</Link>
        </p>
        <p className="muted">
          Visitante é grátis: passeie pelo portal e entre no chat da comunidade.
          A igreja paga para criar sua página.
        </p>
      </section>

      <h2>O ecossistema</h2>
      <div className="grid">
        {MODULES.map((m) => (
          <div className="card" key={m.title}>
            <h3>{m.title}</h3>
            <p>{m.text}</p>
          </div>
        ))}
      </div>

      <h2>TV, Rádio e Podcast</h2>
      <div className="grid">
        <div className="card">
          <h3>TV Reino360</h3>
          <p>Cultos e pregações ao vivo (YouTube) e vídeos gravados.</p>
          <Link className="btn" href="/tv">Assistir</Link>
        </div>
        <div className="card">
          <h3>Rádio Reino360</h3>
          <p>Louvores, devocionais e programas ao vivo e gravados.</p>
          <Link className="btn" href="/radio">Ouvir</Link>
        </div>
        <div className="card">
          <h3>Podcast Reino360</h3>
          <p>Episódios em áudio e vídeo — e um estúdio para gravar o seu.</p>
          <Link className="btn" href="/podcast">Ouvir e gravar</Link>
        </div>
      </div>

      <h2>Planos para a igreja</h2>
      <p>Não há plano grátis para igrejas. O visitante não paga nada.</p>
      <div className="grid">
        {(['pro', 'master'] as const).map((key) => (
          <div className="card" key={key}>
            <h3>{PLANS[key].name}</h3>
            <p className="price">{PLANS[key].price}</p>
            <p>{PLANS[key].blurb}</p>
            <ul>
              {PLANS[key].features.map((f) => (
                <li key={f}>{f}</li>
              ))}
            </ul>
            <Link className="btn" href="/cadastrar-igreja">Assinar {PLANS[key].name}</Link>
          </div>
        ))}
      </div>

      <LeadForm />

      <p className="muted">
        PENDENTE (para depois): alguns estudos bíblicos serão pagos e produtos
        terão custo para o visitante. A cobrança ainda não está implementada.
      </p>
    </>
  );
}
