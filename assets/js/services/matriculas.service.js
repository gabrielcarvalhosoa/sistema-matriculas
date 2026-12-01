/**
 * Pacote services: acesso à tabela "matriculas" do Supabase.
 * Representa Matricula, Aluno.matricular(), cancelarMatricula(), listarMatriculas() e Professor.listarAlunos().
 * Cada função devolve os dados ou lança um Error com a mensagem do banco.
 */
import { supabase } from '../api/supabase.js';
import { naoImplementado } from '../utils/erros.js';

/**
 * Aluno.listarMatriculas() — matrículas do aluno logado (HU12).
 * Chamada prevista: from('matriculas').select('*, oferta:ofertas(*, disciplina:disciplinas(*), professor:perfis(nome))')
 */
export async function listarMinhas(semestreId) {
    throw naoImplementado('matriculas.listarMinhas', 'Fase 6');
}

/**
 * Aluno.matricular() — HU09. O aluno é o usuário logado (padrão auth.uid() no banco).
 * Chamada prevista: from('matriculas').insert({ oferta_id: ofertaId })
 */
export async function matricular(ofertaId) {
    throw naoImplementado('matriculas.matricular', 'Fase 6');
}

/**
 * Aluno.cancelarMatricula() / Matricula.cancelar() — HU10.
 * Chamada prevista: from('matriculas').update({ status: 'cancelada' }).eq('id', id)
 */
export async function cancelar(id) {
    throw naoImplementado('matriculas.cancelar', 'Fase 6');
}

/**
 * Professor.listarAlunos() — alunos ativos ou efetivados (HU13).
 * Chamada prevista: from('matriculas').select('status, aluno:perfis(nome, ra, email)').eq('oferta_id', ofertaId)
 */
export async function listarAlunosDaOferta(ofertaId) {
    throw naoImplementado('matriculas.listarAlunosDaOferta', 'Fase 7');
}
