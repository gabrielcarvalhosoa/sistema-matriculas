/**
 * Pacote utils: datas.
 * O banco guarda datas no formato ISO (AAAA-MM-DD). As comparações usam o fuso
 * de Belo Horizonte, igual à função hoje_sp() do banco.
 */

const FUSO = 'America/Sao_Paulo';

/**
 * Data de hoje no formato AAAA-MM-DD, no fuso de Belo Horizonte.
 * @returns {string}
 */
export function hojeISO() {
    // O locale sv-SE formata como AAAA-MM-DD.
    return new Date().toLocaleDateString('sv-SE', { timeZone: FUSO });
}

/**
 * Converte AAAA-MM-DD em DD/MM/AAAA.
 * @param {string} iso
 * @returns {string}
 */
export function formatarData(iso) {
    if (!iso) return '';
    const [ano, mes, dia] = iso.slice(0, 10).split('-');
    return `${dia}/${mes}/${ano}`;
}

/**
 * Formata data e hora (timestamptz) para exibição.
 * @param {string} timestamp
 * @returns {string}
 */
export function formatarDataHora(timestamp) {
    if (!timestamp) return '';
    return new Date(timestamp).toLocaleString('pt-BR', { timeZone: FUSO });
}

/**
 * A data está entre início e fim (inclusive)? Compara strings ISO.
 * @param {string} data
 * @param {string} inicio
 * @param {string} fim
 * @returns {boolean}
 */
export function estaEntre(data, inicio, fim) {
    return data >= inicio && data <= fim;
}
