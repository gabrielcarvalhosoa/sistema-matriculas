/**
 * Pacote models: regras da classe Aluno do diagrama de classes.
 * Funções puras: recebem dados (linhas do banco, em snake_case) e devolvem uma
 * resposta. Não acessam o banco nem a tela.
 * Resultado das validações: { ok: boolean, motivo?: string }.
 */
import { LIMITE_POR_TIPO, TIPO_DISCIPLINA } from './enums.js';
import { estaAtiva } from './matricula.js';
import { temVaga } from './oferta.js';
import { estaComMatriculasAbertas } from './semestre.js';

const NOME_DO_TIPO = { [TIPO_DISCIPLINA.OBRIGATORIA]: 'obrigatórias', [TIPO_DISCIPLINA.OPTATIVA]: 'optativas' };

/**
 * Aluno.contarPorTipo() — quantas matrículas ATIVAS o aluno tem de cada tipo (HU12).
 * @param {Array<{ status: string, oferta: { disciplina: { tipo: string } } }>} matriculas
 * @returns {{ obrigatoria: number, optativa: number }}
 */
export function contarPorTipo(matriculas) {
    const contagem = { [TIPO_DISCIPLINA.OBRIGATORIA]: 0, [TIPO_DISCIPLINA.OPTATIVA]: 0 };
    for (const m of matriculas) {
        if (estaAtiva(m)) contagem[m.oferta.disciplina.tipo] += 1;
    }
    return contagem;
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
    if (!estaComMatriculasAbertas(semestre, hoje)) return { ok: false, motivo: 'Fora do período de matrículas.' };
    if (oferta.disciplina.curso_id !== aluno.curso_id) {
        return { ok: false, motivo: 'A disciplina não pertence ao seu curso.' };
    }
    if (matriculasAtivas.some((m) => estaAtiva(m) && m.oferta_id === oferta.id)) {
        return { ok: false, motivo: 'Você já está matriculado nesta disciplina.' };
    }
    if (!temVaga(oferta, inscritos)) return { ok: false, motivo: 'Turma lotada.' };
    const tipo = oferta.disciplina.tipo;
    if (contarPorTipo(matriculasAtivas)[tipo] >= LIMITE_POR_TIPO[tipo]) {
        return { ok: false, motivo: `Limite de ${LIMITE_POR_TIPO[tipo]} ${NOME_DO_TIPO[tipo]} atingido.` };
    }
    return { ok: true };
}

/**
 * Regra de Aluno.cancelarMatricula(matricula) — HU10, RN02.
 * @param {{ status: string }} matricula
 * @param {{ status: string, inicio_matriculas: string, fim_matriculas: string }} semestre
 * @param {string} hoje
 * @returns {{ ok: boolean, motivo?: string }}
 */
export function podeCancelar(matricula, semestre, hoje) {
    if (!estaAtiva(matricula)) return { ok: false, motivo: 'Só matrículas ativas podem ser canceladas.' };
    if (!estaComMatriculasAbertas(semestre, hoje)) return { ok: false, motivo: 'Fora do período de matrículas.' };
    return { ok: true };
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
    if (!estaComMatriculasAbertas(semestre, hoje)) return { ok: false, motivo: 'Fora do período de matrículas.' };
    if (!matriculasAtivas.some(estaAtiva)) {
        return { ok: false, motivo: 'Matricule-se em pelo menos uma disciplina para confirmar.' };
    }
    return { ok: true };
}
