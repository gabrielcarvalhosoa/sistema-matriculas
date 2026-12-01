/**
 * Pacote components: preenchimento de tabelas.
 */
import { escapar } from '../utils/dom.js';

/**
 * Preenche o <tbody> com uma linha por item, ou com a mensagem de lista vazia.
 * @param {HTMLTableSectionElement} tbody
 * @param {Array<object>} itens
 * @param {(item: object) => string} linha - devolve o HTML de um <tr>
 * @param {string} mensagemVazia
 */
export function preencherTabela(tbody, itens, linha, mensagemVazia) {
    if (!itens.length) {
        const colunas = tbody.closest('table')?.querySelectorAll('thead th').length || 1;
        tbody.innerHTML = `<tr><td colspan="${colunas}" class="text-center text-muted py-4">${escapar(mensagemVazia)}</td></tr>`;
        return;
    }
    tbody.innerHTML = itens.map(linha).join('');
}
