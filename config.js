/**
 * 全站共用設定與 Supabase 連線實例
 */
window.GAME_CONFIG = {
    SUPABASE_URL: 'https://vosaknumonwjfapopsql.supabase.co',
    SUPABASE_ANON_KEY: 'sb_publishable_TGnmLVQECIUbxoYEWghFBg_zxG-2Bz_',
    INITIAL_CAPITAL: 30000
};

if (window.supabase) {
    window.sb = window.supabase.createClient(
        window.GAME_CONFIG.SUPABASE_URL,
        window.GAME_CONFIG.SUPABASE_ANON_KEY
    );
} else {
    console.error('尚未載入 Supabase SDK');
}