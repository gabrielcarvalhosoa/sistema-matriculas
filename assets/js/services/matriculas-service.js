/**
 * Pacote services: acesso à tabela "matriculas" do Supabase.
 * Representa Matricula, Aluno.matricular(), cancelarMatricula(), listarMatriculas() e Professor.listarAlunos().
 * Cada função devolve os dados ou lança um Error com a mensagem do banco.
 */
import { supabase } from '../api/supabase-client.js';

/**
 * Aluno.listarMatriculas() — matrículas do aluno logado (HU12).
 */
export async function listarMinhas(semestreId) {
    // "!inner" faz o filtro pelo semestre da oferta valer para a matrícula.
    // O RLS do banco já garante que só voltam as matrículas do aluno logado.
    const { data, error } = await supabase
        .from('matriculas')
        .select('*, oferta:ofertas!inner(*, disciplina:disciplinas(*), professor:perfis(nome))')
        .eq('oferta.semestre_id', Number(semestreId))
        .order('criada_em');
    if (error) throw error;
    return data;
}

/**
 * Aluno.matricular() — HU09. O aluno é o usuário logado (padrão auth.uid() no banco).
 */
export async function matricular(ofertaId) {
    const { error } = await supabase.from('matriculas').insert({ oferta_id: Number(ofertaId) });
    if (error) throw error;
}

/**
 * Aluno.cancelarMatricula() / Matricula.cancelar() — HU10.
 */
export async function cancelar(id) {
    const { error } = await supabase.from('matriculas').update({ status: 'cancelada' }).eq('id', Number(id));
    if (error) throw error;
}

/**
 * Professor.listarAlunos() — alunos ativos ou efetivados (HU13).
 */
export async function listarAlunosDaOferta(ofertaId) {
    // Canceladas e não efetivadas não fazem parte da turma.
    const { data, error } = await supabase
        .from('matriculas')
        .select('id, status, aluno:perfis(nome, ra, email)')
        .eq('oferta_id', Number(ofertaId))
        .in('status', ['ativa', 'efetivada']);
    if (error) throw error;
    return data.sort((a, b) => a.aluno.nome.localeCompare(b.aluno.nome));
}
