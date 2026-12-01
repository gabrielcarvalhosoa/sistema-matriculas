/**
 * Pacote auth: bloqueio de páginas por papel (HU02, RN08).
 */
import { obterPerfilAtual } from './sessao.js';
import { estaAprovado, paginaInicial } from '../models/usuario.js';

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
