/**
 * Pacote auth: bloqueio de páginas por papel (HU02, RN08).
 */
import { obterPerfilAtual } from './sessao.js';
import { naoImplementado } from '../utils/erros.js';

/**
 * Garante que há um usuário logado, aprovado e com um dos papéis permitidos.
 * Sem login → index.html; pendente ou recusado → aguardando.html;
 * outro papel → página inicial do próprio papel.
 * @param {...string} papeis - valores de PAPEL
 * @returns {Promise<object>} perfil do usuário
 */
export async function exigirPapel(...papeis) {
    throw naoImplementado('guarda.exigirPapel', 'Fase 4');
}
