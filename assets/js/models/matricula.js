/**
 * Pacote models: regras da classe Matricula do diagrama de classes.
 * Funções puras: recebem dados (linhas do banco, em snake_case) e devolvem uma
 * resposta. Não acessam o banco nem a tela.
 * Resultado das validações: { ok: boolean, motivo?: string }.
 */
import { STATUS_MATRICULA } from './enums.js';

// Diagrama de estados da matrícula: de ATIVA saem as três transições possíveis.
const TRANSICOES = {
    [STATUS_MATRICULA.ATIVA]: [STATUS_MATRICULA.CANCELADA, STATUS_MATRICULA.EFETIVADA, STATUS_MATRICULA.NAO_EFETIVADA],
};

/**
 * A matrícula conta para limites e vagas? (status ATIVA)
 * @param {{ status: string }} matricula
 * @returns {boolean}
 */
export function estaAtiva(matricula) {
    return matricula?.status === STATUS_MATRICULA.ATIVA;
}

/**
 * Ciclo de vida da matrícula (diagrama de estados):
 * ATIVA → CANCELADA (aluno) | EFETIVADA / NAO_EFETIVADA (encerramento).
 * Representa Matricula.cancelar(), efetivar() e naoEfetivar().
 * @param {string} de
 * @param {string} para
 * @returns {boolean}
 */
export function transicaoPermitida(de, para) {
    return (TRANSICOES[de] ?? []).includes(para);
}
