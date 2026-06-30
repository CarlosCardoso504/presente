// ============================================================
// CONFIGURAÇÃO DO BANCO DE DADOS (Supabase)
// Troque os dois valores abaixo pelos do SEU projeto Supabase.
// Veja o passo a passo completo em LEIA-ME.md
// ============================================================
const SUPABASE_URL = "https://ladesqdnkgbwnkmqeaqg.supabase.co";
const SUPABASE_ANON_KEY = "sb_publishable_H_ulF_bSY8dKfzwM4pkBIA_41SAZApA"; 

const supabaseClient = (SUPABASE_URL.startsWith("http"))
  ? window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY)
  : null;

function bancoConfigurado() {
  return supabaseClient !== null;
}
