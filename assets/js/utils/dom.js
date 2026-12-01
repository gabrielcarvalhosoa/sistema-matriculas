/**
 * Pacote utils: atalhos para manipular a página.
 */

/**
 * Busca um elemento pelo id e avisa no console se ele não existir.
 * @param {string} id
 * @returns {HTMLElement}
 */
export function el(id) {
    const elemento = document.getElementById(id);
    if (!elemento) console.warn(`Elemento #${id} não encontrado.`);
    return elemento;
}

/**
 * Escapa texto para inserir com segurança em innerHTML.
 * Use sempre que o texto vier do banco (nome, e-mail etc.).
 * @param {unknown} texto
 * @returns {string}
 */
export function escapar(texto) {
    return String(texto ?? '')
        .replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;')
        .replaceAll('"', '&quot;').replaceAll("'", '&#39;');
}

/**
 * Lê os campos de um formulário como objeto { name: valor }.
 * @param {HTMLFormElement} form
 * @returns {Record<string, string>}
 */
export function lerFormulario(form) {
    return Object.fromEntries(new FormData(form).entries());
}
