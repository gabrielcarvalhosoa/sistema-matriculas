/**
 * Pacote auth: cadastro, login, logout (Supabase Auth) e bloqueio de páginas por papel.
 * Representa os métodos Usuario.solicitarCadastro(), entrar(), sair() e estaAprovado().
 */
import { supabase } from '../api/supabase-client.js';
import { obterPerfil } from '../services/perfis-service.js';
import { estaAprovado, paginaInicial } from '../models/usuario.js';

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

// ----------------------------------------------------------------------------- guarda (HU02, RN08)

/**
 * Troca de página e interrompe o controller que chamou: a promessa nunca resolve,
 * então nada depois do await é executado enquanto o navegador navega.
 * @param {string} pagina
 * @returns {Promise<never>}
 */
function redirecionar(pagina) {
    window.location.replace(pagina);
    return new Promise(() => {});
}

/**
 * Garante que há um usuário logado, aprovado e com um dos papéis permitidos.
 * Sem login → index.html; pendente ou recusado → aguardando.html;
 * outro papel → página inicial do próprio papel.
 * @param {...string} papeis - valores de PAPEL
 * @returns {Promise<object>} perfil do usuário
 */
export async function exigirPapel(...papeis) {
    let perfil;
    try {
        perfil = await obterPerfilAtual();
    } catch (erro) {
        console.error(erro);
        return redirecionar('index.html');
    }
    if (!perfil) return redirecionar('index.html');
    if (!estaAprovado(perfil)) return redirecionar('aguardando.html');
    if (!papeis.includes(perfil.papel)) return redirecionar(paginaInicial(perfil));
    return perfil;
}
