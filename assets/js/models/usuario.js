/**
 * Pacote models: regras da classe Usuario do diagrama de classes.
 * Funções puras: recebem dados (linhas do banco, em snake_case) e devolvem uma
 * resposta. Não acessam o banco nem a tela.
 * Resultado das validações: { ok: boolean, motivo?: string }.
 */
import { naoImplementado } from '../utils/erros.js';

/**
 * Usuario.estaAprovado() — RN08.
 * @param {{ status: string, papel: string|null }} perfil
 * @returns {boolean}
 */
export function estaAprovado(perfil) {
    throw naoImplementado('usuario.estaAprovado', 'Fase 4');
}

/**
 * Página para onde o usuário vai depois do login (HU02):
 * aluno.html, professor.html, secretaria-usuarios.html ou aguardando.html.
 * @param {{ status: string, papel: string|null }} perfil
 * @returns {string}
 */
export function paginaInicial(perfil) {
    throw naoImplementado('usuario.paginaInicial', 'Fase 4');
}

/**
 * Valida os dados da tela de cadastro (HU01): nome, e-mail válido,
 * senha com pelo menos 6 caracteres e confirmação igual.
 * @param {{ nome: string, email: string, senha: string, confirmacao: string }} dados
 * @returns {{ ok: boolean, motivo?: string }}
 */
export function validarCadastro(dados) {
    throw naoImplementado('usuario.validarCadastro', 'Fase 4');
}
