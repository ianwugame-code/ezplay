/**
 * 柏青哥小遊戲專用：共用登入驗證、雲端存檔、返回大廳、主控台與排行榜
 */
(function () {
    const sb = window.sb;
    const INITIAL_CAPITAL = window.GAME_CONFIG?.INITIAL_CAPITAL || 30000;

    if (!sb) {
        console.error('尚未載入 config.js 或 Supabase SDK');
        return;
    }

    let currentUser = null;
    let currentProfile = null;
    let lastSavedSignature = '';
    let saveTimer = null;

    function injectAccountUI() {
        const uiHTML = `
        <!-- 右上角固定列：返回大廳 + 排行榜 + 帳號主控台（已針對手機寬度最佳化） -->
        <div id="account-topbar" class="fixed top-1.5 right-2 lg:top-3 lg:right-3 z-40 hidden items-center gap-1.5 bg-[#140e26]/95 border border-purple-500/70 rounded-xl lg:rounded-2xl px-2 py-1 lg:px-3 lg:py-1.5 shadow-2xl backdrop-blur">
            <button id="btn-back-lobby" type="button" class="arcade-btn px-2 py-1 lg:px-2.5 lg:py-1.5 rounded-lg lg:rounded-xl text-[11px] lg:text-xs font-black bg-purple-700 hover:bg-purple-600 text-white border border-purple-400/60 flex items-center gap-1" title="存檔並返回遊戲大廳">
                <span>🏠</span><span class="hidden sm:inline">大廳</span>
            </button>
            <button id="btn-open-leaderboard" type="button" class="arcade-btn px-2 py-1 lg:px-2.5 lg:py-1.5 rounded-lg lg:rounded-xl text-[11px] lg:text-xs font-black bg-gradient-to-b from-amber-500 to-orange-700 text-white border border-amber-300/70 flex items-center gap-1" title="查看排行榜">
                <span>🏆</span><span class="hidden sm:inline">排行榜</span>
            </button>
            <button id="btn-open-console" type="button" class="arcade-btn px-2 py-1 lg:px-2.5 lg:py-1.5 rounded-lg lg:rounded-xl text-[11px] lg:text-xs font-bold bg-[#1f1638] text-emerald-300 border border-emerald-400/50 flex items-center gap-1 max-w-[92px] sm:max-w-[150px]">
                <span>👤</span>
                <span id="topbar-username" class="truncate">玩家</span>
            </button>
        </div>

        <!-- 帳號主控台 Modal -->
        <div id="console-modal" class="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm hidden items-center justify-center p-4">
            <div class="bg-[#130e24] border-2 border-emerald-400/70 rounded-2xl max-w-sm w-full p-5 shadow-2xl text-slate-100">
                <div class="flex items-center justify-between border-b border-purple-800/70 pb-3 mb-4">
                    <div>
                        <h2 class="text-base font-black text-emerald-400">👤 帳號主控台</h2>
                        <div id="console-email" class="text-[11px] text-purple-300/80"></div>
                    </div>
                    <button id="close-console" type="button" class="w-8 h-8 rounded-full bg-purple-950 hover:bg-purple-800 text-purple-200 font-bold">✕</button>
                </div>
                <div class="space-y-4 text-xs">
                    <div class="bg-[#0d0919] p-3 rounded-xl border border-purple-800/60 space-y-2">
                        <label class="block font-bold text-amber-300">更改顯示名稱</label>
                        <div class="flex gap-2">
                            <input id="console-new-name" type="text" maxlength="16" class="flex-1 bg-[#181130] border border-purple-700 rounded-lg px-2.5 py-1.5 text-white">
                            <button id="btn-save-name" type="button" class="arcade-btn px-3 py-1.5 rounded-lg font-bold bg-emerald-600 text-white">儲存</button>
                        </div>
                    </div>
                    <div class="bg-[#0d0919] p-3 rounded-xl border border-purple-800/60 space-y-2">
                        <label class="block font-bold text-cyan-300">更改登入密碼（至少 6 碼）</label>
                        <div class="flex gap-2">
                            <input id="console-new-pass" type="password" minlength="6" placeholder="輸入新密碼" class="flex-1 bg-[#181130] border border-purple-700 rounded-lg px-2.5 py-1.5 text-white">
                            <button id="btn-save-pass" type="button" class="arcade-btn px-3 py-1.5 rounded-lg font-bold bg-cyan-600 text-white">更新</button>
                        </div>
                    </div>
                    <div class="grid grid-cols-2 gap-2 pt-1">
                        <button id="btn-manual-sync" type="button" class="arcade-btn py-2.5 rounded-xl font-bold bg-purple-800 text-purple-100 border border-purple-500/60">
                            ☁️ 立即存檔
                        </button>
                        <button id="btn-logout" type="button" class="arcade-btn py-2.5 rounded-xl font-bold bg-gradient-to-b from-rose-600 to-red-800 text-white border border-rose-400/60">
                            🚪 登出帳號
                        </button>
                    </div>
                </div>
            </div>
        </div>

        <!-- 賺錢比例排行榜 Modal -->
        <div id="leaderboard-modal" class="fixed inset-0 z-50 bg-black/85 backdrop-blur-sm hidden items-center justify-center p-4">
            <div class="bg-[#130e24] border-2 border-amber-400/80 rounded-2xl max-w-md w-full max-h-[85vh] flex flex-col shadow-2xl text-slate-100 overflow-hidden">
                <div class="p-4 border-b border-purple-800/70 bg-[#181130] flex items-center justify-between">
                    <div>
                        <h2 class="text-base sm:text-lg font-black text-amber-300">🏆 賺錢比例排行榜</h2>
                        <p class="text-[11px] text-purple-300/80">依總資產相對初始本金（$30,000）的獲利百分比排序</p>
                    </div>
                    <button id="close-leaderboard" type="button" class="w-8 h-8 rounded-full bg-purple-950 hover:bg-purple-800 text-purple-200 font-bold">✕</button>
                </div>
                <div id="leaderboard-list" class="p-3 overflow-y-auto custom-scroll space-y-2 text-xs">
                    <div class="text-center py-8 text-purple-300">載入排行榜中...</div>
                </div>
                <div class="p-3 border-t border-purple-800/70 bg-[#181130] flex justify-end">
                    <button id="btn-refresh-lb" type="button" class="arcade-btn px-4 py-2 rounded-xl text-xs font-bold bg-purple-700 text-white border border-purple-400/60">
                        🔄 重新整理排行
                    </button>
                </div>
            </div>
        </div>`;

        document.body.insertAdjacentHTML('beforeend', uiHTML);
    }

    function calculateProfitRate() {
        const ballCash = Math.floor(state.balls * hallConfig.ballCost * hallConfig.exchangeRatio);
        const totalAssets = state.walletMoney + ballCash;
        return Number((((totalAssets - INITIAL_CAPITAL) / INITIAL_CAPITAL) * 100).toFixed(2));
    }

    async function loadUserProfile(user) {
        const { data, error } = await sb.from('profiles').select('*').eq('id', user.id).maybeSingle();
        if (error || !data) {
            window.location.href = 'index.html';
            return;
        }
        currentProfile = data;

        state.walletMoney = data.wallet_money;
        state.investedMoney = data.invested_money;
        state.balls = data.balls;
        state.totalRentedBalls = data.total_rented_balls;
        state.spins = data.spins;
        state.jackpots = data.jackpots;
        state.maxBalls = data.max_balls;
        state.slumpPoints = [state.balls - state.totalRentedBalls];

        document.getElementById('topbar-username').textContent = data.display_name;
        document.getElementById('console-email').textContent = user.email;
        document.getElementById('console-new-name').value = data.display_name;

        updateHUD();
        drawSlumpGraph();
        showToast(`👋 歡迎回來，${data.display_name}！已同步雲端存檔`, 'jade');
    }

    async function saveGameProgress(force = false) {
        if (!currentUser) return;
        const profitRate = calculateProfitRate();
        const sig = `${state.walletMoney}_${state.balls}_${state.spins}_${state.jackpots}_${profitRate}`;
        if (!force && sig === lastSavedSignature) return;

        const { error } = await sb.from('profiles').update({
            wallet_money: state.walletMoney,
            invested_money: state.investedMoney,
            balls: state.balls,
            total_rented_balls: state.totalRentedBalls,
            spins: state.spins,
            jackpots: state.jackpots,
            max_balls: state.maxBalls,
            profit_rate: profitRate,
            updated_at: new Date().toISOString()
        }).eq('id', currentUser.id);

        if (!error) {
            lastSavedSignature = sig;
            if (force) showToast('☁️ 遊戲紀錄已同步至雲端！', 'jade');
        } else if (force) {
            showToast('⚠️ 雲端存檔失敗，請稍後再試', 'warn');
        }
    }

    async function loadLeaderboard() {
        const listEl = document.getElementById('leaderboard-list');
        listEl.innerHTML = '<div class="text-center py-8 text-purple-300">讀取最新排行中...</div>';
        await saveGameProgress(false);

        const { data, error } = await sb
            .from('profiles')
            .select('id, display_name, profit_rate, wallet_money, balls, jackpots')
            .order('profit_rate', { ascending: false })
            .limit(20);

        if (error || !data) {
            listEl.innerHTML = '<div class="text-center py-8 text-red-400">無法載入排行榜</div>';
            return;
        }
        listEl.innerHTML = data.map((row, idx) => {
            const rank = idx + 1;
            const isMe = currentUser && row.id === currentUser.id;
            const medal = rank === 1 ? '🥇' : rank === 2 ? '🥈' : rank === 3 ? '🥉' : `#${rank}`;
            const rateNum = Number(row.profit_rate || 0);
            const estAssets = Math.floor(row.wallet_money + row.balls * 4 * 0.8928);
            return `
            <div class="flex items-center justify-between p-2.5 rounded-xl border ${isMe ? 'bg-purple-900/50 border-emerald-400' : 'bg-[#0d0919] border-purple-900/70'}">
                <div class="flex items-center gap-2.5 min-w-0">
                    <span class="font-digital font-black text-sm w-7 text-center shrink-0">${medal}</span>
                    <div class="min-w-0">
                        <div class="font-bold text-slate-100 truncate">${escapeHtml(row.display_name)} ${isMe ? '<span class="text-[10px] text-emerald-300">(你)</span>' : ''}</div>
                        <div class="text-[10px] text-purple-300/80 font-digital">估算總資產 $${estAssets.toLocaleString()}・大獎 ${row.jackpots} 次</div>
                    </div>
                </div>
                <div class="font-digital font-black text-sm shrink-0 ${rateNum >= 0 ? 'text-emerald-400' : 'text-red-400'}">
                    ${rateNum >= 0 ? '+' : ''}${rateNum.toFixed(2)}%
                </div>
            </div>`;
        }).join('');
    }

    function escapeHtml(str) {
        return String(str).replace(/[&<>"']/g, m => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[m]));
    }

    function bindAccountEvents() {
        // 返回大廳（先自動存檔再跳轉）
        document.getElementById('btn-back-lobby').addEventListener('click', async () => {
            state.autoFire = false;
            if (typeof updateAutoButtonUI === 'function') updateAutoButtonUI();
            showToast('☁️ 存檔中，正在返回大廳...', 'info');
            await saveGameProgress(false);
            window.location.href = 'index.html';
        });

        const consoleModal = document.getElementById('console-modal');
        const toggleConsole = (open) => { consoleModal.classList.toggle('hidden', !open); consoleModal.classList.toggle('flex', open); };
        document.getElementById('btn-open-console').addEventListener('click', () => toggleConsole(true));
        document.getElementById('close-console').addEventListener('click', () => toggleConsole(false));
        consoleModal.addEventListener('click', (e) => { if (e.target === consoleModal) toggleConsole(false); });

        document.getElementById('btn-save-name').addEventListener('click', async () => {
            const newName = document.getElementById('console-new-name').value.trim();
            if (!newName) return showToast('名稱不能為空！', 'warn');
            const { error } = await sb.from('profiles').update({ display_name: newName }).eq('id', currentUser.id);
            if (error) showToast('更改名稱失敗：' + error.message, 'warn');
            else {
                currentProfile.display_name = newName;
                document.getElementById('topbar-username').textContent = newName;
                showToast(`✅ 名稱已更新為「${newName}」`, 'jade');
            }
        });

        document.getElementById('btn-save-pass').addEventListener('click', async () => {
            const newPass = document.getElementById('console-new-pass').value;
            if (newPass.length < 6) return showToast('新密碼至少需要 6 個字元！', 'warn');
            const { error } = await sb.auth.updateUser({ password: newPass });
            if (error) showToast('更改密碼失敗：' + error.message, 'warn');
            else { document.getElementById('console-new-pass').value = ''; showToast('🔒 密碼已成功更新！', 'jade'); }
        });

        document.getElementById('btn-manual-sync').addEventListener('click', () => saveGameProgress(true));

        document.getElementById('btn-logout').addEventListener('click', async () => {
            await saveGameProgress(false);
            state.autoFire = false;
            await sb.auth.signOut();
            window.location.href = 'index.html';
        });

        const lbModal = document.getElementById('leaderboard-modal');
        const toggleLB = (open) => { lbModal.classList.toggle('hidden', !open); lbModal.classList.toggle('flex', open); if (open) loadLeaderboard(); };
        document.getElementById('btn-open-leaderboard').addEventListener('click', () => toggleLB(true));
        document.getElementById('close-leaderboard').addEventListener('click', () => toggleLB(false));
        document.getElementById('btn-refresh-lb').addEventListener('click', loadLeaderboard);
        lbModal.addEventListener('click', (e) => { if (e.target === lbModal) toggleLB(false); });

        window.addEventListener('pagehide', () => saveGameProgress(false));
    }

    async function initAccountSystem() {
        injectAccountUI();
        bindAccountEvents();

        const { data: { session } } = await sb.auth.getSession();
        if (!session || !session.user) {
            window.location.href = 'index.html';
            return;
        }

        currentUser = session.user;
        const topbar = document.getElementById('account-topbar');
        topbar.classList.remove('hidden');
        topbar.classList.add('flex');

        await loadUserProfile(currentUser);
        saveTimer = setInterval(() => saveGameProgress(false), 8000);

        sb.auth.onAuthStateChange((event) => {
            if (event === 'SIGNED_OUT') window.location.href = 'index.html';
        });
    }

    document.readyState === 'loading' ? document.addEventListener('DOMContentLoaded', initAccountSystem) : initAccountSystem();
})();