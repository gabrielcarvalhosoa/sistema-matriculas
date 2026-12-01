/**
 * Pacote components: preenchimento de tabelas.
 */
import { naoImplementado } from '../utils/erros.js';

/**
 * Preenche o <tbody> com uma linha por item, ou com a mensagem de lista vazia.
 * @param {HTMLTableSectionElement} tbody
 * @param {Array<object>} itens
 * @param {(item: object) => string} linha - devolve o HTML de um <tr>
 * @param {string} mensagemVazia
 */
export function preencherTabela(tbody, itens, linha, mensagemVazia) {
    throw naoImplementado('tabela.preencherTabela', 'Fase 5');
}
