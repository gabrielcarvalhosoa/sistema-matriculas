/**
 * Pacote controllers: preparação comum das páginas internas (HU02, RN08).
 * Confere o papel, desenha a navbar com o nome do usuário e só então mostra a página.
 */
import { exigirPapel } from '../auth/guarda.js';
import { sair } from '../auth/sessao.js';
import { renderizarNavbar } from '../components/navbar.js';
import { el } from '../utils/dom.js';

/**
 * @param {{ papel: string, paginaAtiva: string }} opcoes
 * @returns {Promise<object>} perfil do usuário logado
 */
export async function prepararPagina({ papel, paginaAtiva }) {
    const perfil = await exigirPapel(papel);
    renderizarNavbar(el('navbar'), { papel: perfil.papel, nome: perfil.nome, paginaAtiva, aoSair: sair });
    document.body.removeAttribute('data-protegida');
    return perfil;
}
