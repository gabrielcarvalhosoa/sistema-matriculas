/**
 * Pacote services: acesso à tabela "perfis" do Supabase.
 * Representa os métodos de Usuario, Secretaria e Professor que gravam ou leem perfis.
 * Cada função devolve os dados ou lança um Error com a mensagem do banco.
 */
import { supabase } from '../api/supabase.js';
import { naoImplementado } from '../utils/erros.js';

/**
 * Perfil de um usuário pelo id (usado pelo auth após o login).
 * Chamada prevista: supabase.from('perfis').select('*, curso:cursos(nome)').eq('id', id).single()
 */
export async function obterPerfil(id) {
    const { data, error } = await supabase
        .from('perfis')
        .select('*, curso:cursos(nome)')
        .eq('id', id)
        .maybeSingle();
    if (error) throw error;
    return data;
}

/**
 * Cadastros pendentes, do mais antigo para o mais recente (HU03).
 * Chamada prevista: from('perfis').select().eq('status', 'pendente').order('criado_em')
 */
export async function listarPendentes() {
    throw naoImplementado('perfis.listarPendentes', 'Fase 5');
}

/**
 * Usuários filtrados por papel e status (HU03).
 * Chamada prevista: from('perfis').select('*, curso:cursos(nome)')
 */
export async function listarUsuarios({ papel, status } = {}) {
    throw naoImplementado('perfis.listarUsuarios', 'Fase 5');
}

/**
 * Professores aprovados, para escolher na oferta (HU06).
 * Chamada prevista: from('perfis').select('id, nome').eq('papel', 'professor').eq('status', 'aprovado')
 */
export async function listarProfessores() {
    throw naoImplementado('perfis.listarProfessores', 'Fase 5');
}

/**
 * Secretaria.aprovarCadastro() — HU03.
 * Chamada prevista: from('perfis').update({ papel, status: 'aprovado', curso_id, ra }).eq('id', id)
 */
export async function aprovar(id, { papel, cursoId, ra }) {
    throw naoImplementado('perfis.aprovar', 'Fase 5');
}

/**
 * Secretaria.recusarCadastro() — HU03.
 * Chamada prevista: from('perfis').update({ status: 'recusado' }).eq('id', id)
 */
export async function recusar(id) {
    throw naoImplementado('perfis.recusar', 'Fase 5');
}

/**
 * Edita papel, curso ou RA de um usuário aprovado (HU03).
 * Chamada prevista: from('perfis').update(dados).eq('id', id)
 */
export async function atualizar(id, dados) {
    throw naoImplementado('perfis.atualizar', 'Fase 5');
}
