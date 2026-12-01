/**
 * Pacote utils: tratamento de erros.
 */

/**
 * Erro padrão dos stubs da etapa de Projeto Estrutural.
 * @param {string} funcao - nome no formato "modulo.funcao"
 * @param {string} fase - fase do plano em que a função será implementada
 * @returns {Error}
 */
export function naoImplementado(funcao, fase) {
    return new Error(`${funcao}: ainda não implementado (previsto para a ${fase}).`);
}

/**
 * Extrai uma mensagem legível de um erro do Supabase ou do JavaScript.
 * As mensagens das regras de negócio vêm prontas do banco (triggers em schema.sql).
 * @param {unknown} erro
 * @returns {string}
 */
export function mensagemDeErro(erro) {
    if (!erro) return 'Erro desconhecido.';
    if (typeof erro === 'string') return erro;
    return erro.message || 'Erro desconhecido.';
}
