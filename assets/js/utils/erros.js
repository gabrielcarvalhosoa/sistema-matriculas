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
    if (erro.code && TRADUCOES[erro.code]) return TRADUCOES[erro.code];
    const mensagem = erro.message || '';
    for (const [trecho, traducao] of TRECHOS) {
        if (mensagem.includes(trecho)) return traducao;
    }
    return mensagem || 'Erro desconhecido.';
}

// Códigos de erro do Supabase Auth (supabase-js v2) traduzidos para o usuário.
const TRADUCOES = {
    invalid_credentials: 'E-mail ou senha incorretos.',
    user_already_exists: 'Já existe uma conta com este e-mail.',
    email_exists: 'Já existe uma conta com este e-mail.',
    weak_password: 'Senha fraca: use pelo menos 6 caracteres.',
    email_address_invalid: 'E-mail inválido.',
    email_not_confirmed: 'Confirme seu e-mail antes de entrar.',
    over_email_send_rate_limit: 'Muitos cadastros em pouco tempo. Aguarde alguns minutos e tente de novo.',
    over_request_rate_limit: 'Muitas tentativas em pouco tempo. Aguarde alguns minutos e tente de novo.',
    signup_disabled: 'O cadastro de novas contas está desativado.',
};

// Mensagens em inglês (quando o erro não traz código) e falhas de rede.
const TRECHOS = [
    ['Invalid login credentials', TRADUCOES.invalid_credentials],
    ['User already registered', TRADUCOES.user_already_exists],
    ['Email not confirmed', TRADUCOES.email_not_confirmed],
    ['Failed to fetch', 'Sem conexão com o servidor. Verifique sua internet.'],
    ['NetworkError', 'Sem conexão com o servidor. Verifique sua internet.'],
];
