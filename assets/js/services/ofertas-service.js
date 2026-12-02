/**
 * Pacote services: acesso à tabela "ofertas" do Supabase.
 * Representa Oferta, Secretaria.gerarCurriculo() e Professor.listarOfertas().
 * Cada função devolve os dados ou lança um Error com a mensagem do banco.
 */
import { supabase } from '../api/supabase-client.js';

/**
 * Currículo do semestre, com disciplina e professor (HU06, HU09).
 */
export async function listarPorSemestre(semestreId) {
    const { data, error } = await supabase
        .from('ofertas')
        .select('*, disciplina:disciplinas(*, curso:cursos(nome)), professor:perfis(nome)')
        .eq('semestre_id', Number(semestreId));
    if (error) throw error;
    return data.sort((a, b) => a.disciplina.codigo.localeCompare(b.disciplina.codigo));
}

/**
 * Professor.listarOfertas() — ofertas que o professor leciona (HU13).
 */
export async function listarDoProfessor(professorId) {
    const { data, error } = await supabase
        .from('ofertas')
        .select('*, disciplina:disciplinas(*, curso:cursos(nome)), semestre:semestres(*)')
        .eq('professor_id', professorId);
    if (error) throw error;
    return data.sort((a, b) => a.disciplina.codigo.localeCompare(b.disciplina.codigo));
}

/**
 * Oferta.totalInscritos() — mapa ofertaId → inscritos (HU08, HU09).
 */
export async function contarInscritos(semestreId) {
    const { data, error } = await supabase.rpc('inscritos_por_oferta', { p_semestre_id: Number(semestreId) });
    if (error) throw error;
    return new Map(data.map((linha) => [linha.oferta_id, linha.inscritos]));
}

/**
 * Adiciona uma disciplina ao currículo (HU06).
 */
export async function criar({ semestreId, disciplinaId, professorId }) {
    const { error } = await supabase.from('ofertas').insert({
        semestre_id: Number(semestreId),
        disciplina_id: Number(disciplinaId),
        professor_id: professorId,
    });
    if (error) throw error;
}

/**
 * Remove uma disciplina do currículo em planejamento (HU06).
 */
export async function excluir(id) {
    const { error } = await supabase.from('ofertas').delete().eq('id', Number(id));
    if (error) throw error;
}
