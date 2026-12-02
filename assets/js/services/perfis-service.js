/**
 * Pacote services: acesso à tabela "perfis" do Supabase.
 * Representa os métodos de Usuario, Secretaria e Professor que gravam ou leem perfis.
 * Cada função devolve os dados ou lança um Error com a mensagem do banco.
 */
import { supabase } from '../api/supabase-client.js';

/**
 * Perfil de um usuário pelo id (usado pelo auth após o login).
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
 */
export async function listarPendentes() {
    const { data, error } = await supabase
        .from('perfis').select('*').eq('status', 'pendente').order('criado_em');
    if (error) throw error;
    return data;
}

/**
 * Usuários filtrados por papel e status (HU03).
 */
export async function listarUsuarios({ papel, status } = {}) {
    let consulta = supabase.from('perfis').select('*, curso:cursos(nome)').order('nome');
    if (papel) consulta = consulta.eq('papel', papel);
    if (status) consulta = consulta.eq('status', status);
    const { data, error } = await consulta;
    if (error) throw error;
    return data;
}

/**
 * Professores aprovados, para escolher na oferta (HU06).
 */
export async function listarProfessores() {
    const { data, error } = await supabase
        .from('perfis').select('id, nome').eq('papel', 'professor').eq('status', 'aprovado').order('nome');
    if (error) throw error;
    return data;
}

/**
 * Secretaria.aprovarCadastro() — HU03. Grava nome, papel, curso e RA e aprova.
 */
export async function aprovar(id, { nome, papel, cursoId, ra }) {
    return atualizar(id, { nome, papel, cursoId, ra, status: 'aprovado' });
}

/**
 * Secretaria.recusarCadastro() — HU03.
 */
export async function recusar(id) {
    const { error } = await supabase.from('perfis').update({ status: 'recusado' }).eq('id', id);
    if (error) throw error;
}

/**
 * Edita nome, papel, curso ou RA de um usuário (HU03). Com status, também aprova.
 * @param {string} id
 * @param {{ nome: string, papel: string, cursoId?: number|string, ra?: string, status?: string }} dados
 */
export async function atualizar(id, dados) {
    const alteracoes = {
        nome: dados.nome.trim(),
        papel: dados.papel,
        // Curso e RA só existem para alunos; o banco também limpa nos outros papéis.
        curso_id: dados.papel === 'aluno' ? Number(dados.cursoId) : null,
        ra: dados.papel === 'aluno' ? dados.ra.trim() : null,
    };
    if (dados.status) alteracoes.status = dados.status;
    const { error } = await supabase.from('perfis').update(alteracoes).eq('id', id);
    if (error) throw error;
}

/**
 * Corrige só o nome de um usuário (HU03), sem mexer no papel.
 * Usada para contas da secretaria.
 * @param {string} id
 * @param {string} nome
 */
export async function renomear(id, nome) {
    const { error } = await supabase.from('perfis').update({ nome: nome.trim() }).eq('id', id);
    if (error) throw error;
}
