/**
 * Pacote services: acesso à tabela "cursos" do Supabase.
 * Representa Curso e o caso de uso Manter cursos (HU04).
 * Cada função devolve os dados ou lança um Error com a mensagem do banco.
 */
import { supabase } from '../api/supabase-client.js';

/**
 * Todos os cursos, por nome.
 */
export async function listar() {
    const { data, error } = await supabase.from('cursos').select('*').order('nome');
    if (error) throw error;
    return data;
}

/**
 * Cadastra um curso.
 */
export async function criar({ nome, creditos }) {
    const { data, error } = await supabase
        .from('cursos').insert({ nome: nome.trim(), creditos: Number(creditos) }).select().single();
    if (error) throw error;
    return data;
}

/**
 * Edita um curso.
 */
export async function atualizar(id, { nome, creditos }) {
    const { error } = await supabase
        .from('cursos').update({ nome: nome.trim(), creditos: Number(creditos) }).eq('id', Number(id));
    if (error) throw error;
}

/**
 * Exclui um curso sem disciplinas ou alunos (o banco recusa se houver).
 */
export async function excluir(id) {
    const { error } = await supabase.from('cursos').delete().eq('id', Number(id));
    if (error) throw error;
}
