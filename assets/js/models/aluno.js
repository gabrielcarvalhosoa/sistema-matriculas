/**
 * Pacote models: regras da classe Aluno do diagrama de classes.
 * Funções puras: recebem dados (linhas do banco, em snake_case) e devolvem uma
 * resposta. Não acessam o banco nem a tela.
 * Resultado das validações: { ok: boolean, motivo?: string }.
 */
import { naoImplementado } from '../utils/erros.js';

/**
 * Aluno.contarPorTipo() — quantas matrículas ATIVAS o aluno tem de cada tipo (HU12).
 * @param {Array<{ status: string, oferta: { disciplina: { tipo: string } } }>} matriculas
 * @returns {{ obrigatoria: number, optativa: number }}
 */
export function contarPorTipo(matriculas) {
    throw naoImplementado('aluno.contarPorTipo', 'Fase 6');
}

/**
 * Regra de Aluno.matricular(oferta) — HU09: RN01, RN02, RN03, RN05, RN06.
 * A gravação é feita por matriculas.service.matricular(); esta função só
 * decide se o botão fica habilitado e qual mensagem mostrar.
 * @param {object} p
 * @param {{ curso_id: number }} p.aluno
 * @param {{ id: number, status: string, disciplina: { tipo: string, curso_id: number } }} p.oferta
 * @param {number} p.inscritos - matrículas ativas na oferta
 * @param {Array} p.matriculasAtivas - matrículas ativas do aluno no semestre
 * @param {{ status: string, inicio_matriculas: string, fim_matriculas: string }} p.semestre
 * @param {string} p.hoje - AAAA-MM-DD
 * @returns {{ ok: boolean, motivo?: string }}
 */
export function podeMatricular({ aluno, oferta, inscritos, matriculasAtivas, semestre, hoje }) {
    throw naoImplementado('aluno.podeMatricular', 'Fase 6');
}

/**
 * Regra de Aluno.cancelarMatricula(matricula) — HU10, RN02.
 * @param {{ status: string }} matricula
 * @param {{ status: string, inicio_matriculas: string, fim_matriculas: string }} semestre
 * @param {string} hoje
 * @returns {{ ok: boolean, motivo?: string }}
 */
export function podeCancelar(matricula, semestre, hoje) {
    throw naoImplementado('aluno.podeCancelar', 'Fase 6');
}

/**
 * Regra de Aluno.confirmarInscricao(semestre) — HU11, RN07:
 * pelo menos uma matrícula ativa e período aberto.
 * @param {Array} matriculasAtivas
 * @param {{ status: string, inicio_matriculas: string, fim_matriculas: string }} semestre
 * @param {string} hoje
 * @returns {{ ok: boolean, motivo?: string }}
 */
export function podeConfirmarInscricao(matriculasAtivas, semestre, hoje) {
    throw naoImplementado('aluno.podeConfirmarInscricao', 'Fase 6');
}
