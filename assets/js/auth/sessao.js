/**
 * Pacote auth: cadastro, login e logout com o Supabase Auth.
 * Representa os métodos Usuario.solicitarCadastro(), entrar() e sair().
 */
import { supabase } from '../api/supabase.js';
import { obterPerfil } from '../services/perfis.service.js';
import { naoImplementado } from '../utils/erros.js';

/**
 * Usuario.solicitarCadastro() — HU01. O perfil "pendente" é criado pelo
 * trigger ao_criar_usuario do banco, a partir do nome enviado em options.data.
 * Chamada prevista: supabase.auth.signUp({ email, password, options: { data: { nome } } })
 * @param {{ nome: string, email: string, senha: string }} dados
 */
export async function cadastrar(dados) {
    throw naoImplementado('sessao.cadastrar', 'Fase 4');
}

/**
 * Usuario.entrar() — HU02.
 * Chamada prevista: supabase.auth.signInWithPassword({ email, password })
 * @param {string} email
 * @param {string} senha
 * @returns {Promise<object>} perfil do usuário
 */
export async function entrar(email, senha) {
    throw naoImplementado('sessao.entrar', 'Fase 4');
}

/**
 * Usuario.sair() — HU02. Encerra a sessão e volta para o login.
 * Chamada prevista: supabase.auth.signOut()
 */
export async function sair() {
    throw naoImplementado('sessao.sair', 'Fase 4');
}

/**
 * Perfil do usuário logado, ou null se não houver sessão.
 * Chamada prevista: supabase.auth.getUser() + perfis.service.obterPerfil()
 * @returns {Promise<object|null>}
 */
export async function obterPerfilAtual() {
    throw naoImplementado('sessao.obterPerfilAtual', 'Fase 4');
}
