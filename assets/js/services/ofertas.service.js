/**
 * Pacote services: acesso à tabela "ofertas" do Supabase.
 * Representa Oferta, Secretaria.gerarCurriculo() e Professor.listarOfertas().
 * Cada função devolve os dados ou lança um Error com a mensagem do banco.
 */
import { supabase } from '../api/supabase.js';
import { naoImplementado } from '../utils/erros.js';

/**
 * Currículo do semestre, com disciplina e professor (HU06, HU09).
 * Chamada prevista: from('ofertas').select('*, disciplina:disciplinas(*), professor:perfis(nome)').eq('semestre_id', semestreId)
 */
export async function listarPorSemestre(semestreId) {
    throw naoImplementado('ofertas.listarPorSemestre', 'Fase 5');
}

/**
 * Professor.listarOfertas() — ofertas que o professor leciona (HU13).
 * Chamada prevista: from('ofertas').select('*, disciplina:disciplinas(*), semestre:semestres(*)').eq('professor_id', professorId)
 */
export async function listarDoProfessor(professorId) {
    throw naoImplementado('ofertas.listarDoProfessor', 'Fase 7');
}

/**
 * Oferta.totalInscritos() — mapa ofertaId → inscritos (HU08, HU09).
 * Chamada prevista: supabase.rpc('inscritos_por_oferta', { p_semestre_id: semestreId })
 */
export async function contarInscritos(semestreId) {
    throw naoImplementado('ofertas.contarInscritos', 'Fase 6');
}

/**
 * Adiciona uma disciplina ao currículo (HU06).
 * Chamada prevista: from('ofertas').insert(...)
 */
export async function criar({ semestreId, disciplinaId, professorId }) {
    throw naoImplementado('ofertas.criar', 'Fase 5');
}

/**
 * Remove uma disciplina do currículo em planejamento (HU06).
 * Chamada prevista: from('ofertas').delete().eq('id', id)
 */
export async function excluir(id) {
    throw naoImplementado('ofertas.excluir', 'Fase 5');
}
