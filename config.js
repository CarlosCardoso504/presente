// ============================================================
// CONFIGURAÇÃO DO BANCO DE DADOS (Supabase)
// Troque os dois valores abaixo pelos do SEU projeto Supabase.
// Veja o passo a passo completo em LEIA-ME.md
// ============================================================
const SUPABASE_URL = "https://ladesqdnkgbwnkmqeaqg.supabase.co";
const SUPABASE_ANON_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImxhZGVzcWRua2did25rbXFlYXFnIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODI3NzQ0NjcsImV4cCI6MjA5ODM1MDQ2N30.XEXkdq9T1i7X7xow0r9Vggn-DjpovReB5ufebs3zTf8"; 

const supabaseClient = (SUPABASE_URL.startsWith("http"))
  ? window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY)
  : null;

function bancoConfigurado() {
  return supabaseClient !== null;
}
