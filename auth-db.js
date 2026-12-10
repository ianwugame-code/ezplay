/**
 * 五行覺醒：元素之陣 — 帳號系統、雲端存檔、右上角主控台與賺錢比例排行榜
 */
(function () {
    // ================= 1. 請填入你的 Supabase 專案設定 =================
    const SUPABASE_URL = 'https://vosaknumonwjfapopsql.supabase.co';
    const SUPABASE_ANON_KEY = 'sb_publishable_TGnmLVQECIUbxoYEWghFBg_zxG-2Bz_';
    const INITIAL_CAPITAL = 30000;

    if (!window.supabase) {
        console.error('尚未載入 Supabase SDK，請確認 index.html 已引入 CDN。');
        return;
    }

    const sb = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

    let currentUser = null;
    let currentProfile = null;
    let lastSavedSignature = '';
    let saveTimer = null;

    // ================= 2. 動態注入 UI（登入畫面、右上角主控台、排行榜） =================
    function injectAccountUI() {
        const uiHTML = `
        <!-- 右上角固定帳號主控台與排行榜按鈕 -->
        <div id="account-topbar" class="fixed top-3 right-3 z-40 hidden items-center gap-2 bg-[#140e26]/95 border border-purple-500/70 rounded-2xl px-3 py-1.5 shadow-2xl backdrop-blur">
            <button id="btn-open-leaderboard" type="button" class="arcade-btn px-2.5 py-1.5 rounded-xl text-xs font-black bg-gradient-to-b from-amber-500 to-orange-700 text-white border border-amber-300/70 flex items-center gap-1">
                <span>🏆</span><span>排行榜</span>
            </button>
            <button id="btn-open-console" type="button" class="arcade-btn px-2.5 py-1.5 rounded-xl text-xs font-bold bg-[#1f1638] hover:bg-[#2a1d4d] text-emerald-300 border border-emerald-400/50 flex items-center gap-1.5 max-w-[160px]">
                <span>👤</span>
                <span id="topbar-username" class="truncate">玩家</span>
            </button>
        </div>

        <!-- 登入 / 註冊 遮罩 Modal -->
        <div id="auth-modal" class="fixed inset-0 z-50 bg-[#06040d]/95 backdrop-blur-md flex items-center justify-center p-4">
            <div class="bg-[#130e24] border-2 border-purple-500/80 rounded-2xl max-w-sm w-full p-5 shadow-2xl text-slate-100">
                <div class="text-center mb-4">
                    <div class="text-xs font-bold tracking-widest text-emerald-400">五行覺醒：元素之陣</div>
                    <h2 class="text-xl font-black mt-1 text-white">玩家帳號登入</h2>
                    <p class="text-xs text-purple-300/80 mt-1">登入後將自動同步雲端存檔並計入賺錢比例排行榜</p>
                </div>

                <!-- 切換登入 / 註冊 -->
                <div class="grid grid-cols-2 gap-1.5 bg-[#0a0714] p-1 rounded-xl border border-purple-900/70 mb-4">
                    <button id="tab-login" type="button" class="py-1.5 rounded-lg text-xs font-black bg-purple-700 text-white">登入帳號</button>
                    <button id="tab-register" type="button" class="py-1.5 rounded-lg text-xs font-bold text-purple-300">註冊新帳號</button>
                </div>

                <form id="auth-form" class="space-y-3 text-xs">
                    <div id="field-display-name" class="hidden">
                        <label class="block text-purple-200 font-bold mb-1">玩家名稱（顯示於排行榜）</label>
                        <input id="auth-name" type="text" maxlength="16" placeholder="例如：五行大師" class="w-full bg-[#0d0919] border border-purple-700 rounded-xl px-3 py-2 text-white focus:outline-none focus:border-emerald-400">
                    </div>
                    <div>
                        <label class="block text-purple-200 font-bold mb-1">電子信箱（帳號）</label>
                        <input id="auth-email" type="email" required placeholder="example@email.com" class="w-full bg-[#0d0919] border border-purple-700 rounded-xl px-3 py-2 text-white focus:outline-none focus:border-emerald-400">
                    </div>
                    <div>
                        <label class="block text-purple-200 font-bold mb-1">密碼（至少 6 碼）</label>
                        <input id="auth-password" type="password" required minlength="6" placeholder="請輸入密碼" class="w-full bg-[#0d0919] border border-purple-700 rounded-xl px-3 py-2 text-white focus:outline-none focus:border-emerald-400">
                    </div>

                    <div id="auth-error" class="hidden text-red-400 bg-red-950/60 border border-red-500/50 rounded-lg px-2.5 py-1.5 text-[11px]"></div>

                    <button id="auth-submit-btn" type="submit" class="arcade-btn w-full py-2.5 rounded-xl font-black text-sm bg-gradient-to-r from-purple-600 to-emerald-600 text-white border border-emerald-400/60">
                        立即登入開始遊玩
                    </button>
                </form>
            </div>
        </div>

        <!-- 帳號主控台 Modal（改名、改密碼、登出） -->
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
                    <!-- 更改名稱 -->
                    <div class="bg-[#0d0919] p-3 rounded-xl border border-purple-800/60 space-y-2">
                        <label class="block font-bold text-amber-300">更改顯示名稱</label>
                        <div class="flex gap-2">
                            <input id="console-new-name" type="text" maxlength="16" class="flex-1 bg-[#181130] border border-purple-700 rounded-lg px-2.5 py-1.5 text-white">
                            <button id="btn-save-name" type="button" class="arcade-btn px-3 py-1.5 rounded-lg font-bold bg-emerald-600 text-white">儲存</button>
                        </div>
                    </div>

                    <!-- 更改密碼 -->
                    <div class="bg-[#0d0919] p-3 rounded-xl border border-purple-800/60 space-y-2">
                        <label class="block font-bold text-cyan-300">更改登入密碼（至少 6 碼）</label>
                        <div class="flex gap-2">
                            <input id="console-new-pass" type="password" minlength="6" placeholder="輸入新密碼" class="flex-1 bg-[#181130] border border-purple-700 rounded-lg px-2.5 py-1.5 text-white">
                            <button id="btn-save-pass" type="button" class="arcade-btn px-3 py-1.5 rounded-lg font-bold bg-cyan-600 text-white">更新</button>
                        </div>
                    </div>

                    <!-- 存檔與登出 -->
                    <div class="grid grid-cols-2 gap-2 pt-1">
                        <button id="btn-manual-sync" type="button" class="arcade-btn py-2.5 rounded-xl font-bold bg-purple-800 text-purple-100 border border-purple-500/60">
                            ☁️ 立即雲端存檔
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

    // ================= 3. 計算賺錢比例與雲端存檔 / 讀檔 =================
    function calculateProfitRate() {
        const ballCash = Math.floor(state.balls * hallConfig.ballCost * hallConfig.exchangeRatio);
        const totalAssets = state.walletMoney + ballCash;
        const rate = ((totalAssets - INITIAL_CAPITAL) / INITIAL_CAPITAL) * 100;
        return Number(rate.toFixed(2));
    }

    async function loadUserProfile(user) {
        const { data, error } = await sb
            .from('profiles')
            .select('*')
            .eq('id', user.id)
            .maybeSingle();

        if (error) {
            console.error('讀取玩家資料失敗:', error);
            return;
        }

        if (!data) {
            // 首次登入自動建立預設資料
            const defaultName = user.user_metadata?.display_name || user.email.split('@')[0];
            const newProfile = {
                id: user.id,
                display_name: defaultName,
                wallet_money: 29000,
                invested_money: 1000,
                balls: 250,
                total_rented_balls: 250,
                spins: 0,
                jackpots: 0,
                max_balls: 250,
                profit_rate: -0.36
            };
            const { data: inserted, error: insertErr } = await sb
                .from('profiles')
                .insert(newProfile)
                .select()
                .single();
            if (insertErr) {
                console.error('建立玩家資料失敗:', insertErr);
                return;
            }
            currentProfile = inserted;
        } else {
            currentProfile = data;
        }

        // 將資料庫紀錄寫回遊戲 state
        state.walletMoney = currentProfile.wallet_money;
        state.investedMoney = currentProfile.invested_money;
        state.balls = currentProfile.balls;
        state.totalRentedBalls = currentProfile.total_rented_balls;
        state.spins = currentProfile.spins;
        state.jackpots = currentProfile.jackpots;
        state.maxBalls = currentProfile.max_balls;
        state.slumpPoints = [state.balls - state.totalRentedBalls];

        document.getElementById('topbar-username').textContent = currentProfile.display_name;
        document.getElementById('console-email').textContent = user.email;
        document.getElementById('console-new-name').value = currentProfile.display_name;

        updateHUD();
        drawSlumpGraph();
        showToast(`👋 歡迎回來，${currentProfile.display_name}！已載入雲端紀錄`, 'jade');
    }

    async function saveGameProgress(force = false) {
        if (!currentUser) return;

        const profitRate = calculateProfitRate();
        const sig = `${state.walletMoney}_${state.balls}_${state.spins}_${state.jackpots}_${profitRate}`;
        if (!force && sig === lastSavedSignature) return;

        const payload = {
            wallet_money: state.walletMoney,
            invested_money: state.investedMoney,
            balls: state.balls,
            total_rented_balls: state.totalRentedBalls,
            spins: state.spins,
            jackpots: state.jackpots,
            max_balls: state.maxBalls,
            profit_rate: profitRate,
            updated_at: new Date().toISOString()
        };

        const { error } = await sb
            .from('profiles')
            .update(payload)
            .eq('id', currentUser.id);

        if (!error) {
            lastSavedSignature = sig;
            if (force) showToast('☁️ 遊戲紀錄已成功同步至雲端！', 'jade');
        } else {
            console.error('存檔失敗:', error);
            if (force) showToast('⚠️ 雲端存檔失敗，請稍後再試', 'warn');
        }
    }

    // ================= 4. 排行榜載入 =================
    async function loadLeaderboard() {
        const listEl = document.getElementById('leaderboard-list');
        listEl.innerHTML = '<div class="text-center py-8 text-purple-300">讀取最新排行中...</div>';

        // 開啟排行榜前先同步一次自己的最新戰績
        await saveGameProgress(false);

        const { data, error } = await sb
            .from('profiles')
            .select('id, display_name, profit_rate, wallet_money, balls, jackpots')
            .order('profit_rate', { ascending: false })
            .limit(20);

        if (error || !data) {
            listEl.innerHTML = '<div class="text-center py-8 text-red-400">無法載入排行榜，請檢查資料庫連線。</div>';
            return;
        }

        if (data.length === 0) {
            listEl.innerHTML = '<div class="text-center py-8 text-purple-300">目前尚無排行資料。</div>';
            return;
        }

        listEl.innerHTML = data.map((row, idx) => {
            const rank = idx + 1;
            const isMe = currentUser && row.id === currentUser.id;
            const medal = rank === 1 ? '🥇' : rank === 2 ? '🥈' : rank === 3 ? '🥉' : `#${rank}`;
            const rateNum = Number(row.profit_rate || 0);
            const rateText = `${rateNum >= 0 ? '+' : ''}${rateNum.toFixed(2)}%`;
            const rateColor = rateNum >= 0 ? 'text-emerald-400' : 'text-red-400';
            const estAssets = Math.floor(row.wallet_money + row.balls * 4 * 0.8928);

            return `
            <div class="flex items-center justify-between p-2.5 rounded-xl border ${isMe ? 'bg-purple-900/50 border-emerald-400' : 'bg-[#0d0919] border-purple-900/70'}">
                <div class="flex items-center gap-2.5 min-w-0">
                    <span class="font-digital font-black text-sm w-7 text-center shrink-0">${medal}</span>
                    <div class="min-w-0">
                        <div class="font-bold text-slate-100 truncate">
                            ${escapeHtml(row.display_name)} ${isMe ? '<span class="text-[10px] text-emerald-300">(你)</span>' : ''}
                        </div>
                        <div class="text-[10px] text-purple-300/80 font-digital">
                            估算總資產 $${estAssets.toLocaleString()}・大獎 ${row.jackpots} 次
                        </div>
                    </div>
                </div>
                <div class="font-digital font-black text-sm shrink-0 ${rateColor}">
                    ${rateText}
                </div>
            </div>`;
        }).join('');
    }

    function escapeHtml(str) {
        return String(str).replace(/[&<>"']/g, m => ({
            '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
        }[m]));
    }

    // ================= 5. 事件綁定與登入流程 =================
    function bindAccountEvents() {
        let authMode = 'login';
        const tabLogin = document.getElementById('tab-login');
        const tabRegister = document.getElementById('tab-register');
        const fieldName = document.getElementById('field-display-name');
        const submitBtn = document.getElementById('auth-submit-btn');
        const errBox = document.getElementById('auth-error');

        const switchAuthTab = (mode) => {
            authMode = mode;
            errBox.classList.add('hidden');
            if (mode === 'login') {
                tabLogin.className = 'py-1.5 rounded-lg text-xs font-black bg-purple-700 text-white';
                tabRegister.className = 'py-1.5 rounded-lg text-xs font-bold text-purple-300';
                fieldName.classList.add('hidden');
                submitBtn.textContent = '立即登入開始遊玩';
            } else {
                tabRegister.className = 'py-1.5 rounded-lg text-xs font-black bg-emerald-600 text-white';
                tabLogin.className = 'py-1.5 rounded-lg text-xs font-bold text-purple-300';
                fieldName.classList.remove('hidden');
                submitBtn.textContent = '註冊帳號並開始遊玩';
            }
        };

        tabLogin.addEventListener('click', () => switchAuthTab('login'));
        tabRegister.addEventListener('click', () => switchAuthTab('register'));

        document.getElementById('auth-form').addEventListener('submit', async (e) => {
            e.preventDefault();
            errBox.classList.add('hidden');
            submitBtn.disabled = true;

            const email = document.getElementById('auth-email').value.trim();
            const password = document.getElementById('auth-password').value;
            const displayName = document.getElementById('auth-name').value.trim() || email.split('@')[0];

            try {
                if (authMode === 'login') {
                    const { error } = await sb.auth.signInWithPassword({ email, password });
                    if (error) throw error;
                } else {
                    const { error } = await sb.auth.signUp({
                        email,
                        password,
                        options: { data: { display_name: displayName } }
                    });
                    if (error) throw error;
                }
            } catch (err) {
                errBox.textContent = err.message || '登入或註冊失敗，請檢查帳號密碼。';
                errBox.classList.remove('hidden');
            } finally {
                submitBtn.disabled = false;
            }
        });

        // 主控台開關
        const consoleModal = document.getElementById('console-modal');
        const toggleConsole = (open) => {
            consoleModal.classList.toggle('hidden', !open);
            consoleModal.classList.toggle('flex', open);
        };
        document.getElementById('btn-open-console').addEventListener('click', () => toggleConsole(true));
        document.getElementById('close-console').addEventListener('click', () => toggleConsole(false));

        // 更改名稱
        document.getElementById('btn-save-name').addEventListener('click', async () => {
            const newName = document.getElementById('console-new-name').value.trim();
            if (!newName) return showToast('名稱不能為空！', 'warn');
            const { error } = await sb
                .from('profiles')
                .update({ display_name: newName })
                .eq('id', currentUser.id);
            if (error) {
                showToast('更改名稱失敗：' + error.message, 'warn');
            } else {
                currentProfile.display_name = newName;
                document.getElementById('topbar-username').textContent = newName;
                showToast(`✅ 名稱已更新為「${newName}」`, 'jade');
            }
        });

        // 更改密碼
        document.getElementById('btn-save-pass').addEventListener('click', async () => {
            const newPass = document.getElementById('console-new-pass').value;
            if (newPass.length < 6) return showToast('新密碼至少需要 6 個字元！', 'warn');
            const { error } = await sb.auth.updateUser({ password: newPass });
            if (error) {
                showToast('更改密碼失敗：' + error.message, 'warn');
            } else {
                document.getElementById('console-new-pass').value = '';
                showToast('🔒 密碼已成功更新！', 'jade');
            }
        });

        // 手動存檔
        document.getElementById('btn-manual-sync').addEventListener('click', () => saveGameProgress(true));

        // 登出
        document.getElementById('btn-logout').addEventListener('click', async () => {
            await saveGameProgress(false);
            state.autoFire = false;
            if (typeof updateAutoButtonUI === 'function') updateAutoButtonUI();
            await sb.auth.signOut();
            toggleConsole(false);
            showToast('👋 已安全登出帳號', 'info');
        });

        // 排行榜開關
        const lbModal = document.getElementById('leaderboard-modal');
        const toggleLB = (open) => {
            lbModal.classList.toggle('hidden', !open);
            lbModal.classList.toggle('flex', open);
            if (open) loadLeaderboard();
        };
        document.getElementById('btn-open-leaderboard').addEventListener('click', () => toggleLB(true));
        document.getElementById('close-leaderboard').addEventListener('click', () => toggleLB(false));
        document.getElementById('btn-refresh-lb').addEventListener('click', loadLeaderboard);

        // 離開網頁前自動存檔
        window.addEventListener('pagehide', () => saveGameProgress(false));
    }

    // ================= 6. 啟動監聽 =================
    async function initAccountSystem() {
        injectAccountUI();
        bindAccountEvents();

        sb.auth.onAuthStateChange(async (event, session) => {
            const authModal = document.getElementById('auth-modal');
            const topbar = document.getElementById('account-topbar');

            if (session && session.user) {
                currentUser = session.user;
                authModal.classList.add('hidden');
                authModal.classList.remove('flex');
                topbar.classList.remove('hidden');
                topbar.classList.add('flex');
                // 新增這行：手機版頂部預留空間，避免主控台擋住看板
                document.body.classList.add('pt-14', 'lg:pt-4');

                await loadUserProfile(currentUser);

                if (saveTimer) clearInterval(saveTimer);
                saveTimer = setInterval(() => saveGameProgress(false), 8000);
            } else {
                currentUser = null;
                currentProfile = null;
                if (saveTimer) clearInterval(saveTimer);
                topbar.classList.add('hidden');
                topbar.classList.remove('flex');
                // 新增這行：登出後還原頂部間距
                document.body.classList.remove('pt-14', 'lg:pt-4');
                authModal.classList.remove('hidden');
                authModal.classList.add('flex');
            }
        });
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initAccountSystem);
    } else {
        initAccountSystem();
    }
})();
