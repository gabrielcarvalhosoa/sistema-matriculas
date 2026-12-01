/**
 * Pacote models: regras da classe Matricula do diagrama de classes.
 * Funções puras: recebem dados (linhas do banco, em snake_case) e devolvem uma
 * resposta. Não acessam o banco nem a tela.
 * Resultado das validações: { ok: boolean, motivo?: string }.
 */
import { naoImplementado } from '../utils/erros.js';

/**
 * A matrícula conta para limites e vagas? (status ATIVA)
 * @param {{ status: string }} matricula
 * @returns {boolean}
 */
export function estaAtiva(matricula) {
    throw naoImplementado('matricula.estaAtiva', 'Fase 6');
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
    throw naoImplementado('matricula.transicaoPermitida', 'Fase 6');
}
