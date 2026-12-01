/**
 * Pacote auth: cadastro, login e logout com o Supabase Auth.
 * Representa os métodos Usuario.solicitarCadastro(), entrar() e sair().
 */
import { supabase } from '../api/supabase.js';
import { obterPerfil } from '../services/perfis.service.js';

/**
 * Usuario.solicitarCadastro() — HU01. O perfil "pendente" é criado pelo
 * trigger ao_criar_usuario do banco, a partir do nome enviado em options.data.
 * @param {{ nome: string, email: string, senha: string }} dados
 * @returns {Promise<{ comSessao: boolean }>} comSessao = false se o projeto exigir confirmação de e-mail
 */
export async function cadastrar(dados) {
    const { data, error } = await supabase.auth.signUp({
        email: dados.email.trim(),
        password: dados.senha,
        options: { data: { nome: dados.nome.trim() } },
    });
    if (error) throw error;
    // Com "Confirm email" desligado no Supabase, o cadastro já devolve uma sessão.
    return { comSessao: Boolean(data.session) };
}

/**
 * Usuario.entrar() — HU02.
 * @param {string} email
 * @param {string} senha
 * @returns {Promise<object>} perfil do usuário
 */
export async function entrar(email, senha) {
    const { error } = await supabase.auth.signInWithPassword({ email: email.trim(), password: senha });
    if (error) throw error;
    const perfil = await obterPerfilAtual();
    if (!perfil) throw new Error('Conta sem perfil. Procure a secretaria.');
    return perfil;
}

/**
 * Usuario.sair() — HU02. Encerra a sessão e volta para o login.
 */
export async function sair() {
    await supabase.auth.signOut();
    window.location.replace('index.html');
}

/**
 * Perfil do usuário logado, ou null se não houver sessão.
 * @returns {Promise<object|null>}
 */
export async function obterPerfilAtual() {
    // getSession lê a sessão salva no navegador; quem garante o acesso aos dados
    // é o banco, que confere o token em cada requisição (RLS).
    const { data, error } = await supabase.auth.getSession();
    if (error) throw error;
    const usuario = data.session?.user;
    if (!usuario) return null;
    return obterPerfil(usuario.id);
}
