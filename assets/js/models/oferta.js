/**
 * Pacote models: regras da classe Oferta do diagrama de classes.
 * Funções puras: recebem dados (linhas do banco, em snake_case) e devolvem uma
 * resposta. Não acessam o banco nem a tela.
 * Resultado das validações: { ok: boolean, motivo?: string }.
 */
import { naoImplementado } from '../utils/erros.js';
import { STATUS_OFERTA } from './enums.js';

/** Oferta.CAPACIDADE — RN03. */
export const CAPACIDADE = 60;

/** Oferta.MINIMO_ALUNOS — RN04. */
export const MINIMO_ALUNOS = 3;

/**
 * Oferta.temVaga() — RN03.
 * @param {{ status: string }} oferta
 * @param {number} inscritos
 * @returns {boolean}
 */
export function temVaga(oferta, inscritos) {
    return oferta?.status === STATUS_OFERTA.ABERTA && inscritos < CAPACIDADE;
}

/**
 * Vagas restantes para exibir na lista do aluno (HU09).
 * @param {number} inscritos
 * @returns {number}
 */
export function vagasRestantes(inscritos) {
    return Math.max(0, CAPACIDADE - inscritos);
}

/**
 * Oferta.avaliarEncerramento() — RN04: status que a oferta terá ao encerrar
 * o período. Usado na prévia da HU08; a decisão final é da função
 * encerrar_periodo() do banco.
 * @param {number} inscritos
 * @returns {'ativa'|'cancelada'}
 */
export function avaliarEncerramento(inscritos) {
    throw naoImplementado('oferta.avaliarEncerramento', 'Fase 7');
}
