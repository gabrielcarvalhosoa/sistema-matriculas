/**
 * Pacote services: acesso à tabela "notificacoes_cobranca" do Supabase.
 * Representa NotificacaoCobranca e o envio ao Sistema de Cobranças (simulado).
 * Cada função devolve os dados ou lança um Error com a mensagem do banco.
 */
import { supabase } from '../api/supabase-client.js';

/**
 * Aluno.confirmarInscricao() — HU11. O banco monta os itens a partir das matrículas ativas.
 */
export async function confirmarInscricao(semestreId) {
    const { data, error } = await supabase.rpc('confirmar_inscricao', { p_semestre_id: Number(semestreId) });
    if (error) throw error;
    return data;
}

/**
 * Notificações da mais recente para a mais antiga (HU14). A secretaria vê todas;
 * o aluno, pelo RLS, só as próprias.
 */
export async function listar({ semestreId } = {}) {
    let consulta = supabase
        .from('notificacoes_cobranca')
        .select('*, aluno:perfis(nome, ra), semestre:semestres(identificador)')
        .order('criada_em', { ascending: false });
    if (semestreId) consulta = consulta.eq('semestre_id', Number(semestreId));
    const { data, error } = await consulta;
    if (error) throw error;
    return data;
}
