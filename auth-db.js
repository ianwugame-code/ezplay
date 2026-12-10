<!DOCTYPE html>
<html lang="zh-Hant">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no">
    <title>五行覺醒：元素之陣<!DOCTYPE html>
<html lang="zh-Hant">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no">
    <title>五行覺醒：元素之陣 | 五行元素柏青哥</title>
    <script src="https://cdn.tailwindcss.com"></script>
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Chakra+Petch:wght@600;700&family=Noto+Sans+TC:wght@500;700;900&family=Noto+Serif+TC:wght@900&display=swap" rel="stylesheet">
    <style>
        * { box-sizing: border-box; -webkit-tap-highlight-color: transparent; user-select: none; }
        body {
            font-family: 'Noto Sans TC', 'Chakra Petch', sans-serif;
            background: radial-gradient(circle at 50% 15%, rgba(109, 40, 217, 0.28) 0%, rgba(13, 12, 26, 0.94) 55%, #05050a 100%);
            color: #f1f5f9;
            margin: 0;
            overflow-x: hidden;
        }
        .font-digital { font-family: 'Chakra Petch', 'Noto Sans TC', monospace; font-variant-numeric: tabular-nums; }
        .cabinet-shell {
            background: linear-gradient(155deg, #27124d 0%, #120d24 45%, #1c1233 100%);
            border: 2.5px solid #7c3aed;
            box-shadow: 0 0 0 2px #090612, 0 18px 45px rgba(0,0,0,0.9), inset 0 2px 8px rgba(168,85,247,0.35);
            position: relative;
            transition: box-shadow 0.25s ease, border-color 0.25s ease;
        }
        .cabinet-shell.mode-reach {
            border-color: #ef4444;
            box-shadow: 0 0 34px rgba(239,68,68,0.65), 0 18px 45px rgba(0,0,0,0.9), inset 0 0 18px rgba(249,115,22,0.45);
        }
        .cabinet-shell.mode-burst { border-color: #34d399; animation: burstGlow 0.55s infinite alternate; }
        @keyframes burstGlow {
            0% { box-shadow: 0 0 30px rgba(52,211,153,0.75), 0 0 60px rgba(56,189,248,0.5); }
            100% { box-shadow: 0 0 38px rgba(251,191,36,0.85), 0 0 65px rgba(239,68,68,0.55); }
        }
        .led-strip {
            width: 7px;
            border-radius: 999px;
            background: linear-gradient(180deg, #fbbf24, #34d399, #38bdf8, #f87171, #d97706, #fbbf24);
            background-size: 100% 300%;
            animation: ledFlow 3.5s linear infinite;
            box-shadow: 0 0 10px rgba(52,211,153,0.5);
        }
        @media (min-width: 1024px) { .led-strip { width: 9px; } }
        .mode-reach .led-strip {
            background: linear-gradient(180deg, #ef4444, #fbbf24, #ef4444);
            background-size: 100% 200%;
            animation: ledFlow 0.35s linear infinite;
            box-shadow: 0 0 16px rgba(239,68,68,0.95);
        }
        .mode-burst .led-strip {
            background: linear-gradient(180deg, #34d399, #fbbf24, #38bdf8, #ef4444, #34d399);
            background-size: 100% 400%;
            animation: ledFlow 0.3s linear infinite;
            box-shadow: 0 0 20px rgba(251,191,36,0.95);
        }
        @keyframes ledFlow { 0% { background-position: 0% 0%; } 100% { background-position: 0% 300%; } }
        @keyframes cabinetShake {
            0%,100% { transform: translate(0,0); } 20% { transform: translate(-5px,3px); }
            40% { transform: translate(5px,-3px); } 60% { transform: translate(-4px,-2px); } 80% { transform: translate(4px,2px); }
        }
        .shake-active { animation: cabinetShake 0.24s ease-in-out infinite; }
        @keyframes vibrateShake {
            0%,100% { transform: translate(0,0); } 25% { transform: translate(-2px,1px); }
            50% { transform: translate(2px,-1px); } 75% { transform: translate(-1.5px,-1px); }
        }
        .vibrate-active {
            animation: vibrateShake 0.09s linear infinite;
            border-color: #fde047 !important;
            box-shadow: 0 0 26px rgba(253,224,71,0.9), 0 0 46px rgba(239,68,68,0.7) !important;
        }
        .custom-scroll::-webkit-scrollbar { width: 6px; }
        .custom-scroll::-webkit-scrollbar-track { background: #0c0817; border-radius: 999px; }
        .custom-scroll::-webkit-scrollbar-thumb { background: #6d28d9; border-radius: 999px; }
        .arcade-btn {
            position: relative;
            transition: transform 0.1s ease, box-shadow 0.2s ease;
            box-shadow: 0 4px 0 rgba(0,0,0,0.65), inset 0 1px 1px rgba(255,255,255,0.35);
            cursor: pointer;
        }
        .arcade-btn:active { transform: translateY(2px); box-shadow: 0 1px 0 rgba(0,0,0,0.65), inset 0 1px 1px rgba(255,255,255,0.2); }
        .burst-lever {
            background: linear-gradient(180deg, #9333ea 0%, #6b21a8 45%, #3b0764 100%);
            border: 2px solid #34d399;
            box-shadow: 0 5px 0 #1e0538, 0 0 14px rgba(52,211,153,0.35), inset 0 2px 5px rgba(255,255,255,0.45);
            transition: all 0.12s ease;
            cursor: pointer;
        }
        .burst-lever:active { transform: translateY(3px) scale(0.97); box-shadow: 0 2px 0 #1e0538, 0 0 24px rgba(52,211,153,0.9); }
        .burst-lever.lever-prompt {
            animation: leverPulse 0.38s ease-in-out infinite alternate;
            border-color: #fde047;
            background: linear-gradient(180deg, #ef4444 0%, #dc2626 50%, #7f1d1d 100%);
        }
        @keyframes leverPulse {
            0% { transform: scale(1); box-shadow: 0 5px 0 #450a0a, 0 0 16px rgba(251,191,36,0.8); }
            100% { transform: scale(1.05); box-shadow: 0 5px 0 #450a0a, 0 0 34px rgba(239,68,68,1), 0 0 52px rgba(251,191,36,0.9); }
        }
        .handle-outer {
            width: 114px; height: 114px; border-radius: 50%;
            background: conic-gradient(from 225deg, #1e1b2e 0deg, #34d399 115deg, #38bdf8 195deg, #ef4444 270deg, #1e1b2e 270deg);
            padding: 6px; box-shadow: 0 8px 22px rgba(0,0,0,0.75), inset 0 2px 6px rgba(255,255,255,0.2);
            cursor: grab; touch-action: none;
        }
        .handle-outer:active { cursor: grabbing; }
        .handle-dial {
            width: 100%; height: 100%; border-radius: 50%;
            background: radial-gradient(circle at 32% 28%, #581c87 0%, #2e1065 45%, #0f071c 100%);
            border: 3px solid #a855f7; position: relative;
            box-shadow: inset 0 4px 10px rgba(255,255,255,0.2), inset 0 -6px 12px rgba(0,0,0,0.85);
            display: flex; align-items: center; justify-content: center;
        }
        .handle-pointer {
            position: absolute; top: 7px; left: 50%; transform: translateX(-50%);
            width: 9px; height: 22px; border-radius: 5px;
            background: linear-gradient(180deg, #34d399, #059669); box-shadow: 0 0 10px #34d399;
        }
        .canvas-wrapper {
            position: relative; width: 100%; aspect-ratio: 480 / 720;
            background: #07060d; border-radius: 14px; overflow: hidden;
            box-shadow: inset 0 0 30px rgba(0,0,0,0.95);
        }
        @media (min-width: 1024px) { .canvas-wrapper { border-radius: 18px; } }
        canvas { display: block; width: 100%; height: 100%; }
        .glass-glare {
            pointer-events: none; position: absolute; inset: 0; border-radius: inherit;
            background: linear-gradient(125deg, rgba(255,255,255,0.06) 0%, rgba(255,255,255,0.01) 34%, transparent 38%, transparent 100%);
        }
        .led-digit { text-shadow: 0 0 10px currentColor; }
        .toast-enter { animation: toastSlide 0.28s cubic-bezier(0.16, 1, 0.3, 1) forwards; }
        @keyframes toastSlide { from { opacity: 0; transform: translate(-50%, -14px); } to { opacity: 1; transform: translate(-50%, 0); } }
    </style>
</head>
<body class="h-[100dvh] overflow-hidden flex flex-col max-lg:!pt-1 lg:h-auto lg:min-h-screen lg:overflow-y-auto lg:items-center lg:justify-center lg:p-4">

    <!-- 頂部浮動提示訊息 -->
    <div id="toast-container" class="fixed top-12 lg:top-4 left-1/2 -translate-x-1/2 z-50 pointer-events-none flex flex-col gap-1.5 items-center w-max max-w-[92vw]"></div>

    <!-- 手機版：抽屜背景遮罩 -->
    <div id="drawer-backdrop" class="fixed inset-0 z-40 bg-black/70 backdrop-blur-xs hidden lg:hidden"></div>

    <!-- 手機版專用頂部列（左上抽屜鈕 + 縮小版餘額與鋼珠；右側保留給帳號主控台） -->
    <header class="lg:hidden shrink-0 w-full px-2 pt-1 pb-1 flex flex-col gap-1">
        <div class="h-9 flex items-center justify-between">
            <div class="flex items-center gap-1.5">
                <button id="btn-open-drawer" type="button" class="arcade-btn px-2.5 py-1.5 rounded-xl text-[11px] font-black bg-[#1b1332] text-purple-100 border border-purple-500/70 flex items-center gap-1">
                    <span>☰</span><span>詳細資訊</span>
                </button>
                <span id="m-mode-badge" class="px-2 py-0.5 rounded-full text-[10px] font-bold bg-purple-950/90 text-emerald-300 border border-emerald-400/50">通常</span>
            </div>
        </div>
        <!-- 縮小版餘額、剩餘鋼珠與左/右打提示 -->
        <div class="flex items-center justify-between gap-1.5 bg-[#100b1d]/95 border border-purple-800/70 rounded-xl px-2.5 py-1">
            <div class="flex items-center gap-2.5">
                <div class="flex items-baseline gap-1">
                    <span class="text-[10px] text-purple-300/80 font-bold">餘額</span>
                    <span id="m-ui-wallet" class="font-digital text-xs font-black text-slate-100">$29,000</span>
                </div>
                <div class="w-px h-3 bg-purple-800/80"></div>
                <div class="flex items-baseline gap-1">
                    <span class="text-[10px] text-purple-300/80 font-bold">鋼珠</span>
                    <span id="m-ui-balls" class="font-digital text-xs font-black text-amber-400">250</span>
                </div>
            </div>
            <span id="m-aim-text" class="text-[10px] font-bold text-emerald-300 truncate">🎯 左打 50%</span>
        </div>
    </header>

    <!-- 主容器：手機免滑動垂直填滿 / 桌機經典雙欄 -->
    <main class="flex-1 min-h-0 w-full max-w-5xl mx-auto px-2 pb-1.5 lg:p-0 flex flex-col lg:flex-row lg:items-start lg:justify-center gap-1.5 lg:gap-4">

        <!-- 左欄：桌機餘額看板 + 彈珠盤主體 -->
        <div class="flex-1 min-h-0 flex flex-col lg:flex-none lg:w-full lg:max-w-[490px] lg:gap-3">

            <!-- 桌機版頂部核心資訊卡（手機版由上方精簡列取代） -->
            <div class="hidden lg:block bg-[#0e0b18]/95 border border-purple-700/70 rounded-2xl p-3 shadow-xl backdrop-blur">
                <div class="flex items-center justify-between mb-2 gap-2">
                    <div class="flex items-center gap-2 min-w-0">
                        <span class="inline-block w-2.5 h-2.5 shrink-0 rounded-full bg-emerald-400 animate-pulse shadow-[0_0_8px_#34d399]"></span>
                        <h1 class="text-sm font-black tracking-wider bg-gradient-to-r from-amber-300 via-emerald-300 to-sky-300 bg-clip-text text-transparent truncate">
                            五行覺醒：元素之陣
                        </h1>
                    </div>
                    <div class="flex items-center gap-1.5 shrink-0">
                        <span class="px-2 py-0.5 rounded-md text-[10px] font-digital font-bold bg-indigo-950/90 text-cyan-300 border border-cyan-500/40">1/99 輕量</span>
                        <div id="mode-badge" class="px-2.5 py-0.5 rounded-full text-[11px] font-bold tracking-wider bg-purple-950/90 text-emerald-300 border border-emerald-400/50">
                            通常模式
                        </div>
                    </div>
                </div>
                <div class="grid grid-cols-2 gap-2 text-center">
                    <div class="bg-[#151024] rounded-xl py-1.5 px-2 border border-purple-900/70">
                        <div class="text-[10px] text-purple-300/80 font-bold">錢包餘額</div>
                        <div id="ui-wallet" class="font-digital text-lg font-bold text-slate-100">$29,000</div>
                    </div>
                    <div class="bg-[#151024] rounded-xl py-1.5 px-2 border border-purple-900/70">
                        <div class="text-[10px] text-purple-300/80 font-bold">持有鋼珠</div>
                        <div id="ui-balls" class="font-digital text-lg font-bold text-amber-400 led-digit">250</div>
                    </div>
                </div>
            </div>

            <!-- 彈珠盤自動縮放舞台 -->
            <div id="stage-area" class="flex-1 min-h-0 w-full flex items-center justify-center lg:block">
                <div id="cabinet-shell" class="cabinet-shell rounded-[20px] lg:rounded-[26px] p-1.5 lg:p-3 flex items-stretch gap-1.5 lg:gap-2">
                    <div class="led-strip shrink-0"></div>
                    <div class="canvas-wrapper lg:flex-1">
                        <canvas id="pachinko-canvas"></canvas>
                        <div class="glass-glare"></div>
                    </div>
                    <div class="led-strip shrink-0"></div>
                </div>
            </div>
        </div>

        <!-- 右欄：操控台 + 詳細資訊（手機端為左上角側邊抽屜，桌機端直接展開） -->
        <div class="shrink-0 w-full lg:max-w-[340px] flex flex-col lg:gap-3">

            <!-- 主操控台 -->
            <div class="bg-[#110d1e]/95 border border-purple-700/70 rounded-2xl p-2 lg:p-4 shadow-2xl flex flex-col gap-1.5 lg:gap-3">

                <!-- 桌機版左打 / 右打提示橫幅 -->
                <div id="aim-banner" class="hidden lg:flex rounded-xl px-3 py-2 text-xs font-bold items-center justify-between bg-[#1a132e] border border-emerald-400/45 text-emerald-200 transition-colors">
                    <span id="aim-banner-text">🎯 建議：左打（50%）瞄準中央開獎口</span>
                    <span id="prob-tag" class="font-digital text-[11px] px-2 py-0.5 rounded bg-purple-950 text-emerald-300 border border-purple-600/50">1/99</span>
                </div>

                <!-- 換珠與結算列 -->
                <div class="lg:bg-[#161026] lg:p-2.5 lg:rounded-xl lg:border lg:border-amber-500/35 flex flex-col gap-1.5">
                    <div class="hidden lg:flex items-center justify-between text-[11px]">
                        <span class="font-bold text-amber-300">🪙 換珠機</span>
                        <span class="font-digital text-purple-300/90">每珠4元 / 28珠兌換</span>
                    </div>
                    <div class="grid grid-cols-3 gap-1.5">
                        <button id="btn-rent-500" type="button" class="arcade-btn py-1.5 lg:py-2 px-1 rounded-lg text-[11px] font-black bg-gradient-to-b from-amber-600 to-amber-800 text-white border border-amber-300/60">
                            換珠 500元
                        </button>
                        <button id="btn-rent-1000" type="button" class="arcade-btn py-1.5 lg:py-2 px-1 rounded-lg text-[11px] font-black bg-gradient-to-b from-orange-500 to-red-700 text-white border border-amber-300/70">
                            換珠 1000元
                        </button>
                        <button id="btn-cashout" type="button" class="arcade-btn py-1.5 lg:py-2 px-1 rounded-lg text-[11px] font-black bg-gradient-to-b from-emerald-600 to-teal-900 text-emerald-100 border border-emerald-400/60">
                            🏆 結算兌現
                        </button>
                    </div>
                </div>

                <!-- 發射按鈕 + 元素推桿 + 桌機力道手把 -->
                <div class="flex items-center justify-between gap-2 lg:gap-3">
                    <div class="grid grid-cols-3 lg:flex lg:flex-col gap-1.5 lg:gap-2.5 flex-1">
                        <button id="btn-auto" type="button" class="arcade-btn w-full py-2 lg:py-2.5 px-1.5 lg:px-3 rounded-xl font-bold text-[11px] lg:text-sm bg-gradient-to-b from-purple-600 to-purple-900 text-white border border-purple-400/60 flex items-center justify-center gap-1.5">
                            <span id="auto-dot" class="w-2 h-2 lg:w-2.5 lg:h-2.5 rounded-full bg-slate-200 shrink-0"></span>
                            <span id="auto-label" class="truncate">自動發射</span>
                        </button>
                        <button id="btn-manual" type="button" class="arcade-btn w-full py-2 lg:py-2.5 px-1.5 lg:px-3 rounded-xl font-bold text-[11px] lg:text-sm bg-gradient-to-b from-zinc-700 to-zinc-900 text-zinc-100 border border-zinc-500/60 truncate">
                            按住發射
                        </button>
                        <button id="btn-lever" type="button" class="burst-lever w-full py-2 lg:py-2.5 px-1.5 lg:px-3 rounded-xl font-black text-[11px] lg:text-base text-white flex items-center justify-center gap-1">
                            <span>⚡</span><span class="truncate">元素推桿</span>
                        </button>
                    </div>

                    <!-- 桌機版力道轉盤手把 -->
                    <div class="hidden lg:flex flex-col items-center gap-1 shrink-0">
                        <div id="handle-outer" class="handle-outer" title="拖曳旋轉調整發射力道">
                            <div id="handle-dial" class="handle-dial">
                                <div class="handle-pointer"></div>
                                <div class="text-center pointer-events-none">
                                    <div class="text-[9px] text-purple-200 font-bold tracking-widest">發射力道</div>
                                    <div id="power-value" class="font-digital text-xl font-bold text-emerald-400 leading-none">50%</div>
                                </div>
                            </div>
                        </div>
                        <span class="text-[11px] text-purple-300/80 font-medium">拖曳調整力道</span>
                    </div>
                </div>

                <!-- 力道調整 + 左打 / 右打 -->
                <div class="bg-[#161026] px-2 py-1.5 lg:p-3 rounded-xl border border-purple-900/70 flex flex-col gap-1.5 lg:gap-2">
                    <div class="hidden lg:flex items-center justify-between text-xs">
                        <span class="text-purple-300/80 font-bold">發射力道</span>
                        <span id="zone-label" class="font-bold text-emerald-400">左打黃金區（瞄準中央開獎口）</span>
                    </div>
                    <div class="flex items-center gap-1.5 lg:flex-col lg:items-stretch">
                        <button id="preset-left" type="button" class="arcade-btn shrink-0 px-2.5 py-1.5 lg:hidden rounded-lg text-[11px] font-bold bg-gradient-to-b from-purple-700 to-indigo-900 text-purple-100 border border-purple-400/50">
                            ⬅️ 左打
                        </button>
                        <div class="flex-1 flex items-center gap-1.5">
                            <input id="power-slider" type="range" min="25" max="100" value="50" class="w-full accent-emerald-400 cursor-pointer h-2 bg-purple-950 rounded-lg">
                            <span id="m-power-value" class="lg:hidden font-digital text-[11px] font-bold text-emerald-400 w-8 text-right shrink-0">50%</span>
                        </div>
                        <button id="preset-right" type="button" class="arcade-btn shrink-0 px-2.5 py-1.5 lg:hidden rounded-lg text-[11px] font-bold bg-gradient-to-b from-orange-500 to-red-700 text-white border border-amber-300/60">
                            右打 ➡️
                        </button>
                        <div class="hidden lg:grid grid-cols-2 gap-2 mt-1">
                            <button id="preset-left-lg" type="button" class="arcade-btn py-2 px-2 rounded-lg text-xs font-bold bg-gradient-to-b from-purple-700 to-indigo-900 text-purple-100 border border-purple-400/50">
                                ⬅️ 左打（50%）
                            </button>
                            <button id="preset-right-lg" type="button" class="arcade-btn py-2 px-2 rounded-lg text-xs font-bold bg-gradient-to-b from-orange-500 to-red-700 text-white border border-amber-300/60">
                                ➡️ 右打（90%）
                            </button>
                        </div>
                    </div>
                </div>

                <!-- 系統功能按鈕列（已移除倍速與獨立音效鈕） -->
                <div class="grid grid-cols-2 gap-1.5 lg:gap-2">
                    <button id="btn-settings" type="button" class="arcade-btn py-1.5 lg:py-2 px-2 rounded-xl text-xs font-bold bg-gradient-to-b from-purple-700 to-purple-950 text-amber-300 border border-amber-400/60 flex items-center justify-center gap-1">
                        <span>⚙️</span><span>設定</span>
                    </button>
                    <button id="btn-help" type="button" class="arcade-btn py-1.5 lg:py-2 px-2 rounded-xl text-xs font-bold bg-[#1c1530] text-purple-200 border border-purple-700/70 flex items-center justify-center gap-1">
                        <span>📖</span><span>規則說明</span>
                    </button>
                </div>
            </div>

            <!-- 詳細資訊面板（手機端：左上角可收合抽屜；桌機端：固定右側面板） -->
            <aside id="detail-drawer" class="fixed inset-y-0 left-0 z-50 w-[86vw] max-w-[340px] -translate-x-full transition-transform duration-300 bg-[#0d091a] border-r-2 border-purple-600/80 p-3.5 overflow-y-auto custom-scroll shadow-2xl flex flex-col gap-3 lg:static lg:translate-x-0 lg:w-full lg:max-w-none lg:z-auto lg:bg-[#110d1e]/95 lg:border lg:border-purple-700/70 lg:rounded-2xl lg:p-3.5 lg:shadow-xl lg:overflow-visible">

                <!-- 手機抽屜頂部標題與關閉鈕 -->
                <div class="flex lg:hidden items-center justify-between border-b border-purple-800/70 pb-2.5">
                    <div>
                        <h2 class="text-sm font-black bg-gradient-to-r from-amber-300 via-emerald-300 to-sky-300 bg-clip-text text-transparent">五行覺醒：元素之陣</h2>
                        <div class="text-[10px] text-purple-300/80">1/99 輕量・詳細數據與戰績</div>
                    </div>
                    <button id="btn-close-drawer" type="button" class="w-8 h-8 rounded-full bg-purple-950 hover:bg-purple-800 text-purple-200 font-bold flex items-center justify-center">✕</button>
                </div>

                <!-- 收支與轉數數據格 -->
                <div class="grid grid-cols-2 gap-1.5 text-center">
                    <div class="bg-[#151024] rounded-xl py-1.5 px-2 border border-purple-900/70">
                        <div class="text-[10px] text-purple-300/80 font-bold">本局投入</div>
                        <div id="ui-invested" class="font-digital text-sm font-bold text-rose-300">$1,000</div>
                    </div>
                    <div class="bg-[#151024] rounded-xl py-1.5 px-2 border border-purple-900/70">
                        <div class="text-[10px] text-purple-300/80 font-bold">目前帳面損益</div>
                        <div id="ui-profit" class="font-digital text-sm font-bold text-red-400">-$107</div>
                    </div>
                </div>
                <div class="grid grid-cols-3 gap-1.5 text-center">
                    <div class="bg-[#151024] rounded-xl py-1.5 px-1 border border-purple-900/70">
                        <div class="text-[10px] text-purple-300/80 font-bold">現轉 / 總轉</div>
                        <div id="ui-spins" class="font-digital text-sm font-bold text-emerald-400 led-digit">0/0</div>
                    </div>
                    <div class="bg-[#151024] rounded-xl py-1.5 px-1 border border-purple-900/70">
                        <div class="text-[10px] text-purple-300/80 font-bold">每250珠轉數</div>
                        <div id="ui-rot-rate" class="font-digital text-sm font-bold text-cyan-300 led-digit">--.-</div>
                    </div>
                    <div class="bg-[#151024] rounded-xl py-1.5 px-1 border border-purple-900/70">
                        <div class="text-[10px] text-purple-300/80 font-bold">大獎 / 連莊</div>
                        <div id="ui-jackpots" class="font-digital text-sm font-bold text-red-400 led-digit">0 / 0</div>
                    </div>
                </div>

                <!-- 差珠走勢圖 -->
                <div>
                    <div class="flex items-center justify-between mb-1">
                        <span class="text-xs font-bold text-purple-200">📈 差珠走勢圖</span>
                        <span class="text-[11px] text-purple-300/80 font-digital">淨增減：<b id="ui-net-balls" class="text-slate-200">0</b> 珠</span>
                    </div>
                    <div class="h-24 bg-[#090612] rounded-xl border border-purple-900/70 p-1 overflow-hidden">
                        <canvas id="slump-canvas"></canvas>
                    </div>
                </div>

                <!-- 大獎歷史紀錄 -->
                <div>
                    <div class="flex items-center justify-between mb-1">
                        <span class="text-xs font-bold text-purple-200">📊 大獎歷史（開獎轉數）</span>
                        <span class="text-[11px] text-purple-300/80 font-digital">最高持珠：<b id="ui-max-balls" class="text-amber-300">250</b></span>
                    </div>
                    <div id="history-bars" class="h-14 bg-[#090612] rounded-xl border border-purple-900/70 p-2 flex items-end gap-1.5 overflow-hidden">
                        <div class="w-full h-full flex items-center justify-center text-[11px] text-purple-400/70">
                            尚無大獎紀錄 — 左打瞄準開獎口！
                        </div>
                    </div>
                </div>

                <!-- 即時戰報 -->
                <div class="bg-[#090612] rounded-lg px-2.5 py-1.5 border border-purple-900/70 flex items-center gap-2 overflow-hidden">
                    <span class="text-[10px] px-1.5 py-0.5 rounded bg-purple-700 text-white font-black shrink-0">戰報</span>
                    <div id="event-log" class="text-xs text-purple-100 truncate">已投入 $1,000（250珠）開局！按「自動發射」開玩！</div>
                </div>
            </aside>
        </div>
    </main>

    <!-- ⚙️ 設定 Modal（僅音量控制、靜音與自動扣錢補鋼珠） -->
    <div id="settings-modal" class="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm hidden items-center justify-center p-4">
        <div class="bg-[#130e24] border-2 border-purple-500/80 rounded-2xl max-w-sm w-full flex flex-col shadow-2xl text-slate-200 overflow-hidden">
            <div class="p-4 border-b border-purple-800/70 flex items-center justify-between bg-[#181130]">
                <h2 class="text-base sm:text-lg font-black text-amber-300 flex items-center gap-2">⚙️ 設定</h2>
                <button id="close-settings" type="button" class="w-8 h-8 rounded-full bg-purple-950 hover:bg-purple-800 text-purple-200 font-bold flex items-center justify-center">✕</button>
            </div>
            <div class="p-4 space-y-4 text-xs">
                <div class="bg-[#0d0919] p-3.5 rounded-xl border border-purple-800/60 space-y-3">
                    <div class="font-bold text-emerald-400 flex items-center justify-between">
                        <span>🔊 音效與音量</span>
                        <label class="flex items-center gap-1.5 cursor-pointer text-purple-200">
                            <input id="cfg-mute" type="checkbox" class="accent-rose-400 w-4 h-4">
                            <span>靜音</span>
                        </label>
                    </div>
                    <label class="flex flex-col gap-1.5">
                        <div class="flex justify-between">
                            <span class="text-purple-200">音量大小</span>
                            <b id="val-volume" class="font-digital text-emerald-400">100%</b>
                        </div>
                        <input id="cfg-volume" type="range" min="0" max="100" value="100" class="w-full accent-emerald-400 cursor-pointer">
                    </label>
                </div>
                <div class="bg-[#0d0919] p-3.5 rounded-xl border border-purple-800/60">
                    <label class="flex items-center justify-between gap-3 cursor-pointer">
                        <div>
                            <div class="font-bold text-amber-300">🪙 自動扣錢補鋼珠</div>
                            <div class="text-[11px] text-purple-300/80 mt-0.5">鋼珠用完時自動從錢包扣 $500 續打</div>
                        </div>
                        <input id="cfg-auto-rent" type="checkbox" class="accent-emerald-400 w-4 h-4 shrink-0">
                    </label>
                </div>
            </div>
            <div class="p-3.5 border-t border-purple-800/70 bg-[#181130]">
                <button id="btn-apply-settings" type="button" class="arcade-btn w-full py-2.5 rounded-xl font-black text-sm bg-gradient-to-r from-purple-600 to-emerald-600 text-white border border-emerald-400/60">
                    套用設定並繼續遊玩
                </button>
            </div>
        </div>
    </div>

    <!-- 🏆 持珠結算兌現單 Modal -->
    <div id="cashout-modal" class="fixed inset-0 z-50 bg-black/85 backdrop-blur-sm hidden items-center justify-center p-4">
        <div class="bg-[#140e24] border-2 border-amber-400/80 rounded-2xl max-w-sm w-full p-5 shadow-2xl text-slate-100">
            <div class="text-center border-b border-purple-800/70 pb-3 mb-3">
                <div class="text-xs font-bold tracking-widest text-amber-400">元素遊藝場・結算櫃台</div>
                <h2 class="text-xl font-black mt-0.5 text-white">🏆 持珠結算兌現單</h2>
            </div>
            <div class="space-y-2 text-xs sm:text-sm font-digital">
                <div class="flex justify-between"><span class="text-purple-300">結算持珠數</span><b id="co-balls" class="text-amber-300">0 珠</b></div>
                <div class="flex justify-between"><span class="text-purple-300">適用費率</span><b class="text-slate-200">每珠4元 / 28珠兌換</b></div>
                <div class="flex justify-between"><span class="text-purple-300">可兌換金額</span><b id="co-cash" class="text-emerald-400">$0</b></div>
                <div class="flex justify-between"><span class="text-purple-300">本局總投入</span><b id="co-invested" class="text-rose-300">$0</b></div>
                <div class="flex justify-between pt-2 border-t border-purple-800/70 text-base">
                    <span class="font-bold text-white">本局最終損益</span>
                    <b id="co-profit" class="font-black">$0</b>
                </div>
                <div class="flex justify-between text-xs pt-1 text-purple-300/80">
                    <span>實測轉率</span><span id="co-rot-rate">--.- 轉/250珠</span>
                </div>
            </div>
            <div id="co-verdict" class="mt-3 p-2.5 rounded-xl text-center text-xs font-bold bg-purple-950/80 border border-purple-700/70 text-purple-100"></div>
            <div class="grid grid-cols-2 gap-2 mt-4">
                <button id="btn-cashout-cancel" type="button" class="arcade-btn py-2.5 rounded-xl font-bold text-xs bg-zinc-800 text-zinc-200 border border-zinc-600">繼續遊玩</button>
                <button id="btn-cashout-confirm" type="button" class="arcade-btn py-2.5 rounded-xl font-bold text-xs bg-gradient-to-r from-amber-500 to-emerald-600 text-white border border-amber-300/70">確認結算入袋</button>
            </div>
        </div>
    </div>

    <!-- 📖 規則說明 Modal -->
    <div id="help-modal" class="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm hidden items-center justify-center p-3 sm:p-4">
        <div class="bg-[#130e24] border-2 border-purple-500/70 rounded-2xl max-w-lg w-full max-h-[86vh] flex flex-col shadow-2xl text-slate-200 overflow-hidden">
            <div class="p-4 border-b border-purple-800/70 bg-[#181130] flex items-center justify-between">
                <h2 class="text-base sm:text-lg font-black text-emerald-400">📖 五行元素柏青哥・新手秒懂規則</h2>
                <button id="close-help" type="button" class="w-8 h-8 rounded-full bg-purple-950 hover:bg-purple-800 text-purple-200 font-bold flex items-center justify-center">✕</button>
            </div>
            <div class="p-4 overflow-y-auto custom-scroll space-y-3 text-xs sm:text-sm leading-relaxed text-purple-100/90">
                <div class="bg-[#0d0919] p-3 rounded-xl border border-purple-800/60">
                    <div class="font-black text-amber-300 mb-1">一、最基本怎麼玩？（3 步驟上手）</div>
                    <ul class="list-disc pl-4 space-y-1">
                        <li>點擊 <b class="text-white">「自動發射」</b>（或按住空白鍵），鋼珠就會射入盤面。</li>
                        <li>鋼珠掉進正中央綠色 <b class="text-emerald-400">【開獎口】</b> 時，轉輪會轉動抽獎（最多排隊 4 次，顯示於螢幕下方 4 顆光球）。</li>
                        <li>轉出 <b class="text-amber-300">3 個相同的元素數字</b> 即中大獎！</li>
                    </ul>
                </div>
                <div class="bg-[#0d0919] p-3 rounded-xl border border-purple-800/60">
                    <div class="font-black text-cyan-300 mb-1">二、核心技巧：「左打」與「右打」切換時機</div>
                    <ul class="list-disc pl-4 space-y-1">
                        <li><b class="text-emerald-300">平常抽獎（通常模式）→ 按「⬅️ 左打（50%）」</b>：集中瞄準中央【開獎口】。</li>
                        <li><b class="text-orange-300">中大獎、爆發、迴響模式 → 立刻按「➡️ 右打（90%）」</b>：領大獎時右下方金色【大獎口】開啟（每進一球 +15 珠）；爆發／迴響時右側綠色【爆發口】開啟，可高速連抽。</li>
                    </ul>
                </div>
                <div class="bg-[#0d0919] p-3 rounded-xl border border-purple-800/60">
                    <div class="font-black text-emerald-400 mb-1">三、九大元素與三種特殊狀態</div>
                    <ul class="list-disc pl-4 space-y-1">
                        <li><b class="text-amber-300">奇數大獎（1金、3水、5土、7光、9雷）</b>：領完獎直衝 <b class="text-emerald-400">「🔥 元素爆發模式（30轉）」</b>，中獎率暴增至 1/28（7光、9雷固定最高 8 輪大獎）。</li>
                        <li><b class="text-sky-300">偶數大獎（2木、4火、6風、8冰）</b>：有機會觸發「五行昇格試煉」直接進入爆發；若未昇格則進入 <b class="text-cyan-300">「🌀 元素迴響模式（25轉）」</b>，期間再中一次即逆轉進爆發！</li>
                        <li><b class="text-red-400">隱藏事件「1・3・5 五行暴走」</b>：停出「1金－3水－5土」直接覺醒衝進爆發模式！</li>
                    </ul>
                </div>
                <div class="bg-[#0d0919] p-3 rounded-xl border border-purple-800/60">
                    <div class="font-black text-fuchsia-300 mb-1">四、大獎前兆怎麼看？</div>
                    <ul class="list-disc pl-4 space-y-1">
                        <li><b class="text-white">排隊光球期待度</b>：藍 ＜ 綠 ＜ 紅 ＜ 金 ＜ <b class="text-amber-300">七彩極光球（必中！）</b>。</li>
                        <li><b class="text-white">互動推桿</b>：對決災獸時若 <b class="text-amber-300">「⚡ 元素推桿」</b> 閃爍，點按鈕或按 <b class="text-white">Enter</b> 即可發動總攻。</li>
                    </ul>
                </div>
                <div class="bg-[#0d0919] p-3 rounded-xl border border-purple-800/60">
                    <div class="font-black text-rose-300 mb-1">五、資金與存檔規則</div>
                    <ul class="list-disc pl-4 space-y-1">
                        <li>新帳號初始本金為 $30,000（250 珠 + 錢包 $29,000），無免費補金按鈕，資金歸零即結束挑戰；隨時可按 <b class="text-emerald-300">「🏆 結算兌現」</b> 換回現金。</li>
                        <li>可在「⚙️ 設定」調整音效音量或開啟自動扣錢補鋼珠；詳細數據與走勢圖在手機版收於左上角「☰ 詳細資訊」。</li>
                    </ul>
                </div>
            </div>
            <div class="p-3.5 border-t border-purple-800/70 bg-[#181130]">
                <button id="close-help-bottom" type="button" class="arcade-btn w-full py-2.5 rounded-xl font-bold text-sm bg-gradient-to-r from-purple-600 to-emerald-600 text-white border border-emerald-400/50">
                    我懂了，開始遊玩！
                </button>
            </div>
        </div>
    </div>

    <script>
        // ===================== 1. 街機合成音效引擎 =====================
        class ElementSoundEngine {
            constructor() { this.ctx = null; this.enabled = true; this.volume = 1.0; this.lastPinTime = 0; }
            unlock() {
                try {
                    if (!this.ctx) {
                        const AudioCtx = window.AudioContext || window.webkitAudioContext;
                        if (AudioCtx) this.ctx = new AudioCtx();
                    }
                    if (this.ctx && this.ctx.state === 'suspended') this.ctx.resume();
                } catch (e) {}
            }
            playTone(freq, type = 'sine', duration = 0.1, vol = 0.12, slideTo = null, delay = 0) {
                if (!this.enabled || !this.ctx) return;
                const finalVol = vol * this.volume;
                if (finalVol <= 0.0001) return;
                try {
                    const now = this.ctx.currentTime + delay;
                    const osc = this.ctx.createOscillator();
                    const gain = this.ctx.createGain();
                    osc.type = type;
                    osc.frequency.setValueAtTime(freq, now);
                    if (slideTo) osc.frequency.exponentialRampToValueAtTime(Math.max(20, slideTo), now + duration);
                    gain.gain.setValueAtTime(0.0001, now);
                    gain.gain.linearRampToValueAtTime(finalVol, now + 0.008);
                    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
                    osc.connect(gain); gain.connect(this.ctx.destination);
                    osc.start(now); osc.stop(now + duration + 0.03);
                } catch (e) {}
            }
            playLaunch() { this.playTone(155, 'triangle', 0.065, 0.12, 82); this.playTone(540, 'sine', 0.035, 0.05, 860, 0.01); }
            playPinHit(speed) {
                if (!this.enabled || !this.ctx) return;
                const now = performance.now();
                if (now - this.lastPinTime < 26) return;
                this.lastPinTime = now;
                const base = 1950 + Math.random() * 850;
                this.playTone(base, 'sine', 0.04, 0.032 * Math.min(1, speed / 12), base * 0.88);
            }
            playStartPocket(isVStart = false) {
                if (isVStart) { this.playTone(1046.5, 'triangle', 0.07, 0.14); this.playTone(1567.98, 'triangle', 0.12, 0.14, null, 0.05); }
                else { this.playTone(880, 'triangle', 0.08, 0.14); this.playTone(1318.5, 'triangle', 0.15, 0.14, null, 0.06); }
            }
            playSidePocket() { this.playTone(659.25, 'sine', 0.08, 0.12); this.playTone(987.77, 'sine', 0.13, 0.12, null, 0.05); }
            playAttackerHit(i) {
                const f = [523.25, 587.33, 659.25, 783.99, 880, 1046.5][i % 6];
                this.playTone(f, 'sawtooth', 0.08, 0.11); this.playTone(f * 2, 'triangle', 0.12, 0.11, null, 0.025);
            }
            playReelStop(i) { const f = [293.66, 349.23, 440][i % 3]; this.playTone(f, 'square', 0.075, 0.085, f * 0.82); }
            playWarningAlarm() { for (let i = 0; i < 3; i++) { this.playTone(880, 'sawtooth', 0.14, 0.11, 620, i * 0.22); this.playTone(440, 'square', 0.14, 0.06, 310, i * 0.22); } }
            playOmenForecast() { this.playTone(110, 'triangle', 0.22, 0.22, 55, 0); this.playTone(110, 'triangle', 0.22, 0.22, 55, 0.25); this.playTone(440, 'sawtooth', 0.45, 0.12, 440, 0.45); this.playTone(659.25, 'sawtooth', 0.45, 0.10, 659.25, 0.45); }
            playAuroraFlash() { for (let i = 0; i < 3; i++) { const t = i * 0.16; this.playTone(1568, 'sine', 0.07, 0.16, 2637, t); this.playTone(2093, 'triangle', 0.11, 0.14, 3136, t + 0.04); } }
            playBerserkRoar() { this.playTone(190, 'sawtooth', 0.75, 0.18, 72, 0); this.playTone(285, 'sawtooth', 0.70, 0.12, 108, 0.05); this.playTone(95, 'square', 0.65, 0.14, 48, 0.08); }
            playLeverBurst(isWin) { this.playTone(140, 'sawtooth', 0.3, 0.18, 52); this.playTone(580, 'square', 0.2, 0.12, isWin ? 1480 : 280, 0.04); if (isWin) this.playAuroraFlash(); }
            playFeverFanfare() {
                [{ f: 392, d: .12, t: 0 }, { f: 466.16, d: .12, t: .12 }, { f: 523.25, d: .14, t: .24 }, { f: 587.33, d: .14, t: .36 }, { f: 783.99, d: .35, t: .48 }, { f: 932.33, d: .20, t: .78 }, { f: 1046.5, d: .55, t: .96 }]
                .forEach(n => { this.playTone(n.f, 'sawtooth', n.d, 0.11, null, n.t); this.playTone(n.f * 0.5, 'triangle', n.d, 0.12, null, n.t); });
            }
            playRoundClear() { [523.25, 659.25, 783.99, 1046.5].forEach((f, i) => this.playTone(f, 'triangle', 0.14, 0.12, null, i * 0.065)); }
            playCoinInsert() { for (let i = 0; i < 6; i++) this.playTone(1400 + i * 160 + Math.random() * 120, 'sine', 0.045, 0.06, 900, i * 0.032); }
            playCashOut() { this.playTone(987.77, 'sine', 0.08, 0.13, null, 0); this.playTone(1318.5, 'sine', 0.22, 0.14, null, 0.08); }
            playVibrateOmen() { for (let i = 0; i < 6; i++) { this.playTone(62, 'sawtooth', 0.075, 0.16, 48, i * 0.085); this.playTone(124, 'square', 0.06, 0.07, 92, i * 0.085); } }
        }
        const sound = new ElementSoundEngine();

        // ===================== 2. 固定規格與遊戲狀態 =====================
        const hallConfig = {
            ballCost: 4, exchangeRatio: 0.8928, autoRent: false,
            normalDenom: 99, stDenom: 28, stSpins: 30, jitanSpins: 25,
            stEntryPct: 52, berserkPct: 0.4, normalRounds: 4, maxRounds: 8,
            hitsPerRound: 7, attackerReward: 15, startReward: 1, sideReward: 3,
            simpleMode: true, vibrateOmenUp: true
        };

        const LOGICAL_W = 480, LOGICAL_H = 720;
        const ELEMENT_SYMBOLS = [
            { num: 1, name: '金', color: '#facc15', glow: '#eab308', isOdd: true },
            { num: 2, name: '木', color: '#4ade80', glow: '#16a34a', isOdd: false },
            { num: 3, name: '水', color: '#38bdf8', glow: '#0284c7', isOdd: true },
            { num: 4, name: '火', color: '#f87171', glow: '#dc2626', isOdd: false },
            { num: 5, name: '土', color: '#fb923c', glow: '#c2410c', isOdd: true },
            { num: 6, name: '風', color: '#2dd4bf', glow: '#0d9488', isOdd: false },
            { num: 7, name: '光', color: '#fef08a', glow: '#34d399', isOdd: true, isSeven: true },
            { num: 8, name: '冰', color: '#93c5fd', glow: '#2563eb', isOdd: false },
            { num: 9, name: '雷', color: '#d8b4fe', glow: '#9333ea', isOdd: true, isNine: true }
        ];
        const ELEMENT_BOSSES = [
            { name: '赤炎魔像・熔岩核', color: '#fca5a5', core: '#ef4444', type: 'magma', stars: '★★☆' },
            { name: '玄冰晶體・極寒核', color: '#7dd3fc', core: '#38bdf8', type: 'crystal', stars: '★★★' },
            { name: '混沌巨獸・蝕界核', color: '#fdba74', core: '#f97316', type: 'chaos', stars: '★★★★' }
        ];
        const ELEMENT_OMENS = ['五行歸一・星辰共鳴', '決戰・混沌元素領域', '極光破曉・萬象覺醒', '天雷降世・最終試煉'];

        const state = {
            walletMoney: 29000, investedMoney: 1000, totalRentedBalls: 250,
            normalBallsSpent: 0, normalSpins: 0, slumpPoints: [0], slumpCounter: 0,
            balls: 250, maxBalls: 250, spins: 0, spinsSinceLastJackpot: 0,
            jackpots: 0, streak: 0, maxStreak: 0, jackpotHistory: [],
            power: 50, autoFire: false, manualHold: false, fireCooldown: 0, launchSpringAnim: 0,
            machineMode: 'NORMAL', stLeft: 0, jitanLeft: 0, retentions: [],
            slot: {
                phase: 'IDLE', timer: 0, currentTicket: null,
                reels: [{ pos: 6, speed: 0, target: 6, stopped: true, bounce: 0 }, { pos: 6, speed: 0, target: 6, stopped: true, bounce: 0 }, { pos: 6, speed: 0, target: 6, stopped: true, bounce: 0 }],
                leverWaiting: false, leverTriggered: false, vibrateFrames: 0,
                boss: ELEMENT_BOSSES[0], shieldHp: 1.0, omenTitle: '',
                cutInText: '', cutInSub: '', cutInAlpha: 0,
                bannerText: '五行覺醒：元素之陣', bannerSub: '左打瞄準中央開獎口',
                flashAlpha: 0, auroraFlashFrames: 0, crestFlareAnim: 0
            },
            bonus: { round: 0, maxRounds: 4, hitsInRound: 0, hitsPerRound: 7, totalPayout: 0, attackerOpen: 0, vStartOpen: 0, isBurstAward: true, roundTimer: 0 },
            particles: [], floatingTexts: [], time: 0
        };

        // ===================== 3. 物理盤面建構 =====================
        const CENTER_X = 240, ARCH_CY = 246, OUTER_R = 224, INNER_RAIL_R = 198, BALL_R = 7.0;
        const LCD_BOX = { x: 134, y: 204, w: 212, h: 148, r: 16 };
        const steelBalls = [], pins = [], segments = [], spinners = [], pockets = [];

        function distPointToSegment(px, py, seg) {
            const dx = seg.x2 - seg.x1, dy = seg.y2 - seg.y1, lenSq = dx * dx + dy * dy;
            if (lenSq === 0) return Math.hypot(px - seg.x1, py - seg.y1);
            const t = Math.max(0, Math.min(1, ((px - seg.x1) * dx + (py - seg.y1) * dy) / lenSq));
            return Math.hypot(px - (seg.x1 + t * dx), py - (seg.y1 + t * dy));
        }
        function distPointToLCD(px, py) {
            return Math.hypot(px - Math.max(LCD_BOX.x, Math.min(px, LCD_BOX.x + LCD_BOX.w)), py - Math.max(LCD_BOX.y, Math.min(py, LCD_BOX.y + LCD_BOX.h)));
        }

        function buildPlayfield() {
            pins.length = segments.length = spinners.length = pockets.length = 0;
            segments.push({ x1: 42, y1: 642, x2: 42, y2: ARCH_CY, kind: 'rail', restitution: 0.45 });
            segments.push({ x1: 16, y1: 644, x2: 42, y2: 644, kind: 'rail', restitution: 0.25 });
            for (let i = 0; i < 10; i++) {
                const a1 = ((180 + 44 * (i / 10)) * Math.PI) / 180, a2 = ((180 + 44 * ((i + 1) / 10)) * Math.PI) / 180;
                segments.push({ x1: CENTER_X + Math.cos(a1) * INNER_RAIL_R, y1: ARCH_CY + Math.sin(a1) * INNER_RAIL_R, x2: CENTER_X + Math.cos(a2) * INNER_RAIL_R, y2: ARCH_CY + Math.sin(a2) * INNER_RAIL_R, kind: 'rail', restitution: 0.45 });
            }
            segments.push({ x1: 42, y1: 582, x2: 204, y2: 678, kind: 'gutter', restitution: 0.4 });
            segments.push({ x1: 462, y1: 582, x2: 276, y2: 678, kind: 'gutter', restitution: 0.4 });
            segments.push({ x1: 462, y1: ARCH_CY, x2: 462, y2: 584, kind: 'wall', restitution: 0.45 });
            segments.push({ x1: LCD_BOX.x + 2, y1: LCD_BOX.y + 4, x2: CENTER_X, y2: LCD_BOX.y - 32, kind: 'lcd_roof', restitution: 0.62 });
            segments.push({ x1: CENTER_X, y1: LCD_BOX.y - 32, x2: LCD_BOX.x + LCD_BOX.w - 2, y2: LCD_BOX.y + 4, kind: 'lcd_roof', restitution: 0.62 });
            segments.push({ x1: 56, y1: 526, x2: 144, y2: 572, kind: 'guide', restitution: 0.42 });

            spinners.push({ x: 96, y: 428, r: 20, angle: 0, omega: 0.032, color: '#34d399' });
            spinners.push({ x: 384, y: 392, r: 19, angle: 0.5, omega: -0.032, color: '#38bdf8' });

            pockets.push({ id: 'start', x: 240, y: 492, r: 16.5, label: '開獎口', reward: hallConfig.startReward, color: '#34d399', hitFlash: 0 });
            pockets.push({ id: 'left_bonus', x: 88, y: 502, r: 12.5, label: `+${hallConfig.sideReward}`, reward: hallConfig.sideReward, color: '#a855f7', hitFlash: 0 });
            pockets.push({ id: 'v_start', x: 416, y: 468, r: 17.5, label: '爆發口', reward: 2, color: '#34d399', hitFlash: 0 });
            pockets.push({ id: 'attacker', x: 374, y: 566, r: 22, label: '大獎口', reward: hallConfig.attackerReward, color: '#fbbf24', hitFlash: 0 });

            const MIN_CLEARANCE = BALL_R * 2 + 8.5;
            const tryAddPin = (x, y, r = 4.0, style = 'brass') => {
                if (distPointToLCD(x, y) < r + MIN_CLEARANCE) return false;
                for (const s of segments) if (distPointToSegment(x, y, s) < r + MIN_CLEARANCE) return false;
                for (const sp of spinners) if (Math.hypot(x - sp.x, y - sp.y) < r + sp.r + MIN_CLEARANCE) return false;
                if (y <= ARCH_CY && Math.hypot(x - CENTER_X, y - ARCH_CY) > OUTER_R - r - MIN_CLEARANCE) return false;
                if (x < 42 + r + MIN_CLEARANCE || x > 462 - r - MIN_CLEARANCE) return false;
                for (const p of pins) if (Math.hypot(x - p.x, y - p.y) < r + p.r + MIN_CLEARANCE) return false;
                pins.push({ x, y, r, style, glow: 0 });
                return true;
            };

            [[240,68,4.5,'gold'],[196,92],[284,92],[158,120],[240,122,4.2,'gold'],[322,120],[126,152],[196,150],[284,150],[354,152],
             [88,186],[104,224],[78,258],[102,294],[78,330],[102,366],[150,386],[188,404],[156,434],[192,446],[140,474],[180,488],[168,524],[202,540],
             [392,186],[378,228],[418,256],[382,294],[420,330],[330,386],[292,404],[324,434],[288,446],[344,474],[302,488],[312,524],[278,540],
             [240,562,4.3,'gold'],[204,598],[276,598]
            ].forEach(([x, y, r, s]) => tryAddPin(x, y, r, s));

            pins.push({ x: CENTER_X - 18, y: 458, r: 4.3, style: 'jade', glow: 0 });
            pins.push({ x: CENTER_X + 18, y: 458, r: 4.3, style: 'jade', glow: 0 });
        }

        // ===================== 4. 特效、帳本與 6x 物理引擎 =====================
        function spawnParticles(x, y, color, count = 14, speed = 5) {
            for (let i = 0; i < count; i++) {
                const a = Math.random() * Math.PI * 2, spd = (0.35 + Math.random() * 0.85) * speed;
                state.particles.push({ x, y, vx: Math.cos(a) * spd, vy: Math.sin(a) * spd - 1.2, r: 1.8 + Math.random() * 2.8, color, alpha: 1, decay: 0.022 + Math.random() * 0.025 });
            }
        }
        function spawnFloatingText(x, y, text, color = '#34d399', size = 17) {
            state.floatingTexts.push({ x, y, text, color, size, vy: -1.45, alpha: 1, life: 52 });
        }
        function showToast(message, type = 'info') {
            const c = document.getElementById('toast-container');
            if (!c) return;
            const el = document.createElement('div');
            const colors = { info: 'bg-[#171029]/95 border-purple-400/80 text-purple-100', jade: 'bg-[#0e221b]/95 border-emerald-400 text-emerald-100', gold: 'bg-amber-950/95 border-amber-400 text-amber-100', warn: 'bg-red-950/95 border-red-500 text-red-100' };
            el.className = `toast-enter px-3.5 py-1.5 rounded-full border shadow-xl text-xs font-bold backdrop-blur ${colors[type] || colors.info}`;
            el.textContent = message;
            c.appendChild(el);
            setTimeout(() => { el.style.transition = 'opacity 0.28s ease'; el.style.opacity = '0'; setTimeout(() => el.remove(), 300); }, 2300);
        }
        function setEventLog(msg) { const el = document.getElementById('event-log'); if (el) el.textContent = msg; }

        function getFinancialSnapshot() {
            const cashValue = Math.floor(state.balls * hallConfig.ballCost * hallConfig.exchangeRatio);
            const profit = cashValue - state.investedMoney;
            const netBalls = state.balls - state.totalRentedBalls;
            const rotRate = state.normalBallsSpent >= 20 ? (state.normalSpins / state.normalBallsSpent) * 250 : null;
            return { cashValue, profit, netBalls, rotRate };
        }
        function recordSlumpSample(force = false) {
            state.slumpCounter++;
            if (!force && state.slumpCounter < 18) return;
            state.slumpCounter = 0;
            state.slumpPoints.push(state.balls - state.totalRentedBalls);
            if (state.slumpPoints.length > 160) state.slumpPoints.shift();
            drawSlumpGraph();
        }
        function rentBalls(amount, silent = false) {
            sound.unlock();
            if (state.walletMoney < amount) {
                state.autoFire = false; updateAutoButtonUI();
                showToast('💸 錢包餘額不足，無法繼續換珠！', 'warn');
                setEventLog('💸 錢包餘額不足！若仍有剩餘鋼珠可繼續遊玩，或選擇結算兌現。');
                return false;
            }
            const ballsAdded = Math.round(amount / hallConfig.ballCost);
            state.walletMoney -= amount; state.investedMoney += amount; state.totalRentedBalls += ballsAdded;
            addBalls(ballsAdded); sound.playCoinInsert(); recordSlumpSample(true);
            if (!silent) {
                showToast(`🪙 投入 $${amount.toLocaleString()} 換珠（+${ballsAdded} 珠）！`, 'gold');
                setEventLog(`🪙 換珠機投入 $${amount.toLocaleString()}，補入 ${ballsAdded} 珠！`);
            }
            updateHUD(); return true;
        }
        function fireBall() {
            if (state.balls <= 0) {
                if (hallConfig.autoRent && state.walletMoney >= 500) {
                    rentBalls(500, true); setEventLog('🪙 自動換珠啟動：已扣 $500 續打');
                } else {
                    state.autoFire = false; updateAutoButtonUI();
                    showToast(state.walletMoney >= 500 ? '鋼珠用完囉！請按「換珠 500元 / 1000元」繼續遊玩。' : '💸 鋼珠與錢包資金皆已耗盡！', 'warn');
                    return false;
                }
            }
            if (steelBalls.length >= 42) return false;
            for (const b of steelBalls) if (b.x < 44 && b.y > 570) return false;
            state.balls--;
            if (state.machineMode === 'NORMAL') state.normalBallsSpent++;
            state.launchSpringAnim = 1.0;
            const launchVy = -(17.3 + ((state.power - 25) / 75) * 5.6 + (Math.random() - 0.5) * 0.36);
            steelBalls.push({ x: 29, y: 620, vx: 0, vy: launchVy, trail: [], inPlay: false, age: 0, anchorX: 29, anchorY: 620, stuckFrames: 0, ghostFrames: 0 });
            sound.playLaunch(); recordSlumpSample(false); updateHUD(); return true;
        }

        function collideBallWithSegment(ball, seg) {
            const dx = seg.x2 - seg.x1, dy = seg.y2 - seg.y1, lenSq = dx * dx + dy * dy;
            if (lenSq === 0) return;
            const t = Math.max(0, Math.min(1, ((ball.x - seg.x1) * dx + (ball.y - seg.y1) * dy) / lenSq));
            const distX = ball.x - (seg.x1 + t * dx), distY = ball.y - (seg.y1 + t * dy), distSq = distX * distX + distY * distY;
            if (distSq < BALL_R * BALL_R && distSq > 0.0001) {
                const dist = Math.sqrt(distSq), nx = distX / dist, ny = distY / dist;
                ball.x += nx * (BALL_R - dist); ball.y += ny * (BALL_R - dist);
                const vn = ball.vx * nx + ball.vy * ny;
                if (vn < 0) {
                    const rest = seg.restitution ?? 0.48;
                    ball.vx -= (1 + rest) * vn * nx; ball.vy -= (1 + rest) * vn * ny;
                    if (seg.kind === 'lcd_roof' && Math.abs(ball.x - CENTER_X) < 6 && Math.abs(ball.vx) < 0.8) ball.vx += (ball.x >= CENTER_X ? 1 : -1) * 1.4;
                }
            }
        }
        function collideBallWithLCD(ball) {
            const cx = Math.max(LCD_BOX.x, Math.min(ball.x, LCD_BOX.x + LCD_BOX.w)), cy = Math.max(LCD_BOX.y, Math.min(ball.y, LCD_BOX.y + LCD_BOX.h));
            const dx = ball.x - cx, dy = ball.y - cy, distSq = dx * dx + dy * dy;
            if (distSq < BALL_R * BALL_R) {
                const dist = Math.sqrt(distSq) || 0.001, nx = dx / dist, ny = dy / dist;
                ball.x += nx * (BALL_R - dist); ball.y += ny * (BALL_R - dist);
                const vn = ball.vx * nx + ball.vy * ny;
                if (vn < 0) { ball.vx -= 1.48 * vn * nx; ball.vy -= 1.48 * vn * ny; }
            }
        }

        function updatePhysics() {
            const SUBSTEPS = 6, GRAVITY = 0.28 / SUBSTEPS;
            const aOpen = state.bonus.attackerOpen, vOpen = state.bonus.vStartOpen;
            const attackerFlap = aOpen > 0.15 ? { x1: 392, y1: 580, x2: 392 + 64 * aOpen, y2: 566 - 20 * aOpen, restitution: 0.22 } : null;
            const vStartFlap = vOpen > 0.15 ? { x1: 430, y1: 478, x2: 430 + 28 * vOpen, y2: 468 - 10 * vOpen, restitution: 0.22 } : null;

            for (const sp of spinners) { sp.angle += sp.omega; sp.omega += ((sp.x < CENTER_X ? 0.028 : -0.028) - sp.omega) * 0.045; }
            for (const p of pins) if (p.glow > 0) p.glow = Math.max(0, p.glow - 0.08);
            for (const pk of pockets) if (pk.hitFlash > 0) pk.hitFlash = Math.max(0, pk.hitFlash - 0.06);
            for (const b of steelBalls) { const d = b.inPlay ? 0.9965 : 0.9985; b.vx *= d; b.vy *= d; if (b.ghostFrames > 0) b.ghostFrames--; }

            for (let step = 0; step < SUBSTEPS; step++) {
                for (let i = steelBalls.length - 1; i >= 0; i--) {
                    const b = steelBalls[i];
                    b.vy += GRAVITY; b.x += b.vx / SUBSTEPS; b.y += b.vy / SUBSTEPS;
                    if (b.x > 62 || b.y < 145) b.inPlay = true;

                    if (!b.inPlay && b.x < 43 && b.vy > 1.5 && b.y > 320) {
                        addBalls(1);
                        if (state.machineMode === 'NORMAL' && state.normalBallsSpent > 0) state.normalBallsSpent--;
                        spawnFloatingText(48, b.y, '返還 +1', '#a855f7', 12);
                        steelBalls.splice(i, 1); continue;
                    }
                    if (b.y <= ARCH_CY) {
                        const dx = b.x - CENTER_X, dy = b.y - ARCH_CY, dist = Math.sqrt(dx * dx + dy * dy), maxDist = OUTER_R - BALL_R;
                        if (dist > maxDist) {
                            const nx = dx / dist, ny = dy / dist;
                            b.x = CENTER_X + nx * maxDist; b.y = ARCH_CY + ny * maxDist;
                            const vn = b.vx * nx + b.vy * ny;
                            if (vn > 0) { const bn = b.inPlay ? 0.42 : 0.06; b.vx -= (1 + bn) * vn * nx; b.vy -= (1 + bn) * vn * ny; }
                        }
                    } else {
                        if (b.x < 16 + BALL_R) { b.x = 16 + BALL_R; if (b.vx < 0) b.vx *= -0.45; }
                        if (b.x > 462 - BALL_R) { b.x = 462 - BALL_R; if (b.vx > 0) b.vx *= -0.45; }
                    }

                    for (const seg of segments) collideBallWithSegment(b, seg);
                    if (attackerFlap) collideBallWithSegment(b, attackerFlap);
                    if (vStartFlap) collideBallWithSegment(b, vStartFlap);
                    collideBallWithLCD(b);

                    if (b.ghostFrames <= 0) {
                        for (const p of pins) {
                            const dx = b.x - p.x, dy = b.y - p.y, minD = BALL_R + p.r, dSq = dx * dx + dy * dy;
                            if (dSq < minD * minD && dSq > 0.0001) {
                                const d = Math.sqrt(dSq), nx = dx / d, ny = dy / d;
                                b.x += nx * (minD - d); b.y += ny * (minD - d);
                                const vn = b.vx * nx + b.vy * ny;
                                if (vn < 0) {
                                    const hb = Math.abs(nx) < 0.08 ? (Math.random() > 0.5 ? 0.65 : -0.65) : 0;
                                    b.vx = b.vx - 1.58 * vn * nx + (Math.random() - 0.5) * 0.24 + hb;
                                    b.vy = b.vy - 1.58 * vn * ny;
                                    p.glow = 1.0; if (Math.abs(vn) > 1.3) sound.playPinHit(Math.abs(vn));
                                }
                            }
                        }
                        for (const sp of spinners) {
                            const dx = b.x - sp.x, dy = b.y - sp.y, hitR = sp.r + BALL_R, dSq = dx * dx + dy * dy;
                            if (dSq < hitR * hitR && dSq > 0.001) {
                                const d = Math.sqrt(dSq), nx = dx / d, ny = dy / d;
                                b.x += nx * (hitR - d) * 0.65; b.y += ny * (hitR - d) * 0.65;
                                const push = sp.omega * 20;
                                b.vx = b.vx * 0.65 + nx * 2.1 - ny * push; b.vy = b.vy * 0.65 + ny * 2.1 + nx * push;
                                sp.omega = Math.max(-0.30, Math.min(0.30, sp.omega + (dx > 0 ? -0.10 : 0.10)));
                                sound.playPinHit(5.5);
                            }
                        }
                        for (let j = i - 1; j >= 0; j--) {
                            const o = steelBalls[j];
                            if (o.ghostFrames > 0) continue;
                            const dx = b.x - o.x, dy = b.y - o.y, minD = BALL_R * 2, dSq = dx * dx + dy * dy;
                            if (dSq < minD * minD && dSq > 0.0001) {
                                const d = Math.sqrt(dSq), nx = dx / d, ny = dy / d, ov = (minD - d) * 0.5;
                                b.x += nx * ov; b.y += ny * ov; o.x -= nx * ov; o.y -= ny * ov;
                                const vn = (b.vx - o.vx) * nx + (b.vy - o.vy) * ny;
                                if (vn < 0) { const imp = -0.8 * vn; b.vx += imp * nx; b.vy += imp * ny; o.vx -= imp * nx; o.vy -= imp * ny; }
                            }
                        }
                    }

                    let consumed = false;
                    for (const pk of pockets) {
                        if (pk.id === 'attacker' && state.bonus.attackerOpen < 0.35) continue;
                        if (pk.id === 'v_start' && state.bonus.vStartOpen < 0.35) continue;
                        const capR = pk.id === 'attacker' ? pk.r + 7 : (pk.id === 'v_start' ? pk.r + 5 : pk.r);
                        if ((b.x - pk.x) ** 2 + (b.y - pk.y) ** 2 < capR * capR) {
                            handlePocketHit(pk); steelBalls.splice(i, 1); consumed = true; break;
                        }
                    }
                    if (!consumed && b.y > LOGICAL_H + 16) steelBalls.splice(i, 1);
                }
            }

            for (let i = steelBalls.length - 1; i >= 0; i--) {
                const b = steelBalls[i];
                b.age++; b.trail.push({ x: b.x, y: b.y }); if (b.trail.length > 5) b.trail.shift();
                if (Math.hypot(b.x - b.anchorX, b.y - b.anchorY) > 15) {
                    b.anchorX = b.x; b.anchorY = b.y; b.stuckFrames = 0;
                } else {
                    b.stuckFrames++;
                    if (b.stuckFrames === 38) { b.vx += (b.x < CENTER_X ? 1 : -1) * 2.2; b.vy += 1.6; }
                    else if (b.stuckFrames >= 75) { b.ghostFrames = 14; b.vx = b.x < CENTER_X ? 1.5 : -1.5; b.vy = 2.8; b.stuckFrames = 0; b.anchorX = b.x; b.anchorY = b.y; }
                }
                if (b.age > 720) steelBalls.splice(i, 1);
            }
        }

        // ===================== 5. 獎勵與演出狀態機 =====================
        function addBalls(amount) { state.balls += amount; if (state.balls > state.maxBalls) state.maxBalls = state.balls; updateHUD(); }

        function handlePocketHit(pk) {
            pk.hitFlash = 1.0;
            if (pk.id === 'start') {
                addBalls(hallConfig.startReward);
                if (state.machineMode === 'NORMAL') state.normalBallsSpent = Math.max(0, state.normalBallsSpent - hallConfig.startReward);
                sound.playStartPocket(false); spawnParticles(pk.x, pk.y, '#34d399', 15, 5.5);
                spawnFloatingText(pk.x, pk.y - 12, `+${hallConfig.startReward} 開獎`, '#34d399', 15);
                enqueueSpinTicket(false);
            } else if (pk.id === 'v_start') {
                addBalls(pk.reward); sound.playStartPocket(true); spawnParticles(pk.x, pk.y, '#34d399', 18, 6);
                spawnFloatingText(pk.x, pk.y - 12, `+${pk.reward} 爆發!`, '#fde047', 16);
                enqueueSpinTicket(true);
            } else if (pk.id === 'left_bonus') {
                addBalls(hallConfig.sideReward);
                if (state.machineMode === 'NORMAL') state.normalBallsSpent = Math.max(0, state.normalBallsSpent - hallConfig.sideReward);
                sound.playSidePocket(); spawnParticles(pk.x, pk.y, '#a855f7', 14, 5);
                spawnFloatingText(pk.x, pk.y - 10, `+${hallConfig.sideReward} 珠`, '#d8b4fe', 16);
            } else if (pk.id === 'attacker') {
                const rew = hallConfig.attackerReward;
                addBalls(rew); state.bonus.totalPayout += rew; state.bonus.hitsInRound++;
                sound.playAttackerHit(state.bonus.hitsInRound); spawnParticles(pk.x, pk.y, '#fbbf24', 24, 7.5);
                spawnFloatingText(pk.x, pk.y - 16, `+${rew} 大獎!`, '#fde047', 19); recordSlumpSample(true);
                if (state.bonus.hitsInRound >= state.bonus.hitsPerRound) advanceBonusRound();
            }
        }

        function enqueueSpinTicket(fromVStart) {
            if (state.retentions.length >= 4) { addBalls(1); spawnFloatingText(fromVStart ? 405 : 240, 450, '佇列已滿', '#c084fc', 12); return; }
            const isST = state.machineMode === 'BURST_ST', isJitan = state.machineMode === 'ECHO_TIME', isRight = isST || isJitan;
            const isWin = Math.random() < (isST ? (1 / hallConfig.stDenom) : (1 / hallConfig.normalDenom));
            const isBerserk = (!isRight && !isWin && Math.random() < (hallConfig.berserkPct / 100));

            let targetSym, isReach, orbColor, hasOmenForecast = false, hasAuroraFlash = false, hasPromotion = false, hasVibrateOmen = false;
            if (isBerserk) {
                targetSym = 0; isReach = false; orbColor = Math.random() < 0.55 ? 'red' : 'green'; hasVibrateOmen = Math.random() < 0.5;
            } else if (isWin) {
                const willEnterST = isRight || (Math.random() < hallConfig.stEntryPct / 100);
                if (willEnterST) {
                    if (!isRight && Math.random() < 0.28) { targetSym = [1, 3, 5, 7][Math.floor(Math.random() * 4)]; hasPromotion = true; }
                    else { const r = Math.random(); targetSym = r < 0.36 ? 6 : (r < 0.54 ? 8 : [0, 2, 4][Math.floor(Math.random() * 3)]); }
                } else targetSym = [1, 3, 5, 7][Math.floor(Math.random() * 4)];
                isReach = true;
                const cr = Math.random();
                orbColor = cr < 0.18 ? 'rainbow' : (cr < 0.48 ? 'gold' : (cr < 0.80 ? 'red' : 'green'));
                hasOmenForecast = Math.random() < 0.34;
                hasAuroraFlash = (orbColor === 'rainbow' || Math.random() < 0.38);
                hasVibrateOmen = Math.random() < 0.68;
            } else {
                targetSym = Math.floor(Math.random() * 9);
                isReach = Math.random() < (isRight ? 0.09 : 0.065);
                const cr = Math.random();
                orbColor = (isReach && cr < 0.04) ? 'gold' : ((isReach && cr < 0.15) ? 'red' : (cr < 0.55 ? 'green' : 'blue'));
                hasOmenForecast = isReach && Math.random() < 0.03;
                hasVibrateOmen = isReach && Math.random() < 0.04;
            }
            state.retentions.push({ color: orbColor, isWin, isBerserk, targetSym, isReach, hasOmenForecast, hasAuroraFlash, hasPromotion, hasVibrateOmen, isFastMode: isRight });
            if (orbColor === 'rainbow') { showToast('🌈 七彩極光球出現！！必中大獎確定！！', 'gold'); setEventLog('🌈 七彩極光球降臨，必中大獎！'); }
            else if (orbColor === 'gold') setEventLog('✨ 黃金聖光球出現！大獎期待度極高！');
            else if (orbColor === 'red') setEventLog('🔥 烈焰紅光球出現！元素能量急速升高！');
        }

        function startNextSpin() {
            if (!state.retentions.length) return;
            const ticket = state.retentions.shift();
            state.spins++; state.spinsSinceLastJackpot++;
            if (state.machineMode === 'NORMAL') state.normalSpins++;
            else if (state.machineMode === 'BURST_ST') state.stLeft--;
            else if (state.machineMode === 'ECHO_TIME') state.jitanLeft--;

            const slot = state.slot;
            slot.currentTicket = ticket; slot.phase = 'SPINNING'; slot.timer = 0;
            slot.leverWaiting = slot.leverTriggered = false; slot.vibrateFrames = 0;
            slot.cutInText = slot.cutInSub = ''; slot.cutInAlpha = 0; slot.shieldHp = 1.0;
            slot.boss = ELEMENT_BOSSES[Math.floor(Math.random() * ELEMENT_BOSSES.length)];

            if (ticket.hasVibrateOmen) {
                slot.vibrateFrames = 42; sound.playVibrateOmen();
                showToast('📳 推桿劇烈震動！！超高機率大獎預兆！！', 'gold');
                setEventLog('📳 元素脈動劇震！大獎期待度極高！！'); updateCabinetClasses();
            }

            let targets;
            if (ticket.isBerserk) targets = [0, 2, 4];
            else {
                const l = ticket.targetSym, r = ticket.isReach ? l : (l + 1 + Math.floor(Math.random() * 7)) % 9;
                let m = ticket.isWin ? l : (ticket.isReach ? (l + (Math.random() > 0.5 ? 1 : 8)) % 9 : (l + 2 + Math.floor(Math.random() * 6)) % 9);
                if (!ticket.isWin && !ticket.isReach && l === 0 && m === 2 && r === 4) m = 3;
                targets = [l, m, r];
            }
            const fastMult = ticket.isFastMode ? 1.75 : 1.15;
            for (let i = 0; i < 3; i++) { slot.reels[i].stopped = false; slot.reels[i].speed = (0.46 + i * 0.05) * fastMult; slot.reels[i].target = targets[i]; slot.reels[i].bounce = 0; }

            if (state.machineMode === 'BURST_ST') { slot.bannerText = `元素爆發模式 剩餘 ${Math.max(1, state.stLeft + 1)} 轉`; slot.bannerSub = '➡️ 高速連莊中！持續右打瞄準爆發口！'; }
            else if (state.machineMode === 'ECHO_TIME') { slot.bannerText = `元素迴響模式 剩餘 ${Math.max(1, state.jitanLeft + 1)} 轉`; slot.bannerSub = '➡️ 持續右打，再中一次即逆轉進入爆發！'; }
            else {
                slot.bannerText = `元素能量匯聚中...（第 ${state.spinsSinceLastJackpot} 轉）`;
                slot.bannerSub = ticket.color === 'rainbow' ? '🌈 七彩極光降臨・必中大獎！！' : (ticket.color === 'gold' ? '✨ 黃金聖光球・超高期待度！' : '左打瞄準中央開獎口');
            }
            updateHUD();
        }

        function triggerElementLever() {
            sound.unlock();
            const slot = state.slot;
            if (slot.phase === 'REACH_LEVER' && slot.leverWaiting && !slot.leverTriggered) {
                slot.leverTriggered = true; slot.leverWaiting = false;
                const isWin = slot.currentTicket.isWin;
                sound.playLeverBurst(isWin); slot.flashAlpha = 1.0; slot.crestFlareAnim = 1.0;
                const shell = document.getElementById('cabinet-shell');
                shell.classList.add('shake-active'); setTimeout(() => shell.classList.remove('shake-active'), 550);
                if (isWin) {
                    slot.shieldHp = 0; slot.auroraFlashFrames = 55;
                    slot.cutInText = slot.currentTicket.targetSym === 6 ? '⚡ 極光覺醒・777大獎確定 ⚡' : '💥 元素護盾粉碎！災獸封印完成！ 💥';
                    slot.cutInSub = '元素極光閃耀！！';
                    spawnParticles(240, 275, '#34d399', 42, 8.5); spawnParticles(240, 275, '#fbbf24', 36, 8); spawnParticles(240, 275, '#38bdf8', 26, 7);
                } else {
                    slot.shieldHp = 0.25; slot.cutInText = '⚡ 五行聚能砲發射！ ⚡'; slot.cutInSub = '災獸護盾抵抗中...';
                    spawnParticles(240, 275, '#38bdf8', 24, 6);
                }
                slot.cutInAlpha = 1.0; slot.timer = 46; updateCabinetClasses();
            } else if (slot.phase === 'PROMOTION' && slot.leverWaiting && !slot.leverTriggered) {
                slot.leverTriggered = true; slot.leverWaiting = false;
                sound.playLeverBurst(true); slot.flashAlpha = 1.0; slot.crestFlareAnim = 1.0; slot.timer = 55; updateCabinetClasses();
            } else {
                sound.playTone(460, 'triangle', 0.05, 0.06, 620); spawnParticles(240, 345, '#34d399', 8, 3.5);
            }
        }

        function enterBerserkMode() {
            state.jackpots++; state.streak++; if (state.streak > state.maxStreak) state.maxStreak = state.streak;
            state.machineMode = 'BURST_ST'; state.stLeft = hallConfig.stSpins; state.jitanLeft = 0;
            const slot = state.slot;
            slot.phase = 'BERSERK_TRIG'; slot.timer = 0; slot.crestFlareAnim = 1.0; slot.flashAlpha = 1.0;
            slot.bannerText = '⚠ 1・3・5 五行暴走突入 ⚠'; slot.bannerSub = `金水土共鳴！直衝元素爆發（${hallConfig.stSpins}轉）請右打！`;
            sound.playBerserkRoar();
            const shell = document.getElementById('cabinet-shell');
            shell.classList.add('shake-active'); setTimeout(() => shell.classList.remove('shake-active'), 950);
            spawnParticles(240, 270, '#34d399', 50, 9); spawnParticles(240, 270, '#fbbf24', 45, 8);
            state.jackpotHistory.push({ spins: state.spinsSinceLastJackpot, sym: '暴', isBurst: true });
            if (state.jackpotHistory.length > 10) state.jackpotHistory.shift();
            state.spinsSinceLastJackpot = 0;
            showToast(`⚠ 1-3-5 五行暴走！！直衝元素爆發（${hallConfig.stSpins}轉）請右打！`, 'jade');
            setEventLog('⚠ 金水土共鳴暴走！請切換右打（90%）！');
            updateCabinetClasses(); updateHUD(); renderHistoryBars();
        }

        function enterBigBonus(symIdx, upgradedToBurst = false) {
            const sym = ELEMENT_SYMBOLS[symIdx];
            const wasRight = (state.machineMode === 'BURST_ST' || state.machineMode === 'ECHO_TIME');
            const isBurst = upgradedToBurst || sym.isOdd || wasRight;
            const isMax = wasRight || upgradedToBurst || sym.isSeven || sym.isNine;
            const rounds = isMax ? hallConfig.maxRounds : hallConfig.normalRounds;

            state.jackpots++; state.streak++; if (state.streak > state.maxStreak) state.maxStreak = state.streak;
            state.machineMode = 'BONUS'; state.jitanLeft = 0;
            Object.assign(state.bonus, { round: 1, maxRounds: rounds, hitsInRound: 0, hitsPerRound: hallConfig.hitsPerRound, totalPayout: 0, isBurstAward: isBurst, roundTimer: 0 });
            const est = rounds * hallConfig.hitsPerRound * hallConfig.attackerReward;
            state.slot.phase = 'BONUS_INTRO'; state.slot.timer = 0; state.slot.crestFlareAnim = 1.0;
            state.slot.bannerText = isMax ? `🌟 ${rounds}輪 超級元素大獎（約${est}珠）🌟` : (isBurst ? `⚡ ${rounds}輪 元素爆發大獎 ⚡` : `🎆 ${rounds}輪 一般元素大獎 🎆`);
            state.slot.bannerSub = '➡️ 立即切換【右打（90%）】瞄準大獎口！';
            sound.playFeverFanfare();
            spawnParticles(240, 260, '#34d399', 50, 9); spawnParticles(240, 260, '#fbbf24', 45, 8.5); spawnParticles(240, 260, '#38bdf8', 35, 8);
            state.jackpotHistory.push({ spins: state.spinsSinceLastJackpot, sym: sym.num, isBurst });
            if (state.jackpotHistory.length > 10) state.jackpotHistory.shift();
            state.spinsSinceLastJackpot = 0;
            showToast(`⚡ ${rounds}輪大獎【${sym.num}${sym.num}${sym.num}・${sym.name}】！請【右打（90%）】領珠！`, 'gold');
            setEventLog(`⚡ ${rounds}輪大獎！${isBurst ? `領完進元素爆發（${hallConfig.stSpins}轉）！` : `領完進元素迴響（${hallConfig.jitanSpins}轉）！`}`);
            updateCabinetClasses(); updateHUD(); renderHistoryBars();
        }

        function advanceBonusRound() {
            sound.playRoundClear(); spawnParticles(374, 566, '#fbbf24', 32, 7.5); recordSlumpSample(true);
            if (state.bonus.round < state.bonus.maxRounds) {
                state.bonus.round++; state.bonus.hitsInRound = 0; state.bonus.roundTimer = 0;
                state.slot.bannerText = `大獎領珠 第 ${state.bonus.round} / ${state.bonus.maxRounds} 輪`;
                state.slot.bannerSub = `累計獲得 +${state.bonus.totalPayout} 珠！持續右打！`;
            } else {
                state.slot.phase = 'BONUS_END'; state.slot.timer = 0;
                state.slot.bannerText = `本輪總計獲得 +${state.bonus.totalPayout} 珠！！`;
                state.slot.bannerSub = state.bonus.isBurstAward ? `🔥 進入元素爆發（${hallConfig.stSpins}轉）持續右打！` : `🌀 進入元素迴響（${hallConfig.jitanSpins}轉）持續右打！`;
                showToast(`🏆 大獎領珠完畢！總計獲得 +${state.bonus.totalPayout} 珠！`, 'gold');
            }
        }

        function updateSlotMachine() {
            const slot = state.slot;
            slot.timer++;
            if (slot.flashAlpha > 0) slot.flashAlpha = Math.max(0, slot.flashAlpha - 0.04);
            if (slot.cutInAlpha > 0) slot.cutInAlpha = Math.max(0, slot.cutInAlpha - 0.018);
            if (slot.auroraFlashFrames > 0) slot.auroraFlashFrames--;
            if (slot.crestFlareAnim > 0) slot.crestFlareAnim = Math.max(0, slot.crestFlareAnim - 0.015);
            if (slot.vibrateFrames > 0 && --slot.vibrateFrames === 0) updateCabinetClasses();

            state.bonus.attackerOpen += (((slot.phase === 'BONUS_PLAY') ? 1 : 0) - state.bonus.attackerOpen) * 0.16;
            state.bonus.vStartOpen += (((state.machineMode === 'BURST_ST' || state.machineMode === 'ECHO_TIME') ? 1 : 0) - state.bonus.vStartOpen) * 0.16;

            for (const r of slot.reels) { if (!r.stopped) r.pos = (r.pos + r.speed) % 9; else if (r.bounce > 0) r.bounce = Math.max(0, r.bounce - 0.12); }
            const ticket = slot.currentTicket;

            switch (slot.phase) {
                case 'IDLE': if (state.retentions.length > 0) startNextSpin(); break;
                case 'SPINNING': {
                    const fast = ticket.isFastMode;
                    if (slot.timer === (fast ? 14 : 26)) stopReel(0);
                    if (slot.timer === (fast ? 26 : 48)) {
                        stopReel(2);
                        if (ticket.isReach) {
                            slot.reels[1].speed = 0.22;
                            if (ticket.hasOmenForecast) {
                                slot.phase = 'OMEN_FORECAST'; slot.timer = 0;
                                slot.omenTitle = ELEMENT_OMENS[Math.floor(Math.random() * ELEMENT_OMENS.length)];
                                slot.bannerText = '🌟 天象預言 降臨！！ 🌟'; slot.bannerSub = '超高期待度！五行大獎近在咫尺！';
                                sound.playOmenForecast(); setEventLog(`🌟 天象預言「${slot.omenTitle}」降臨！！`);
                            } else startBossBattle();
                            updateCabinetClasses();
                        }
                    }
                    if (slot.timer === (fast ? 36 : 66) && !ticket.isReach) { stopReel(1); ticket.isBerserk ? enterBerserkMode() : finishNormalMiss(); }
                    break;
                }
                case 'BERSERK_TRIG':
                    if (slot.timer >= 120) { slot.phase = 'IDLE'; slot.timer = 0; slot.bannerText = `🔥 元素爆發模式 剩餘 ${state.stLeft} 轉`; slot.bannerSub = '➡️ 請切換【右打（90%）】瞄準爆發口！'; updateCabinetClasses(); updateHUD(); }
                    break;
                case 'OMEN_FORECAST': if (slot.timer >= 88) startBossBattle(); break;
                case 'REACH_BATTLE':
                    slot.shieldHp = Math.max(0.45, 1.0 - slot.timer * 0.008);
                    if (slot.timer === 28 && ticket.hasAuroraFlash) { slot.auroraFlashFrames = 45; slot.crestFlareAnim = 1.0; sound.playAuroraFlash(); showToast('⚡ 元素極光閃耀！大獎確定！！', 'jade'); }
                    if (slot.timer >= 56) {
                        slot.phase = 'REACH_LEVER'; slot.timer = 0; slot.leverWaiting = true; slot.reels[1].speed = 0.12;
                        slot.bannerText = '⚡ 拉下元素推桿！發動總攻！ ⚡'; slot.bannerSub = '點擊「元素推桿」或按 Enter 擊破護盾！'; updateCabinetClasses();
                    }
                    break;
                case 'REACH_LEVER':
                    if (slot.timer >= 128 || (slot.leverTriggered && slot.timer >= 58)) {
                        slot.leverWaiting = false; stopReel(1); updateCabinetClasses();
                        if (ticket.isWin) {
                            if (ticket.hasPromotion && !ELEMENT_SYMBOLS[ticket.targetSym].isOdd) {
                                slot.phase = 'PROMOTION'; slot.timer = 0; slot.leverWaiting = true;
                                slot.bannerText = '⚡ 五行昇格試煉！升級機會！ ⚡'; slot.bannerSub = '拉下元素推桿，直衝元素爆發模式！';
                                sound.playWarningAlarm(); updateCabinetClasses();
                            } else enterBigBonus(ticket.targetSym, false);
                        } else {
                            slot.phase = 'REVEAL'; slot.timer = 0; slot.bannerText = '災獸脫逃... 只差一點！';
                            slot.bannerSub = state.machineMode === 'BURST_ST' ? '➡️ 繼續右打！下一轉逆轉！' : '再次瞄準中央開獎口！';
                            setEventLog('💨 元素護盾差一點就擊破了，繼續匯聚能量！');
                        }
                    }
                    break;
                case 'PROMOTION':
                    if (slot.timer >= 95 || (slot.leverTriggered && slot.timer >= 62)) {
                        slot.leverWaiting = false; slot.reels.forEach(r => { r.pos = 6; r.target = 6; r.bounce = 1; });
                        showToast('🔥 五行覺醒昇格！！777 元素爆發確定！！', 'jade'); enterBigBonus(6, true);
                    }
                    break;
                case 'REVEAL': if (slot.timer >= 38) finishNormalMiss(); break;
                case 'BONUS_INTRO':
                    if (slot.timer >= 100) {
                        slot.phase = 'BONUS_PLAY'; slot.timer = 0; state.bonus.roundTimer = 0;
                        slot.bannerText = `大獎領珠 第 1 / ${state.bonus.maxRounds} 輪`; slot.bannerSub = `➡️ 大獎口全開！右打（90%）+${hallConfig.attackerReward}珠！`;
                    }
                    break;
                case 'BONUS_PLAY': if (++state.bonus.roundTimer > 840) advanceBonusRound(); break;
                case 'BONUS_END':
                    if (slot.timer >= 115) {
                        if (state.bonus.isBurstAward) {
                            state.machineMode = 'BURST_ST'; state.stLeft = hallConfig.stSpins;
                            slot.bannerText = `🔥 元素爆發模式 剩餘 ${state.stLeft} 轉`; slot.bannerSub = '➡️ 持續【右打（90%）】瞄準右側爆發口！';
                            showToast(`🔥 進入元素爆發模式（${hallConfig.stSpins}轉）！保持右打！`, 'jade');
                        } else {
                            state.machineMode = 'ECHO_TIME'; state.jitanLeft = hallConfig.jitanSpins;
                            slot.bannerText = `🌀 元素迴響模式 剩餘 ${state.jitanLeft} 轉`; slot.bannerSub = '➡️ 持續【右打（90%）】拼逆轉再中獎！';
                            showToast(`🌀 進入元素迴響模式（${hallConfig.jitanSpins}轉）！保持右打！`, 'info');
                        }
                        slot.phase = 'IDLE'; slot.timer = 0; updateCabinetClasses(); updateHUD();
                    }
                    break;
            }
        }

        function startBossBattle() {
            const slot = state.slot; slot.phase = 'REACH_BATTLE'; slot.timer = 0; slot.crestFlareAnim = 0.7;
            slot.bannerText = `⚠ 試煉警報：${slot.boss.name} ⚠`; slot.bannerSub = `期待度 ${slot.boss.stars}・擊破元素護盾！`;
            sound.playWarningAlarm(); setEventLog(`⚠ 災獸來襲！${slot.boss.name} 展開護盾！`);
        }
        function stopReel(i) { const r = state.slot.reels[i]; r.stopped = true; r.pos = r.target; r.speed = 0; r.bounce = 1; sound.playReelStop(i); }
        function finishNormalMiss() {
            const slot = state.slot;
            if (state.machineMode === 'BURST_ST' && state.stLeft <= 0) {
                state.machineMode = 'NORMAL'; state.streak = 0; showToast('元素爆發模式結束，請切回左打 50%。', 'info');
            } else if (state.machineMode === 'ECHO_TIME' && state.jitanLeft <= 0) {
                state.machineMode = 'NORMAL'; state.streak = 0; showToast('元素迴響模式結束，請切回左打 50%。', 'info');
            }
            slot.phase = 'IDLE'; slot.timer = 0;
            if (state.machineMode === 'BURST_ST') { slot.bannerText = `🔥 元素爆發模式 剩餘 ${state.stLeft} 轉`; slot.bannerSub = '➡️ 持續右打瞄準爆發口！'; }
            else if (state.machineMode === 'ECHO_TIME') { slot.bannerText = `🌀 元素迴響模式 剩餘 ${state.jitanLeft} 轉`; slot.bannerSub = '➡️ 持續右打拼逆轉！'; }
            else { slot.bannerText = '五行覺醒：元素之陣'; slot.bannerSub = '左打瞄準中央開獎口'; }
            updateCabinetClasses(); updateHUD();
        }

        // ===================== 6. Canvas 渲染引擎 =====================
        const canvas = document.getElementById('pachinko-canvas');
        const ctx = canvas.getContext('2d');
        const hexGridPath = (() => {
            if (typeof Path2D === 'undefined') return null;
            const path = new Path2D(), hexR = 26, hexH = Math.sqrt(3) * hexR;
            for (let r = 0; r < 16; r++) for (let c = 0; c < 12; c++) {
                const hx = c * hexR * 1.5 + 15, hy = r * hexH + (c % 2 ? hexH / 2 : 0) + 10;
                for (let i = 0; i < 6; i++) { const a = (i * Math.PI * 2) / 6; i === 0 ? path.moveTo(hx + Math.cos(a) * 24, hy + Math.sin(a) * 24) : path.lineTo(hx + Math.cos(a) * 24, hy + Math.sin(a) * 24); }
                path.closePath();
            }
            return path;
        })();

        function fitMobileCabinet() {
            const wrapper = canvas.parentElement, stage = document.getElementById('stage-area');
            if (!wrapper || !stage) return;
            if (window.innerWidth < 1024) {
                const availW = Math.max(180, stage.clientWidth - 32);
                const availH = Math.max(220, stage.clientHeight - 14);
                const scale = Math.min(availW / LOGICAL_W, availH / LOGICAL_H);
                wrapper.style.width = `${Math.floor(LOGICAL_W * scale)}px`;
                wrapper.style.height = `${Math.floor(LOGICAL_H * scale)}px`;
            } else {
                wrapper.style.width = ''; wrapper.style.height = '';
            }
            resizeCanvas();
        }
        function resizeCanvas() {
            const rect = canvas.parentElement.getBoundingClientRect();
            if (rect.width < 10 || rect.height < 10) return;
            const dpr = Math.min(window.devicePixelRatio || 1, 2);
            const tw = Math.round(rect.width * dpr), th = Math.round(rect.height * dpr);
            if (canvas.width !== tw || canvas.height !== th) { canvas.width = tw; canvas.height = th; }
        }
        function roundRectPath(c, x, y, w, h, r) {
            c.beginPath(); c.moveTo(x + r, y); c.lineTo(x + w - r, y); c.quadraticCurveTo(x + w, y, x + w, y + r);
            c.lineTo(x + w, y + h - r); c.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
            c.lineTo(x + r, y + h); c.quadraticCurveTo(x, y + h, x, y + h - r);
            c.lineTo(x, y + r); c.quadraticCurveTo(x, y, x + r, y); c.closePath();
        }
        function drawPolygon(c, cx, cy, radius, sides, rot = 0) {
            c.beginPath();
            for (let i = 0; i < sides; i++) { const a = rot + (i * Math.PI * 2) / sides; i === 0 ? c.moveTo(cx + Math.cos(a) * radius, cy + Math.sin(a) * radius) : c.lineTo(cx + Math.cos(a) * radius, cy + Math.sin(a) * radius); }
            c.closePath();
        }

        function render() {
            if (!canvas.width || !canvas.height) { fitMobileCabinet(); if (!canvas.width) return; }
            ctx.save(); ctx.scale(canvas.width / LOGICAL_W, canvas.height / LOGICAL_H);
            drawPlayfieldBackground(); drawElementalCrest(); drawRailsAndGuides(); drawCenterLCD();
            drawSpinners(); drawPockets(); drawPins(); drawSteelBalls(); drawEffects();
            if (state.slot.auroraFlashFrames > 0) { ctx.fillStyle = `rgba(52,211,153,${state.slot.auroraFlashFrames % 6 < 3 ? 0.30 : 0.08})`; ctx.fillRect(0, 0, LOGICAL_W, LOGICAL_H); }
            if (state.slot.flashAlpha > 0) { ctx.fillStyle = `rgba(255,255,255,${state.slot.flashAlpha * 0.55})`; ctx.fillRect(0, 0, LOGICAL_W, LOGICAL_H); }
            ctx.restore();
        }

        function drawPlayfieldBackground() {
            const isBurst = state.machineMode === 'BONUS' || state.machineMode === 'BURST_ST', isEcho = state.machineMode === 'ECHO_TIME';
            const isReach = state.slot.phase.startsWith('REACH') || state.slot.phase === 'OMEN_FORECAST' || state.slot.phase === 'BERSERK_TRIG';
            const g = ctx.createRadialGradient(CENTER_X, 275, 24, CENTER_X, 340, 400);
            if (state.machineMode === 'BONUS') { g.addColorStop(0, '#421713'); g.addColorStop(0.5, '#1e0c2e'); g.addColorStop(1, '#080510'); }
            else if (state.machineMode === 'BURST_ST') { g.addColorStop(0, '#0f3024'); g.addColorStop(0.55, '#1a0d32'); g.addColorStop(1, '#070510'); }
            else if (isEcho) { g.addColorStop(0, '#0c2a3e'); g.addColorStop(0.55, '#14112e'); g.addColorStop(1, '#06050e'); }
            else if (isReach) { g.addColorStop(0, '#3b0916'); g.addColorStop(0.6, '#190822'); g.addColorStop(1, '#07050f'); }
            else { g.addColorStop(0, '#22103b'); g.addColorStop(0.6, '#100a1f'); g.addColorStop(1, '#06050c'); }
            ctx.fillStyle = g; ctx.fillRect(0, 0, LOGICAL_W, LOGICAL_H);

            ctx.save();
            ctx.strokeStyle = isBurst ? 'rgba(52,211,153,0.085)' : (isEcho ? 'rgba(56,189,248,0.10)' : (isReach ? 'rgba(239,68,68,0.11)' : 'rgba(168,85,247,0.08)'));
            ctx.lineWidth = 1; if (hexGridPath) ctx.stroke(hexGridPath);
            if (isBurst || isEcho) {
                const p = 0.45 + 0.55 * Math.sin(state.time * 0.24);
                ctx.strokeStyle = isEcho ? `rgba(56,189,248,${0.45 + p * 0.55})` : `rgba(52,211,153,${0.45 + p * 0.55})`;
                ctx.lineWidth = 4; ctx.lineCap = 'round';
                for (let k = 0; k < 3; k++) { const ax = 344 + k * 24, ay = 68 + k * 20; ctx.beginPath(); ctx.moveTo(ax - 7, ay - 7); ctx.lineTo(ax + 4, ay + 2); ctx.lineTo(ax - 5, ay + 9); ctx.stroke(); }
                ctx.fillStyle = state.machineMode === 'BONUS' ? `rgba(253,224,71,${0.65 + p * 0.35})` : (isEcho ? `rgba(56,189,248,${0.7 + p * 0.3})` : `rgba(52,211,153,${0.65 + p * 0.35})`);
                ctx.font = '900 12px "Noto Sans TC"'; ctx.textAlign = 'center'; ctx.fillText('請右打!', 430, 390); ctx.fillText('▼', 430, 408);
            }
            ctx.restore();
        }

        function drawElementalCrest() {
            const cx = CENTER_X, cy = LCD_BOX.y - 34, flare = state.slot.crestFlareAnim;
            const isBurst = state.machineMode === 'BONUS' || state.machineMode === 'BURST_ST', glow = Math.max(flare, isBurst ? 0.55 : 0.18);
            const colors = ['#facc15', '#4ade80', '#38bdf8', '#f87171', '#fb923c'];
            ctx.save(); ctx.translate(cx, cy);
            if (flare > 0.05) { ctx.beginPath(); ctx.arc(0, 0, 22 + (1 - flare) * 34, 0, Math.PI * 2); ctx.strokeStyle = `rgba(251,191,36,${flare * 0.75})`; ctx.lineWidth = 3; ctx.stroke(); }
            const rot = state.time * (isBurst ? 0.045 : 0.015);
            drawPolygon(ctx, 0, 0, 22, 5, rot - Math.PI / 2);
            ctx.fillStyle = 'rgba(46,16,101,0.9)'; ctx.strokeStyle = isBurst ? '#fde047' : '#c084fc'; ctx.lineWidth = 2;
            ctx.shadowColor = isBurst ? '#34d399' : '#a855f7'; ctx.shadowBlur = 12 * glow; ctx.fill(); ctx.stroke(); ctx.shadowBlur = 0;
            for (let i = 0; i < 5; i++) {
                const a = rot - Math.PI / 2 + (i * Math.PI * 2) / 5;
                ctx.beginPath(); ctx.arc(Math.cos(a) * 19, Math.sin(a) * 19, 3.8, 0, Math.PI * 2);
                ctx.fillStyle = colors[i]; ctx.shadowColor = colors[i]; ctx.shadowBlur = 8; ctx.fill();
            }
            ctx.shadowBlur = 0; drawPolygon(ctx, 0, 0, 9.5, 4, -rot);
            ctx.fillStyle = flare > 0.2 ? '#fef08a' : '#34d399'; ctx.shadowColor = '#34d399'; ctx.shadowBlur = 14 * glow + 4; ctx.fill();
            ctx.restore();
        }

        function drawRailsAndGuides() {
            ctx.save();
            ctx.beginPath(); ctx.arc(CENTER_X, ARCH_CY, OUTER_R, Math.PI, Math.PI * 2); ctx.lineTo(464, 586); ctx.moveTo(16, ARCH_CY); ctx.lineTo(16, 646);
            ctx.strokeStyle = '#581c87'; ctx.lineWidth = 6.5; ctx.stroke(); ctx.strokeStyle = '#d8b4fe'; ctx.lineWidth = 1.8; ctx.stroke();
            ctx.fillStyle = 'rgba(12,8,24,0.78)'; ctx.fillRect(19, ARCH_CY, 20, 398);
            if (state.launchSpringAnim > 0) state.launchSpringAnim = Math.max(0, state.launchSpringAnim - 0.12);
            const sy0 = 636 - state.launchSpringAnim * 18;
            ctx.fillStyle = '#34d399'; ctx.fillRect(21, sy0, 16, 7);
            ctx.strokeStyle = '#a855f7'; ctx.lineWidth = 2; ctx.beginPath();
            for (let sy = sy0 + 7; sy < 643; sy += 4) { ctx.moveTo(22, sy); ctx.lineTo(36, sy + 2); }
            ctx.stroke();
            for (const s of segments) {
                ctx.beginPath(); ctx.moveTo(s.x1, s.y1); ctx.lineTo(s.x2, s.y2); ctx.lineCap = 'round';
                ctx.strokeStyle = s.kind === 'lcd_roof' ? '#a855f7' : '#7e22ce'; ctx.lineWidth = s.kind === 'lcd_roof' ? 4.5 : 4; ctx.stroke();
                ctx.strokeStyle = s.kind === 'lcd_roof' ? '#34d399' : '#e9d5ff'; ctx.lineWidth = 1.5; ctx.stroke();
            }
            ctx.fillStyle = '#05030a'; ctx.fillRect(202, 675, 76, 36); ctx.strokeStyle = '#581c87'; ctx.lineWidth = 2; ctx.strokeRect(202, 675, 76, 36);
            ctx.fillStyle = '#a78bfa'; ctx.font = '700 10px "Noto Sans TC"'; ctx.textAlign = 'center'; ctx.fillText('鋼珠回收區', CENTER_X, 696);
            ctx.restore();
        }

        function drawCenterLCD() {
            const { x, y, w, h, r } = LCD_BOX, slot = state.slot;
            const isBurst = state.machineMode === 'BONUS' || state.machineMode === 'BURST_ST';
            const isReach = slot.phase.startsWith('REACH') || slot.phase === 'OMEN_FORECAST' || slot.phase === 'BERSERK_TRIG' || slot.phase === 'PROMOTION';
            ctx.save();
            roundRectPath(ctx, x - 5, y - 5, w + 10, h + 10, r + 4);
            const bg = ctx.createLinearGradient(x, y, x + w, y + h);
            if (isBurst) { bg.addColorStop(0, '#34d399'); bg.addColorStop(0.5, '#fbbf24'); bg.addColorStop(1, '#38bdf8'); }
            else if (isReach) { bg.addColorStop(0, '#ef4444'); bg.addColorStop(1, '#fbbf24'); }
            else { bg.addColorStop(0, '#9333ea'); bg.addColorStop(0.5, '#34d399'); bg.addColorStop(1, '#6b21a8'); }
            ctx.fillStyle = bg; ctx.shadowColor = isBurst ? '#34d399' : (isReach ? '#ef4444' : '#9333ea'); ctx.shadowBlur = isBurst || isReach ? 18 : 10; ctx.fill(); ctx.shadowBlur = 0;

            roundRectPath(ctx, x, y, w, h, r); ctx.fillStyle = '#07050e'; ctx.fill(); ctx.clip();
            if (slot.phase === 'OMEN_FORECAST') {
                ctx.fillStyle = '#000'; ctx.fillRect(x, y, w, h);
                const cx = x + w / 2; ctx.textAlign = 'center'; ctx.fillStyle = '#fff'; ctx.font = '900 16px "Noto Serif TC"'; ctx.fillText('天 象 預 言', cx, y + 42);
                ctx.strokeStyle = '#fbbf24'; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(x + 28, y + 54); ctx.lineTo(x + w - 28, y + 54); ctx.stroke();
                ctx.globalAlpha = Math.min(1, slot.timer / 24);
                ctx.fillStyle = '#f8fafc'; ctx.font = '900 18px "Noto Serif TC"'; ctx.fillText(`「${slot.omenTitle}」`, cx, y + 92);
                ctx.fillStyle = '#fbbf24'; ctx.font = '700 11px "Noto Sans TC"'; ctx.fillText('五行共鳴，萬象歸元！', cx, y + 124);
                ctx.restore(); return;
            }

            const ig = ctx.createLinearGradient(x, y, x, y + h);
            if (slot.phase === 'BERSERK_TRIG') { ig.addColorStop(0, '#450a0a'); ig.addColorStop(0.5, '#064e3b'); ig.addColorStop(1, '#1e062c'); }
            else if (state.machineMode === 'BONUS') { ig.addColorStop(0, '#4c0519'); ig.addColorStop(0.5, '#3b0764'); ig.addColorStop(1, '#140721'); }
            else if (state.machineMode === 'BURST_ST') { ig.addColorStop(0, '#052e16'); ig.addColorStop(0.55, '#2e1065'); ig.addColorStop(1, '#090612'); }
            else if (isReach) { ig.addColorStop(0, '#450a0a'); ig.addColorStop(1, '#12081c'); }
            else { ig.addColorStop(0, '#180c2e'); ig.addColorStop(1, '#06040c'); }
            ctx.fillStyle = ig; ctx.fillRect(x, y, w, h);

            ctx.fillStyle = isReach ? 'rgba(185,28,28,0.85)' : 'rgba(0,0,0,0.62)'; ctx.fillRect(x, y, w, 25);
            ctx.fillStyle = isBurst ? '#fde047' : (isReach ? '#fef08a' : '#34d399'); ctx.font = '900 11px "Noto Sans TC"'; ctx.textAlign = 'center';
            ctx.fillText(slot.bannerText, x + w / 2, y + 16);

            if (slot.phase === 'BONUS_PLAY') drawBonusPlayLCD(x, y, w, h);
            else if (slot.phase === 'REACH_BATTLE' || slot.phase === 'REACH_LEVER') drawBossBattleLCD(x, y, w, h);
            else drawReelsLCD(x, y, w, h);

            ctx.fillStyle = 'rgba(0,0,0,0.72)'; ctx.fillRect(x, y + h - 33, w, 33);
            ctx.fillStyle = '#e9d5ff'; ctx.font = '700 9.5px "Noto Sans TC"'; ctx.textAlign = 'center';
            ctx.fillText(slot.bannerSub, x + w / 2, y + h - 21);

            const orbY = y + h - 9.5;
            for (let i = 0; i < 4; i++) {
                const orbX = x + w / 2 - 36 + i * 24, tk = state.retentions[i];
                ctx.beginPath(); ctx.arc(orbX, orbY, 6, 0, Math.PI * 2);
                if (tk) {
                    let c = tk.color === 'green' ? '#34d399' : tk.color === 'red' ? '#ef4444' : tk.color === 'gold' ? '#fbbf24' : tk.color === 'rainbow' ? `hsl(${(state.time * 9 + i * 45) % 360},95%,60%)` : '#38bdf8';
                    ctx.fillStyle = c; ctx.shadowColor = c; ctx.shadowBlur = 9; ctx.fill(); ctx.shadowBlur = 0;
                    if (tk.color === 'gold' || tk.color === 'rainbow') { drawPolygon(ctx, orbX, orbY, 8.2, 8, state.time * 0.05); ctx.strokeStyle = c; ctx.lineWidth = 1.2; ctx.stroke(); }
                } else { ctx.fillStyle = 'rgba(168,85,247,0.16)'; ctx.fill(); ctx.strokeStyle = 'rgba(168,85,247,0.35)'; ctx.lineWidth = 1; ctx.stroke(); }
            }

            if (slot.phase === 'BERSERK_TRIG') {
                ctx.fillStyle = `rgba(220,38,38,${0.32 + 0.14 * Math.sin(state.time * 0.45)})`; ctx.fillRect(x, y + 25, w, h - 58);
                ctx.fillStyle = '#fde047'; ctx.font = '900 22px "Noto Serif TC"'; ctx.textAlign = 'center'; ctx.shadowColor = '#000'; ctx.shadowBlur = 10;
                ctx.fillText('五行暴走突入', x + w / 2, y + 84); ctx.shadowBlur = 0;
            }
            if (slot.phase === 'PROMOTION') {
                ctx.fillStyle = `rgba(126,34,206,${0.54 + 0.12 * Math.sin(state.time * 0.38)})`; ctx.fillRect(x, y + 25, w, h - 58);
                ctx.fillStyle = '#fde047'; ctx.font = '900 18px "Noto Sans TC"'; ctx.textAlign = 'center'; ctx.fillText('五行昇格試煉！', x + w / 2, y + 66);
                ctx.fillStyle = '#34d399'; ctx.font = '900 15px "Noto Sans TC"'; ctx.fillText('⚡ 拉下元素推桿！ ⚡', x + w / 2, y + 92);
            }
            if (slot.cutInAlpha > 0.02) {
                ctx.save(); ctx.globalAlpha = slot.cutInAlpha;
                ctx.fillStyle = 'rgba(15,5,25,0.88)'; ctx.fillRect(x, y + 48, w, 48); ctx.strokeStyle = '#34d399'; ctx.lineWidth = 2; ctx.strokeRect(x, y + 48, w, 48);
                ctx.fillStyle = '#fde047'; ctx.font = '900 13.5px "Noto Sans TC"'; ctx.textAlign = 'center'; ctx.fillText(slot.cutInText, x + w / 2, y + 71);
                ctx.fillStyle = '#34d399'; ctx.font = '900 11px "Noto Sans TC"'; ctx.fillText(slot.cutInSub, x + w / 2, y + 88);
                ctx.restore();
            }
            ctx.restore();
        }

        function drawBossBattleLCD(x, y, w, h) {
            const slot = state.slot, cx = x + w / 2, cy = y + 70;
            ctx.save(); ctx.globalAlpha = 0.26; drawReelsLCD(x, y, w, h); ctx.restore();
            ctx.save(); ctx.translate(cx, cy + Math.sin(state.time * 0.14) * 4);
            if (slot.boss.type === 'crystal') {
                ctx.beginPath(); ctx.moveTo(0, -28); ctx.lineTo(28, 0); ctx.lineTo(0, 28); ctx.lineTo(-28, 0); ctx.closePath();
                ctx.fillStyle = 'rgba(56,189,248,0.78)'; ctx.strokeStyle = '#e0f2fe'; ctx.lineWidth = 2; ctx.shadowColor = '#38bdf8'; ctx.shadowBlur = 16; ctx.fill(); ctx.stroke();
            } else {
                ctx.beginPath(); ctx.moveTo(0, -24); ctx.lineTo(26, -6); ctx.lineTo(18, 22); ctx.lineTo(-18, 22); ctx.lineTo(-26, -6); ctx.closePath();
                ctx.fillStyle = 'rgba(30,27,45,0.9)'; ctx.strokeStyle = slot.boss.color; ctx.lineWidth = 2; ctx.fill(); ctx.stroke();
                ctx.beginPath(); ctx.arc(0, 2, 10, 0, Math.PI * 2); ctx.fillStyle = slot.boss.core; ctx.shadowColor = '#ef4444'; ctx.shadowBlur = 14; ctx.fill();
            }
            ctx.restore();
            if (slot.shieldHp > 0.05) {
                ctx.save();
                for (let r = 0; r < 3; r++) {
                    drawPolygon(ctx, cx, cy, 22 + r * 11 + Math.sin(state.time * 0.25 + r) * 2, 6, Math.PI / 6);
                    ctx.strokeStyle = `rgba(251,191,36,${0.85 - r * 0.22})`; ctx.lineWidth = 2.4 - r * 0.5; ctx.shadowColor = '#f59e0b'; ctx.shadowBlur = 8; ctx.stroke();
                }
                ctx.restore();
            }
            if (slot.phase === 'REACH_LEVER' && slot.leverWaiting) {
                ctx.fillStyle = `rgba(220,38,38,${0.36 + 0.14 * Math.sin(state.time * 0.4)})`; ctx.fillRect(x, y + 25, w, h - 58);
                ctx.fillStyle = '#fde047'; ctx.font = '900 17px "Noto Sans TC"'; ctx.textAlign = 'center'; ctx.shadowColor = '#ef4444'; ctx.shadowBlur = 14;
                ctx.fillText('⚡ 拉下元素推桿！ ⚡', cx, y + 76); ctx.shadowBlur = 0;
            }
        }

        function drawReelsLCD(x, y, w, h) {
            const ry = y + 29, rh = h - 66, rw = 60, gap = 8, sx = x + (w - (rw * 3 + gap * 2)) / 2;
            ctx.strokeStyle = 'rgba(52,211,153,0.35)'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(x + 8, ry + rh / 2); ctx.lineTo(x + w - 8, ry + rh / 2); ctx.stroke();
            for (let i = 0; i < 3; i++) {
                const rx = sx + i * (rw + gap), reel = state.slot.reels[i];
                ctx.save(); roundRectPath(ctx, rx, ry, rw, rh, 8); ctx.fillStyle = 'rgba(12,8,24,0.9)'; ctx.fill();
                ctx.strokeStyle = (!reel.stopped && state.slot.phase.startsWith('REACH') && i === 1) ? '#ef4444' : 'rgba(168,85,247,0.42)';
                ctx.lineWidth = 1.5; ctx.stroke(); ctx.clip();
                const base = Math.floor(reel.pos), frac = reel.pos - base, bo = Math.sin(reel.bounce * Math.PI) * 7;
                for (let off = -1; off <= 1; off++) {
                    const sym = ELEMENT_SYMBOLS[((base + off) % 9 + 9) % 9], cy = ry + rh / 2 + (off - frac) * 56 + bo;
                    ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.font = '900 36px "Chakra Petch"';
                    ctx.shadowColor = sym.glow; ctx.shadowBlur = sym.isSeven || sym.isNine ? 16 : 9; ctx.fillStyle = sym.color;
                    ctx.fillText(String(sym.num), rx + rw / 2, cy - 7); ctx.shadowBlur = 0;
                    ctx.font = '900 12px "Noto Sans TC"'; ctx.fillStyle = sym.isOdd ? '#fef08a' : '#e2e8f0';
                    ctx.fillText(sym.name, rx + rw / 2, cy + 19);
                }
                const sh = ctx.createLinearGradient(rx, ry, rx, ry + rh);
                sh.addColorStop(0, 'rgba(0,0,0,0.68)'); sh.addColorStop(0.22, 'rgba(0,0,0,0)'); sh.addColorStop(0.78, 'rgba(0,0,0,0)'); sh.addColorStop(1, 'rgba(0,0,0,0.68)');
                ctx.fillStyle = sh; ctx.fillRect(rx, ry, rw, rh); ctx.restore();
            }
        }

        function drawBonusPlayLCD(x, y, w, h) {
            const cx = x + w / 2, p = 1 + 0.06 * Math.sin(state.time * 0.25);
            ctx.save(); ctx.translate(cx, y + 64); ctx.scale(p, p); ctx.textAlign = 'center';
            ctx.font = '900 32px "Chakra Petch"'; ctx.fillStyle = '#fde047'; ctx.shadowColor = '#34d399'; ctx.shadowBlur = 16;
            ctx.fillText(`+${state.bonus.totalPayout}`, 0, 0); ctx.restore();
            ctx.fillStyle = '#86efac'; ctx.font = '700 11px "Noto Sans TC"'; ctx.textAlign = 'center';
            ctx.fillText(`第 ${state.bonus.round}/${state.bonus.maxRounds} 輪 進珠 ${state.bonus.hitsInRound}/${state.bonus.hitsPerRound}`, cx, y + 87);
            const bw = w - 38, bx = x + 19, by = y + 95, ratio = Math.min(1, state.bonus.hitsInRound / state.bonus.hitsPerRound);
            roundRectPath(ctx, bx, by, bw, 12, 6); ctx.fillStyle = 'rgba(0,0,0,0.65)'; ctx.fill();
            if (ratio > 0) {
                roundRectPath(ctx, bx, by, Math.max(12, bw * ratio), 12, 6);
                const g = ctx.createLinearGradient(bx, by, bx + bw, by); g.addColorStop(0, '#34d399'); g.addColorStop(1, '#fbbf24');
                ctx.fillStyle = g; ctx.fill();
            }
        }

        function drawSpinners() {
            for (const sp of spinners) {
                ctx.save(); ctx.translate(sp.x, sp.y); ctx.rotate(sp.angle);
                for (let i = 0; i < 4; i++) {
                    ctx.rotate(Math.PI / 2); ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(sp.r, -4.5); ctx.lineTo(sp.r - 2, 4.5); ctx.closePath();
                    ctx.fillStyle = sp.color + '44'; ctx.strokeStyle = sp.color; ctx.lineWidth = 1.8; ctx.fill(); ctx.stroke();
                }
                ctx.beginPath(); ctx.arc(0, 0, 5.5, 0, Math.PI * 2); ctx.fillStyle = '#f8fafc'; ctx.fill(); ctx.strokeStyle = '#3b0764'; ctx.lineWidth = 2; ctx.stroke();
                ctx.restore();
            }
        }

        function drawPockets() {
            for (const pk of pockets) {
                ctx.save();
                if (pk.id === 'attacker') {
                    const o = state.bonus.attackerOpen;
                    roundRectPath(ctx, pk.x - 24, pk.y - 16, 48, 32, 10);
                    ctx.fillStyle = o > 0.3 ? 'rgba(251,191,36,0.3)' : 'rgba(25,18,42,0.85)'; ctx.fill();
                    ctx.strokeStyle = o > 0.3 ? '#fbbf24' : '#4c1d95'; ctx.lineWidth = o > 0.3 ? 3 : 2; ctx.stroke();
                    if (o > 0.05) {
                        ctx.beginPath(); ctx.moveTo(pk.x + 18, pk.y + 14); ctx.lineTo(pk.x + 18 + 64 * o, pk.y + 14 - 20 * o);
                        ctx.strokeStyle = '#fde047'; ctx.lineWidth = 6.5; ctx.lineCap = 'round'; ctx.shadowColor = '#f59e0b'; ctx.shadowBlur = 12; ctx.stroke(); ctx.shadowBlur = 0;
                    }
                    ctx.fillStyle = o < 0.3 ? '#8b5cf6' : '#fff'; ctx.font = '900 10px "Noto Sans TC"'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
                    ctx.fillText(o > 0.3 ? `開+${hallConfig.attackerReward}` : '大獎口', pk.x, pk.y + 1);
                } else if (pk.id === 'v_start') {
                    const o = state.bonus.vStartOpen;
                    ctx.beginPath(); ctx.arc(pk.x, pk.y, pk.r, 0, Math.PI * 2);
                    ctx.fillStyle = o > 0.3 ? (pk.hitFlash > 0 ? '#34d399' : 'rgba(6,78,59,0.85)') : 'rgba(20,15,36,0.78)';
                    ctx.shadowColor = '#34d399'; ctx.shadowBlur = o > 0.3 ? 16 : 0; ctx.fill();
                    ctx.lineWidth = o > 0.3 ? 3 : 1.5; ctx.strokeStyle = o > 0.3 ? '#34d399' : '#4c1d95'; ctx.stroke(); ctx.shadowBlur = 0;
                    if (o > 0.05) { ctx.beginPath(); ctx.moveTo(pk.x + 14, pk.y + 10); ctx.lineTo(pk.x + 14 + 28 * o, pk.y + 10 - 10 * o); ctx.strokeStyle = '#34d399'; ctx.lineWidth = 5; ctx.lineCap = 'round'; ctx.stroke(); }
                    ctx.fillStyle = o > 0.3 ? '#fff' : '#8b5cf6'; ctx.font = '900 9.5px "Noto Sans TC"'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
                    ctx.fillText(o > 0.3 ? '爆發口' : '未開', pk.x, pk.y + 1);
                } else {
                    ctx.beginPath(); ctx.arc(pk.x, pk.y, pk.r, 0, Math.PI * 2);
                    ctx.fillStyle = pk.hitFlash > 0 ? pk.color : 'rgba(15,10,30,0.92)'; ctx.shadowColor = pk.color; ctx.shadowBlur = pk.hitFlash > 0 ? 22 : 10; ctx.fill();
                    ctx.lineWidth = 3; ctx.strokeStyle = pk.color; ctx.stroke(); ctx.shadowBlur = 0;
                    ctx.fillStyle = '#fff'; ctx.font = '900 9.5px "Noto Sans TC"'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
                    ctx.fillText(pk.label, pk.x, pk.y + 1);
                }
                ctx.restore();
            }
        }

        function drawPins() {
            for (const p of pins) {
                ctx.save(); ctx.beginPath(); ctx.arc(p.x + 1.4, p.y + 1.8, p.r, 0, Math.PI * 2); ctx.fillStyle = 'rgba(0,0,0,0.55)'; ctx.fill();
                const g = ctx.createRadialGradient(p.x - 1.3, p.y - 1.3, 0.4, p.x, p.y, p.r);
                if (p.glow > 0.1) { g.addColorStop(0, '#fff'); g.addColorStop(0.55, '#34d399'); g.addColorStop(1, '#047857'); ctx.shadowColor = '#34d399'; ctx.shadowBlur = 10 * p.glow; }
                else if (p.style === 'jade') { g.addColorStop(0, '#d1fae5'); g.addColorStop(0.5, '#34d399'); g.addColorStop(1, '#065f46'); }
                else if (p.style === 'gold') { g.addColorStop(0, '#fef9c3'); g.addColorStop(0.5, '#facc15'); g.addColorStop(1, '#a16207'); }
                else { g.addColorStop(0, '#fef3c7'); g.addColorStop(0.5, '#d97706'); g.addColorStop(1, '#78350f'); }
                ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2); ctx.fillStyle = g; ctx.fill(); ctx.shadowBlur = 0;
                ctx.beginPath(); ctx.arc(p.x - p.r * 0.3, p.y - p.r * 0.3, p.r * 0.28, 0, Math.PI * 2); ctx.fillStyle = 'rgba(255,255,255,0.75)'; ctx.fill();
                ctx.restore();
            }
        }

        function drawSteelBalls() {
            for (const b of steelBalls) {
                ctx.save();
                for (let i = 0; i < b.trail.length - 1; i++) {
                    const pt = b.trail[i], r = (i + 1) / b.trail.length;
                    ctx.beginPath(); ctx.arc(pt.x, pt.y, BALL_R * (0.45 + r * 0.4), 0, Math.PI * 2);
                    ctx.fillStyle = b.ghostFrames > 0 ? `rgba(52,211,153,${r * 0.22})` : `rgba(203,213,225,${r * 0.16})`; ctx.fill();
                }
                ctx.beginPath(); ctx.arc(b.x + 1.5, b.y + 2, BALL_R, 0, Math.PI * 2); ctx.fillStyle = 'rgba(0,0,0,0.45)'; ctx.fill();
                const g = ctx.createRadialGradient(b.x - BALL_R * 0.36, b.y - BALL_R * 0.36, 0.8, b.x, b.y, BALL_R);
                if (b.ghostFrames > 0) { g.addColorStop(0, '#fff'); g.addColorStop(0.5, '#6ee7b7'); g.addColorStop(1, '#047857'); }
                else { g.addColorStop(0, '#fff'); g.addColorStop(0.35, '#e2e8f0'); g.addColorStop(0.75, '#94a3b8'); g.addColorStop(1, '#334155'); }
                ctx.beginPath(); ctx.arc(b.x, b.y, BALL_R, 0, Math.PI * 2); ctx.fillStyle = g; ctx.fill();
                ctx.beginPath(); ctx.arc(b.x - BALL_R * 0.32, b.y - BALL_R * 0.32, BALL_R * 0.24, 0, Math.PI * 2); ctx.fillStyle = 'rgba(255,255,255,0.92)'; ctx.fill();
                ctx.restore();
            }
        }

        function drawEffects() {
            for (let i = state.particles.length - 1; i >= 0; i--) {
                const p = state.particles[i]; p.x += p.vx; p.y += p.vy; p.vy += 0.14; p.alpha -= p.decay;
                if (p.alpha <= 0) { state.particles.splice(i, 1); continue; }
                ctx.save(); ctx.globalAlpha = p.alpha; ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
                ctx.fillStyle = p.color; ctx.shadowColor = p.color; ctx.shadowBlur = 8; ctx.fill(); ctx.restore();
            }
            for (let i = state.floatingTexts.length - 1; i >= 0; i--) {
                const ft = state.floatingTexts[i]; ft.y += ft.vy; ft.life--;
                if (ft.life <= 0) { state.floatingTexts.splice(i, 1); continue; }
                ctx.save(); ctx.globalAlpha = Math.min(1, ft.life / 20); ctx.font = `900 ${ft.size}px "Noto Sans TC"`; ctx.textAlign = 'center';
                ctx.lineWidth = 3.5; ctx.strokeStyle = 'rgba(5,4,12,0.9)'; ctx.strokeText(ft.text, ft.x, ft.y);
                ctx.fillStyle = ft.color; ctx.fillText(ft.text, ft.x, ft.y); ctx.restore();
            }
        }

        // ===================== 7. 走勢圖、UI 同步、設定與主迴圈 =====================
        const slumpCanvas = document.getElementById('slump-canvas');
        const slumpCtx = slumpCanvas.getContext('2d');

        function drawSlumpGraph() {
            const rect = slumpCanvas.parentElement.getBoundingClientRect();
            if (rect.width < 20 || rect.height < 20) return;
            const dpr = Math.min(window.devicePixelRatio || 1, 2);
            const w = Math.max(120, Math.round((rect.width - 8) * dpr)), h = Math.max(60, Math.round((rect.height - 8) * dpr));
            if (slumpCanvas.width !== w || slumpCanvas.height !== h) { slumpCanvas.width = w; slumpCanvas.height = h; }
            const c = slumpCtx; c.save(); c.clearRect(0, 0, w, h);
            const pts = state.slumpPoints; let maxAbs = 1000;
            for (const v of pts) maxAbs = Math.max(maxAbs, Math.abs(v) * 1.15);
            maxAbs = Math.ceil(maxAbs / 500) * 500;
            const padX = 8 * dpr, padY = 10 * dpr, plotW = w - padX * 2, plotH = h - padY * 2, zeroY = padY + plotH / 2;
            c.strokeStyle = 'rgba(168,85,247,0.25)'; c.lineWidth = 1 * dpr; c.setLineDash([4 * dpr, 4 * dpr]);
            c.beginPath(); c.moveTo(padX, zeroY); c.lineTo(w - padX, zeroY); c.stroke(); c.setLineDash([]);
            c.fillStyle = 'rgba(216,180,254,0.55)'; c.font = `700 ${9 * dpr}px "Chakra Petch"`; c.textAlign = 'left';
            c.fillText(`+${maxAbs}`, padX + 2, padY + 6 * dpr); c.fillText(`-${maxAbs}`, padX + 2, h - padY + 2 * dpr);
            if (pts.length < 2) { c.restore(); return; }
            const last = pts[pts.length - 1], col = last >= 0 ? '#34d399' : '#ef4444';
            c.beginPath();
            pts.forEach((v, i) => { const px = padX + (i / (pts.length - 1)) * plotW, py = zeroY - (v / maxAbs) * (plotH / 2); i === 0 ? c.moveTo(px, py) : c.lineTo(px, py); });
            c.strokeStyle = col; c.lineWidth = 2.2 * dpr; c.shadowColor = col; c.shadowBlur = 6 * dpr; c.stroke(); c.shadowBlur = 0;
            c.lineTo(padX + plotW, zeroY); c.lineTo(padX, zeroY); c.closePath();
            c.fillStyle = last >= 0 ? 'rgba(52,211,153,0.14)' : 'rgba(239,68,68,0.16)'; c.fill(); c.restore();
        }

        function updateHUD() {
            const fin = getFinancialSnapshot();
            const walletStr = `$${state.walletMoney.toLocaleString()}`, ballsStr = state.balls.toLocaleString();
            document.getElementById('ui-wallet').textContent = walletStr;
            document.getElementById('m-ui-wallet').textContent = walletStr;
            document.getElementById('ui-balls').textContent = ballsStr;
            document.getElementById('m-ui-balls').textContent = ballsStr;
            document.getElementById('ui-invested').textContent = `$${state.investedMoney.toLocaleString()}`;

            const profitEl = document.getElementById('ui-profit');
            profitEl.textContent = `${fin.profit >= 0 ? '+' : '-'}$${Math.abs(fin.profit).toLocaleString()}`;
            profitEl.className = `font-digital text-sm font-bold ${fin.profit >= 0 ? 'text-emerald-400' : 'text-red-400'}`;

            document.getElementById('ui-spins').textContent = `${state.spinsSinceLastJackpot}/${state.spins}`;
            document.getElementById('ui-rot-rate').textContent = fin.rotRate !== null ? fin.rotRate.toFixed(1) : '--.-';
            document.getElementById('ui-jackpots').textContent = `${state.jackpots} / ${state.streak}`;
            document.getElementById('ui-max-balls').textContent = state.maxBalls.toLocaleString();

            const netEl = document.getElementById('ui-net-balls');
            netEl.textContent = `${fin.netBalls >= 0 ? '+' : ''}${fin.netBalls.toLocaleString()}`;
            netEl.className = fin.netBalls >= 0 ? 'text-emerald-400' : 'text-red-400';

            const badge = document.getElementById('mode-badge'), mBadge = document.getElementById('m-mode-badge');
            const banner = document.getElementById('aim-banner'), bannerText = document.getElementById('aim-banner-text');
            const mAim = document.getElementById('m-aim-text'), probTag = document.getElementById('prob-tag');

            if (state.machineMode === 'BONUS') {
                badge.textContent = '⚡ 元素大獎'; badge.className = 'px-2.5 py-0.5 rounded-full text-[11px] font-black bg-amber-400 text-slate-950 animate-pulse';
                mBadge.textContent = '⚡ 大獎'; mBadge.className = 'px-2 py-0.5 rounded-full text-[10px] font-black bg-amber-400 text-slate-950 animate-pulse';
                banner.className = 'hidden lg:flex rounded-xl px-3 py-2 text-xs font-bold items-center justify-between bg-amber-950/95 border border-amber-400 text-amber-200 animate-pulse';
                bannerText.textContent = '➡️ 立即【右打（90%）】瞄準大獎口！'; probTag.textContent = `${state.bonus.maxRounds}輪領珠`;
                mAim.textContent = '➡️ 右打 90% 領大獎！'; mAim.className = 'text-[10px] font-black text-amber-300 animate-pulse truncate';
            } else if (state.machineMode === 'BURST_ST') {
                badge.textContent = `🔥 爆發 剩${state.stLeft}轉`; badge.className = 'px-2.5 py-0.5 rounded-full text-[11px] font-black bg-emerald-400 text-slate-950 shadow-[0_0_12px_#34d399]';
                mBadge.textContent = `🔥 爆發${state.stLeft}`; mBadge.className = 'px-2 py-0.5 rounded-full text-[10px] font-black bg-emerald-400 text-slate-950';
                banner.className = 'hidden lg:flex rounded-xl px-3 py-2 text-xs font-bold items-center justify-between bg-emerald-950/90 border border-emerald-400 text-emerald-100';
                bannerText.textContent = '➡️ 元素爆發！持續【右打（90%）】射爆發口！'; probTag.textContent = `1/${hallConfig.stDenom}`;
                mAim.textContent = '➡️ 爆發！右打 90%'; mAim.className = 'text-[10px] font-black text-emerald-300 truncate';
            } else if (state.machineMode === 'ECHO_TIME') {
                badge.textContent = `🌀 迴響 剩${state.jitanLeft}轉`; badge.className = 'px-2.5 py-0.5 rounded-full text-[11px] font-black bg-cyan-400 text-slate-950';
                mBadge.textContent = `🌀 迴響${state.jitanLeft}`; mBadge.className = 'px-2 py-0.5 rounded-full text-[10px] font-black bg-cyan-400 text-slate-950';
                banner.className = 'hidden lg:flex rounded-xl px-3 py-2 text-xs font-bold items-center justify-between bg-cyan-950/90 border border-cyan-400 text-cyan-100';
                bannerText.textContent = '➡️ 元素迴響！持續【右打（90%）】拼逆轉！'; probTag.textContent = `1/${hallConfig.normalDenom}`;
                mAim.textContent = '➡️ 迴響！右打 90%'; mAim.className = 'text-[10px] font-black text-cyan-300 truncate';
            } else {
                badge.textContent = '通常模式'; badge.className = 'px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-purple-950/90 text-emerald-300 border border-emerald-400/50';
                mBadge.textContent = '通常'; mBadge.className = 'px-2 py-0.5 rounded-full text-[10px] font-bold bg-purple-950/90 text-emerald-300 border border-emerald-400/50';
                banner.className = 'hidden lg:flex rounded-xl px-3 py-2 text-xs font-bold items-center justify-between bg-[#1a132e] border border-emerald-400/45 text-emerald-200';
                bannerText.textContent = '🎯 建議：左打（50%）瞄準中央開獎口'; probTag.textContent = `1/${hallConfig.normalDenom}`;
                mAim.textContent = '🎯 左打 50%'; mAim.className = 'text-[10px] font-bold text-emerald-300 truncate';
            }
        }

        function updateCabinetClasses() {
            const shell = document.getElementById('cabinet-shell'), leverBtn = document.getElementById('btn-lever');
            shell.classList.remove('mode-reach', 'mode-burst', 'vibrate-active');
            if (state.slot.vibrateFrames > 0) shell.classList.add('vibrate-active');
            else if (state.machineMode === 'BONUS' || state.machineMode === 'BURST_ST') shell.classList.add('mode-burst');
            else if (state.slot.phase.startsWith('REACH') || state.slot.phase === 'OMEN_FORECAST' || state.slot.phase === 'BERSERK_TRIG' || state.slot.phase === 'PROMOTION') shell.classList.add('mode-reach');
            leverBtn.classList.toggle('lever-prompt', state.slot.leverWaiting || state.slot.vibrateFrames > 0);
        }

        function renderHistoryBars() {
            const c = document.getElementById('history-bars');
            if (!c) return;
            if (!state.jackpotHistory.length) { c.innerHTML = '<div class="w-full h-full flex items-center justify-center text-[11px] text-purple-400/70">尚無大獎紀錄 — 左打瞄準開獎口！</div>'; return; }
            const maxS = Math.max(25, ...state.jackpotHistory.map(h => h.spins));
            c.innerHTML = state.jackpotHistory.map(it => {
                const pct = Math.max(22, Math.min(100, Math.round((it.spins / maxS) * 100)));
                const cls = it.isBurst ? 'bg-gradient-to-t from-emerald-600 to-emerald-300 border-emerald-300/80' : 'bg-gradient-to-t from-purple-700 to-cyan-400 border-cyan-300/80';
                return `<div class="flex-1 h-full flex flex-col items-center justify-end gap-0.5 min-w-0"><span class="font-digital text-[9px] text-purple-200 leading-none">${it.spins}</span><div class="w-full rounded-t border ${cls} flex items-center justify-center overflow-hidden" style="height:${pct}%"><span class="font-digital text-[9px] font-black text-slate-950 leading-none">${it.sym}</span></div></div>`;
            }).join('');
        }

        function updatePowerUI(val) {
            state.power = Math.round(Math.max(25, Math.min(100, val)));
            const slider = document.getElementById('power-slider'), valEl = document.getElementById('power-value'), mValEl = document.getElementById('m-power-value');
            const dial = document.getElementById('handle-dial'), zl = document.getElementById('zone-label');
            if (slider) slider.value = state.power;
            if (valEl) valEl.textContent = `${state.power}%`;
            if (mValEl) mValEl.textContent = `${state.power}%`;
            if (dial) {
                const deg = -125 + ((state.power - 25) / 75) * 250;
                dial.style.transform = `rotate(${deg}deg)`;
                const lw = dial.querySelector('.text-center'); if (lw) lw.style.transform = `rotate(${-deg}deg)`;
            }
            if (zl) {
                if (state.power < 42) { zl.textContent = '弱力道區（未過頂自動返還）'; zl.className = 'font-bold text-slate-400'; }
                else if (state.power <= 64) { zl.textContent = '左打黃金區（瞄準中央開獎口）'; zl.className = 'font-bold text-emerald-400'; }
                else if (state.power <= 78) { zl.textContent = '中央過渡區（左右隨機分流）'; zl.className = 'font-bold text-purple-300'; }
                else { zl.textContent = '右打高速區（瞄準爆發／大獎口）'; zl.className = 'font-bold text-amber-400'; }
            }
        }

        function updateAutoButtonUI() {
            const btn = document.getElementById('btn-auto'), dot = document.getElementById('auto-dot'), lbl = document.getElementById('auto-label');
            if (!btn) return;
            if (state.autoFire) {
                btn.className = 'arcade-btn w-full py-2 lg:py-2.5 px-1.5 lg:px-3 rounded-xl font-bold text-[11px] lg:text-sm bg-gradient-to-b from-emerald-500 to-green-800 text-white border border-emerald-400 flex items-center justify-center gap-1.5 shadow-[0_0_14px_rgba(52,211,153,0.45)]';
                dot.className = 'w-2 h-2 lg:w-2.5 lg:h-2.5 rounded-full bg-emerald-300 animate-ping shrink-0';
                lbl.textContent = '停止發射';
            } else {
                btn.className = 'arcade-btn w-full py-2 lg:py-2.5 px-1.5 lg:px-3 rounded-xl font-bold text-[11px] lg:text-sm bg-gradient-to-b from-purple-600 to-purple-900 text-white border border-purple-400/60 flex items-center justify-center gap-1.5';
                dot.className = 'w-2 h-2 lg:w-2.5 lg:h-2.5 rounded-full bg-slate-200 shrink-0';
                lbl.textContent = '自動發射';
            }
        }

        function syncSettingsToUI() {
            document.getElementById('cfg-auto-rent').checked = hallConfig.autoRent;
            document.getElementById('cfg-mute').checked = !sound.enabled;
            const pct = Math.round(sound.volume * 100);
            document.getElementById('cfg-volume').value = pct;
            document.getElementById('val-volume').textContent = sound.enabled ? `${pct}%` : '靜音';
        }
        function applySettingsFromUI() {
            hallConfig.autoRent = document.getElementById('cfg-auto-rent').checked;
            sound.enabled = !document.getElementById('cfg-mute').checked;
            sound.volume = Number(document.getElementById('cfg-volume').value) / 100;
            showToast('⚙️ 設定已儲存！', 'jade');
        }

        function openCashoutModal() {
            sound.unlock(); state.autoFire = false; updateAutoButtonUI();
            const fin = getFinancialSnapshot();
            document.getElementById('co-balls').textContent = `${state.balls.toLocaleString()} 珠`;
            document.getElementById('co-cash').textContent = `$${fin.cashValue.toLocaleString()}`;
            document.getElementById('co-invested').textContent = `$${state.investedMoney.toLocaleString()}`;
            const pEl = document.getElementById('co-profit');
            pEl.textContent = `${fin.profit >= 0 ? '+' : '-'}$${Math.abs(fin.profit).toLocaleString()}`;
            pEl.className = fin.profit >= 0 ? 'font-black text-emerald-400' : 'font-black text-red-400';
            document.getElementById('co-rot-rate').textContent = fin.rotRate !== null ? `${fin.rotRate.toFixed(1)} 轉 / 250珠` : '樣本不足';
            const v = document.getElementById('co-verdict');
            if (fin.profit >= 15000) { v.textContent = '🌟 大獲全勝！五行之氣全開，運勢無敵！'; v.className = 'mt-3 p-2.5 rounded-xl text-center text-xs font-bold bg-emerald-950/90 border border-emerald-400 text-emerald-100'; }
            else if (fin.profit > 0) { v.textContent = '✨ 小有斬獲！見好就收是穩健獲利的好習慣。'; v.className = 'mt-3 p-2.5 rounded-xl text-center text-xs font-bold bg-amber-950/80 border border-amber-400 text-amber-200'; }
            else if (fin.profit > -8000) { v.textContent = '💨 略為失血... 適時停損保留實力！'; v.className = 'mt-3 p-2.5 rounded-xl text-center text-xs font-bold bg-purple-950/80 border border-purple-500 text-purple-200'; }
            else { v.textContent = '💀 陷入低潮！這就是機率波動的真實考驗...'; v.className = 'mt-3 p-2.5 rounded-xl text-center text-xs font-bold bg-red-950/90 border border-red-500 text-red-200'; }
            const m = document.getElementById('cashout-modal'); m.classList.remove('hidden'); m.classList.add('flex');
        }
        function executeCashout() {
            const fin = getFinancialSnapshot();
            state.walletMoney += fin.cashValue; state.balls = 0; state.investedMoney = 0; state.totalRentedBalls = 0;
            state.normalBallsSpent = 0; state.normalSpins = 0; state.slumpPoints = [0]; state.maxBalls = 0;
            sound.playCashOut();
            const m = document.getElementById('cashout-modal'); m.classList.add('hidden'); m.classList.remove('flex');
            showToast(`🏆 結算完成！領回 $${fin.cashValue.toLocaleString()}`, 'gold');
            setEventLog(`🏆 已結算入袋！錢包餘額 $${state.walletMoney.toLocaleString()}。`);
            updateHUD(); drawSlumpGraph();
        }

        function bindControls() {
            // 手機左上角詳細資訊抽屜
            const drawer = document.getElementById('detail-drawer'), backdrop = document.getElementById('drawer-backdrop');
            const setDrawer = (open) => {
                drawer.classList.toggle('-translate-x-full', !open);
                backdrop.classList.toggle('hidden', !open);
                if (open) setTimeout(drawSlumpGraph, 50);
            };
            document.getElementById('btn-open-drawer').addEventListener('click', () => setDrawer(true));
            document.getElementById('btn-close-drawer').addEventListener('click', () => setDrawer(false));
            backdrop.addEventListener('click', () => setDrawer(false));

            document.getElementById('btn-auto').addEventListener('click', () => {
                sound.unlock(); state.autoFire = !state.autoFire; updateAutoButtonUI();
                if (state.autoFire) setEventLog('🚀 自動發射已啟動！可隨時切換左打 / 右打。');
            });
            document.getElementById('btn-rent-500').addEventListener('click', () => rentBalls(500));
            document.getElementById('btn-rent-1000').addEventListener('click', () => rentBalls(1000));
            document.getElementById('btn-cashout').addEventListener('click', openCashoutModal);

            const cashModal = document.getElementById('cashout-modal');
            document.getElementById('btn-cashout-cancel').addEventListener('click', () => { cashModal.classList.add('hidden'); cashModal.classList.remove('flex'); });
            document.getElementById('btn-cashout-confirm').addEventListener('click', executeCashout);

            const manualBtn = document.getElementById('btn-manual');
            const startManual = (e) => { e.preventDefault(); sound.unlock(); state.manualHold = true; if (state.fireCooldown <= 0) { fireBall(); state.fireCooldown = 14; } };
            manualBtn.addEventListener('mousedown', startManual); manualBtn.addEventListener('touchstart', startManual, { passive: false });
            window.addEventListener('mouseup', () => { state.manualHold = false; }); window.addEventListener('touchend', () => { state.manualHold = false; });

            document.getElementById('btn-lever').addEventListener('click', triggerElementLever);
            document.getElementById('power-slider').addEventListener('input', (e) => updatePowerUI(Number(e.target.value)));

            const goLeft = () => { sound.unlock(); updatePowerUI(50); showToast('⬅️ 已切換【左打（50%）】瞄準中央開獎口', 'jade'); };
            const goRight = () => { sound.unlock(); updatePowerUI(90); showToast('➡️ 已切換【右打（90%）】瞄準爆發／大獎口', 'gold'); };
            document.getElementById('preset-left').addEventListener('click', goLeft);
            document.getElementById('preset-right').addEventListener('click', goRight);
            document.getElementById('preset-left-lg').addEventListener('click', goLeft);
            document.getElementById('preset-right-lg').addEventListener('click', goRight);

            // 桌機旋轉手把
            const handleOuter = document.getElementById('handle-outer');
            let dragging = false;
            const updateFromPt = (cx0, cy0) => {
                const r = handleOuter.getBoundingClientRect();
                let deg = (Math.atan2(cy0 - (r.top + r.height / 2), cx0 - (r.left + r.width / 2)) * 180) / Math.PI + 90;
                if (deg > 180) deg -= 360;
                updatePowerUI(25 + ((Math.max(-125, Math.min(125, deg)) + 125) / 250) * 75);
            };
            handleOuter.addEventListener('mousedown', (e) => { sound.unlock(); dragging = true; updateFromPt(e.clientX, e.clientY); });
            window.addEventListener('mousemove', (e) => { if (dragging) updateFromPt(e.clientX, e.clientY); });
            window.addEventListener('mouseup', () => { dragging = false; });

            // 設定 Modal（音量 + 靜音 + 自動扣錢補鋼珠）
            const settingsModal = document.getElementById('settings-modal');
            const toggleSettings = (open) => { if (open) syncSettingsToUI(); settingsModal.classList.toggle('hidden', !open); settingsModal.classList.toggle('flex', open); };
            document.getElementById('btn-settings').addEventListener('click', () => { sound.unlock(); toggleSettings(true); });
            document.getElementById('close-settings').addEventListener('click', () => toggleSettings(false));
            document.getElementById('btn-apply-settings').addEventListener('click', () => { applySettingsFromUI(); toggleSettings(false); });
            settingsModal.addEventListener('click', (e) => { if (e.target === settingsModal) toggleSettings(false); });

            const volSlider = document.getElementById('cfg-volume'), muteCheck = document.getElementById('cfg-mute'), volValEl = document.getElementById('val-volume');
            volSlider.addEventListener('input', () => {
                sound.unlock(); const pct = Number(volSlider.value); sound.volume = pct / 100;
                if (pct > 0 && muteCheck.checked) { muteCheck.checked = false; sound.enabled = true; }
                volValEl.textContent = sound.enabled ? `${pct}%` : '靜音';
            });
            muteCheck.addEventListener('change', () => { sound.unlock(); sound.enabled = !muteCheck.checked; volValEl.textContent = sound.enabled ? `${volSlider.value}%` : '靜音'; });

            // 規則說明 Modal
            const helpModal = document.getElementById('help-modal');
            const toggleHelp = (open) => { helpModal.classList.toggle('hidden', !open); helpModal.classList.toggle('flex', open); };
            document.getElementById('btn-help').addEventListener('click', () => toggleHelp(true));
            document.getElementById('close-help').addEventListener('click', () => toggleHelp(false));
            document.getElementById('close-help-bottom').addEventListener('click', () => toggleHelp(false));
            helpModal.addEventListener('click', (e) => { if (e.target === helpModal) toggleHelp(false); });

            window.addEventListener('keydown', (e) => {
                if (e.target.tagName === 'INPUT') return;
                if (e.code === 'Space') { e.preventDefault(); sound.unlock(); state.manualHold = true; }
                else if (e.code === 'Enter') { e.preventDefault(); triggerElementLever(); }
                else if (e.code === 'ArrowLeft') updatePowerUI(state.power - 3);
                else if (e.code === 'ArrowRight') updatePowerUI(state.power + 3);
            });
            window.addEventListener('keyup', (e) => { if (e.code === 'Space') state.manualHold = false; });
            window.addEventListener('resize', () => { fitMobileCabinet(); drawSlumpGraph(); });
            if (typeof ResizeObserver !== 'undefined') {
                const ro = new ResizeObserver(() => { fitMobileCabinet(); drawSlumpGraph(); });
                ro.observe(document.getElementById('stage-area'));
                ro.observe(slumpCanvas.parentElement);
            }
        }

        // 固定 60Hz 主迴圈（1倍速）
        const FIXED_STEP_MS = 1000 / 60;
        let lastFrameTime = performance.now(), accumulatorMs = 0;

        function stepSimulationOnce() {
            state.time++;
            if (state.fireCooldown > 0) state.fireCooldown--;
            if ((state.autoFire || state.manualHold) && state.fireCooldown <= 0) {
                fireBall();
                state.fireCooldown = (state.machineMode === 'BONUS' || state.machineMode === 'BURST_ST' || state.machineMode === 'ECHO_TIME') ? 10 : 14;
            }
            updatePhysics();
            updateSlotMachine();
        }

        function gameLoop(now) {
            try {
                const dt = Math.min(80, Math.max(0, now - lastFrameTime));
                lastFrameTime = now; accumulatorMs += dt;
                let maxCatchup = 4;
                while (accumulatorMs >= FIXED_STEP_MS && maxCatchup > 0) {
                    stepSimulationOnce(); accumulatorMs -= FIXED_STEP_MS; maxCatchup--;
                }
                render();
            } catch (err) { console.error('Pachinko loop error:', err); }
            requestAnimationFrame(gameLoop);
        }

        function initGame() {
            try {
                buildPlayfield(); fitMobileCabinet(); bindControls();
                updatePowerUI(50); updateHUD(); updateAutoButtonUI(); drawSlumpGraph();
                lastFrameTime = performance.now(); requestAnimationFrame(gameLoop);
            } catch (err) { console.error('Pachinko init error:', err); }
        }
        document.readyState === 'loading' ? document.addEventListener('DOMContentLoaded', initGame) : initGame();
    </script>
    <script src="https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2"></script>
    <script src="auth-db.js?v=4"></script>
</body>
</html></title>
    <script src="https://cdn.tailwindcss.com"></script>
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Chakra+Petch:wght@600;700&family=Noto+Sans+TC:wght@500;700;900&family=Noto+Serif+TC:wght@900&display=swap" rel="stylesheet">
    <style>
        * { box-sizing: border-box; -webkit-tap-highlight-color: transparent; user-select: none; }
        body {
            font-family: 'Noto Sans TC', 'Chakra Petch', sans-serif;
            background: radial-gradient(circle at 50% 15%, rgba(109, 40, 217, 0.28) 0%, rgba(13, 12, 26, 0.94) 55%, #05050a 100%);
            color: #f1f5f9;
            margin: 0;
            overflow-x: hidden;
        }
        .font-digital { font-family: 'Chakra Petch', 'Noto Sans TC', monospace; font-variant-numeric: tabular-nums; }
        .cabinet-shell {
            background: linear-gradient(155deg, #27124d 0%, #120d24 45%, #1c1233 100%);
            border: 2.5px solid #7c3aed;
            box-shadow: 0 0 0 2px #090612, 0 18px 45px rgba(0,0,0,0.9), inset 0 2px 8px rgba(168,85,247,0.35);
            position: relative;
            transition: box-shadow 0.25s ease, border-color 0.25s ease;
        }
        .cabinet-shell.mode-reach {
            border-color: #ef4444;
            box-shadow: 0 0 34px rgba(239,68,68,0.65), 0 18px 45px rgba(0,0,0,0.9), inset 0 0 18px rgba(249,115,22,0.45);
        }
        .cabinet-shell.mode-burst { border-color: #34d399; animation: burstGlow 0.55s infinite alternate; }
        @keyframes burstGlow {
            0% { box-shadow: 0 0 30px rgba(52,211,153,0.75), 0 0 60px rgba(56,189,248,0.5); }
            100% { box-shadow: 0 0 38px rgba(251,191,36,0.85), 0 0 65px rgba(239,68,68,0.55); }
        }
        .led-strip {
            width: 7px;
            border-radius: 999px;
            background: linear-gradient(180deg, #fbbf24, #34d399, #38bdf8, #f87171, #d97706, #fbbf24);
            background-size: 100% 300%;
            animation: ledFlow 3.5s linear infinite;
            box-shadow: 0 0 10px rgba(52,211,153,0.5);
        }
        @media (min-width: 1024px) { .led-strip { width: 9px; } }
        .mode-reach .led-strip {
            background: linear-gradient(180deg, #ef4444, #fbbf24, #ef4444);
            background-size: 100% 200%;
            animation: ledFlow 0.35s linear infinite;
            box-shadow: 0 0 16px rgba(239,68,68,0.95);
        }
        .mode-burst .led-strip {
            background: linear-gradient(180deg, #34d399, #fbbf24, #38bdf8, #ef4444, #34d399);
            background-size: 100% 400%;
            animation: ledFlow 0.3s linear infinite;
            box-shadow: 0 0 20px rgba(251,191,36,0.95);
        }
        @keyframes ledFlow { 0% { background-position: 0% 0%; } 100% { background-position: 0% 300%; } }
        @keyframes cabinetShake {
            0%,100% { transform: translate(0,0); } 20% { transform: translate(-5px,3px); }
            40% { transform: translate(5px,-3px); } 60% { transform: translate(-4px,-2px); } 80% { transform: translate(4px,2px); }
        }
        .shake-active { animation: cabinetShake 0.24s ease-in-out infinite; }
        @keyframes vibrateShake {
            0%,100% { transform: translate(0,0); } 25% { transform: translate(-2px,1px); }
            50% { transform: translate(2px,-1px); } 75% { transform: translate(-1.5px,-1px); }
        }
        .vibrate-active {
            animation: vibrateShake 0.09s linear infinite;
            border-color: #fde047 !important;
            box-shadow: 0 0 26px rgba(253,224,71,0.9), 0 0 46px rgba(239,68,68,0.7) !important;
        }
        .custom-scroll::-webkit-scrollbar { width: 6px; }
        .custom-scroll::-webkit-scrollbar-track { background: #0c0817; border-radius: 999px; }
        .custom-scroll::-webkit-scrollbar-thumb { background: #6d28d9; border-radius: 999px; }
        .arcade-btn {
            position: relative;
            transition: transform 0.1s ease, box-shadow 0.2s ease;
            box-shadow: 0 4px 0 rgba(0,0,0,0.65), inset 0 1px 1px rgba(255,255,255,0.35);
            cursor: pointer;
        }
        .arcade-btn:active { transform: translateY(2px); box-shadow: 0 1px 0 rgba(0,0,0,0.65), inset 0 1px 1px rgba(255,255,255,0.2); }
        .burst-lever {
            background: linear-gradient(180deg, #9333ea 0%, #6b21a8 45%, #3b0764 100%);
            border: 2px solid #34d399;
            box-shadow: 0 5px 0 #1e0538, 0 0 14px rgba(52,211,153,0.35), inset 0 2px 5px rgba(255,255,255,0.45);
            transition: all 0.12s ease;
            cursor: pointer;
        }
        .burst-lever:active { transform: translateY(3px) scale(0.97); box-shadow: 0 2px 0 #1e0538, 0 0 24px rgba(52,211,153,0.9); }
        .burst-lever.lever-prompt {
            animation: leverPulse 0.38s ease-in-out infinite alternate;
            border-color: #fde047;
            background: linear-gradient(180deg, #ef4444 0%, #dc2626 50%, #7f1d1d 100%);
        }
        @keyframes leverPulse {
            0% { transform: scale(1); box-shadow: 0 5px 0 #450a0a, 0 0 16px rgba(251,191,36,0.8); }
            100% { transform: scale(1.05); box-shadow: 0 5px 0 #450a0a, 0 0 34px rgba(239,68,68,1), 0 0 52px rgba(251,191,36,0.9); }
        }
        .handle-outer {
            width: 114px; height: 114px; border-radius: 50%;
            background: conic-gradient(from 225deg, #1e1b2e 0deg, #34d399 115deg, #38bdf8 195deg, #ef4444 270deg, #1e1b2e 270deg);
            padding: 6px; box-shadow: 0 8px 22px rgba(0,0,0,0.75), inset 0 2px 6px rgba(255,255,255,0.2);
            cursor: grab; touch-action: none;
        }
        .handle-outer:active { cursor: grabbing; }
        .handle-dial {
            width: 100%; height: 100%; border-radius: 50%;
            background: radial-gradient(circle at 32% 28%, #581c87 0%, #2e1065 45%, #0f071c 100%);
            border: 3px solid #a855f7; position: relative;
            box-shadow: inset 0 4px 10px rgba(255,255,255,0.2), inset 0 -6px 12px rgba(0,0,0,0.85);
            display: flex; align-items: center; justify-content: center;
        }
        .handle-pointer {
            position: absolute; top: 7px; left: 50%; transform: translateX(-50%);
            width: 9px; height: 22px; border-radius: 5px;
            background: linear-gradient(180deg, #34d399, #059669); box-shadow: 0 0 10px #34d399;
        }
        .canvas-wrapper {
            position: relative; width: 100%; aspect-ratio: 480 / 720;
            background: #07060d; border-radius: 14px; overflow: hidden;
            box-shadow: inset 0 0 30px rgba(0,0,0,0.95);
        }
        @media (min-width: 1024px) { .canvas-wrapper { border-radius: 18px; } }
        canvas { display: block; width: 100%; height: 100%; }
        .glass-glare {
            pointer-events: none; position: absolute; inset: 0; border-radius: inherit;
            background: linear-gradient(125deg, rgba(255,255,255,0.06) 0%, rgba(255,255,255,0.01) 34%, transparent 38%, transparent 100%);
        }
        .led-digit { text-shadow: 0 0 10px currentColor; }
        .toast-enter { animation: toastSlide 0.28s cubic-bezier(0.16, 1, 0.3, 1) forwards; }
        @keyframes toastSlide { from { opacity: 0; transform: translate(-50%, -14px); } to { opacity: 1; transform: translate(-50%, 0); } }
    </style>
</head>
<body class="h-[100dvh] overflow-hidden flex flex-col max-lg:!pt-1 lg:h-auto lg:min-h-screen lg:overflow-y-auto lg:items-center lg:justify-center lg:p-4">

    <!-- 頂部浮動提示訊息 -->
    <div id="toast-container" class="fixed top-12 lg:top-4 left-1/2 -translate-x-1/2 z-50 pointer-events-none flex flex-col gap-1.5 items-center w-max max-w-[92vw]"></div>

    <!-- 手機版：抽屜背景遮罩 -->
    <div id="drawer-backdrop" class="fixed inset-0 z-40 bg-black/70 backdrop-blur-xs hidden lg:hidden"></div>

    <!-- 手機版專用頂部列（左上抽屜鈕 + 縮小版餘額與鋼珠；右側保留給帳號主控台） -->
    <header class="lg:hidden shrink-0 w-full px-2 pt-1 pb-1 flex flex-col gap-1">
        <div class="h-9 flex items-center justify-between">
            <div class="flex items-center gap-1.5">
                <button id="btn-open-drawer" type="button" class="arcade-btn px-2.5 py-1.5 rounded-xl text-[11px] font-black bg-[#1b1332] text-purple-100 border border-purple-500/70 flex items-center gap-1">
                    <span>☰</span><span>詳細資訊</span>
                </button>
                <span id="m-mode-badge" class="px-2 py-0.5 rounded-full text-[10px] font-bold bg-purple-950/90 text-emerald-300 border border-emerald-400/50">通常</span>
            </div>
        </div>
        <!-- 縮小版餘額、剩餘鋼珠與左/右打提示 -->
        <div class="flex items-center justify-between gap-1.5 bg-[#100b1d]/95 border border-purple-800/70 rounded-xl px-2.5 py-1">
            <div class="flex items-center gap-2.5">
                <div class="flex items-baseline gap-1">
                    <span class="text-[10px] text-purple-300/80 font-bold">餘額</span>
                    <span id="m-ui-wallet" class="font-digital text-xs font-black text-slate-100">$29,000</span>
                </div>
                <div class="w-px h-3 bg-purple-800/80"></div>
                <div class="flex items-baseline gap-1">
                    <span class="text-[10px] text-purple-300/80 font-bold">鋼珠</span>
                    <span id="m-ui-balls" class="font-digital text-xs font-black text-amber-400">250</span>
                </div>
            </div>
            <span id="m-aim-text" class="text-[10px] font-bold text-emerald-300 truncate">🎯 左打 50%</span>
        </div>
    </header>

    <!-- 主容器：手機免滑動垂直填滿 / 桌機經典雙欄 -->
    <main class="flex-1 min-h-0 w-full max-w-5xl mx-auto px-2 pb-1.5 lg:p-0 flex flex-col lg:flex-row lg:items-start lg:justify-center gap-1.5 lg:gap-4">

        <!-- 左欄：桌機餘額看板 + 彈珠盤主體 -->
        <div class="flex-1 min-h-0 flex flex-col lg:flex-none lg:w-full lg:max-w-[490px] lg:gap-3">

            <!-- 桌機版頂部核心資訊卡（手機版由上方精簡列取代） -->
            <div class="hidden lg:block bg-[#0e0b18]/95 border border-purple-700/70 rounded-2xl p-3 shadow-xl backdrop-blur">
                <div class="flex items-center justify-between mb-2 gap-2">
                    <div class="flex items-center gap-2 min-w-0">
                        <span class="inline-block w-2.5 h-2.5 shrink-0 rounded-full bg-emerald-400 animate-pulse shadow-[0_0_8px_#34d399]"></span>
                        <h1 class="text-sm font-black tracking-wider bg-gradient-to-r from-amber-300 via-emerald-300 to-sky-300 bg-clip-text text-transparent truncate">
                            五行覺醒：元素之陣
                        </h1>
                    </div>
                    <div class="flex items-center gap-1.5 shrink-0">
                        <span class="px-2 py-0.5 rounded-md text-[10px] font-digital font-bold bg-indigo-950/90 text-cyan-300 border border-cyan-500/40">1/99 輕量</span>
                        <div id="mode-badge" class="px-2.5 py-0.5 rounded-full text-[11px] font-bold tracking-wider bg-purple-950/90 text-emerald-300 border border-emerald-400/50">
                            通常模式
                        </div>
                    </div>
                </div>
                <div class="grid grid-cols-2 gap-2 text-center">
                    <div class="bg-[#151024] rounded-xl py-1.5 px-2 border border-purple-900/70">
                        <div class="text-[10px] text-purple-300/80 font-bold">錢包餘額</div>
                        <div id="ui-wallet" class="font-digital text-lg font-bold text-slate-100">$29,000</div>
                    </div>
                    <div class="bg-[#151024] rounded-xl py-1.5 px-2 border border-purple-900/70">
                        <div class="text-[10px] text-purple-300/80 font-bold">持有鋼珠</div>
                        <div id="ui-balls" class="font-digital text-lg font-bold text-amber-400 led-digit">250</div>
                    </div>
                </div>
            </div>

            <!-- 彈珠盤自動縮放舞台 -->
            <div id="stage-area" class="flex-1 min-h-0 w-full flex items-center justify-center lg:block">
                <div id="cabinet-shell" class="cabinet-shell rounded-[20px] lg:rounded-[26px] p-1.5 lg:p-3 flex items-stretch gap-1.5 lg:gap-2">
                    <div class="led-strip shrink-0"></div>
                    <div class="canvas-wrapper lg:flex-1">
                        <canvas id="pachinko-canvas"></canvas>
                        <div class="glass-glare"></div>
                    </div>
                    <div class="led-strip shrink-0"></div>
                </div>
            </div>
        </div>

        <!-- 右欄：操控台 + 詳細資訊（手機端為左上角側邊抽屜，桌機端直接展開） -->
        <div class="shrink-0 w-full lg:max-w-[340px] flex flex-col lg:gap-3">

            <!-- 主操控台 -->
            <div class="bg-[#110d1e]/95 border border-purple-700/70 rounded-2xl p-2 lg:p-4 shadow-2xl flex flex-col gap-1.5 lg:gap-3">

                <!-- 桌機版左打 / 右打提示橫幅 -->
                <div id="aim-banner" class="hidden lg:flex rounded-xl px-3 py-2 text-xs font-bold items-center justify-between bg-[#1a132e] border border-emerald-400/45 text-emerald-200 transition-colors">
                    <span id="aim-banner-text">🎯 建議：左打（50%）瞄準中央開獎口</span>
                    <span id="prob-tag" class="font-digital text-[11px] px-2 py-0.5 rounded bg-purple-950 text-emerald-300 border border-purple-600/50">1/99</span>
                </div>

                <!-- 換珠與結算列 -->
                <div class="lg:bg-[#161026] lg:p-2.5 lg:rounded-xl lg:border lg:border-amber-500/35 flex flex-col gap-1.5">
                    <div class="hidden lg:flex items-center justify-between text-[11px]">
                        <span class="font-bold text-amber-300">🪙 換珠機</span>
                        <span class="font-digital text-purple-300/90">每珠4元 / 28珠兌換</span>
                    </div>
                    <div class="grid grid-cols-3 gap-1.5">
                        <button id="btn-rent-500" type="button" class="arcade-btn py-1.5 lg:py-2 px-1 rounded-lg text-[11px] font-black bg-gradient-to-b from-amber-600 to-amber-800 text-white border border-amber-300/60">
                            換珠 500元
                        </button>
                        <button id="btn-rent-1000" type="button" class="arcade-btn py-1.5 lg:py-2 px-1 rounded-lg text-[11px] font-black bg-gradient-to-b from-orange-500 to-red-700 text-white border border-amber-300/70">
                            換珠 1000元
                        </button>
                        <button id="btn-cashout" type="button" class="arcade-btn py-1.5 lg:py-2 px-1 rounded-lg text-[11px] font-black bg-gradient-to-b from-emerald-600 to-teal-900 text-emerald-100 border border-emerald-400/60">
                            🏆 結算兌現
                        </button>
                    </div>
                </div>

                <!-- 發射按鈕 + 元素推桿 + 桌機力道手把 -->
                <div class="flex items-center justify-between gap-2 lg:gap-3">
                    <div class="grid grid-cols-3 lg:flex lg:flex-col gap-1.5 lg:gap-2.5 flex-1">
                        <button id="btn-auto" type="button" class="arcade-btn w-full py-2 lg:py-2.5 px-1.5 lg:px-3 rounded-xl font-bold text-[11px] lg:text-sm bg-gradient-to-b from-purple-600 to-purple-900 text-white border border-purple-400/60 flex items-center justify-center gap-1.5">
                            <span id="auto-dot" class="w-2 h-2 lg:w-2.5 lg:h-2.5 rounded-full bg-slate-200 shrink-0"></span>
                            <span id="auto-label" class="truncate">自動發射</span>
                        </button>
                        <button id="btn-manual" type="button" class="arcade-btn w-full py-2 lg:py-2.5 px-1.5 lg:px-3 rounded-xl font-bold text-[11px] lg:text-sm bg-gradient-to-b from-zinc-700 to-zinc-900 text-zinc-100 border border-zinc-500/60 truncate">
                            按住發射
                        </button>
                        <button id="btn-lever" type="button" class="burst-lever w-full py-2 lg:py-2.5 px-1.5 lg:px-3 rounded-xl font-black text-[11px] lg:text-base text-white flex items-center justify-center gap-1">
                            <span>⚡</span><span class="truncate">元素推桿</span>
                        </button>
                    </div>

                    <!-- 桌機版力道轉盤手把 -->
                    <div class="hidden lg:flex flex-col items-center gap-1 shrink-0">
                        <div id="handle-outer" class="handle-outer" title="拖曳旋轉調整發射力道">
                            <div id="handle-dial" class="handle-dial">
                                <div class="handle-pointer"></div>
                                <div class="text-center pointer-events-none">
                                    <div class="text-[9px] text-purple-200 font-bold tracking-widest">發射力道</div>
                                    <div id="power-value" class="font-digital text-xl font-bold text-emerald-400 leading-none">50%</div>
                                </div>
                            </div>
                        </div>
                        <span class="text-[11px] text-purple-300/80 font-medium">拖曳調整力道</span>
                    </div>
                </div>

                <!-- 力道調整 + 左打 / 右打 -->
                <div class="bg-[#161026] px-2 py-1.5 lg:p-3 rounded-xl border border-purple-900/70 flex flex-col gap-1.5 lg:gap-2">
                    <div class="hidden lg:flex items-center justify-between text-xs">
                        <span class="text-purple-300/80 font-bold">發射力道</span>
                        <span id="zone-label" class="font-bold text-emerald-400">左打黃金區（瞄準中央開獎口）</span>
                    </div>
                    <div class="flex items-center gap-1.5 lg:flex-col lg:items-stretch">
                        <button id="preset-left" type="button" class="arcade-btn shrink-0 px-2.5 py-1.5 lg:hidden rounded-lg text-[11px] font-bold bg-gradient-to-b from-purple-700 to-indigo-900 text-purple-100 border border-purple-400/50">
                            ⬅️ 左打
                        </button>
                        <div class="flex-1 flex items-center gap-1.5">
                            <input id="power-slider" type="range" min="25" max="100" value="50" class="w-full accent-emerald-400 cursor-pointer h-2 bg-purple-950 rounded-lg">
                            <span id="m-power-value" class="lg:hidden font-digital text-[11px] font-bold text-emerald-400 w-8 text-right shrink-0">50%</span>
                        </div>
                        <button id="preset-right" type="button" class="arcade-btn shrink-0 px-2.5 py-1.5 lg:hidden rounded-lg text-[11px] font-bold bg-gradient-to-b from-orange-500 to-red-700 text-white border border-amber-300/60">
                            右打 ➡️
                        </button>
                        <div class="hidden lg:grid grid-cols-2 gap-2 mt-1">
                            <button id="preset-left-lg" type="button" class="arcade-btn py-2 px-2 rounded-lg text-xs font-bold bg-gradient-to-b from-purple-700 to-indigo-900 text-purple-100 border border-purple-400/50">
                                ⬅️ 左打（50%）
                            </button>
                            <button id="preset-right-lg" type="button" class="arcade-btn py-2 px-2 rounded-lg text-xs font-bold bg-gradient-to-b from-orange-500 to-red-700 text-white border border-amber-300/60">
                                ➡️ 右打（90%）
                            </button>
                        </div>
                    </div>
                </div>

                <!-- 系統功能按鈕列（已移除倍速與獨立音效鈕） -->
                <div class="grid grid-cols-2 gap-1.5 lg:gap-2">
                    <button id="btn-settings" type="button" class="arcade-btn py-1.5 lg:py-2 px-2 rounded-xl text-xs font-bold bg-gradient-to-b from-purple-700 to-purple-950 text-amber-300 border border-amber-400/60 flex items-center justify-center gap-1">
                        <span>⚙️</span><span>設定</span>
                    </button>
                    <button id="btn-help" type="button" class="arcade-btn py-1.5 lg:py-2 px-2 rounded-xl text-xs font-bold bg-[#1c1530] text-purple-200 border border-purple-700/70 flex items-center justify-center gap-1">
                        <span>📖</span><span>規則說明</span>
                    </button>
                </div>
            </div>

            <!-- 詳細資訊面板（手機端：左上角可收合抽屜；桌機端：固定右側面板） -->
            <aside id="detail-drawer" class="fixed inset-y-0 left-0 z-50 w-[86vw] max-w-[340px] -translate-x-full transition-transform duration-300 bg-[#0d091a] border-r-2 border-purple-600/80 p-3.5 overflow-y-auto custom-scroll shadow-2xl flex flex-col gap-3 lg:static lg:translate-x-0 lg:w-full lg:max-w-none lg:z-auto lg:bg-[#110d1e]/95 lg:border lg:border-purple-700/70 lg:rounded-2xl lg:p-3.5 lg:shadow-xl lg:overflow-visible">

                <!-- 手機抽屜頂部標題與關閉鈕 -->
                <div class="flex lg:hidden items-center justify-between border-b border-purple-800/70 pb-2.5">
                    <div>
                        <h2 class="text-sm font-black bg-gradient-to-r from-amber-300 via-emerald-300 to-sky-300 bg-clip-text text-transparent">五行覺醒：元素之陣</h2>
                        <div class="text-[10px] text-purple-300/80">1/99 輕量・詳細數據與戰績</div>
                    </div>
                    <button id="btn-close-drawer" type="button" class="w-8 h-8 rounded-full bg-purple-950 hover:bg-purple-800 text-purple-200 font-bold flex items-center justify-center">✕</button>
                </div>

                <!-- 收支與轉數數據格 -->
                <div class="grid grid-cols-2 gap-1.5 text-center">
                    <div class="bg-[#151024] rounded-xl py-1.5 px-2 border border-purple-900/70">
                        <div class="text-[10px] text-purple-300/80 font-bold">本局投入</div>
                        <div id="ui-invested" class="font-digital text-sm font-bold text-rose-300">$1,000</div>
                    </div>
                    <div class="bg-[#151024] rounded-xl py-1.5 px-2 border border-purple-900/70">
                        <div class="text-[10px] text-purple-300/80 font-bold">目前帳面損益</div>
                        <div id="ui-profit" class="font-digital text-sm font-bold text-red-400">-$107</div>
                    </div>
                </div>
                <div class="grid grid-cols-3 gap-1.5 text-center">
                    <div class="bg-[#151024] rounded-xl py-1.5 px-1 border border-purple-900/70">
                        <div class="text-[10px] text-purple-300/80 font-bold">現轉 / 總轉</div>
                        <div id="ui-spins" class="font-digital text-sm font-bold text-emerald-400 led-digit">0/0</div>
                    </div>
                    <div class="bg-[#151024] rounded-xl py-1.5 px-1 border border-purple-900/70">
                        <div class="text-[10px] text-purple-300/80 font-bold">每250珠轉數</div>
                        <div id="ui-rot-rate" class="font-digital text-sm font-bold text-cyan-300 led-digit">--.-</div>
                    </div>
                    <div class="bg-[#151024] rounded-xl py-1.5 px-1 border border-purple-900/70">
                        <div class="text-[10px] text-purple-300/80 font-bold">大獎 / 連莊</div>
                        <div id="ui-jackpots" class="font-digital text-sm font-bold text-red-400 led-digit">0 / 0</div>
                    </div>
                </div>

                <!-- 差珠走勢圖 -->
                <div>
                    <div class="flex items-center justify-between mb-1">
                        <span class="text-xs font-bold text-purple-200">📈 差珠走勢圖</span>
                        <span class="text-[11px] text-purple-300/80 font-digital">淨增減：<b id="ui-net-balls" class="text-slate-200">0</b> 珠</span>
                    </div>
                    <div class="h-24 bg-[#090612] rounded-xl border border-purple-900/70 p-1 overflow-hidden">
                        <canvas id="slump-canvas"></canvas>
                    </div>
                </div>

                <!-- 大獎歷史紀錄 -->
                <div>
                    <div class="flex items-center justify-between mb-1">
                        <span class="text-xs font-bold text-purple-200">📊 大獎歷史（開獎轉數）</span>
                        <span class="text-[11px] text-purple-300/80 font-digital">最高持珠：<b id="ui-max-balls" class="text-amber-300">250</b></span>
                    </div>
                    <div id="history-bars" class="h-14 bg-[#090612] rounded-xl border border-purple-900/70 p-2 flex items-end gap-1.5 overflow-hidden">
                        <div class="w-full h-full flex items-center justify-center text-[11px] text-purple-400/70">
                            尚無大獎紀錄 — 左打瞄準開獎口！
                        </div>
                    </div>
                </div>

                <!-- 即時戰報 -->
                <div class="bg-[#090612] rounded-lg px-2.5 py-1.5 border border-purple-900/70 flex items-center gap-2 overflow-hidden">
                    <span class="text-[10px] px-1.5 py-0.5 rounded bg-purple-700 text-white font-black shrink-0">戰報</span>
                    <div id="event-log" class="text-xs text-purple-100 truncate">已投入 $1,000（250珠）開局！按「自動發射」開玩！</div>
                </div>
            </aside>
        </div>
    </main>

    <!-- ⚙️ 設定 Modal（僅音量控制、靜音與自動扣錢補鋼珠） -->
    <div id="settings-modal" class="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm hidden items-center justify-center p-4">
        <div class="bg-[#130e24] border-2 border-purple-500/80 rounded-2xl max-w-sm w-full flex flex-col shadow-2xl text-slate-200 overflow-hidden">
            <div class="p-4 border-b border-purple-800/70 flex items-center justify-between bg-[#181130]">
                <h2 class="text-base sm:text-lg font-black text-amber-300 flex items-center gap-2">⚙️ 設定</h2>
                <button id="close-settings" type="button" class="w-8 h-8 rounded-full bg-purple-950 hover:bg-purple-800 text-purple-200 font-bold flex items-center justify-center">✕</button>
            </div>
            <div class="p-4 space-y-4 text-xs">
                <div class="bg-[#0d0919] p-3.5 rounded-xl border border-purple-800/60 space-y-3">
                    <div class="font-bold text-emerald-400 flex items-center justify-between">
                        <span>🔊 音效與音量</span>
                        <label class="flex items-center gap-1.5 cursor-pointer text-purple-200">
                            <input id="cfg-mute" type="checkbox" class="accent-rose-400 w-4 h-4">
                            <span>靜音</span>
                        </label>
                    </div>
                    <label class="flex flex-col gap-1.5">
                        <div class="flex justify-between">
                            <span class="text-purple-200">音量大小</span>
                            <b id="val-volume" class="font-digital text-emerald-400">100%</b>
                        </div>
                        <input id="cfg-volume" type="range" min="0" max="100" value="100" class="w-full accent-emerald-400 cursor-pointer">
                    </label>
                </div>
                <div class="bg-[#0d0919] p-3.5 rounded-xl border border-purple-800/60">
                    <label class="flex items-center justify-between gap-3 cursor-pointer">
                        <div>
                            <div class="font-bold text-amber-300">🪙 自動扣錢補鋼珠</div>
                            <div class="text-[11px] text-purple-300/80 mt-0.5">鋼珠用完時自動從錢包扣 $500 續打</div>
                        </div>
                        <input id="cfg-auto-rent" type="checkbox" class="accent-emerald-400 w-4 h-4 shrink-0">
                    </label>
                </div>
            </div>
            <div class="p-3.5 border-t border-purple-800/70 bg-[#181130]">
                <button id="btn-apply-settings" type="button" class="arcade-btn w-full py-2.5 rounded-xl font-black text-sm bg-gradient-to-r from-purple-600 to-emerald-600 text-white border border-emerald-400/60">
                    套用設定並繼續遊玩
                </button>
            </div>
        </div>
    </div>

    <!-- 🏆 持珠結算兌現單 Modal -->
    <div id="cashout-modal" class="fixed inset-0 z-50 bg-black/85 backdrop-blur-sm hidden items-center justify-center p-4">
        <div class="bg-[#140e24] border-2 border-amber-400/80 rounded-2xl max-w-sm w-full p-5 shadow-2xl text-slate-100">
            <div class="text-center border-b border-purple-800/70 pb-3 mb-3">
                <div class="text-xs font-bold tracking-widest text-amber-400">元素遊藝場・結算櫃台</div>
                <h2 class="text-xl font-black mt-0.5 text-white">🏆 持珠結算兌現單</h2>
            </div>
            <div class="space-y-2 text-xs sm:text-sm font-digital">
                <div class="flex justify-between"><span class="text-purple-300">結算持珠數</span><b id="co-balls" class="text-amber-300">0 珠</b></div>
                <div class="flex justify-between"><span class="text-purple-300">適用費率</span><b class="text-slate-200">每珠4元 / 28珠兌換</b></div>
                <div class="flex justify-between"><span class="text-purple-300">可兌換金額</span><b id="co-cash" class="text-emerald-400">$0</b></div>
                <div class="flex justify-between"><span class="text-purple-300">本局總投入</span><b id="co-invested" class="text-rose-300">$0</b></div>
                <div class="flex justify-between pt-2 border-t border-purple-800/70 text-base">
                    <span class="font-bold text-white">本局最終損益</span>
                    <b id="co-profit" class="font-black">$0</b>
                </div>
                <div class="flex justify-between text-xs pt-1 text-purple-300/80">
                    <span>實測轉率</span><span id="co-rot-rate">--.- 轉/250珠</span>
                </div>
            </div>
            <div id="co-verdict" class="mt-3 p-2.5 rounded-xl text-center text-xs font-bold bg-purple-950/80 border border-purple-700/70 text-purple-100"></div>
            <div class="grid grid-cols-2 gap-2 mt-4">
                <button id="btn-cashout-cancel" type="button" class="arcade-btn py-2.5 rounded-xl font-bold text-xs bg-zinc-800 text-zinc-200 border border-zinc-600">繼續遊玩</button>
                <button id="btn-cashout-confirm" type="button" class="arcade-btn py-2.5 rounded-xl font-bold text-xs bg-gradient-to-r from-amber-500 to-emerald-600 text-white border border-amber-300/70">確認結算入袋</button>
            </div>
        </div>
    </div>

    <!-- 📖 規則說明 Modal -->
    <div id="help-modal" class="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm hidden items-center justify-center p-3 sm:p-4">
        <div class="bg-[#130e24] border-2 border-purple-500/70 rounded-2xl max-w-lg w-full max-h-[86vh] flex flex-col shadow-2xl text-slate-200 overflow-hidden">
            <div class="p-4 border-b border-purple-800/70 bg-[#181130] flex items-center justify-between">
                <h2 class="text-base sm:text-lg font-black text-emerald-400">📖 五行元素柏青哥・新手秒懂規則</h2>
                <button id="close-help" type="button" class="w-8 h-8 rounded-full bg-purple-950 hover:bg-purple-800 text-purple-200 font-bold flex items-center justify-center">✕</button>
            </div>
            <div class="p-4 overflow-y-auto custom-scroll space-y-3 text-xs sm:text-sm leading-relaxed text-purple-100/90">
                <div class="bg-[#0d0919] p-3 rounded-xl border border-purple-800/60">
                    <div class="font-black text-amber-300 mb-1">一、最基本怎麼玩？（3 步驟上手）</div>
                    <ul class="list-disc pl-4 space-y-1">
                        <li>點擊 <b class="text-white">「自動發射」</b>（或按住空白鍵），鋼珠就會射入盤面。</li>
                        <li>鋼珠掉進正中央綠色 <b class="text-emerald-400">【開獎口】</b> 時，轉輪會轉動抽獎（最多排隊 4 次，顯示於螢幕下方 4 顆光球）。</li>
                        <li>轉出 <b class="text-amber-300">3 個相同的元素數字</b> 即中大獎！</li>
                    </ul>
                </div>
                <div class="bg-[#0d0919] p-3 rounded-xl border border-purple-800/60">
                    <div class="font-black text-cyan-300 mb-1">二、核心技巧：「左打」與「右打」切換時機</div>
                    <ul class="list-disc pl-4 space-y-1">
                        <li><b class="text-emerald-300">平常抽獎（通常模式）→ 按「⬅️ 左打（50%）」</b>：集中瞄準中央【開獎口】。</li>
                        <li><b class="text-orange-300">中大獎、爆發、迴響模式 → 立刻按「➡️ 右打（90%）」</b>：領大獎時右下方金色【大獎口】開啟（每進一球 +15 珠）；爆發／迴響時右側綠色【爆發口】開啟，可高速連抽。</li>
                    </ul>
                </div>
                <div class="bg-[#0d0919] p-3 rounded-xl border border-purple-800/60">
                    <div class="font-black text-emerald-400 mb-1">三、九大元素與三種特殊狀態</div>
                    <ul class="list-disc pl-4 space-y-1">
                        <li><b class="text-amber-300">奇數大獎（1金、3水、5土、7光、9雷）</b>：領完獎直衝 <b class="text-emerald-400">「🔥 元素爆發模式（30轉）」</b>，中獎率暴增至 1/28（7光、9雷固定最高 8 輪大獎）。</li>
                        <li><b class="text-sky-300">偶數大獎（2木、4火、6風、8冰）</b>：有機會觸發「五行昇格試煉」直接進入爆發；若未昇格則進入 <b class="text-cyan-300">「🌀 元素迴響模式（25轉）」</b>，期間再中一次即逆轉進爆發！</li>
                        <li><b class="text-red-400">隱藏事件「1・3・5 五行暴走」</b>：停出「1金－3水－5土」直接覺醒衝進爆發模式！</li>
                    </ul>
                </div>
                <div class="bg-[#0d0919] p-3 rounded-xl border border-purple-800/60">
                    <div class="font-black text-fuchsia-300 mb-1">四、大獎前兆怎麼看？</div>
                    <ul class="list-disc pl-4 space-y-1">
                        <li><b class="text-white">排隊光球期待度</b>：藍 ＜ 綠 ＜ 紅 ＜ 金 ＜ <b class="text-amber-300">七彩極光球（必中！）</b>。</li>
                        <li><b class="text-white">互動推桿</b>：對決災獸時若 <b class="text-amber-300">「⚡ 元素推桿」</b> 閃爍，點按鈕或按 <b class="text-white">Enter</b> 即可發動總攻。</li>
                    </ul>
                </div>
                <div class="bg-[#0d0919] p-3 rounded-xl border border-purple-800/60">
                    <div class="font-black text-rose-300 mb-1">五、資金與存檔規則</div>
                    <ul class="list-disc pl-4 space-y-1">
                        <li>新帳號初始本金為 $30,000（250 珠 + 錢包 $29,000），無免費補金按鈕，資金歸零即結束挑戰；隨時可按 <b class="text-emerald-300">「🏆 結算兌現」</b> 換回現金。</li>
                        <li>可在「⚙️ 設定」調整音效音量或開啟自動扣錢補鋼珠；詳細數據與走勢圖在手機版收於左上角「☰ 詳細資訊」。</li>
                    </ul>
                </div>
            </div>
            <div class="p-3.5 border-t border-purple-800/70 bg-[#181130]">
                <button id="close-help-bottom" type="button" class="arcade-btn w-full py-2.5 rounded-xl font-bold text-sm bg-gradient-to-r from-purple-600 to-emerald-600 text-white border border-emerald-400/50">
                    我懂了，開始遊玩！
                </button>
            </div>
        </div>
    </div>

    <script>
        // ===================== 1. 街機合成音效引擎 =====================
        class ElementSoundEngine {
            constructor() { this.ctx = null; this.enabled = true; this.volume = 1.0; this.lastPinTime = 0; }
            unlock() {
                try {
                    if (!this.ctx) {
                        const AudioCtx = window.AudioContext || window.webkitAudioContext;
                        if (AudioCtx) this.ctx = new AudioCtx();
                    }
                    if (this.ctx && this.ctx.state === 'suspended') this.ctx.resume();
                } catch (e) {}
            }
            playTone(freq, type = 'sine', duration = 0.1, vol = 0.12, slideTo = null, delay = 0) {
                if (!this.enabled || !this.ctx) return;
                const finalVol = vol * this.volume;
                if (finalVol <= 0.0001) return;
                try {
                    const now = this.ctx.currentTime + delay;
                    const osc = this.ctx.createOscillator();
                    const gain = this.ctx.createGain();
                    osc.type = type;
                    osc.frequency.setValueAtTime(freq, now);
                    if (slideTo) osc.frequency.exponentialRampToValueAtTime(Math.max(20, slideTo), now + duration);
                    gain.gain.setValueAtTime(0.0001, now);
                    gain.gain.linearRampToValueAtTime(finalVol, now + 0.008);
                    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
                    osc.connect(gain); gain.connect(this.ctx.destination);
                    osc.start(now); osc.stop(now + duration + 0.03);
                } catch (e) {}
            }
            playLaunch() { this.playTone(155, 'triangle', 0.065, 0.12, 82); this.playTone(540, 'sine', 0.035, 0.05, 860, 0.01); }
            playPinHit(speed) {
                if (!this.enabled || !this.ctx) return;
                const now = performance.now();
                if (now - this.lastPinTime < 26) return;
                this.lastPinTime = now;
                const base = 1950 + Math.random() * 850;
                this.playTone(base, 'sine', 0.04, 0.032 * Math.min(1, speed / 12), base * 0.88);
            }
            playStartPocket(isVStart = false) {
                if (isVStart) { this.playTone(1046.5, 'triangle', 0.07, 0.14); this.playTone(1567.98, 'triangle', 0.12, 0.14, null, 0.05); }
                else { this.playTone(880, 'triangle', 0.08, 0.14); this.playTone(1318.5, 'triangle', 0.15, 0.14, null, 0.06); }
            }
            playSidePocket() { this.playTone(659.25, 'sine', 0.08, 0.12); this.playTone(987.77, 'sine', 0.13, 0.12, null, 0.05); }
            playAttackerHit(i) {
                const f = [523.25, 587.33, 659.25, 783.99, 880, 1046.5][i % 6];
                this.playTone(f, 'sawtooth', 0.08, 0.11); this.playTone(f * 2, 'triangle', 0.12, 0.11, null, 0.025);
            }
            playReelStop(i) { const f = [293.66, 349.23, 440][i % 3]; this.playTone(f, 'square', 0.075, 0.085, f * 0.82); }
            playWarningAlarm() { for (let i = 0; i < 3; i++) { this.playTone(880, 'sawtooth', 0.14, 0.11, 620, i * 0.22); this.playTone(440, 'square', 0.14, 0.06, 310, i * 0.22); } }
            playOmenForecast() { this.playTone(110, 'triangle', 0.22, 0.22, 55, 0); this.playTone(110, 'triangle', 0.22, 0.22, 55, 0.25); this.playTone(440, 'sawtooth', 0.45, 0.12, 440, 0.45); this.playTone(659.25, 'sawtooth', 0.45, 0.10, 659.25, 0.45); }
            playAuroraFlash() { for (let i = 0; i < 3; i++) { const t = i * 0.16; this.playTone(1568, 'sine', 0.07, 0.16, 2637, t); this.playTone(2093, 'triangle', 0.11, 0.14, 3136, t + 0.04); } }
            playBerserkRoar() { this.playTone(190, 'sawtooth', 0.75, 0.18, 72, 0); this.playTone(285, 'sawtooth', 0.70, 0.12, 108, 0.05); this.playTone(95, 'square', 0.65, 0.14, 48, 0.08); }
            playLeverBurst(isWin) { this.playTone(140, 'sawtooth', 0.3, 0.18, 52); this.playTone(580, 'square', 0.2, 0.12, isWin ? 1480 : 280, 0.04); if (isWin) this.playAuroraFlash(); }
            playFeverFanfare() {
                [{ f: 392, d: .12, t: 0 }, { f: 466.16, d: .12, t: .12 }, { f: 523.25, d: .14, t: .24 }, { f: 587.33, d: .14, t: .36 }, { f: 783.99, d: .35, t: .48 }, { f: 932.33, d: .20, t: .78 }, { f: 1046.5, d: .55, t: .96 }]
                .forEach(n => { this.playTone(n.f, 'sawtooth', n.d, 0.11, null, n.t); this.playTone(n.f * 0.5, 'triangle', n.d, 0.12, null, n.t); });
            }
            playRoundClear() { [523.25, 659.25, 783.99, 1046.5].forEach((f, i) => this.playTone(f, 'triangle', 0.14, 0.12, null, i * 0.065)); }
            playCoinInsert() { for (let i = 0; i < 6; i++) this.playTone(1400 + i * 160 + Math.random() * 120, 'sine', 0.045, 0.06, 900, i * 0.032); }
            playCashOut() { this.playTone(987.77, 'sine', 0.08, 0.13, null, 0); this.playTone(1318.5, 'sine', 0.22, 0.14, null, 0.08); }
            playVibrateOmen() { for (let i = 0; i < 6; i++) { this.playTone(62, 'sawtooth', 0.075, 0.16, 48, i * 0.085); this.playTone(124, 'square', 0.06, 0.07, 92, i * 0.085); } }
        }
        const sound = new ElementSoundEngine();

        // ===================== 2. 固定規格與遊戲狀態 =====================
        const hallConfig = {
            ballCost: 4, exchangeRatio: 0.8928, autoRent: false,
            normalDenom: 99, stDenom: 28, stSpins: 30, jitanSpins: 25,
            stEntryPct: 52, berserkPct: 0.4, normalRounds: 4, maxRounds: 8,
            hitsPerRound: 7, attackerReward: 15, startReward: 1, sideReward: 3,
            simpleMode: true, vibrateOmenUp: true
        };

        const LOGICAL_W = 480, LOGICAL_H = 720;
        const ELEMENT_SYMBOLS = [
            { num: 1, name: '金', color: '#facc15', glow: '#eab308', isOdd: true },
            { num: 2, name: '木', color: '#4ade80', glow: '#16a34a', isOdd: false },
            { num: 3, name: '水', color: '#38bdf8', glow: '#0284c7', isOdd: true },
            { num: 4, name: '火', color: '#f87171', glow: '#dc2626', isOdd: false },
            { num: 5, name: '土', color: '#fb923c', glow: '#c2410c', isOdd: true },
            { num: 6, name: '風', color: '#2dd4bf', glow: '#0d9488', isOdd: false },
            { num: 7, name: '光', color: '#fef08a', glow: '#34d399', isOdd: true, isSeven: true },
            { num: 8, name: '冰', color: '#93c5fd', glow: '#2563eb', isOdd: false },
            { num: 9, name: '雷', color: '#d8b4fe', glow: '#9333ea', isOdd: true, isNine: true }
        ];
        const ELEMENT_BOSSES = [
            { name: '赤炎魔像・熔岩核', color: '#fca5a5', core: '#ef4444', type: 'magma', stars: '★★☆' },
            { name: '玄冰晶體・極寒核', color: '#7dd3fc', core: '#38bdf8', type: 'crystal', stars: '★★★' },
            { name: '混沌巨獸・蝕界核', color: '#fdba74', core: '#f97316', type: 'chaos', stars: '★★★★' }
        ];
        const ELEMENT_OMENS = ['五行歸一・星辰共鳴', '決戰・混沌元素領域', '極光破曉・萬象覺醒', '天雷降世・最終試煉'];

        const state = {
            walletMoney: 29000, investedMoney: 1000, totalRentedBalls: 250,
            normalBallsSpent: 0, normalSpins: 0, slumpPoints: [0], slumpCounter: 0,
            balls: 250, maxBalls: 250, spins: 0, spinsSinceLastJackpot: 0,
            jackpots: 0, streak: 0, maxStreak: 0, jackpotHistory: [],
            power: 50, autoFire: false, manualHold: false, fireCooldown: 0, launchSpringAnim: 0,
            machineMode: 'NORMAL', stLeft: 0, jitanLeft: 0, retentions: [],
            slot: {
                phase: 'IDLE', timer: 0, currentTicket: null,
                reels: [{ pos: 6, speed: 0, target: 6, stopped: true, bounce: 0 }, { pos: 6, speed: 0, target: 6, stopped: true, bounce: 0 }, { pos: 6, speed: 0, target: 6, stopped: true, bounce: 0 }],
                leverWaiting: false, leverTriggered: false, vibrateFrames: 0,
                boss: ELEMENT_BOSSES[0], shieldHp: 1.0, omenTitle: '',
                cutInText: '', cutInSub: '', cutInAlpha: 0,
                bannerText: '五行覺醒：元素之陣', bannerSub: '左打瞄準中央開獎口',
                flashAlpha: 0, auroraFlashFrames: 0, crestFlareAnim: 0
            },
            bonus: { round: 0, maxRounds: 4, hitsInRound: 0, hitsPerRound: 7, totalPayout: 0, attackerOpen: 0, vStartOpen: 0, isBurstAward: true, roundTimer: 0 },
            particles: [], floatingTexts: [], time: 0
        };

        // ===================== 3. 物理盤面建構 =====================
        const CENTER_X = 240, ARCH_CY = 246, OUTER_R = 224, INNER_RAIL_R = 198, BALL_R = 7.0;
        const LCD_BOX = { x: 134, y: 204, w: 212, h: 148, r: 16 };
        const steelBalls = [], pins = [], segments = [], spinners = [], pockets = [];

        function distPointToSegment(px, py, seg) {
            const dx = seg.x2 - seg.x1, dy = seg.y2 - seg.y1, lenSq = dx * dx + dy * dy;
            if (lenSq === 0) return Math.hypot(px - seg.x1, py - seg.y1);
            const t = Math.max(0, Math.min(1, ((px - seg.x1) * dx + (py - seg.y1) * dy) / lenSq));
            return Math.hypot(px - (seg.x1 + t * dx), py - (seg.y1 + t * dy));
        }
        function distPointToLCD(px, py) {
            return Math.hypot(px - Math.max(LCD_BOX.x, Math.min(px, LCD_BOX.x + LCD_BOX.w)), py - Math.max(LCD_BOX.y, Math.min(py, LCD_BOX.y + LCD_BOX.h)));
        }

        function buildPlayfield() {
            pins.length = segments.length = spinners.length = pockets.length = 0;
            segments.push({ x1: 42, y1: 642, x2: 42, y2: ARCH_CY, kind: 'rail', restitution: 0.45 });
            segments.push({ x1: 16, y1: 644, x2: 42, y2: 644, kind: 'rail', restitution: 0.25 });
            for (let i = 0; i < 10; i++) {
                const a1 = ((180 + 44 * (i / 10)) * Math.PI) / 180, a2 = ((180 + 44 * ((i + 1) / 10)) * Math.PI) / 180;
                segments.push({ x1: CENTER_X + Math.cos(a1) * INNER_RAIL_R, y1: ARCH_CY + Math.sin(a1) * INNER_RAIL_R, x2: CENTER_X + Math.cos(a2) * INNER_RAIL_R, y2: ARCH_CY + Math.sin(a2) * INNER_RAIL_R, kind: 'rail', restitution: 0.45 });
            }
            segments.push({ x1: 42, y1: 582, x2: 204, y2: 678, kind: 'gutter', restitution: 0.4 });
            segments.push({ x1: 462, y1: 582, x2: 276, y2: 678, kind: 'gutter', restitution: 0.4 });
            segments.push({ x1: 462, y1: ARCH_CY, x2: 462, y2: 584, kind: 'wall', restitution: 0.45 });
            segments.push({ x1: LCD_BOX.x + 2, y1: LCD_BOX.y + 4, x2: CENTER_X, y2: LCD_BOX.y - 32, kind: 'lcd_roof', restitution: 0.62 });
            segments.push({ x1: CENTER_X, y1: LCD_BOX.y - 32, x2: LCD_BOX.x + LCD_BOX.w - 2, y2: LCD_BOX.y + 4, kind: 'lcd_roof', restitution: 0.62 });
            segments.push({ x1: 56, y1: 526, x2: 144, y2: 572, kind: 'guide', restitution: 0.42 });

            spinners.push({ x: 96, y: 428, r: 20, angle: 0, omega: 0.032, color: '#34d399' });
            spinners.push({ x: 384, y: 392, r: 19, angle: 0.5, omega: -0.032, color: '#38bdf8' });

            pockets.push({ id: 'start', x: 240, y: 492, r: 16.5, label: '開獎口', reward: hallConfig.startReward, color: '#34d399', hitFlash: 0 });
            pockets.push({ id: 'left_bonus', x: 88, y: 502, r: 12.5, label: `+${hallConfig.sideReward}`, reward: hallConfig.sideReward, color: '#a855f7', hitFlash: 0 });
            pockets.push({ id: 'v_start', x: 416, y: 468, r: 17.5, label: '爆發口', reward: 2, color: '#34d399', hitFlash: 0 });
            pockets.push({ id: 'attacker', x: 374, y: 566, r: 22, label: '大獎口', reward: hallConfig.attackerReward, color: '#fbbf24', hitFlash: 0 });

            const MIN_CLEARANCE = BALL_R * 2 + 8.5;
            const tryAddPin = (x, y, r = 4.0, style = 'brass') => {
                if (distPointToLCD(x, y) < r + MIN_CLEARANCE) return false;
                for (const s of segments) if (distPointToSegment(x, y, s) < r + MIN_CLEARANCE) return false;
                for (const sp of spinners) if (Math.hypot(x - sp.x, y - sp.y) < r + sp.r + MIN_CLEARANCE) return false;
                if (y <= ARCH_CY && Math.hypot(x - CENTER_X, y - ARCH_CY) > OUTER_R - r - MIN_CLEARANCE) return false;
                if (x < 42 + r + MIN_CLEARANCE || x > 462 - r - MIN_CLEARANCE) return false;
                for (const p of pins) if (Math.hypot(x - p.x, y - p.y) < r + p.r + MIN_CLEARANCE) return false;
                pins.push({ x, y, r, style, glow: 0 });
                return true;
            };

            [[240,68,4.5,'gold'],[196,92],[284,92],[158,120],[240,122,4.2,'gold'],[322,120],[126,152],[196,150],[284,150],[354,152],
             [88,186],[104,224],[78,258],[102,294],[78,330],[102,366],[150,386],[188,404],[156,434],[192,446],[140,474],[180,488],[168,524],[202,540],
             [392,186],[378,228],[418,256],[382,294],[420,330],[330,386],[292,404],[324,434],[288,446],[344,474],[302,488],[312,524],[278,540],
             [240,562,4.3,'gold'],[204,598],[276,598]
            ].forEach(([x, y, r, s]) => tryAddPin(x, y, r, s));

            pins.push({ x: CENTER_X - 18, y: 458, r: 4.3, style: 'jade', glow: 0 });
            pins.push({ x: CENTER_X + 18, y: 458, r: 4.3, style: 'jade', glow: 0 });
        }

        // ===================== 4. 特效、帳本與 6x 物理引擎 =====================
        function spawnParticles(x, y, color, count = 14, speed = 5) {
            for (let i = 0; i < count; i++) {
                const a = Math.random() * Math.PI * 2, spd = (0.35 + Math.random() * 0.85) * speed;
                state.particles.push({ x, y, vx: Math.cos(a) * spd, vy: Math.sin(a) * spd - 1.2, r: 1.8 + Math.random() * 2.8, color, alpha: 1, decay: 0.022 + Math.random() * 0.025 });
            }
        }
        function spawnFloatingText(x, y, text, color = '#34d399', size = 17) {
            state.floatingTexts.push({ x, y, text, color, size, vy: -1.45, alpha: 1, life: 52 });
        }
        function showToast(message, type = 'info') {
            const c = document.getElementById('toast-container');
            if (!c) return;
            const el = document.createElement('div');
            const colors = { info: 'bg-[#171029]/95 border-purple-400/80 text-purple-100', jade: 'bg-[#0e221b]/95 border-emerald-400 text-emerald-100', gold: 'bg-amber-950/95 border-amber-400 text-amber-100', warn: 'bg-red-950/95 border-red-500 text-red-100' };
            el.className = `toast-enter px-3.5 py-1.5 rounded-full border shadow-xl text-xs font-bold backdrop-blur ${colors[type] || colors.info}`;
            el.textContent = message;
            c.appendChild(el);
            setTimeout(() => { el.style.transition = 'opacity 0.28s ease'; el.style.opacity = '0'; setTimeout(() => el.remove(), 300); }, 2300);
        }
        function setEventLog(msg) { const el = document.getElementById('event-log'); if (el) el.textContent = msg; }

        function getFinancialSnapshot() {
            const cashValue = Math.floor(state.balls * hallConfig.ballCost * hallConfig.exchangeRatio);
            const profit = cashValue - state.investedMoney;
            const netBalls = state.balls - state.totalRentedBalls;
            const rotRate = state.normalBallsSpent >= 20 ? (state.normalSpins / state.normalBallsSpent) * 250 : null;
            return { cashValue, profit, netBalls, rotRate };
        }
        function recordSlumpSample(force = false) {
            state.slumpCounter++;
            if (!force && state.slumpCounter < 18) return;
            state.slumpCounter = 0;
            state.slumpPoints.push(state.balls - state.totalRentedBalls);
            if (state.slumpPoints.length > 160) state.slumpPoints.shift();
            drawSlumpGraph();
        }
        function rentBalls(amount, silent = false) {
            sound.unlock();
            if (state.walletMoney < amount) {
                state.autoFire = false; updateAutoButtonUI();
                showToast('💸 錢包餘額不足，無法繼續換珠！', 'warn');
                setEventLog('💸 錢包餘額不足！若仍有剩餘鋼珠可繼續遊玩，或選擇結算兌現。');
                return false;
            }
            const ballsAdded = Math.round(amount / hallConfig.ballCost);
            state.walletMoney -= amount; state.investedMoney += amount; state.totalRentedBalls += ballsAdded;
            addBalls(ballsAdded); sound.playCoinInsert(); recordSlumpSample(true);
            if (!silent) {
                showToast(`🪙 投入 $${amount.toLocaleString()} 換珠（+${ballsAdded} 珠）！`, 'gold');
                setEventLog(`🪙 換珠機投入 $${amount.toLocaleString()}，補入 ${ballsAdded} 珠！`);
            }
            updateHUD(); return true;
        }
        function fireBall() {
            if (state.balls <= 0) {
                if (hallConfig.autoRent && state.walletMoney >= 500) {
                    rentBalls(500, true); setEventLog('🪙 自動換珠啟動：已扣 $500 續打');
                } else {
                    state.autoFire = false; updateAutoButtonUI();
                    showToast(state.walletMoney >= 500 ? '鋼珠用完囉！請按「換珠 500元 / 1000元」繼續遊玩。' : '💸 鋼珠與錢包資金皆已耗盡！', 'warn');
                    return false;
                }
            }
            if (steelBalls.length >= 42) return false;
            for (const b of steelBalls) if (b.x < 44 && b.y > 570) return false;
            state.balls--;
            if (state.machineMode === 'NORMAL') state.normalBallsSpent++;
            state.launchSpringAnim = 1.0;
            const launchVy = -(17.3 + ((state.power - 25) / 75) * 5.6 + (Math.random() - 0.5) * 0.36);
            steelBalls.push({ x: 29, y: 620, vx: 0, vy: launchVy, trail: [], inPlay: false, age: 0, anchorX: 29, anchorY: 620, stuckFrames: 0, ghostFrames: 0 });
            sound.playLaunch(); recordSlumpSample(false); updateHUD(); return true;
        }

        function collideBallWithSegment(ball, seg) {
            const dx = seg.x2 - seg.x1, dy = seg.y2 - seg.y1, lenSq = dx * dx + dy * dy;
            if (lenSq === 0) return;
            const t = Math.max(0, Math.min(1, ((ball.x - seg.x1) * dx + (ball.y - seg.y1) * dy) / lenSq));
            const distX = ball.x - (seg.x1 + t * dx), distY = ball.y - (seg.y1 + t * dy), distSq = distX * distX + distY * distY;
            if (distSq < BALL_R * BALL_R && distSq > 0.0001) {
                const dist = Math.sqrt(distSq), nx = distX / dist, ny = distY / dist;
                ball.x += nx * (BALL_R - dist); ball.y += ny * (BALL_R - dist);
                const vn = ball.vx * nx + ball.vy * ny;
                if (vn < 0) {
                    const rest = seg.restitution ?? 0.48;
                    ball.vx -= (1 + rest) * vn * nx; ball.vy -= (1 + rest) * vn * ny;
                    if (seg.kind === 'lcd_roof' && Math.abs(ball.x - CENTER_X) < 6 && Math.abs(ball.vx) < 0.8) ball.vx += (ball.x >= CENTER_X ? 1 : -1) * 1.4;
                }
            }
        }
        function collideBallWithLCD(ball) {
            const cx = Math.max(LCD_BOX.x, Math.min(ball.x, LCD_BOX.x + LCD_BOX.w)), cy = Math.max(LCD_BOX.y, Math.min(ball.y, LCD_BOX.y + LCD_BOX.h));
            const dx = ball.x - cx, dy = ball.y - cy, distSq = dx * dx + dy * dy;
            if (distSq < BALL_R * BALL_R) {
                const dist = Math.sqrt(distSq) || 0.001, nx = dx / dist, ny = dy / dist;
                ball.x += nx * (BALL_R - dist); ball.y += ny * (BALL_R - dist);
                const vn = ball.vx * nx + ball.vy * ny;
                if (vn < 0) { ball.vx -= 1.48 * vn * nx; ball.vy -= 1.48 * vn * ny; }
            }
        }

        function updatePhysics() {
            const SUBSTEPS = 6, GRAVITY = 0.28 / SUBSTEPS;
            const aOpen = state.bonus.attackerOpen, vOpen = state.bonus.vStartOpen;
            const attackerFlap = aOpen > 0.15 ? { x1: 392, y1: 580, x2: 392 + 64 * aOpen, y2: 566 - 20 * aOpen, restitution: 0.22 } : null;
            const vStartFlap = vOpen > 0.15 ? { x1: 430, y1: 478, x2: 430 + 28 * vOpen, y2: 468 - 10 * vOpen, restitution: 0.22 } : null;

            for (const sp of spinners) { sp.angle += sp.omega; sp.omega += ((sp.x < CENTER_X ? 0.028 : -0.028) - sp.omega) * 0.045; }
            for (const p of pins) if (p.glow > 0) p.glow = Math.max(0, p.glow - 0.08);
            for (const pk of pockets) if (pk.hitFlash > 0) pk.hitFlash = Math.max(0, pk.hitFlash - 0.06);
            for (const b of steelBalls) { const d = b.inPlay ? 0.9965 : 0.9985; b.vx *= d; b.vy *= d; if (b.ghostFrames > 0) b.ghostFrames--; }

            for (let step = 0; step < SUBSTEPS; step++) {
                for (let i = steelBalls.length - 1; i >= 0; i--) {
                    const b = steelBalls[i];
                    b.vy += GRAVITY; b.x += b.vx / SUBSTEPS; b.y += b.vy / SUBSTEPS;
                    if (b.x > 62 || b.y < 145) b.inPlay = true;

                    if (!b.inPlay && b.x < 43 && b.vy > 1.5 && b.y > 320) {
                        addBalls(1);
                        if (state.machineMode === 'NORMAL' && state.normalBallsSpent > 0) state.normalBallsSpent--;
                        spawnFloatingText(48, b.y, '返還 +1', '#a855f7', 12);
                        steelBalls.splice(i, 1); continue;
                    }
                    if (b.y <= ARCH_CY) {
                        const dx = b.x - CENTER_X, dy = b.y - ARCH_CY, dist = Math.sqrt(dx * dx + dy * dy), maxDist = OUTER_R - BALL_R;
                        if (dist > maxDist) {
                            const nx = dx / dist, ny = dy / dist;
                            b.x = CENTER_X + nx * maxDist; b.y = ARCH_CY + ny * maxDist;
                            const vn = b.vx * nx + b.vy * ny;
                            if (vn > 0) { const bn = b.inPlay ? 0.42 : 0.06; b.vx -= (1 + bn) * vn * nx; b.vy -= (1 + bn) * vn * ny; }
                        }
                    } else {
                        if (b.x < 16 + BALL_R) { b.x = 16 + BALL_R; if (b.vx < 0) b.vx *= -0.45; }
                        if (b.x > 462 - BALL_R) { b.x = 462 - BALL_R; if (b.vx > 0) b.vx *= -0.45; }
                    }

                    for (const seg of segments) collideBallWithSegment(b, seg);
                    if (attackerFlap) collideBallWithSegment(b, attackerFlap);
                    if (vStartFlap) collideBallWithSegment(b, vStartFlap);
                    collideBallWithLCD(b);

                    if (b.ghostFrames <= 0) {
                        for (const p of pins) {
                            const dx = b.x - p.x, dy = b.y - p.y, minD = BALL_R + p.r, dSq = dx * dx + dy * dy;
                            if (dSq < minD * minD && dSq > 0.0001) {
                                const d = Math.sqrt(dSq), nx = dx / d, ny = dy / d;
                                b.x += nx * (minD - d); b.y += ny * (minD - d);
                                const vn = b.vx * nx + b.vy * ny;
                                if (vn < 0) {
                                    const hb = Math.abs(nx) < 0.08 ? (Math.random() > 0.5 ? 0.65 : -0.65) : 0;
                                    b.vx = b.vx - 1.58 * vn * nx + (Math.random() - 0.5) * 0.24 + hb;
                                    b.vy = b.vy - 1.58 * vn * ny;
                                    p.glow = 1.0; if (Math.abs(vn) > 1.3) sound.playPinHit(Math.abs(vn));
                                }
                            }
                        }
                        for (const sp of spinners) {
                            const dx = b.x - sp.x, dy = b.y - sp.y, hitR = sp.r + BALL_R, dSq = dx * dx + dy * dy;
                            if (dSq < hitR * hitR && dSq > 0.001) {
                                const d = Math.sqrt(dSq), nx = dx / d, ny = dy / d;
                                b.x += nx * (hitR - d) * 0.65; b.y += ny * (hitR - d) * 0.65;
                                const push = sp.omega * 20;
                                b.vx = b.vx * 0.65 + nx * 2.1 - ny * push; b.vy = b.vy * 0.65 + ny * 2.1 + nx * push;
                                sp.omega = Math.max(-0.30, Math.min(0.30, sp.omega + (dx > 0 ? -0.10 : 0.10)));
                                sound.playPinHit(5.5);
                            }
                        }
                        for (let j = i - 1; j >= 0; j--) {
                            const o = steelBalls[j];
                            if (o.ghostFrames > 0) continue;
                            const dx = b.x - o.x, dy = b.y - o.y, minD = BALL_R * 2, dSq = dx * dx + dy * dy;
                            if (dSq < minD * minD && dSq > 0.0001) {
                                const d = Math.sqrt(dSq), nx = dx / d, ny = dy / d, ov = (minD - d) * 0.5;
                                b.x += nx * ov; b.y += ny * ov; o.x -= nx * ov; o.y -= ny * ov;
                                const vn = (b.vx - o.vx) * nx + (b.vy - o.vy) * ny;
                                if (vn < 0) { const imp = -0.8 * vn; b.vx += imp * nx; b.vy += imp * ny; o.vx -= imp * nx; o.vy -= imp * ny; }
                            }
                        }
                    }

                    let consumed = false;
                    for (const pk of pockets) {
                        if (pk.id === 'attacker' && state.bonus.attackerOpen < 0.35) continue;
                        if (pk.id === 'v_start' && state.bonus.vStartOpen < 0.35) continue;
                        const capR = pk.id === 'attacker' ? pk.r + 7 : (pk.id === 'v_start' ? pk.r + 5 : pk.r);
                        if ((b.x - pk.x) ** 2 + (b.y - pk.y) ** 2 < capR * capR) {
                            handlePocketHit(pk); steelBalls.splice(i, 1); consumed = true; break;
                        }
                    }
                    if (!consumed && b.y > LOGICAL_H + 16) steelBalls.splice(i, 1);
                }
            }

            for (let i = steelBalls.length - 1; i >= 0; i--) {
                const b = steelBalls[i];
                b.age++; b.trail.push({ x: b.x, y: b.y }); if (b.trail.length > 5) b.trail.shift();
                if (Math.hypot(b.x - b.anchorX, b.y - b.anchorY) > 15) {
                    b.anchorX = b.x; b.anchorY = b.y; b.stuckFrames = 0;
                } else {
                    b.stuckFrames++;
                    if (b.stuckFrames === 38) { b.vx += (b.x < CENTER_X ? 1 : -1) * 2.2; b.vy += 1.6; }
                    else if (b.stuckFrames >= 75) { b.ghostFrames = 14; b.vx = b.x < CENTER_X ? 1.5 : -1.5; b.vy = 2.8; b.stuckFrames = 0; b.anchorX = b.x; b.anchorY = b.y; }
                }
                if (b.age > 720) steelBalls.splice(i, 1);
            }
        }

        // ===================== 5. 獎勵與演出狀態機 =====================
        function addBalls(amount) { state.balls += amount; if (state.balls > state.maxBalls) state.maxBalls = state.balls; updateHUD(); }

        function handlePocketHit(pk) {
            pk.hitFlash = 1.0;
            if (pk.id === 'start') {
                addBalls(hallConfig.startReward);
                if (state.machineMode === 'NORMAL') state.normalBallsSpent = Math.max(0, state.normalBallsSpent - hallConfig.startReward);
                sound.playStartPocket(false); spawnParticles(pk.x, pk.y, '#34d399', 15, 5.5);
                spawnFloatingText(pk.x, pk.y - 12, `+${hallConfig.startReward} 開獎`, '#34d399', 15);
                enqueueSpinTicket(false);
            } else if (pk.id === 'v_start') {
                addBalls(pk.reward); sound.playStartPocket(true); spawnParticles(pk.x, pk.y, '#34d399', 18, 6);
                spawnFloatingText(pk.x, pk.y - 12, `+${pk.reward} 爆發!`, '#fde047', 16);
                enqueueSpinTicket(true);
            } else if (pk.id === 'left_bonus') {
                addBalls(hallConfig.sideReward);
                if (state.machineMode === 'NORMAL') state.normalBallsSpent = Math.max(0, state.normalBallsSpent - hallConfig.sideReward);
                sound.playSidePocket(); spawnParticles(pk.x, pk.y, '#a855f7', 14, 5);
                spawnFloatingText(pk.x, pk.y - 10, `+${hallConfig.sideReward} 珠`, '#d8b4fe', 16);
            } else if (pk.id === 'attacker') {
                const rew = hallConfig.attackerReward;
                addBalls(rew); state.bonus.totalPayout += rew; state.bonus.hitsInRound++;
                sound.playAttackerHit(state.bonus.hitsInRound); spawnParticles(pk.x, pk.y, '#fbbf24', 24, 7.5);
                spawnFloatingText(pk.x, pk.y - 16, `+${rew} 大獎!`, '#fde047', 19); recordSlumpSample(true);
                if (state.bonus.hitsInRound >= state.bonus.hitsPerRound) advanceBonusRound();
            }
        }

        function enqueueSpinTicket(fromVStart) {
            if (state.retentions.length >= 4) { addBalls(1); spawnFloatingText(fromVStart ? 405 : 240, 450, '佇列已滿', '#c084fc', 12); return; }
            const isST = state.machineMode === 'BURST_ST', isJitan = state.machineMode === 'ECHO_TIME', isRight = isST || isJitan;
            const isWin = Math.random() < (isST ? (1 / hallConfig.stDenom) : (1 / hallConfig.normalDenom));
            const isBerserk = (!isRight && !isWin && Math.random() < (hallConfig.berserkPct / 100));

            let targetSym, isReach, orbColor, hasOmenForecast = false, hasAuroraFlash = false, hasPromotion = false, hasVibrateOmen = false;
            if (isBerserk) {
                targetSym = 0; isReach = false; orbColor = Math.random() < 0.55 ? 'red' : 'green'; hasVibrateOmen = Math.random() < 0.5;
            } else if (isWin) {
                const willEnterST = isRight || (Math.random() < hallConfig.stEntryPct / 100);
                if (willEnterST) {
                    if (!isRight && Math.random() < 0.28) { targetSym = [1, 3, 5, 7][Math.floor(Math.random() * 4)]; hasPromotion = true; }
                    else { const r = Math.random(); targetSym = r < 0.36 ? 6 : (r < 0.54 ? 8 : [0, 2, 4][Math.floor(Math.random() * 3)]); }
                } else targetSym = [1, 3, 5, 7][Math.floor(Math.random() * 4)];
                isReach = true;
                const cr = Math.random();
                orbColor = cr < 0.18 ? 'rainbow' : (cr < 0.48 ? 'gold' : (cr < 0.80 ? 'red' : 'green'));
                hasOmenForecast = Math.random() < 0.34;
                hasAuroraFlash = (orbColor === 'rainbow' || Math.random() < 0.38);
                hasVibrateOmen = Math.random() < 0.68;
            } else {
                targetSym = Math.floor(Math.random() * 9);
                isReach = Math.random() < (isRight ? 0.09 : 0.065);
                const cr = Math.random();
                orbColor = (isReach && cr < 0.04) ? 'gold' : ((isReach && cr < 0.15) ? 'red' : (cr < 0.55 ? 'green' : 'blue'));
                hasOmenForecast = isReach && Math.random() < 0.03;
                hasVibrateOmen = isReach && Math.random() < 0.04;
            }
            state.retentions.push({ color: orbColor, isWin, isBerserk, targetSym, isReach, hasOmenForecast, hasAuroraFlash, hasPromotion, hasVibrateOmen, isFastMode: isRight });
            if (orbColor === 'rainbow') { showToast('🌈 七彩極光球出現！！必中大獎確定！！', 'gold'); setEventLog('🌈 七彩極光球降臨，必中大獎！'); }
            else if (orbColor === 'gold') setEventLog('✨ 黃金聖光球出現！大獎期待度極高！');
            else if (orbColor === 'red') setEventLog('🔥 烈焰紅光球出現！元素能量急速升高！');
        }

        function startNextSpin() {
            if (!state.retentions.length) return;
            const ticket = state.retentions.shift();
            state.spins++; state.spinsSinceLastJackpot++;
            if (state.machineMode === 'NORMAL') state.normalSpins++;
            else if (state.machineMode === 'BURST_ST') state.stLeft--;
            else if (state.machineMode === 'ECHO_TIME') state.jitanLeft--;

            const slot = state.slot;
            slot.currentTicket = ticket; slot.phase = 'SPINNING'; slot.timer = 0;
            slot.leverWaiting = slot.leverTriggered = false; slot.vibrateFrames = 0;
            slot.cutInText = slot.cutInSub = ''; slot.cutInAlpha = 0; slot.shieldHp = 1.0;
            slot.boss = ELEMENT_BOSSES[Math.floor(Math.random() * ELEMENT_BOSSES.length)];

            if (ticket.hasVibrateOmen) {
                slot.vibrateFrames = 42; sound.playVibrateOmen();
                showToast('📳 推桿劇烈震動！！超高機率大獎預兆！！', 'gold');
                setEventLog('📳 元素脈動劇震！大獎期待度極高！！'); updateCabinetClasses();
            }

            let targets;
            if (ticket.isBerserk) targets = [0, 2, 4];
            else {
                const l = ticket.targetSym, r = ticket.isReach ? l : (l + 1 + Math.floor(Math.random() * 7)) % 9;
                let m = ticket.isWin ? l : (ticket.isReach ? (l + (Math.random() > 0.5 ? 1 : 8)) % 9 : (l + 2 + Math.floor(Math.random() * 6)) % 9);
                if (!ticket.isWin && !ticket.isReach && l === 0 && m === 2 && r === 4) m = 3;
                targets = [l, m, r];
            }
            const fastMult = ticket.isFastMode ? 1.75 : 1.15;
            for (let i = 0; i < 3; i++) { slot.reels[i].stopped = false; slot.reels[i].speed = (0.46 + i * 0.05) * fastMult; slot.reels[i].target = targets[i]; slot.reels[i].bounce = 0; }

            if (state.machineMode === 'BURST_ST') { slot.bannerText = `元素爆發模式 剩餘 ${Math.max(1, state.stLeft + 1)} 轉`; slot.bannerSub = '➡️ 高速連莊中！持續右打瞄準爆發口！'; }
            else if (state.machineMode === 'ECHO_TIME') { slot.bannerText = `元素迴響模式 剩餘 ${Math.max(1, state.jitanLeft + 1)} 轉`; slot.bannerSub = '➡️ 持續右打，再中一次即逆轉進入爆發！'; }
            else {
                slot.bannerText = `元素能量匯聚中...（第 ${state.spinsSinceLastJackpot} 轉）`;
                slot.bannerSub = ticket.color === 'rainbow' ? '🌈 七彩極光降臨・必中大獎！！' : (ticket.color === 'gold' ? '✨ 黃金聖光球・超高期待度！' : '左打瞄準中央開獎口');
            }
            updateHUD();
        }

        function triggerElementLever() {
            sound.unlock();
            const slot = state.slot;
            if (slot.phase === 'REACH_LEVER' && slot.leverWaiting && !slot.leverTriggered) {
                slot.leverTriggered = true; slot.leverWaiting = false;
                const isWin = slot.currentTicket.isWin;
                sound.playLeverBurst(isWin); slot.flashAlpha = 1.0; slot.crestFlareAnim = 1.0;
                const shell = document.getElementById('cabinet-shell');
                shell.classList.add('shake-active'); setTimeout(() => shell.classList.remove('shake-active'), 550);
                if (isWin) {
                    slot.shieldHp = 0; slot.auroraFlashFrames = 55;
                    slot.cutInText = slot.currentTicket.targetSym === 6 ? '⚡ 極光覺醒・777大獎確定 ⚡' : '💥 元素護盾粉碎！災獸封印完成！ 💥';
                    slot.cutInSub = '元素極光閃耀！！';
                    spawnParticles(240, 275, '#34d399', 42, 8.5); spawnParticles(240, 275, '#fbbf24', 36, 8); spawnParticles(240, 275, '#38bdf8', 26, 7);
                } else {
                    slot.shieldHp = 0.25; slot.cutInText = '⚡ 五行聚能砲發射！ ⚡'; slot.cutInSub = '災獸護盾抵抗中...';
                    spawnParticles(240, 275, '#38bdf8', 24, 6);
                }
                slot.cutInAlpha = 1.0; slot.timer = 46; updateCabinetClasses();
            } else if (slot.phase === 'PROMOTION' && slot.leverWaiting && !slot.leverTriggered) {
                slot.leverTriggered = true; slot.leverWaiting = false;
                sound.playLeverBurst(true); slot.flashAlpha = 1.0; slot.crestFlareAnim = 1.0; slot.timer = 55; updateCabinetClasses();
            } else {
                sound.playTone(460, 'triangle', 0.05, 0.06, 620); spawnParticles(240, 345, '#34d399', 8, 3.5);
            }
        }

        function enterBerserkMode() {
            state.jackpots++; state.streak++; if (state.streak > state.maxStreak) state.maxStreak = state.streak;
            state.machineMode = 'BURST_ST'; state.stLeft = hallConfig.stSpins; state.jitanLeft = 0;
            const slot = state.slot;
            slot.phase = 'BERSERK_TRIG'; slot.timer = 0; slot.crestFlareAnim = 1.0; slot.flashAlpha = 1.0;
            slot.bannerText = '⚠ 1・3・5 五行暴走突入 ⚠'; slot.bannerSub = `金水土共鳴！直衝元素爆發（${hallConfig.stSpins}轉）請右打！`;
            sound.playBerserkRoar();
            const shell = document.getElementById('cabinet-shell');
            shell.classList.add('shake-active'); setTimeout(() => shell.classList.remove('shake-active'), 950);
            spawnParticles(240, 270, '#34d399', 50, 9); spawnParticles(240, 270, '#fbbf24', 45, 8);
            state.jackpotHistory.push({ spins: state.spinsSinceLastJackpot, sym: '暴', isBurst: true });
            if (state.jackpotHistory.length > 10) state.jackpotHistory.shift();
            state.spinsSinceLastJackpot = 0;
            showToast(`⚠ 1-3-5 五行暴走！！直衝元素爆發（${hallConfig.stSpins}轉）請右打！`, 'jade');
            setEventLog('⚠ 金水土共鳴暴走！請切換右打（90%）！');
            updateCabinetClasses(); updateHUD(); renderHistoryBars();
        }

        function enterBigBonus(symIdx, upgradedToBurst = false) {
            const sym = ELEMENT_SYMBOLS[symIdx];
            const wasRight = (state.machineMode === 'BURST_ST' || state.machineMode === 'ECHO_TIME');
            const isBurst = upgradedToBurst || sym.isOdd || wasRight;
            const isMax = wasRight || upgradedToBurst || sym.isSeven || sym.isNine;
            const rounds = isMax ? hallConfig.maxRounds : hallConfig.normalRounds;

            state.jackpots++; state.streak++; if (state.streak > state.maxStreak) state.maxStreak = state.streak;
            state.machineMode = 'BONUS'; state.jitanLeft = 0;
            Object.assign(state.bonus, { round: 1, maxRounds: rounds, hitsInRound: 0, hitsPerRound: hallConfig.hitsPerRound, totalPayout: 0, isBurstAward: isBurst, roundTimer: 0 });
            const est = rounds * hallConfig.hitsPerRound * hallConfig.attackerReward;
            state.slot.phase = 'BONUS_INTRO'; state.slot.timer = 0; state.slot.crestFlareAnim = 1.0;
            state.slot.bannerText = isMax ? `🌟 ${rounds}輪 超級元素大獎（約${est}珠）🌟` : (isBurst ? `⚡ ${rounds}輪 元素爆發大獎 ⚡` : `🎆 ${rounds}輪 一般元素大獎 🎆`);
            state.slot.bannerSub = '➡️ 立即切換【右打（90%）】瞄準大獎口！';
            sound.playFeverFanfare();
            spawnParticles(240, 260, '#34d399', 50, 9); spawnParticles(240, 260, '#fbbf24', 45, 8.5); spawnParticles(240, 260, '#38bdf8', 35, 8);
            state.jackpotHistory.push({ spins: state.spinsSinceLastJackpot, sym: sym.num, isBurst });
            if (state.jackpotHistory.length > 10) state.jackpotHistory.shift();
            state.spinsSinceLastJackpot = 0;
            showToast(`⚡ ${rounds}輪大獎【${sym.num}${sym.num}${sym.num}・${sym.name}】！請【右打（90%）】領珠！`, 'gold');
            setEventLog(`⚡ ${rounds}輪大獎！${isBurst ? `領完進元素爆發（${hallConfig.stSpins}轉）！` : `領完進元素迴響（${hallConfig.jitanSpins}轉）！`}`);
            updateCabinetClasses(); updateHUD(); renderHistoryBars();
        }

        function advanceBonusRound() {
            sound.playRoundClear(); spawnParticles(374, 566, '#fbbf24', 32, 7.5); recordSlumpSample(true);
            if (state.bonus.round < state.bonus.maxRounds) {
                state.bonus.round++; state.bonus.hitsInRound = 0; state.bonus.roundTimer = 0;
                state.slot.bannerText = `大獎領珠 第 ${state.bonus.round} / ${state.bonus.maxRounds} 輪`;
                state.slot.bannerSub = `累計獲得 +${state.bonus.totalPayout} 珠！持續右打！`;
            } else {
                state.slot.phase = 'BONUS_END'; state.slot.timer = 0;
                state.slot.bannerText = `本輪總計獲得 +${state.bonus.totalPayout} 珠！！`;
                state.slot.bannerSub = state.bonus.isBurstAward ? `🔥 進入元素爆發（${hallConfig.stSpins}轉）持續右打！` : `🌀 進入元素迴響（${hallConfig.jitanSpins}轉）持續右打！`;
                showToast(`🏆 大獎領珠完畢！總計獲得 +${state.bonus.totalPayout} 珠！`, 'gold');
            }
        }

        function updateSlotMachine() {
            const slot = state.slot;
            slot.timer++;
            if (slot.flashAlpha > 0) slot.flashAlpha = Math.max(0, slot.flashAlpha - 0.04);
            if (slot.cutInAlpha > 0) slot.cutInAlpha = Math.max(0, slot.cutInAlpha - 0.018);
            if (slot.auroraFlashFrames > 0) slot.auroraFlashFrames--;
            if (slot.crestFlareAnim > 0) slot.crestFlareAnim = Math.max(0, slot.crestFlareAnim - 0.015);
            if (slot.vibrateFrames > 0 && --slot.vibrateFrames === 0) updateCabinetClasses();

            state.bonus.attackerOpen += (((slot.phase === 'BONUS_PLAY') ? 1 : 0) - state.bonus.attackerOpen) * 0.16;
            state.bonus.vStartOpen += (((state.machineMode === 'BURST_ST' || state.machineMode === 'ECHO_TIME') ? 1 : 0) - state.bonus.vStartOpen) * 0.16;

            for (const r of slot.reels) { if (!r.stopped) r.pos = (r.pos + r.speed) % 9; else if (r.bounce > 0) r.bounce = Math.max(0, r.bounce - 0.12); }
            const ticket = slot.currentTicket;

            switch (slot.phase) {
                case 'IDLE': if (state.retentions.length > 0) startNextSpin(); break;
                case 'SPINNING': {
                    const fast = ticket.isFastMode;
                    if (slot.timer === (fast ? 14 : 26)) stopReel(0);
                    if (slot.timer === (fast ? 26 : 48)) {
                        stopReel(2);
                        if (ticket.isReach) {
                            slot.reels[1].speed = 0.22;
                            if (ticket.hasOmenForecast) {
                                slot.phase = 'OMEN_FORECAST'; slot.timer = 0;
                                slot.omenTitle = ELEMENT_OMENS[Math.floor(Math.random() * ELEMENT_OMENS.length)];
                                slot.bannerText = '🌟 天象預言 降臨！！ 🌟'; slot.bannerSub = '超高期待度！五行大獎近在咫尺！';
                                sound.playOmenForecast(); setEventLog(`🌟 天象預言「${slot.omenTitle}」降臨！！`);
                            } else startBossBattle();
                            updateCabinetClasses();
                        }
                    }
                    if (slot.timer === (fast ? 36 : 66) && !ticket.isReach) { stopReel(1); ticket.isBerserk ? enterBerserkMode() : finishNormalMiss(); }
                    break;
                }
                case 'BERSERK_TRIG':
                    if (slot.timer >= 120) { slot.phase = 'IDLE'; slot.timer = 0; slot.bannerText = `🔥 元素爆發模式 剩餘 ${state.stLeft} 轉`; slot.bannerSub = '➡️ 請切換【右打（90%）】瞄準爆發口！'; updateCabinetClasses(); updateHUD(); }
                    break;
                case 'OMEN_FORECAST': if (slot.timer >= 88) startBossBattle(); break;
                case 'REACH_BATTLE':
                    slot.shieldHp = Math.max(0.45, 1.0 - slot.timer * 0.008);
                    if (slot.timer === 28 && ticket.hasAuroraFlash) { slot.auroraFlashFrames = 45; slot.crestFlareAnim = 1.0; sound.playAuroraFlash(); showToast('⚡ 元素極光閃耀！大獎確定！！', 'jade'); }
                    if (slot.timer >= 56) {
                        slot.phase = 'REACH_LEVER'; slot.timer = 0; slot.leverWaiting = true; slot.reels[1].speed = 0.12;
                        slot.bannerText = '⚡ 拉下元素推桿！發動總攻！ ⚡'; slot.bannerSub = '點擊「元素推桿」或按 Enter 擊破護盾！'; updateCabinetClasses();
                    }
                    break;
                case 'REACH_LEVER':
                    if (slot.timer >= 128 || (slot.leverTriggered && slot.timer >= 58)) {
                        slot.leverWaiting = false; stopReel(1); updateCabinetClasses();
                        if (ticket.isWin) {
                            if (ticket.hasPromotion && !ELEMENT_SYMBOLS[ticket.targetSym].isOdd) {
                                slot.phase = 'PROMOTION'; slot.timer = 0; slot.leverWaiting = true;
                                slot.bannerText = '⚡ 五行昇格試煉！升級機會！ ⚡'; slot.bannerSub = '拉下元素推桿，直衝元素爆發模式！';
                                sound.playWarningAlarm(); updateCabinetClasses();
                            } else enterBigBonus(ticket.targetSym, false);
                        } else {
                            slot.phase = 'REVEAL'; slot.timer = 0; slot.bannerText = '災獸脫逃... 只差一點！';
                            slot.bannerSub = state.machineMode === 'BURST_ST' ? '➡️ 繼續右打！下一轉逆轉！' : '再次瞄準中央開獎口！';
                            setEventLog('💨 元素護盾差一點就擊破了，繼續匯聚能量！');
                        }
                    }
                    break;
                case 'PROMOTION':
                    if (slot.timer >= 95 || (slot.leverTriggered && slot.timer >= 62)) {
                        slot.leverWaiting = false; slot.reels.forEach(r => { r.pos = 6; r.target = 6; r.bounce = 1; });
                        showToast('🔥 五行覺醒昇格！！777 元素爆發確定！！', 'jade'); enterBigBonus(6, true);
                    }
                    break;
                case 'REVEAL': if (slot.timer >= 38) finishNormalMiss(); break;
                case 'BONUS_INTRO':
                    if (slot.timer >= 100) {
                        slot.phase = 'BONUS_PLAY'; slot.timer = 0; state.bonus.roundTimer = 0;
                        slot.bannerText = `大獎領珠 第 1 / ${state.bonus.maxRounds} 輪`; slot.bannerSub = `➡️ 大獎口全開！右打（90%）+${hallConfig.attackerReward}珠！`;
                    }
                    break;
                case 'BONUS_PLAY': if (++state.bonus.roundTimer > 840) advanceBonusRound(); break;
                case 'BONUS_END':
                    if (slot.timer >= 115) {
                        if (state.bonus.isBurstAward) {
                            state.machineMode = 'BURST_ST'; state.stLeft = hallConfig.stSpins;
                            slot.bannerText = `🔥 元素爆發模式 剩餘 ${state.stLeft} 轉`; slot.bannerSub = '➡️ 持續【右打（90%）】瞄準右側爆發口！';
                            showToast(`🔥 進入元素爆發模式（${hallConfig.stSpins}轉）！保持右打！`, 'jade');
                        } else {
                            state.machineMode = 'ECHO_TIME'; state.jitanLeft = hallConfig.jitanSpins;
                            slot.bannerText = `🌀 元素迴響模式 剩餘 ${state.jitanLeft} 轉`; slot.bannerSub = '➡️ 持續【右打（90%）】拼逆轉再中獎！';
                            showToast(`🌀 進入元素迴響模式（${hallConfig.jitanSpins}轉）！保持右打！`, 'info');
                        }
                        slot.phase = 'IDLE'; slot.timer = 0; updateCabinetClasses(); updateHUD();
                    }
                    break;
            }
        }

        function startBossBattle() {
            const slot = state.slot; slot.phase = 'REACH_BATTLE'; slot.timer = 0; slot.crestFlareAnim = 0.7;
            slot.bannerText = `⚠ 試煉警報：${slot.boss.name} ⚠`; slot.bannerSub = `期待度 ${slot.boss.stars}・擊破元素護盾！`;
            sound.playWarningAlarm(); setEventLog(`⚠ 災獸來襲！${slot.boss.name} 展開護盾！`);
        }
        function stopReel(i) { const r = state.slot.reels[i]; r.stopped = true; r.pos = r.target; r.speed = 0; r.bounce = 1; sound.playReelStop(i); }
        function finishNormalMiss() {
            const slot = state.slot;
            if (state.machineMode === 'BURST_ST' && state.stLeft <= 0) {
                state.machineMode = 'NORMAL'; state.streak = 0; showToast('元素爆發模式結束，請切回左打 50%。', 'info');
            } else if (state.machineMode === 'ECHO_TIME' && state.jitanLeft <= 0) {
                state.machineMode = 'NORMAL'; state.streak = 0; showToast('元素迴響模式結束，請切回左打 50%。', 'info');
            }
            slot.phase = 'IDLE'; slot.timer = 0;
            if (state.machineMode === 'BURST_ST') { slot.bannerText = `🔥 元素爆發模式 剩餘 ${state.stLeft} 轉`; slot.bannerSub = '➡️ 持續右打瞄準爆發口！'; }
            else if (state.machineMode === 'ECHO_TIME') { slot.bannerText = `🌀 元素迴響模式 剩餘 ${state.jitanLeft} 轉`; slot.bannerSub = '➡️ 持續右打拼逆轉！'; }
            else { slot.bannerText = '五行覺醒：元素之陣'; slot.bannerSub = '左打瞄準中央開獎口'; }
            updateCabinetClasses(); updateHUD();
        }

        // ===================== 6. Canvas 渲染引擎 =====================
        const canvas = document.getElementById('pachinko-canvas');
        const ctx = canvas.getContext('2d');
        const hexGridPath = (() => {
            if (typeof Path2D === 'undefined') return null;
            const path = new Path2D(), hexR = 26, hexH = Math.sqrt(3) * hexR;
            for (let r = 0; r < 16; r++) for (let c = 0; c < 12; c++) {
                const hx = c * hexR * 1.5 + 15, hy = r * hexH + (c % 2 ? hexH / 2 : 0) + 10;
                for (let i = 0; i < 6; i++) { const a = (i * Math.PI * 2) / 6; i === 0 ? path.moveTo(hx + Math.cos(a) * 24, hy + Math.sin(a) * 24) : path.lineTo(hx + Math.cos(a) * 24, hy + Math.sin(a) * 24); }
                path.closePath();
            }
            return path;
        })();

        function fitMobileCabinet() {
            const wrapper = canvas.parentElement, stage = document.getElementById('stage-area');
            if (!wrapper || !stage) return;
            if (window.innerWidth < 1024) {
                const availW = Math.max(180, stage.clientWidth - 32);
                const availH = Math.max(220, stage.clientHeight - 14);
                const scale = Math.min(availW / LOGICAL_W, availH / LOGICAL_H);
                wrapper.style.width = `${Math.floor(LOGICAL_W * scale)}px`;
                wrapper.style.height = `${Math.floor(LOGICAL_H * scale)}px`;
            } else {
                wrapper.style.width = ''; wrapper.style.height = '';
            }
            resizeCanvas();
        }
        function resizeCanvas() {
            const rect = canvas.parentElement.getBoundingClientRect();
            if (rect.width < 10 || rect.height < 10) return;
            const dpr = Math.min(window.devicePixelRatio || 1, 2);
            const tw = Math.round(rect.width * dpr), th = Math.round(rect.height * dpr);
            if (canvas.width !== tw || canvas.height !== th) { canvas.width = tw; canvas.height = th; }
        }
        function roundRectPath(c, x, y, w, h, r) {
            c.beginPath(); c.moveTo(x + r, y); c.lineTo(x + w - r, y); c.quadraticCurveTo(x + w, y, x + w, y + r);
            c.lineTo(x + w, y + h - r); c.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
            c.lineTo(x + r, y + h); c.quadraticCurveTo(x, y + h, x, y + h - r);
            c.lineTo(x, y + r); c.quadraticCurveTo(x, y, x + r, y); c.closePath();
        }
        function drawPolygon(c, cx, cy, radius, sides, rot = 0) {
            c.beginPath();
            for (let i = 0; i < sides; i++) { const a = rot + (i * Math.PI * 2) / sides; i === 0 ? c.moveTo(cx + Math.cos(a) * radius, cy + Math.sin(a) * radius) : c.lineTo(cx + Math.cos(a) * radius, cy + Math.sin(a) * radius); }
            c.closePath();
        }

        function render() {
            if (!canvas.width || !canvas.height) { fitMobileCabinet(); if (!canvas.width) return; }
            ctx.save(); ctx.scale(canvas.width / LOGICAL_W, canvas.height / LOGICAL_H);
            drawPlayfieldBackground(); drawElementalCrest(); drawRailsAndGuides(); drawCenterLCD();
            drawSpinners(); drawPockets(); drawPins(); drawSteelBalls(); drawEffects();
            if (state.slot.auroraFlashFrames > 0) { ctx.fillStyle = `rgba(52,211,153,${state.slot.auroraFlashFrames % 6 < 3 ? 0.30 : 0.08})`; ctx.fillRect(0, 0, LOGICAL_W, LOGICAL_H); }
            if (state.slot.flashAlpha > 0) { ctx.fillStyle = `rgba(255,255,255,${state.slot.flashAlpha * 0.55})`; ctx.fillRect(0, 0, LOGICAL_W, LOGICAL_H); }
            ctx.restore();
        }

        function drawPlayfieldBackground() {
            const isBurst = state.machineMode === 'BONUS' || state.machineMode === 'BURST_ST', isEcho = state.machineMode === 'ECHO_TIME';
            const isReach = state.slot.phase.startsWith('REACH') || state.slot.phase === 'OMEN_FORECAST' || state.slot.phase === 'BERSERK_TRIG';
            const g = ctx.createRadialGradient(CENTER_X, 275, 24, CENTER_X, 340, 400);
            if (state.machineMode === 'BONUS') { g.addColorStop(0, '#421713'); g.addColorStop(0.5, '#1e0c2e'); g.addColorStop(1, '#080510'); }
            else if (state.machineMode === 'BURST_ST') { g.addColorStop(0, '#0f3024'); g.addColorStop(0.55, '#1a0d32'); g.addColorStop(1, '#070510'); }
            else if (isEcho) { g.addColorStop(0, '#0c2a3e'); g.addColorStop(0.55, '#14112e'); g.addColorStop(1, '#06050e'); }
            else if (isReach) { g.addColorStop(0, '#3b0916'); g.addColorStop(0.6, '#190822'); g.addColorStop(1, '#07050f'); }
            else { g.addColorStop(0, '#22103b'); g.addColorStop(0.6, '#100a1f'); g.addColorStop(1, '#06050c'); }
            ctx.fillStyle = g; ctx.fillRect(0, 0, LOGICAL_W, LOGICAL_H);

            ctx.save();
            ctx.strokeStyle = isBurst ? 'rgba(52,211,153,0.085)' : (isEcho ? 'rgba(56,189,248,0.10)' : (isReach ? 'rgba(239,68,68,0.11)' : 'rgba(168,85,247,0.08)'));
            ctx.lineWidth = 1; if (hexGridPath) ctx.stroke(hexGridPath);
            if (isBurst || isEcho) {
                const p = 0.45 + 0.55 * Math.sin(state.time * 0.24);
                ctx.strokeStyle = isEcho ? `rgba(56,189,248,${0.45 + p * 0.55})` : `rgba(52,211,153,${0.45 + p * 0.55})`;
                ctx.lineWidth = 4; ctx.lineCap = 'round';
                for (let k = 0; k < 3; k++) { const ax = 344 + k * 24, ay = 68 + k * 20; ctx.beginPath(); ctx.moveTo(ax - 7, ay - 7); ctx.lineTo(ax + 4, ay + 2); ctx.lineTo(ax - 5, ay + 9); ctx.stroke(); }
                ctx.fillStyle = state.machineMode === 'BONUS' ? `rgba(253,224,71,${0.65 + p * 0.35})` : (isEcho ? `rgba(56,189,248,${0.7 + p * 0.3})` : `rgba(52,211,153,${0.65 + p * 0.35})`);
                ctx.font = '900 12px "Noto Sans TC"'; ctx.textAlign = 'center'; ctx.fillText('請右打!', 430, 390); ctx.fillText('▼', 430, 408);
            }
            ctx.restore();
        }

        function drawElementalCrest() {
            const cx = CENTER_X, cy = LCD_BOX.y - 34, flare = state.slot.crestFlareAnim;
            const isBurst = state.machineMode === 'BONUS' || state.machineMode === 'BURST_ST', glow = Math.max(flare, isBurst ? 0.55 : 0.18);
            const colors = ['#facc15', '#4ade80', '#38bdf8', '#f87171', '#fb923c'];
            ctx.save(); ctx.translate(cx, cy);
            if (flare > 0.05) { ctx.beginPath(); ctx.arc(0, 0, 22 + (1 - flare) * 34, 0, Math.PI * 2); ctx.strokeStyle = `rgba(251,191,36,${flare * 0.75})`; ctx.lineWidth = 3; ctx.stroke(); }
            const rot = state.time * (isBurst ? 0.045 : 0.015);
            drawPolygon(ctx, 0, 0, 22, 5, rot - Math.PI / 2);
            ctx.fillStyle = 'rgba(46,16,101,0.9)'; ctx.strokeStyle = isBurst ? '#fde047' : '#c084fc'; ctx.lineWidth = 2;
            ctx.shadowColor = isBurst ? '#34d399' : '#a855f7'; ctx.shadowBlur = 12 * glow; ctx.fill(); ctx.stroke(); ctx.shadowBlur = 0;
            for (let i = 0; i < 5; i++) {
                const a = rot - Math.PI / 2 + (i * Math.PI * 2) / 5;
                ctx.beginPath(); ctx.arc(Math.cos(a) * 19, Math.sin(a) * 19, 3.8, 0, Math.PI * 2);
                ctx.fillStyle = colors[i]; ctx.shadowColor = colors[i]; ctx.shadowBlur = 8; ctx.fill();
            }
            ctx.shadowBlur = 0; drawPolygon(ctx, 0, 0, 9.5, 4, -rot);
            ctx.fillStyle = flare > 0.2 ? '#fef08a' : '#34d399'; ctx.shadowColor = '#34d399'; ctx.shadowBlur = 14 * glow + 4; ctx.fill();
            ctx.restore();
        }

        function drawRailsAndGuides() {
            ctx.save();
            ctx.beginPath(); ctx.arc(CENTER_X, ARCH_CY, OUTER_R, Math.PI, Math.PI * 2); ctx.lineTo(464, 586); ctx.moveTo(16, ARCH_CY); ctx.lineTo(16, 646);
            ctx.strokeStyle = '#581c87'; ctx.lineWidth = 6.5; ctx.stroke(); ctx.strokeStyle = '#d8b4fe'; ctx.lineWidth = 1.8; ctx.stroke();
            ctx.fillStyle = 'rgba(12,8,24,0.78)'; ctx.fillRect(19, ARCH_CY, 20, 398);
            if (state.launchSpringAnim > 0) state.launchSpringAnim = Math.max(0, state.launchSpringAnim - 0.12);
            const sy0 = 636 - state.launchSpringAnim * 18;
            ctx.fillStyle = '#34d399'; ctx.fillRect(21, sy0, 16, 7);
            ctx.strokeStyle = '#a855f7'; ctx.lineWidth = 2; ctx.beginPath();
            for (let sy = sy0 + 7; sy < 643; sy += 4) { ctx.moveTo(22, sy); ctx.lineTo(36, sy + 2); }
            ctx.stroke();
            for (const s of segments) {
                ctx.beginPath(); ctx.moveTo(s.x1, s.y1); ctx.lineTo(s.x2, s.y2); ctx.lineCap = 'round';
                ctx.strokeStyle = s.kind === 'lcd_roof' ? '#a855f7' : '#7e22ce'; ctx.lineWidth = s.kind === 'lcd_roof' ? 4.5 : 4; ctx.stroke();
                ctx.strokeStyle = s.kind === 'lcd_roof' ? '#34d399' : '#e9d5ff'; ctx.lineWidth = 1.5; ctx.stroke();
            }
            ctx.fillStyle = '#05030a'; ctx.fillRect(202, 675, 76, 36); ctx.strokeStyle = '#581c87'; ctx.lineWidth = 2; ctx.strokeRect(202, 675, 76, 36);
            ctx.fillStyle = '#a78bfa'; ctx.font = '700 10px "Noto Sans TC"'; ctx.textAlign = 'center'; ctx.fillText('鋼珠回收區', CENTER_X, 696);
            ctx.restore();
        }

        function drawCenterLCD() {
            const { x, y, w, h, r } = LCD_BOX, slot = state.slot;
            const isBurst = state.machineMode === 'BONUS' || state.machineMode === 'BURST_ST';
            const isReach = slot.phase.startsWith('REACH') || slot.phase === 'OMEN_FORECAST' || slot.phase === 'BERSERK_TRIG' || slot.phase === 'PROMOTION';
            ctx.save();
            roundRectPath(ctx, x - 5, y - 5, w + 10, h + 10, r + 4);
            const bg = ctx.createLinearGradient(x, y, x + w, y + h);
            if (isBurst) { bg.addColorStop(0, '#34d399'); bg.addColorStop(0.5, '#fbbf24'); bg.addColorStop(1, '#38bdf8'); }
            else if (isReach) { bg.addColorStop(0, '#ef4444'); bg.addColorStop(1, '#fbbf24'); }
            else { bg.addColorStop(0, '#9333ea'); bg.addColorStop(0.5, '#34d399'); bg.addColorStop(1, '#6b21a8'); }
            ctx.fillStyle = bg; ctx.shadowColor = isBurst ? '#34d399' : (isReach ? '#ef4444' : '#9333ea'); ctx.shadowBlur = isBurst || isReach ? 18 : 10; ctx.fill(); ctx.shadowBlur = 0;

            roundRectPath(ctx, x, y, w, h, r); ctx.fillStyle = '#07050e'; ctx.fill(); ctx.clip();
            if (slot.phase === 'OMEN_FORECAST') {
                ctx.fillStyle = '#000'; ctx.fillRect(x, y, w, h);
                const cx = x + w / 2; ctx.textAlign = 'center'; ctx.fillStyle = '#fff'; ctx.font = '900 16px "Noto Serif TC"'; ctx.fillText('天 象 預 言', cx, y + 42);
                ctx.strokeStyle = '#fbbf24'; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(x + 28, y + 54); ctx.lineTo(x + w - 28, y + 54); ctx.stroke();
                ctx.globalAlpha = Math.min(1, slot.timer / 24);
                ctx.fillStyle = '#f8fafc'; ctx.font = '900 18px "Noto Serif TC"'; ctx.fillText(`「${slot.omenTitle}」`, cx, y + 92);
                ctx.fillStyle = '#fbbf24'; ctx.font = '700 11px "Noto Sans TC"'; ctx.fillText('五行共鳴，萬象歸元！', cx, y + 124);
                ctx.restore(); return;
            }

            const ig = ctx.createLinearGradient(x, y, x, y + h);
            if (slot.phase === 'BERSERK_TRIG') { ig.addColorStop(0, '#450a0a'); ig.addColorStop(0.5, '#064e3b'); ig.addColorStop(1, '#1e062c'); }
            else if (state.machineMode === 'BONUS') { ig.addColorStop(0, '#4c0519'); ig.addColorStop(0.5, '#3b0764'); ig.addColorStop(1, '#140721'); }
            else if (state.machineMode === 'BURST_ST') { ig.addColorStop(0, '#052e16'); ig.addColorStop(0.55, '#2e1065'); ig.addColorStop(1, '#090612'); }
            else if (isReach) { ig.addColorStop(0, '#450a0a'); ig.addColorStop(1, '#12081c'); }
            else { ig.addColorStop(0, '#180c2e'); ig.addColorStop(1, '#06040c'); }
            ctx.fillStyle = ig; ctx.fillRect(x, y, w, h);

            ctx.fillStyle = isReach ? 'rgba(185,28,28,0.85)' : 'rgba(0,0,0,0.62)'; ctx.fillRect(x, y, w, 25);
            ctx.fillStyle = isBurst ? '#fde047' : (isReach ? '#fef08a' : '#34d399'); ctx.font = '900 11px "Noto Sans TC"'; ctx.textAlign = 'center';
            ctx.fillText(slot.bannerText, x + w / 2, y + 16);

            if (slot.phase === 'BONUS_PLAY') drawBonusPlayLCD(x, y, w, h);
            else if (slot.phase === 'REACH_BATTLE' || slot.phase === 'REACH_LEVER') drawBossBattleLCD(x, y, w, h);
            else drawReelsLCD(x, y, w, h);

            ctx.fillStyle = 'rgba(0,0,0,0.72)'; ctx.fillRect(x, y + h - 33, w, 33);
            ctx.fillStyle = '#e9d5ff'; ctx.font = '700 9.5px "Noto Sans TC"'; ctx.textAlign = 'center';
            ctx.fillText(slot.bannerSub, x + w / 2, y + h - 21);

            const orbY = y + h - 9.5;
            for (let i = 0; i < 4; i++) {
                const orbX = x + w / 2 - 36 + i * 24, tk = state.retentions[i];
                ctx.beginPath(); ctx.arc(orbX, orbY, 6, 0, Math.PI * 2);
                if (tk) {
                    let c = tk.color === 'green' ? '#34d399' : tk.color === 'red' ? '#ef4444' : tk.color === 'gold' ? '#fbbf24' : tk.color === 'rainbow' ? `hsl(${(state.time * 9 + i * 45) % 360},95%,60%)` : '#38bdf8';
                    ctx.fillStyle = c; ctx.shadowColor = c; ctx.shadowBlur = 9; ctx.fill(); ctx.shadowBlur = 0;
                    if (tk.color === 'gold' || tk.color === 'rainbow') { drawPolygon(ctx, orbX, orbY, 8.2, 8, state.time * 0.05); ctx.strokeStyle = c; ctx.lineWidth = 1.2; ctx.stroke(); }
                } else { ctx.fillStyle = 'rgba(168,85,247,0.16)'; ctx.fill(); ctx.strokeStyle = 'rgba(168,85,247,0.35)'; ctx.lineWidth = 1; ctx.stroke(); }
            }

            if (slot.phase === 'BERSERK_TRIG') {
                ctx.fillStyle = `rgba(220,38,38,${0.32 + 0.14 * Math.sin(state.time * 0.45)})`; ctx.fillRect(x, y + 25, w, h - 58);
                ctx.fillStyle = '#fde047'; ctx.font = '900 22px "Noto Serif TC"'; ctx.textAlign = 'center'; ctx.shadowColor = '#000'; ctx.shadowBlur = 10;
                ctx.fillText('五行暴走突入', x + w / 2, y + 84); ctx.shadowBlur = 0;
            }
            if (slot.phase === 'PROMOTION') {
                ctx.fillStyle = `rgba(126,34,206,${0.54 + 0.12 * Math.sin(state.time * 0.38)})`; ctx.fillRect(x, y + 25, w, h - 58);
                ctx.fillStyle = '#fde047'; ctx.font = '900 18px "Noto Sans TC"'; ctx.textAlign = 'center'; ctx.fillText('五行昇格試煉！', x + w / 2, y + 66);
                ctx.fillStyle = '#34d399'; ctx.font = '900 15px "Noto Sans TC"'; ctx.fillText('⚡ 拉下元素推桿！ ⚡', x + w / 2, y + 92);
            }
            if (slot.cutInAlpha > 0.02) {
                ctx.save(); ctx.globalAlpha = slot.cutInAlpha;
                ctx.fillStyle = 'rgba(15,5,25,0.88)'; ctx.fillRect(x, y + 48, w, 48); ctx.strokeStyle = '#34d399'; ctx.lineWidth = 2; ctx.strokeRect(x, y + 48, w, 48);
                ctx.fillStyle = '#fde047'; ctx.font = '900 13.5px "Noto Sans TC"'; ctx.textAlign = 'center'; ctx.fillText(slot.cutInText, x + w / 2, y + 71);
                ctx.fillStyle = '#34d399'; ctx.font = '900 11px "Noto Sans TC"'; ctx.fillText(slot.cutInSub, x + w / 2, y + 88);
                ctx.restore();
            }
            ctx.restore();
        }

        function drawBossBattleLCD(x, y, w, h) {
            const slot = state.slot, cx = x + w / 2, cy = y + 70;
            ctx.save(); ctx.globalAlpha = 0.26; drawReelsLCD(x, y, w, h); ctx.restore();
            ctx.save(); ctx.translate(cx, cy + Math.sin(state.time * 0.14) * 4);
            if (slot.boss.type === 'crystal') {
                ctx.beginPath(); ctx.moveTo(0, -28); ctx.lineTo(28, 0); ctx.lineTo(0, 28); ctx.lineTo(-28, 0); ctx.closePath();
                ctx.fillStyle = 'rgba(56,189,248,0.78)'; ctx.strokeStyle = '#e0f2fe'; ctx.lineWidth = 2; ctx.shadowColor = '#38bdf8'; ctx.shadowBlur = 16; ctx.fill(); ctx.stroke();
            } else {
                ctx.beginPath(); ctx.moveTo(0, -24); ctx.lineTo(26, -6); ctx.lineTo(18, 22); ctx.lineTo(-18, 22); ctx.lineTo(-26, -6); ctx.closePath();
                ctx.fillStyle = 'rgba(30,27,45,0.9)'; ctx.strokeStyle = slot.boss.color; ctx.lineWidth = 2; ctx.fill(); ctx.stroke();
                ctx.beginPath(); ctx.arc(0, 2, 10, 0, Math.PI * 2); ctx.fillStyle = slot.boss.core; ctx.shadowColor = '#ef4444'; ctx.shadowBlur = 14; ctx.fill();
            }
            ctx.restore();
            if (slot.shieldHp > 0.05) {
                ctx.save();
                for (let r = 0; r < 3; r++) {
                    drawPolygon(ctx, cx, cy, 22 + r * 11 + Math.sin(state.time * 0.25 + r) * 2, 6, Math.PI / 6);
                    ctx.strokeStyle = `rgba(251,191,36,${0.85 - r * 0.22})`; ctx.lineWidth = 2.4 - r * 0.5; ctx.shadowColor = '#f59e0b'; ctx.shadowBlur = 8; ctx.stroke();
                }
                ctx.restore();
            }
            if (slot.phase === 'REACH_LEVER' && slot.leverWaiting) {
                ctx.fillStyle = `rgba(220,38,38,${0.36 + 0.14 * Math.sin(state.time * 0.4)})`; ctx.fillRect(x, y + 25, w, h - 58);
                ctx.fillStyle = '#fde047'; ctx.font = '900 17px "Noto Sans TC"'; ctx.textAlign = 'center'; ctx.shadowColor = '#ef4444'; ctx.shadowBlur = 14;
                ctx.fillText('⚡ 拉下元素推桿！ ⚡', cx, y + 76); ctx.shadowBlur = 0;
            }
        }

        function drawReelsLCD(x, y, w, h) {
            const ry = y + 29, rh = h - 66, rw = 60, gap = 8, sx = x + (w - (rw * 3 + gap * 2)) / 2;
            ctx.strokeStyle = 'rgba(52,211,153,0.35)'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(x + 8, ry + rh / 2); ctx.lineTo(x + w - 8, ry + rh / 2); ctx.stroke();
            for (let i = 0; i < 3; i++) {
                const rx = sx + i * (rw + gap), reel = state.slot.reels[i];
                ctx.save(); roundRectPath(ctx, rx, ry, rw, rh, 8); ctx.fillStyle = 'rgba(12,8,24,0.9)'; ctx.fill();
                ctx.strokeStyle = (!reel.stopped && state.slot.phase.startsWith('REACH') && i === 1) ? '#ef4444' : 'rgba(168,85,247,0.42)';
                ctx.lineWidth = 1.5; ctx.stroke(); ctx.clip();
                const base = Math.floor(reel.pos), frac = reel.pos - base, bo = Math.sin(reel.bounce * Math.PI) * 7;
                for (let off = -1; off <= 1; off++) {
                    const sym = ELEMENT_SYMBOLS[((base + off) % 9 + 9) % 9], cy = ry + rh / 2 + (off - frac) * 56 + bo;
                    ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.font = '900 36px "Chakra Petch"';
                    ctx.shadowColor = sym.glow; ctx.shadowBlur = sym.isSeven || sym.isNine ? 16 : 9; ctx.fillStyle = sym.color;
                    ctx.fillText(String(sym.num), rx + rw / 2, cy - 7); ctx.shadowBlur = 0;
                    ctx.font = '900 12px "Noto Sans TC"'; ctx.fillStyle = sym.isOdd ? '#fef08a' : '#e2e8f0';
                    ctx.fillText(sym.name, rx + rw / 2, cy + 19);
                }
                const sh = ctx.createLinearGradient(rx, ry, rx, ry + rh);
                sh.addColorStop(0, 'rgba(0,0,0,0.68)'); sh.addColorStop(0.22, 'rgba(0,0,0,0)'); sh.addColorStop(0.78, 'rgba(0,0,0,0)'); sh.addColorStop(1, 'rgba(0,0,0,0.68)');
                ctx.fillStyle = sh; ctx.fillRect(rx, ry, rw, rh); ctx.restore();
            }
        }

        function drawBonusPlayLCD(x, y, w, h) {
            const cx = x + w / 2, p = 1 + 0.06 * Math.sin(state.time * 0.25);
            ctx.save(); ctx.translate(cx, y + 64); ctx.scale(p, p); ctx.textAlign = 'center';
            ctx.font = '900 32px "Chakra Petch"'; ctx.fillStyle = '#fde047'; ctx.shadowColor = '#34d399'; ctx.shadowBlur = 16;
            ctx.fillText(`+${state.bonus.totalPayout}`, 0, 0); ctx.restore();
            ctx.fillStyle = '#86efac'; ctx.font = '700 11px "Noto Sans TC"'; ctx.textAlign = 'center';
            ctx.fillText(`第 ${state.bonus.round}/${state.bonus.maxRounds} 輪 進珠 ${state.bonus.hitsInRound}/${state.bonus.hitsPerRound}`, cx, y + 87);
            const bw = w - 38, bx = x + 19, by = y + 95, ratio = Math.min(1, state.bonus.hitsInRound / state.bonus.hitsPerRound);
            roundRectPath(ctx, bx, by, bw, 12, 6); ctx.fillStyle = 'rgba(0,0,0,0.65)'; ctx.fill();
            if (ratio > 0) {
                roundRectPath(ctx, bx, by, Math.max(12, bw * ratio), 12, 6);
                const g = ctx.createLinearGradient(bx, by, bx + bw, by); g.addColorStop(0, '#34d399'); g.addColorStop(1, '#fbbf24');
                ctx.fillStyle = g; ctx.fill();
            }
        }

        function drawSpinners() {
            for (const sp of spinners) {
                ctx.save(); ctx.translate(sp.x, sp.y); ctx.rotate(sp.angle);
                for (let i = 0; i < 4; i++) {
                    ctx.rotate(Math.PI / 2); ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(sp.r, -4.5); ctx.lineTo(sp.r - 2, 4.5); ctx.closePath();
                    ctx.fillStyle = sp.color + '44'; ctx.strokeStyle = sp.color; ctx.lineWidth = 1.8; ctx.fill(); ctx.stroke();
                }
                ctx.beginPath(); ctx.arc(0, 0, 5.5, 0, Math.PI * 2); ctx.fillStyle = '#f8fafc'; ctx.fill(); ctx.strokeStyle = '#3b0764'; ctx.lineWidth = 2; ctx.stroke();
                ctx.restore();
            }
        }

        function drawPockets() {
            for (const pk of pockets) {
                ctx.save();
                if (pk.id === 'attacker') {
                    const o = state.bonus.attackerOpen;
                    roundRectPath(ctx, pk.x - 24, pk.y - 16, 48, 32, 10);
                    ctx.fillStyle = o > 0.3 ? 'rgba(251,191,36,0.3)' : 'rgba(25,18,42,0.85)'; ctx.fill();
                    ctx.strokeStyle = o > 0.3 ? '#fbbf24' : '#4c1d95'; ctx.lineWidth = o > 0.3 ? 3 : 2; ctx.stroke();
                    if (o > 0.05) {
                        ctx.beginPath(); ctx.moveTo(pk.x + 18, pk.y + 14); ctx.lineTo(pk.x + 18 + 64 * o, pk.y + 14 - 20 * o);
                        ctx.strokeStyle = '#fde047'; ctx.lineWidth = 6.5; ctx.lineCap = 'round'; ctx.shadowColor = '#f59e0b'; ctx.shadowBlur = 12; ctx.stroke(); ctx.shadowBlur = 0;
                    }
                    ctx.fillStyle = o < 0.3 ? '#8b5cf6' : '#fff'; ctx.font = '900 10px "Noto Sans TC"'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
                    ctx.fillText(o > 0.3 ? `開+${hallConfig.attackerReward}` : '大獎口', pk.x, pk.y + 1);
                } else if (pk.id === 'v_start') {
                    const o = state.bonus.vStartOpen;
                    ctx.beginPath(); ctx.arc(pk.x, pk.y, pk.r, 0, Math.PI * 2);
                    ctx.fillStyle = o > 0.3 ? (pk.hitFlash > 0 ? '#34d399' : 'rgba(6,78,59,0.85)') : 'rgba(20,15,36,0.78)';
                    ctx.shadowColor = '#34d399'; ctx.shadowBlur = o > 0.3 ? 16 : 0; ctx.fill();
                    ctx.lineWidth = o > 0.3 ? 3 : 1.5; ctx.strokeStyle = o > 0.3 ? '#34d399' : '#4c1d95'; ctx.stroke(); ctx.shadowBlur = 0;
                    if (o > 0.05) { ctx.beginPath(); ctx.moveTo(pk.x + 14, pk.y + 10); ctx.lineTo(pk.x + 14 + 28 * o, pk.y + 10 - 10 * o); ctx.strokeStyle = '#34d399'; ctx.lineWidth = 5; ctx.lineCap = 'round'; ctx.stroke(); }
                    ctx.fillStyle = o > 0.3 ? '#fff' : '#8b5cf6'; ctx.font = '900 9.5px "Noto Sans TC"'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
                    ctx.fillText(o > 0.3 ? '爆發口' : '未開', pk.x, pk.y + 1);
                } else {
                    ctx.beginPath(); ctx.arc(pk.x, pk.y, pk.r, 0, Math.PI * 2);
                    ctx.fillStyle = pk.hitFlash > 0 ? pk.color : 'rgba(15,10,30,0.92)'; ctx.shadowColor = pk.color; ctx.shadowBlur = pk.hitFlash > 0 ? 22 : 10; ctx.fill();
                    ctx.lineWidth = 3; ctx.strokeStyle = pk.color; ctx.stroke(); ctx.shadowBlur = 0;
                    ctx.fillStyle = '#fff'; ctx.font = '900 9.5px "Noto Sans TC"'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
                    ctx.fillText(pk.label, pk.x, pk.y + 1);
                }
                ctx.restore();
            }
        }

        function drawPins() {
            for (const p of pins) {
                ctx.save(); ctx.beginPath(); ctx.arc(p.x + 1.4, p.y + 1.8, p.r, 0, Math.PI * 2); ctx.fillStyle = 'rgba(0,0,0,0.55)'; ctx.fill();
                const g = ctx.createRadialGradient(p.x - 1.3, p.y - 1.3, 0.4, p.x, p.y, p.r);
                if (p.glow > 0.1) { g.addColorStop(0, '#fff'); g.addColorStop(0.55, '#34d399'); g.addColorStop(1, '#047857'); ctx.shadowColor = '#34d399'; ctx.shadowBlur = 10 * p.glow; }
                else if (p.style === 'jade') { g.addColorStop(0, '#d1fae5'); g.addColorStop(0.5, '#34d399'); g.addColorStop(1, '#065f46'); }
                else if (p.style === 'gold') { g.addColorStop(0, '#fef9c3'); g.addColorStop(0.5, '#facc15'); g.addColorStop(1, '#a16207'); }
                else { g.addColorStop(0, '#fef3c7'); g.addColorStop(0.5, '#d97706'); g.addColorStop(1, '#78350f'); }
                ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2); ctx.fillStyle = g; ctx.fill(); ctx.shadowBlur = 0;
                ctx.beginPath(); ctx.arc(p.x - p.r * 0.3, p.y - p.r * 0.3, p.r * 0.28, 0, Math.PI * 2); ctx.fillStyle = 'rgba(255,255,255,0.75)'; ctx.fill();
                ctx.restore();
            }
        }

        function drawSteelBalls() {
            for (const b of steelBalls) {
                ctx.save();
                for (let i = 0; i < b.trail.length - 1; i++) {
                    const pt = b.trail[i], r = (i + 1) / b.trail.length;
                    ctx.beginPath(); ctx.arc(pt.x, pt.y, BALL_R * (0.45 + r * 0.4), 0, Math.PI * 2);
                    ctx.fillStyle = b.ghostFrames > 0 ? `rgba(52,211,153,${r * 0.22})` : `rgba(203,213,225,${r * 0.16})`; ctx.fill();
                }
                ctx.beginPath(); ctx.arc(b.x + 1.5, b.y + 2, BALL_R, 0, Math.PI * 2); ctx.fillStyle = 'rgba(0,0,0,0.45)'; ctx.fill();
                const g = ctx.createRadialGradient(b.x - BALL_R * 0.36, b.y - BALL_R * 0.36, 0.8, b.x, b.y, BALL_R);
                if (b.ghostFrames > 0) { g.addColorStop(0, '#fff'); g.addColorStop(0.5, '#6ee7b7'); g.addColorStop(1, '#047857'); }
                else { g.addColorStop(0, '#fff'); g.addColorStop(0.35, '#e2e8f0'); g.addColorStop(0.75, '#94a3b8'); g.addColorStop(1, '#334155'); }
                ctx.beginPath(); ctx.arc(b.x, b.y, BALL_R, 0, Math.PI * 2); ctx.fillStyle = g; ctx.fill();
                ctx.beginPath(); ctx.arc(b.x - BALL_R * 0.32, b.y - BALL_R * 0.32, BALL_R * 0.24, 0, Math.PI * 2); ctx.fillStyle = 'rgba(255,255,255,0.92)'; ctx.fill();
                ctx.restore();
            }
        }

        function drawEffects() {
            for (let i = state.particles.length - 1; i >= 0; i--) {
                const p = state.particles[i]; p.x += p.vx; p.y += p.vy; p.vy += 0.14; p.alpha -= p.decay;
                if (p.alpha <= 0) { state.particles.splice(i, 1); continue; }
                ctx.save(); ctx.globalAlpha = p.alpha; ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
                ctx.fillStyle = p.color; ctx.shadowColor = p.color; ctx.shadowBlur = 8; ctx.fill(); ctx.restore();
            }
            for (let i = state.floatingTexts.length - 1; i >= 0; i--) {
                const ft = state.floatingTexts[i]; ft.y += ft.vy; ft.life--;
                if (ft.life <= 0) { state.floatingTexts.splice(i, 1); continue; }
                ctx.save(); ctx.globalAlpha = Math.min(1, ft.life / 20); ctx.font = `900 ${ft.size}px "Noto Sans TC"`; ctx.textAlign = 'center';
                ctx.lineWidth = 3.5; ctx.strokeStyle = 'rgba(5,4,12,0.9)'; ctx.strokeText(ft.text, ft.x, ft.y);
                ctx.fillStyle = ft.color; ctx.fillText(ft.text, ft.x, ft.y); ctx.restore();
            }
        }

        // ===================== 7. 走勢圖、UI 同步、設定與主迴圈 =====================
        const slumpCanvas = document.getElementById('slump-canvas');
        const slumpCtx = slumpCanvas.getContext('2d');

        function drawSlumpGraph() {
            const rect = slumpCanvas.parentElement.getBoundingClientRect();
            if (rect.width < 20 || rect.height < 20) return;
            const dpr = Math.min(window.devicePixelRatio || 1, 2);
            const w = Math.max(120, Math.round((rect.width - 8) * dpr)), h = Math.max(60, Math.round((rect.height - 8) * dpr));
            if (slumpCanvas.width !== w || slumpCanvas.height !== h) { slumpCanvas.width = w; slumpCanvas.height = h; }
            const c = slumpCtx; c.save(); c.clearRect(0, 0, w, h);
            const pts = state.slumpPoints; let maxAbs = 1000;
            for (const v of pts) maxAbs = Math.max(maxAbs, Math.abs(v) * 1.15);
            maxAbs = Math.ceil(maxAbs / 500) * 500;
            const padX = 8 * dpr, padY = 10 * dpr, plotW = w - padX * 2, plotH = h - padY * 2, zeroY = padY + plotH / 2;
            c.strokeStyle = 'rgba(168,85,247,0.25)'; c.lineWidth = 1 * dpr; c.setLineDash([4 * dpr, 4 * dpr]);
            c.beginPath(); c.moveTo(padX, zeroY); c.lineTo(w - padX, zeroY); c.stroke(); c.setLineDash([]);
            c.fillStyle = 'rgba(216,180,254,0.55)'; c.font = `700 ${9 * dpr}px "Chakra Petch"`; c.textAlign = 'left';
            c.fillText(`+${maxAbs}`, padX + 2, padY + 6 * dpr); c.fillText(`-${maxAbs}`, padX + 2, h - padY + 2 * dpr);
            if (pts.length < 2) { c.restore(); return; }
            const last = pts[pts.length - 1], col = last >= 0 ? '#34d399' : '#ef4444';
            c.beginPath();
            pts.forEach((v, i) => { const px = padX + (i / (pts.length - 1)) * plotW, py = zeroY - (v / maxAbs) * (plotH / 2); i === 0 ? c.moveTo(px, py) : c.lineTo(px, py); });
            c.strokeStyle = col; c.lineWidth = 2.2 * dpr; c.shadowColor = col; c.shadowBlur = 6 * dpr; c.stroke(); c.shadowBlur = 0;
            c.lineTo(padX + plotW, zeroY); c.lineTo(padX, zeroY); c.closePath();
            c.fillStyle = last >= 0 ? 'rgba(52,211,153,0.14)' : 'rgba(239,68,68,0.16)'; c.fill(); c.restore();
        }

        function updateHUD() {
            const fin = getFinancialSnapshot();
            const walletStr = `$${state.walletMoney.toLocaleString()}`, ballsStr = state.balls.toLocaleString();
            document.getElementById('ui-wallet').textContent = walletStr;
            document.getElementById('m-ui-wallet').textContent = walletStr;
            document.getElementById('ui-balls').textContent = ballsStr;
            document.getElementById('m-ui-balls').textContent = ballsStr;
            document.getElementById('ui-invested').textContent = `$${state.investedMoney.toLocaleString()}`;

            const profitEl = document.getElementById('ui-profit');
            profitEl.textContent = `${fin.profit >= 0 ? '+' : '-'}$${Math.abs(fin.profit).toLocaleString()}`;
            profitEl.className = `font-digital text-sm font-bold ${fin.profit >= 0 ? 'text-emerald-400' : 'text-red-400'}`;

            document.getElementById('ui-spins').textContent = `${state.spinsSinceLastJackpot}/${state.spins}`;
            document.getElementById('ui-rot-rate').textContent = fin.rotRate !== null ? fin.rotRate.toFixed(1) : '--.-';
            document.getElementById('ui-jackpots').textContent = `${state.jackpots} / ${state.streak}`;
            document.getElementById('ui-max-balls').textContent = state.maxBalls.toLocaleString();

            const netEl = document.getElementById('ui-net-balls');
            netEl.textContent = `${fin.netBalls >= 0 ? '+' : ''}${fin.netBalls.toLocaleString()}`;
            netEl.className = fin.netBalls >= 0 ? 'text-emerald-400' : 'text-red-400';

            const badge = document.getElementById('mode-badge'), mBadge = document.getElementById('m-mode-badge');
            const banner = document.getElementById('aim-banner'), bannerText = document.getElementById('aim-banner-text');
            const mAim = document.getElementById('m-aim-text'), probTag = document.getElementById('prob-tag');

            if (state.machineMode === 'BONUS') {
                badge.textContent = '⚡ 元素大獎'; badge.className = 'px-2.5 py-0.5 rounded-full text-[11px] font-black bg-amber-400 text-slate-950 animate-pulse';
                mBadge.textContent = '⚡ 大獎'; mBadge.className = 'px-2 py-0.5 rounded-full text-[10px] font-black bg-amber-400 text-slate-950 animate-pulse';
                banner.className = 'hidden lg:flex rounded-xl px-3 py-2 text-xs font-bold items-center justify-between bg-amber-950/95 border border-amber-400 text-amber-200 animate-pulse';
                bannerText.textContent = '➡️ 立即【右打（90%）】瞄準大獎口！'; probTag.textContent = `${state.bonus.maxRounds}輪領珠`;
                mAim.textContent = '➡️ 右打 90% 領大獎！'; mAim.className = 'text-[10px] font-black text-amber-300 animate-pulse truncate';
            } else if (state.machineMode === 'BURST_ST') {
                badge.textContent = `🔥 爆發 剩${state.stLeft}轉`; badge.className = 'px-2.5 py-0.5 rounded-full text-[11px] font-black bg-emerald-400 text-slate-950 shadow-[0_0_12px_#34d399]';
                mBadge.textContent = `🔥 爆發${state.stLeft}`; mBadge.className = 'px-2 py-0.5 rounded-full text-[10px] font-black bg-emerald-400 text-slate-950';
                banner.className = 'hidden lg:flex rounded-xl px-3 py-2 text-xs font-bold items-center justify-between bg-emerald-950/90 border border-emerald-400 text-emerald-100';
                bannerText.textContent = '➡️ 元素爆發！持續【右打（90%）】射爆發口！'; probTag.textContent = `1/${hallConfig.stDenom}`;
                mAim.textContent = '➡️ 爆發！右打 90%'; mAim.className = 'text-[10px] font-black text-emerald-300 truncate';
            } else if (state.machineMode === 'ECHO_TIME') {
                badge.textContent = `🌀 迴響 剩${state.jitanLeft}轉`; badge.className = 'px-2.5 py-0.5 rounded-full text-[11px] font-black bg-cyan-400 text-slate-950';
                mBadge.textContent = `🌀 迴響${state.jitanLeft}`; mBadge.className = 'px-2 py-0.5 rounded-full text-[10px] font-black bg-cyan-400 text-slate-950';
                banner.className = 'hidden lg:flex rounded-xl px-3 py-2 text-xs font-bold items-center justify-between bg-cyan-950/90 border border-cyan-400 text-cyan-100';
                bannerText.textContent = '➡️ 元素迴響！持續【右打（90%）】拼逆轉！'; probTag.textContent = `1/${hallConfig.normalDenom}`;
                mAim.textContent = '➡️ 迴響！右打 90%'; mAim.className = 'text-[10px] font-black text-cyan-300 truncate';
            } else {
                badge.textContent = '通常模式'; badge.className = 'px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-purple-950/90 text-emerald-300 border border-emerald-400/50';
                mBadge.textContent = '通常'; mBadge.className = 'px-2 py-0.5 rounded-full text-[10px] font-bold bg-purple-950/90 text-emerald-300 border border-emerald-400/50';
                banner.className = 'hidden lg:flex rounded-xl px-3 py-2 text-xs font-bold items-center justify-between bg-[#1a132e] border border-emerald-400/45 text-emerald-200';
                bannerText.textContent = '🎯 建議：左打（50%）瞄準中央開獎口'; probTag.textContent = `1/${hallConfig.normalDenom}`;
                mAim.textContent = '🎯 左打 50%'; mAim.className = 'text-[10px] font-bold text-emerald-300 truncate';
            }
        }

        function updateCabinetClasses() {
            const shell = document.getElementById('cabinet-shell'), leverBtn = document.getElementById('btn-lever');
            shell.classList.remove('mode-reach', 'mode-burst', 'vibrate-active');
            if (state.slot.vibrateFrames > 0) shell.classList.add('vibrate-active');
            else if (state.machineMode === 'BONUS' || state.machineMode === 'BURST_ST') shell.classList.add('mode-burst');
            else if (state.slot.phase.startsWith('REACH') || state.slot.phase === 'OMEN_FORECAST' || state.slot.phase === 'BERSERK_TRIG' || state.slot.phase === 'PROMOTION') shell.classList.add('mode-reach');
            leverBtn.classList.toggle('lever-prompt', state.slot.leverWaiting || state.slot.vibrateFrames > 0);
        }

        function renderHistoryBars() {
            const c = document.getElementById('history-bars');
            if (!c) return;
            if (!state.jackpotHistory.length) { c.innerHTML = '<div class="w-full h-full flex items-center justify-center text-[11px] text-purple-400/70">尚無大獎紀錄 — 左打瞄準開獎口！</div>'; return; }
            const maxS = Math.max(25, ...state.jackpotHistory.map(h => h.spins));
            c.innerHTML = state.jackpotHistory.map(it => {
                const pct = Math.max(22, Math.min(100, Math.round((it.spins / maxS) * 100)));
                const cls = it.isBurst ? 'bg-gradient-to-t from-emerald-600 to-emerald-300 border-emerald-300/80' : 'bg-gradient-to-t from-purple-700 to-cyan-400 border-cyan-300/80';
                return `<div class="flex-1 h-full flex flex-col items-center justify-end gap-0.5 min-w-0"><span class="font-digital text-[9px] text-purple-200 leading-none">${it.spins}</span><div class="w-full rounded-t border ${cls} flex items-center justify-center overflow-hidden" style="height:${pct}%"><span class="font-digital text-[9px] font-black text-slate-950 leading-none">${it.sym}</span></div></div>`;
            }).join('');
        }

        function updatePowerUI(val) {
            state.power = Math.round(Math.max(25, Math.min(100, val)));
            const slider = document.getElementById('power-slider'), valEl = document.getElementById('power-value'), mValEl = document.getElementById('m-power-value');
            const dial = document.getElementById('handle-dial'), zl = document.getElementById('zone-label');
            if (slider) slider.value = state.power;
            if (valEl) valEl.textContent = `${state.power}%`;
            if (mValEl) mValEl.textContent = `${state.power}%`;
            if (dial) {
                const deg = -125 + ((state.power - 25) / 75) * 250;
                dial.style.transform = `rotate(${deg}deg)`;
                const lw = dial.querySelector('.text-center'); if (lw) lw.style.transform = `rotate(${-deg}deg)`;
            }
            if (zl) {
                if (state.power < 42) { zl.textContent = '弱力道區（未過頂自動返還）'; zl.className = 'font-bold text-slate-400'; }
                else if (state.power <= 64) { zl.textContent = '左打黃金區（瞄準中央開獎口）'; zl.className = 'font-bold text-emerald-400'; }
                else if (state.power <= 78) { zl.textContent = '中央過渡區（左右隨機分流）'; zl.className = 'font-bold text-purple-300'; }
                else { zl.textContent = '右打高速區（瞄準爆發／大獎口）'; zl.className = 'font-bold text-amber-400'; }
            }
        }

        function updateAutoButtonUI() {
            const btn = document.getElementById('btn-auto'), dot = document.getElementById('auto-dot'), lbl = document.getElementById('auto-label');
            if (!btn) return;
            if (state.autoFire) {
                btn.className = 'arcade-btn w-full py-2 lg:py-2.5 px-1.5 lg:px-3 rounded-xl font-bold text-[11px] lg:text-sm bg-gradient-to-b from-emerald-500 to-green-800 text-white border border-emerald-400 flex items-center justify-center gap-1.5 shadow-[0_0_14px_rgba(52,211,153,0.45)]';
                dot.className = 'w-2 h-2 lg:w-2.5 lg:h-2.5 rounded-full bg-emerald-300 animate-ping shrink-0';
                lbl.textContent = '停止發射';
            } else {
                btn.className = 'arcade-btn w-full py-2 lg:py-2.5 px-1.5 lg:px-3 rounded-xl font-bold text-[11px] lg:text-sm bg-gradient-to-b from-purple-600 to-purple-900 text-white border border-purple-400/60 flex items-center justify-center gap-1.5';
                dot.className = 'w-2 h-2 lg:w-2.5 lg:h-2.5 rounded-full bg-slate-200 shrink-0';
                lbl.textContent = '自動發射';
            }
        }

        function syncSettingsToUI() {
            document.getElementById('cfg-auto-rent').checked = hallConfig.autoRent;
            document.getElementById('cfg-mute').checked = !sound.enabled;
            const pct = Math.round(sound.volume * 100);
            document.getElementById('cfg-volume').value = pct;
            document.getElementById('val-volume').textContent = sound.enabled ? `${pct}%` : '靜音';
        }
        function applySettingsFromUI() {
            hallConfig.autoRent = document.getElementById('cfg-auto-rent').checked;
            sound.enabled = !document.getElementById('cfg-mute').checked;
            sound.volume = Number(document.getElementById('cfg-volume').value) / 100;
            showToast('⚙️ 設定已儲存！', 'jade');
        }

        function openCashoutModal() {
            sound.unlock(); state.autoFire = false; updateAutoButtonUI();
            const fin = getFinancialSnapshot();
            document.getElementById('co-balls').textContent = `${state.balls.toLocaleString()} 珠`;
            document.getElementById('co-cash').textContent = `$${fin.cashValue.toLocaleString()}`;
            document.getElementById('co-invested').textContent = `$${state.investedMoney.toLocaleString()}`;
            const pEl = document.getElementById('co-profit');
            pEl.textContent = `${fin.profit >= 0 ? '+' : '-'}$${Math.abs(fin.profit).toLocaleString()}`;
            pEl.className = fin.profit >= 0 ? 'font-black text-emerald-400' : 'font-black text-red-400';
            document.getElementById('co-rot-rate').textContent = fin.rotRate !== null ? `${fin.rotRate.toFixed(1)} 轉 / 250珠` : '樣本不足';
            const v = document.getElementById('co-verdict');
            if (fin.profit >= 15000) { v.textContent = '🌟 大獲全勝！五行之氣全開，運勢無敵！'; v.className = 'mt-3 p-2.5 rounded-xl text-center text-xs font-bold bg-emerald-950/90 border border-emerald-400 text-emerald-100'; }
            else if (fin.profit > 0) { v.textContent = '✨ 小有斬獲！見好就收是穩健獲利的好習慣。'; v.className = 'mt-3 p-2.5 rounded-xl text-center text-xs font-bold bg-amber-950/80 border border-amber-400 text-amber-200'; }
            else if (fin.profit > -8000) { v.textContent = '💨 略為失血... 適時停損保留實力！'; v.className = 'mt-3 p-2.5 rounded-xl text-center text-xs font-bold bg-purple-950/80 border border-purple-500 text-purple-200'; }
            else { v.textContent = '💀 陷入低潮！這就是機率波動的真實考驗...'; v.className = 'mt-3 p-2.5 rounded-xl text-center text-xs font-bold bg-red-950/90 border border-red-500 text-red-200'; }
            const m = document.getElementById('cashout-modal'); m.classList.remove('hidden'); m.classList.add('flex');
        }
        function executeCashout() {
            const fin = getFinancialSnapshot();
            state.walletMoney += fin.cashValue; state.balls = 0; state.investedMoney = 0; state.totalRentedBalls = 0;
            state.normalBallsSpent = 0; state.normalSpins = 0; state.slumpPoints = [0]; state.maxBalls = 0;
            sound.playCashOut();
            const m = document.getElementById('cashout-modal'); m.classList.add('hidden'); m.classList.remove('flex');
            showToast(`🏆 結算完成！領回 $${fin.cashValue.toLocaleString()}`, 'gold');
            setEventLog(`🏆 已結算入袋！錢包餘額 $${state.walletMoney.toLocaleString()}。`);
            updateHUD(); drawSlumpGraph();
        }

        function bindControls() {
            // 手機左上角詳細資訊抽屜
            const drawer = document.getElementById('detail-drawer'), backdrop = document.getElementById('drawer-backdrop');
            const setDrawer = (open) => {
                drawer.classList.toggle('-translate-x-full', !open);
                backdrop.classList.toggle('hidden', !open);
                if (open) setTimeout(drawSlumpGraph, 50);
            };
            document.getElementById('btn-open-drawer').addEventListener('click', () => setDrawer(true));
            document.getElementById('btn-close-drawer').addEventListener('click', () => setDrawer(false));
            backdrop.addEventListener('click', () => setDrawer(false));

            document.getElementById('btn-auto').addEventListener('click', () => {
                sound.unlock(); state.autoFire = !state.autoFire; updateAutoButtonUI();
                if (state.autoFire) setEventLog('🚀 自動發射已啟動！可隨時切換左打 / 右打。');
            });
            document.getElementById('btn-rent-500').addEventListener('click', () => rentBalls(500));
            document.getElementById('btn-rent-1000').addEventListener('click', () => rentBalls(1000));
            document.getElementById('btn-cashout').addEventListener('click', openCashoutModal);

            const cashModal = document.getElementById('cashout-modal');
            document.getElementById('btn-cashout-cancel').addEventListener('click', () => { cashModal.classList.add('hidden'); cashModal.classList.remove('flex'); });
            document.getElementById('btn-cashout-confirm').addEventListener('click', executeCashout);

            const manualBtn = document.getElementById('btn-manual');
            const startManual = (e) => { e.preventDefault(); sound.unlock(); state.manualHold = true; if (state.fireCooldown <= 0) { fireBall(); state.fireCooldown = 14; } };
            manualBtn.addEventListener('mousedown', startManual); manualBtn.addEventListener('touchstart', startManual, { passive: false });
            window.addEventListener('mouseup', () => { state.manualHold = false; }); window.addEventListener('touchend', () => { state.manualHold = false; });

            document.getElementById('btn-lever').addEventListener('click', triggerElementLever);
            document.getElementById('power-slider').addEventListener('input', (e) => updatePowerUI(Number(e.target.value)));

            const goLeft = () => { sound.unlock(); updatePowerUI(50); showToast('⬅️ 已切換【左打（50%）】瞄準中央開獎口', 'jade'); };
            const goRight = () => { sound.unlock(); updatePowerUI(90); showToast('➡️ 已切換【右打（90%）】瞄準爆發／大獎口', 'gold'); };
            document.getElementById('preset-left').addEventListener('click', goLeft);
            document.getElementById('preset-right').addEventListener('click', goRight);
            document.getElementById('preset-left-lg').addEventListener('click', goLeft);
            document.getElementById('preset-right-lg').addEventListener('click', goRight);

            // 桌機旋轉手把
            const handleOuter = document.getElementById('handle-outer');
            let dragging = false;
            const updateFromPt = (cx0, cy0) => {
                const r = handleOuter.getBoundingClientRect();
                let deg = (Math.atan2(cy0 - (r.top + r.height / 2), cx0 - (r.left + r.width / 2)) * 180) / Math.PI + 90;
                if (deg > 180) deg -= 360;
                updatePowerUI(25 + ((Math.max(-125, Math.min(125, deg)) + 125) / 250) * 75);
            };
            handleOuter.addEventListener('mousedown', (e) => { sound.unlock(); dragging = true; updateFromPt(e.clientX, e.clientY); });
            window.addEventListener('mousemove', (e) => { if (dragging) updateFromPt(e.clientX, e.clientY); });
            window.addEventListener('mouseup', () => { dragging = false; });

            // 設定 Modal（音量 + 靜音 + 自動扣錢補鋼珠）
            const settingsModal = document.getElementById('settings-modal');
            const toggleSettings = (open) => { if (open) syncSettingsToUI(); settingsModal.classList.toggle('hidden', !open); settingsModal.classList.toggle('flex', open); };
            document.getElementById('btn-settings').addEventListener('click', () => { sound.unlock(); toggleSettings(true); });
            document.getElementById('close-settings').addEventListener('click', () => toggleSettings(false));
            document.getElementById('btn-apply-settings').addEventListener('click', () => { applySettingsFromUI(); toggleSettings(false); });
            settingsModal.addEventListener('click', (e) => { if (e.target === settingsModal) toggleSettings(false); });

            const volSlider = document.getElementById('cfg-volume'), muteCheck = document.getElementById('cfg-mute'), volValEl = document.getElementById('val-volume');
            volSlider.addEventListener('input', () => {
                sound.unlock(); const pct = Number(volSlider.value); sound.volume = pct / 100;
                if (pct > 0 && muteCheck.checked) { muteCheck.checked = false; sound.enabled = true; }
                volValEl.textContent = sound.enabled ? `${pct}%` : '靜音';
            });
            muteCheck.addEventListener('change', () => { sound.unlock(); sound.enabled = !muteCheck.checked; volValEl.textContent = sound.enabled ? `${volSlider.value}%` : '靜音'; });

            // 規則說明 Modal
            const helpModal = document.getElementById('help-modal');
            const toggleHelp = (open) => { helpModal.classList.toggle('hidden', !open); helpModal.classList.toggle('flex', open); };
            document.getElementById('btn-help').addEventListener('click', () => toggleHelp(true));
            document.getElementById('close-help').addEventListener('click', () => toggleHelp(false));
            document.getElementById('close-help-bottom').addEventListener('click', () => toggleHelp(false));
            helpModal.addEventListener('click', (e) => { if (e.target === helpModal) toggleHelp(false); });

            window.addEventListener('keydown', (e) => {
                if (e.target.tagName === 'INPUT') return;
                if (e.code === 'Space') { e.preventDefault(); sound.unlock(); state.manualHold = true; }
                else if (e.code === 'Enter') { e.preventDefault(); triggerElementLever(); }
                else if (e.code === 'ArrowLeft') updatePowerUI(state.power - 3);
                else if (e.code === 'ArrowRight') updatePowerUI(state.power + 3);
            });
            window.addEventListener('keyup', (e) => { if (e.code === 'Space') state.manualHold = false; });
            window.addEventListener('resize', () => { fitMobileCabinet(); drawSlumpGraph(); });
            if (typeof ResizeObserver !== 'undefined') {
                const ro = new ResizeObserver(() => { fitMobileCabinet(); drawSlumpGraph(); });
                ro.observe(document.getElementById('stage-area'));
                ro.observe(slumpCanvas.parentElement);
            }
        }

        // 固定 60Hz 主迴圈（1倍速）
        const FIXED_STEP_MS = 1000 / 60;
        let lastFrameTime = performance.now(), accumulatorMs = 0;

        function stepSimulationOnce() {
            state.time++;
            if (state.fireCooldown > 0) state.fireCooldown--;
            if ((state.autoFire || state.manualHold) && state.fireCooldown <= 0) {
                fireBall();
                state.fireCooldown = (state.machineMode === 'BONUS' || state.machineMode === 'BURST_ST' || state.machineMode === 'ECHO_TIME') ? 10 : 14;
            }
            updatePhysics();
            updateSlotMachine();
        }

        function gameLoop(now) {
            try {
                const dt = Math.min(80, Math.max(0, now - lastFrameTime));
                lastFrameTime = now; accumulatorMs += dt;
                let maxCatchup = 4;
                while (accumulatorMs >= FIXED_STEP_MS && maxCatchup > 0) {
                    stepSimulationOnce(); accumulatorMs -= FIXED_STEP_MS; maxCatchup--;
                }
                render();
            } catch (err) { console.error('Pachinko loop error:', err); }
            requestAnimationFrame(gameLoop);
        }

        function initGame() {
            try {
                buildPlayfield(); fitMobileCabinet(); bindControls();
                updatePowerUI(50); updateHUD(); updateAutoButtonUI(); drawSlumpGraph();
                lastFrameTime = performance.now(); requestAnimationFrame(gameLoop);
            } catch (err) { console.error('Pachinko init error:', err); }
        }
        document.readyState === 'loading' ? document.addEventListener('DOMContentLoaded', initGame) : initGame();
    </script>
    <script src="https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2"></script>
    <script src="auth-db.js?v=4"></script>
</body>
</html>
