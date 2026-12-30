import { insertSafeHtml, setHtml } from "./safe_dom.ts";
import { navigateApp } from "./router_utils.ts";
import { createAdminModals } from './admin/admin_shared.ts';
import { renderAdminMatchesDrawTab } from './admin/tab_matches_draw.ts';
import { renderAdminClubsCommunityTab } from './admin/tab_clubs_community.ts';
import { renderAdminSquadsOfficialsTab } from './admin/tab_squads_officials.ts';
import { renderAdminTransfersBudgetTab } from './admin/tab_transfers_budget.ts';
import { renderAdminAiSystemSettingsTab } from './admin/tab_ai_system_settings.ts';

export function registerClientAdmin(__cliCtx: any) {
  Object.defineProperties(__cliCtx, {
    pgAdmin: { enumerable: true, configurable: true, get: () => pgAdmin },
  });

  async function pgAdmin(app: any) {
    if (__cliCtx.S.me?.role !== 'admin') return navigateApp('/login');
    const rSeq = __cliCtx.ROUTE_SEQ;
    const renderSeq = ++__cliCtx.ADMIN_RENDER_SEQ;
    const ov = await __cliCtx.api('/admin/overview');
    if (rSeq !== __cliCtx.ROUTE_SEQ || renderSeq !== __cliCtx.ADMIN_RENDER_SEQ || !app.isConnected) return;
    const T = ov.teams;
    if (__cliCtx.S.st && Array.isArray(T)) __cliCtx.S.st.teams = T;
    const tabs = [
      ['matches', `Матчи${ov.pendingSeasonTicketsCount ? ' (🎫 ' + ov.pendingSeasonTicketsCount + ')' : ''}`],
      ['tournaments', 'Турниры'],
      ['draw', '🎲 Жеребьёвка'],
      ['friendly', `Товарищеские${ov.pendingFriendlyCount ? ' (' + ov.pendingFriendlyCount + ')' : ''}`],
      ['internal', 'Внутренний турнир'],
      ['derbies', 'Дерби'],
      ['clubs', 'Клубы и логотипы'],
      ['players', `Игроки${ov.pendingSquadEditRequestsCount ? ' (' + ov.pendingSquadEditRequestsCount + ')' : ''}`],
      ['coaches', `Тренеры и штаб${ov.pendingCoachRequestsCount ? ' (' + ov.pendingCoachRequestsCount + ')' : ''}`],
      ['stadiums', `🏟️ Стадионы${ov.pendingSeasonTicketsCount ? ' (🎫 ' + ov.pendingSeasonTicketsCount + ')' : ''}`],
      ['referees', 'Судьи'],
      ['commentators', '🎙️ Комментаторы'],
      ['transfers', `Трансферы${ov.transfers.length ? ' (' + ov.transfers.length + ')' : ''}`],
      ['budget', 'Бюджет'],
      ['board_goals', '💼 Цели совета'],
      ['fan_awards', '🏅 Симпатии'],
      ['fines', '⚖️ КДК и Фэйр-плэй'],
      ['platform_stats', '📈 Статистика'],
      ['participants', '👥 Участники'],
      ['users_rating', '🏆 Рейтинг активности'],
      ['bot_msg', '✉️ Рассылка в бот'],
      ['channels', '📡 Каналы'],
      ['tv', '📺 ТВ'],
      ['ads', '📢 Реклама'],
      ['ad_errors', `🚫 Ошибка рекламы${ov.adErrorsCount ? ' (' + ov.adErrorsCount + ')' : ''}`],
      ['ai', '🧠 ИИ'],
      ['aiq', '🤖 Очередь ИИ'],
      ['aihistory', '📜 История ИИ'],
      [
        'stability',
        `🛡️ Стабильность${ov.stabilityOpenIncidentsCount ? ' (' + (ov.stabilityCriticalCount ? '🚨 ' : '') + ov.stabilityOpenIncidentsCount + ')' : ''}`,
      ],
      [
        'legal_requests',
        `📋 152-ФЗ${ov.legalRequestsOpenCount ? ' (' + ov.legalRequestsOpenCount + ')' : ''}`,
      ],
      ['diagnostics', '🧪 Автотесты'],
      ['settings', 'Настройки'],
    ];
    setHtml(app, `<h1>Админка</h1><div class="tabs">${tabs.map(([k, t]: any) => `<button data-a="${k}" class="${k === __cliCtx.AT ? 'on' : ''}">${t}</button>`).join('')}</div><div id="ab"></div>`);
    app.querySelectorAll('[data-a]').forEach((b: any) => (b.onclick = () => {
      __cliCtx.AT = b.dataset.a;
      pgAdmin(app).catch((err: any) => {
        const curAb = __cliCtx.$('#ab');
        if (curAb && curAb.isConnected) {
          setHtml(curAb, `<div class="panel"><div class="err">Не удалось открыть раздел: ${__cliCtx.e(err?.message || err)}</div><button type="button" class="btn alt sm" id="adm_retry_tab" style="margin-top:8px">Повторить</button></div>`);
          const retryBtn = curAb.querySelector('#adm_retry_tab') as HTMLButtonElement | null;
          if (retryBtn) retryBtn.onclick = () => { void pgAdmin(app).catch(() => {}); };
        }
      });
    }));
    const ab = __cliCtx.$('#ab');
    const re = () => { void pgAdmin(app).catch(() => {}); };
    if (!ab) return;
    const isAlive = () => rSeq === __cliCtx.ROUTE_SEQ && renderSeq === __cliCtx.ADMIN_RENDER_SEQ && ab.isConnected;

    const { openQuickBotMsgModal, openRemoveClubUserModal } = createAdminModals(__cliCtx, re);

    if (!ov.keys.gemini && !ov.keys.mistral && !ov.keys.openrouter) {
      insertSafeHtml(
        ab,
        'beforebegin',
        '<div class="warn" style="margin-bottom:12px">Ключей нейросети нет: генерация матчей и карточек игроков недоступна (сервер вернёт ошибку до добавления ключа). Добавьте ключ во вкладке «Настройки».</div>'
      );
    }

    setHtml(ab, `<div class="panel"><div class="small muted">Загрузка раздела…</div></div>`);

    const rt = {
      __cliCtx,
      ov,
      T,
      ab,
      re,
      renderSeq,
      isAlive,
      openQuickBotMsgModal,
      openRemoveClubUserModal,
    };

    try {
      if (['matches', 'draw', 'internal', 'derbies', 'tournaments', 'friendly'].includes(__cliCtx.AT)) {
        await renderAdminMatchesDrawTab(rt);
      } else if (['clubs', 'platform_stats', 'participants', 'users_rating', 'bot_msg', 'stadiums', 'channels', 'tv'].includes(__cliCtx.AT)) {
        await renderAdminClubsCommunityTab(rt);
      } else if (['players', 'referees', 'commentators', 'coaches'].includes(__cliCtx.AT)) {
        await renderAdminSquadsOfficialsTab(rt);
      } else if (['transfers', 'budget'].includes(__cliCtx.AT)) {
        await renderAdminTransfersBudgetTab(rt);
      } else {
        await renderAdminAiSystemSettingsTab(rt);
      }
    } catch (err: any) {
      if (!isAlive()) return;
      setHtml(ab, `<div class="panel"><div class="err">Не удалось загрузить вкладку «${__cliCtx.e(__cliCtx.AT)}»: ${__cliCtx.e(err?.message || err)}</div><button type="button" class="btn alt sm" id="adm_retry_tab" style="margin-top:8px">Повторить</button></div>`);
      const retryBtn = ab.querySelector('#adm_retry_tab') as HTMLButtonElement | null;
      if (retryBtn) retryBtn.onclick = () => re();
    }
  }
}
