/**
 * Pacote models: regras da classe Semestre do diagrama de classes.
 * Funções puras: recebem dados (linhas do banco, em snake_case) e devolvem uma
 * resposta. Não acessam o banco nem a tela.
 * Resultado das validações: { ok: boolean, motivo?: string }.
 */
import { estaEntre } from '../utils/datas.js';
import { STATUS_SEMESTRE } from './enums.js';

const FORMATO_IDENTIFICADOR = /^\d{4}\/[12]$/;

/**
 * Semestre.estaComMatriculasAbertas(hoje) — RN02, I03.
 * @param {{ status: string, inicio_matriculas: string, fim_matriculas: string }} semestre
 * @param {string} hoje - AAAA-MM-DD
 * @returns {boolean}
 */
export function estaComMatriculasAbertas(semestre, hoje) {
    return semestre?.status === STATUS_SEMESTRE.MATRICULAS_ABERTAS
        && estaEntre(hoje, semestre.inicio_matriculas, semestre.fim_matriculas);
}

/**
 * Regra de Semestre.abrir() — HU07: em planejamento e com ofertas.
 * (O banco também impede dois semestres abertos ao mesmo tempo.)
 * @param {{ status: string }} semestre
 * @param {number} totalOfertas
 * @returns {{ ok: boolean, motivo?: string }}
 */
export function podeAbrir(semestre, totalOfertas) {
    if (semestre?.status !== STATUS_SEMESTRE.PLANEJAMENTO) {
        return { ok: false, motivo: 'Só é possível abrir um semestre em planejamento.' };
    }
    if (!totalOfertas) return { ok: false, motivo: 'Adicione pelo menos uma disciplina ao currículo antes de abrir.' };
    return { ok: true };
}

/**
 * Regra de Semestre.encerrar() — HU08: só com matrículas abertas.
 * @param {{ status: string }} semestre
 * @returns {{ ok: boolean, motivo?: string }}
 */
export function podeEncerrar(semestre) {
    if (semestre?.status !== STATUS_SEMESTRE.MATRICULAS_ABERTAS) {
        return { ok: false, motivo: 'Só é possível encerrar um semestre com matrículas abertas.' };
    }
    return { ok: true };
}

/**
 * Valida os dados de um semestre (HU06): identificador (ex.: 2027/1) e
 * fim das matrículas igual ou posterior ao início.
 * @param {{ identificador: string, inicio_matriculas: string, fim_matriculas: string }} dados
 * @returns {{ ok: boolean, motivo?: string }}
 */
export function validarSemestre(dados) {
    if (!FORMATO_IDENTIFICADOR.test((dados.identificador ?? '').trim())) {
        return { ok: false, motivo: 'Use o formato ano/semestre, por exemplo 2027/1.' };
    }
    if (!dados.inicio_matriculas || !dados.fim_matriculas) {
        return { ok: false, motivo: 'Informe o início e o fim das matrículas.' };
    }
    if (dados.fim_matriculas < dados.inicio_matriculas) {
        return { ok: false, motivo: 'O fim das matrículas não pode ser antes do início.' };
    }
    return { ok: true };
}

/**
 * O encerramento está sendo feito antes do fim do período? (HU08)
 * Não impede o encerramento, mas a tela avisa a secretaria.
 * @param {{ fim_matriculas: string }} semestre
 * @param {string} hoje
 * @returns {boolean}
 */
export function encerramentoAntecipado(semestre, hoje) {
    return hoje < semestre.fim_matriculas;
}
