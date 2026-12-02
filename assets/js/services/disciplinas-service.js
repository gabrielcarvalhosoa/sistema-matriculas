/**
 * Pacote services: acesso à tabela "disciplinas" do Supabase.
 * Representa Disciplina e Curso.listarDisciplinas() (HU05).
 * Cada função devolve os dados ou lança um Error com a mensagem do banco.
 */
import { supabase } from '../api/supabase-client.js';

/**
 * Disciplinas com filtros opcionais por curso e tipo.
 */
export async function listar({ cursoId, tipo } = {}) {
    let consulta = supabase.from('disciplinas').select('*, curso:cursos(nome)').order('codigo');
    if (cursoId) consulta = consulta.eq('curso_id', Number(cursoId));
    if (tipo) consulta = consulta.eq('tipo', tipo);
    const { data, error } = await consulta;
    if (error) throw error;
    return data;
}

/**
 * Cadastra uma disciplina.
 */
export async function criar({ codigo, nome, tipo, cursoId }) {
    const { data, error } = await supabase
        .from('disciplinas')
        .insert({ codigo: codigo.trim().toUpperCase(), nome: nome.trim(), tipo, curso_id: Number(cursoId) })
        .select().single();
    if (error) throw error;
    return data;
}

/**
 * Edita uma disciplina.
 */
export async function atualizar(id, dados) {
    const { error } = await supabase
        .from('disciplinas')
        .update({ codigo: dados.codigo.trim().toUpperCase(), nome: dados.nome.trim(), tipo: dados.tipo, curso_id: Number(dados.cursoId) })
        .eq('id', Number(id));
    if (error) throw error;
}

/**
 * Exclui uma disciplina sem ofertas (o banco recusa se houver).
 */
export async function excluir(id) {
    const { error } = await supabase.from('disciplinas').delete().eq('id', Number(id));
    if (error) throw error;
}
