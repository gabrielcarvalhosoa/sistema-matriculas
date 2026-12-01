/**
 * Pacote services: acesso à tabela "notificacoes_cobranca" do Supabase.
 * Representa NotificacaoCobranca e o envio ao Sistema de Cobranças (simulado).
 * Cada função devolve os dados ou lança um Error com a mensagem do banco.
 */
import { supabase } from '../api/supabase.js';
import { naoImplementado } from '../utils/erros.js';

/**
 * Aluno.confirmarInscricao() — HU11. O banco monta os itens a partir das matrículas ativas.
 * Chamada prevista: supabase.rpc('confirmar_inscricao', { p_semestre_id: semestreId })
 */
export async function confirmarInscricao(semestreId) {
    throw naoImplementado('cobrancas.confirmarInscricao', 'Fase 6');
}

/**
 * Notificações para a secretaria, da mais recente para a mais antiga (HU14).
 * Chamada prevista: from('notificacoes_cobranca').select('*, aluno:perfis(nome, ra), semestre:semestres(identificador)')
 */
export async function listar({ semestreId } = {}) {
    throw naoImplementado('cobrancas.listar', 'Fase 6');
}
