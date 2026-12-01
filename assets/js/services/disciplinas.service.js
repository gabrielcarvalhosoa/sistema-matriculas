/**
 * Pacote services: acesso à tabela "disciplinas" do Supabase.
 * Representa Disciplina e Curso.listarDisciplinas() (HU05).
 * Cada função devolve os dados ou lança um Error com a mensagem do banco.
 */
import { supabase } from '../api/supabase.js';
import { naoImplementado } from '../utils/erros.js';

/**
 * Disciplinas com filtros opcionais por curso e tipo.
 * Chamada prevista: from('disciplinas').select('*, curso:cursos(nome)')
 */
export async function listar({ cursoId, tipo } = {}) {
    throw naoImplementado('disciplinas.listar', 'Fase 5');
}

/**
 * Cadastra uma disciplina.
 * Chamada prevista: from('disciplinas').insert(...)
 */
export async function criar({ codigo, nome, tipo, cursoId }) {
    throw naoImplementado('disciplinas.criar', 'Fase 5');
}

/**
 * Edita uma disciplina.
 * Chamada prevista: from('disciplinas').update(dados).eq('id', id)
 */
export async function atualizar(id, dados) {
    throw naoImplementado('disciplinas.atualizar', 'Fase 5');
}

/**
 * Exclui uma disciplina sem ofertas (o banco recusa se houver).
 * Chamada prevista: from('disciplinas').delete().eq('id', id)
 */
export async function excluir(id) {
    throw naoImplementado('disciplinas.excluir', 'Fase 5');
}
