/**
 * Pacote api: cliente único do supabase-js, usado pelos services e pelo pacote auth.
 *
 * A chave "publishable" é pública por definição: ela identifica o projeto e só
 * acessa o que as políticas RLS permitem (ver supabase/schema.sql).
 * NUNCA coloque aqui a chave "secret" (sb_secret_...) nem a antiga "service_role".
 * Para usar outro projeto Supabase, troque as duas constantes abaixo.
 */
import { createClient } from 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/+esm';

export const SUPABASE_URL = 'https://aynmshwsowqxodpebbzy.supabase.co';
export const SUPABASE_PUBLISHABLE_KEY = 'sb_publishable_GKMsO2Ly9BE8lqqmUAVuHg_CcBPoulb';

export const supabase = createClient(SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY);
