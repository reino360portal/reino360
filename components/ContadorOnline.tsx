'use client';

import { useEffect, useState } from 'react';
import { getSupabase, isSupabaseConfigured } from '../lib/supabase';
import { useLang } from '../lib/i18n';

// Contador de presença do portal (pedido do Waldir em 2026-12-06):
// um selo fixo no canto inferior direito da tela, em TODAS as páginas
// (montado no layout), mostrando:
//  - quantas pessoas estão online AGORA (presença em tempo real do
//    Supabase Realtime — cada visitante entra num canal de presença e
//    contamos quantos estão dentro; não grava nada no banco);
//  - quantos ACESSOS o portal já teve no total (tabela site_stats +
//    função registrar_acesso da migration 008; conta 1 por sessão do
//    navegador, para atualizar a página não inflar o número).
// Se a migration 008 ainda não tiver rodado, mostra só o "online".
export default function ContadorOnline() {
  const { lang, t } = useLang();
  const [online, setOnline] = useState<number | null>(null);
  const [total, setTotal] = useState<number | null>(null);
  const [instalados, setInstalados] = useState<number | null>(null);

  // Presença: quem está com o portal aberto neste momento.
  useEffect(() => {
    if (!isSupabaseConfigured()) return;
    const supabase = getSupabase();
    let visitanteId = sessionStorage.getItem('reino360-visitante');
    if (!visitanteId) {
      visitanteId =
        typeof crypto !== 'undefined' && 'randomUUID' in crypto
          ? crypto.randomUUID()
          : `v-${Date.now()}-${Math.random().toString(36).slice(2)}`;
      sessionStorage.setItem('reino360-visitante', visitanteId);
    }
    const canal = supabase.channel('portal-online', {
      config: { presence: { key: visitanteId } },
    });
    canal
      .on('presence', { event: 'sync' }, () => {
        setOnline(Object.keys(canal.presenceState()).length);
      })
      .subscribe(async (status) => {
        if (status === 'SUBSCRIBED') {
          await canal.track({ entrou_em: new Date().toISOString() });
        }
      });
    return () => {
      supabase.removeChannel(canal);
    };
  }, []);

  // Total de acessos: registra 1 por sessão e lê o total.
  useEffect(() => {
    if (!isSupabaseConfigured()) return;
    const supabase = getSupabase();
    (async () => {
      if (!sessionStorage.getItem('reino360-acesso-contado')) {
        const { data, error } = await supabase.rpc('registrar_acesso');
        if (!error && typeof data === 'number') {
          sessionStorage.setItem('reino360-acesso-contado', '1');
          setTotal(data);
          return;
        }
      }
      const { data } = await supabase
        .from('site_stats')
        .select('valor')
        .eq('chave', 'acessos')
        .maybeSingle();
      if (data && typeof data.valor === 'number') setTotal(data.valor);
    })();
  }, []);

  // Total de aplicativos instalados (migration 009): lê a chave
  // "apps_instalados" da mesma tabela e ouve o evento do componente
  // RegistrarInstalacao para atualizar na hora quando alguém instala.
  useEffect(() => {
    if (!isSupabaseConfigured()) return;
    const supabase = getSupabase();
    (async () => {
      const { data } = await supabase
        .from('site_stats')
        .select('valor')
        .eq('chave', 'apps_instalados')
        .maybeSingle();
      if (data && typeof data.valor === 'number') setInstalados(data.valor);
    })();
    function aoInstalar(e: Event) {
      const total = (e as CustomEvent<{ total?: number }>).detail?.total;
      if (typeof total === 'number') setInstalados(total);
    }
    window.addEventListener('reino360-instalou', aoInstalar);
    return () => window.removeEventListener('reino360-instalou', aoInstalar);
  }, []);

  // O selo aparece SEMPRE (desde o primeiro instante), mesmo enquanto
  // os números ainda estão carregando — antes ele só surgia depois
  // que a presença conectava, e o Waldir não o encontrava na tela.
  const locale = lang === 'en' ? 'en-US' : 'pt-BR';
  return (
    <div className="contador-online" aria-label={t('contador.pessoasOnline')}>
      <span className="contador-linha">
        <span className="contador-ponto" aria-hidden="true" />
        {online !== null
          ? `${online} ${online === 1 ? t('contador.pessoaOnline') : t('contador.pessoasOnline')} ${t('contador.agora')}`
          : `${t('contador.pessoasOnline')} ${t('contador.agora')}`}
      </span>
      <span className="contador-linha contador-total">
        👥{' '}
        {total !== null
          ? `${total.toLocaleString(locale)} ${total === 1 ? t('contador.acesso') : t('contador.acessos')} ${t('contador.aoPortal')}`
          : `${t('contador.acessos')} ${t('contador.aoPortal')}`}
      </span>
      <span className="contador-linha contador-total">
        📲{' '}
        {instalados !== null
          ? `${instalados.toLocaleString(locale)} ${instalados === 1 ? t('contador.appInstalado') : t('contador.appsInstalados')}`
          : t('contador.appsInstalados')}
      </span>
    </div>
  );
}
