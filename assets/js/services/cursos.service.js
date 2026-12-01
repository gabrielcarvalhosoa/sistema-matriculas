/**
 * Pacote services: acesso à tabela "cursos" do Supabase.
 * Representa Curso e o caso de uso Manter cursos (HU04).
 * Cada função devolve os dados ou lança um Error com a mensagem do banco.
 */
import { supabase } from '../api/supabase.js';
import { naoImplementado } from '../utils/erros.js';

/**
 * Todos os cursos, por nome.
 * Chamada prevista: from('cursos').select().order('nome')
 */
export async function listar() {
    throw naoImplementado('cursos.listar', 'Fase 5');
}

/**
 * Cadastra um curso.
 * Chamada prevista: from('cursos').insert({ nome, creditos }).select().single()
 */
export async function criar({ nome, creditos }) {
    throw naoImplementado('cursos.criar', 'Fase 5');
}

/**
 * Edita um curso.
 * Chamada prevista: from('cursos').update(...).eq('id', id)
 */
export async function atualizar(id, { nome, creditos }) {
    throw naoImplementado('cursos.atualizar', 'Fase 5');
}

/**
 * Exclui um curso sem disciplinas ou alunos (o banco recusa se houver).
 * Chamada prevista: from('cursos').delete().eq('id', id)
 */
export async function excluir(id) {
    throw naoImplementado('cursos.excluir', 'Fase 5');
}
