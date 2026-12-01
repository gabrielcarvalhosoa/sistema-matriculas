/**
 * Pacote models: regras da classe Usuario do diagrama de classes.
 * Funções puras: recebem dados (linhas do banco, em snake_case) e devolvem uma
 * resposta. Não acessam o banco nem a tela.
 * Resultado das validações: { ok: boolean, motivo?: string }.
 */
import { PAPEL, STATUS_CADASTRO } from './enums.js';

const EMAIL_VALIDO = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const TAMANHO_MINIMO_SENHA = 6;

const PAGINA_POR_PAPEL = {
    [PAPEL.ALUNO]: 'aluno.html',
    [PAPEL.PROFESSOR]: 'professor.html',
    [PAPEL.SECRETARIA]: 'secretaria-usuarios.html',
};

/**
 * Usuario.estaAprovado() — RN08.
 * @param {{ status: string, papel: string|null }} perfil
 * @returns {boolean}
 */
export function estaAprovado(perfil) {
    return perfil?.status === STATUS_CADASTRO.APROVADO && Boolean(perfil?.papel);
}

/**
 * Página para onde o usuário vai depois do login (HU02):
 * aluno.html, professor.html, secretaria-usuarios.html ou aguardando.html.
 * @param {{ status: string, papel: string|null }} perfil
 * @returns {string}
 */
export function paginaInicial(perfil) {
    if (!estaAprovado(perfil)) return 'aguardando.html';
    return PAGINA_POR_PAPEL[perfil.papel] ?? 'aguardando.html';
}

/**
 * Valida os dados da tela de cadastro (HU01): nome, e-mail válido,
 * senha com pelo menos 6 caracteres e confirmação igual.
 * @param {{ nome: string, email: string, senha: string, confirmacao: string }} dados
 * @returns {{ ok: boolean, motivo?: string }}
 */
export function validarCadastro(dados) {
    const nome = (dados.nome ?? '').trim();
    const email = (dados.email ?? '').trim();
    if (nome.length < 3) return { ok: false, motivo: 'Informe seu nome completo.' };
    if (!EMAIL_VALIDO.test(email)) return { ok: false, motivo: 'Informe um e-mail válido.' };
    if ((dados.senha ?? '').length < TAMANHO_MINIMO_SENHA) {
        return { ok: false, motivo: `A senha precisa ter pelo menos ${TAMANHO_MINIMO_SENHA} caracteres.` };
    }
    if (dados.senha !== dados.confirmacao) return { ok: false, motivo: 'As senhas não conferem.' };
    return { ok: true };
}
