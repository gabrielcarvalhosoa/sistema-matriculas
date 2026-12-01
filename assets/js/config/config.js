/**
 * Configuração do projeto Supabase.
 *
 * A chave "publishable" é pública por definição: ela identifica o projeto e só
 * acessa o que as políticas RLS permitem (ver supabase/schema.sql).
 * NUNCA coloque aqui a chave "secret" (sb_secret_...) nem a antiga "service_role".
 */
export const SUPABASE_URL = 'https://aynmshwsowqxodpebbzy.supabase.co';
export const SUPABASE_PUBLISHABLE_KEY = 'sb_publishable_GKMsO2Ly9BE8lqqmUAVuHg_CcBPoulb';
