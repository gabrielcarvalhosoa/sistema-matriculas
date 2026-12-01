/**
 * Pacote models: regras da classe Semestre do diagrama de classes.
 * Funções puras: recebem dados (linhas do banco, em snake_case) e devolvem uma
 * resposta. Não acessam o banco nem a tela.
 * Resultado das validações: { ok: boolean, motivo?: string }.
 */
import { naoImplementado } from '../utils/erros.js';

/**
 * Semestre.estaComMatriculasAbertas(hoje) — RN02, I03.
 * @param {{ status: string, inicio_matriculas: string, fim_matriculas: string }} semestre
 * @param {string} hoje - AAAA-MM-DD
 * @returns {boolean}
 */
export function estaComMatriculasAbertas(semestre, hoje) {
    throw naoImplementado('semestre.estaComMatriculasAbertas', 'Fase 5');
}

/**
 * Regra de Semestre.abrir() — HU07: em planejamento e com ofertas.
 * (O banco também impede dois semestres abertos ao mesmo tempo.)
 * @param {{ status: string }} semestre
 * @param {number} totalOfertas
 * @returns {{ ok: boolean, motivo?: string }}
 */
export function podeAbrir(semestre, totalOfertas) {
    throw naoImplementado('semestre.podeAbrir', 'Fase 5');
}

/**
 * Regra de Semestre.encerrar() — HU08: só com matrículas abertas.
 * @param {{ status: string }} semestre
 * @returns {{ ok: boolean, motivo?: string }}
 */
export function podeEncerrar(semestre) {
    throw naoImplementado('semestre.podeEncerrar', 'Fase 7');
}

/**
 * Valida os dados de um semestre (HU06): identificador (ex.: 2027/1) e
 * fim das matrículas igual ou posterior ao início.
 * @param {{ identificador: string, inicio_matriculas: string, fim_matriculas: string }} dados
 * @returns {{ ok: boolean, motivo?: string }}
 */
export function validarSemestre(dados) {
    throw naoImplementado('semestre.validarSemestre', 'Fase 5');
}
