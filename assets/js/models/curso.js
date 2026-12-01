/**
 * Pacote models: regras da classe Curso do diagrama de classes.
 * Funções puras: recebem dados (linhas do banco, em snake_case) e devolvem uma
 * resposta. Não acessam o banco nem a tela.
 * Resultado das validações: { ok: boolean, motivo?: string }.
 */
import { naoImplementado } from '../utils/erros.js';

/**
 * Valida os dados de um curso (HU04): nome preenchido e créditos inteiro positivo.
 * @param {{ nome: string, creditos: number|string }} dados
 * @returns {{ ok: boolean, motivo?: string }}
 */
export function validarCurso(dados) {
    throw naoImplementado('curso.validarCurso', 'Fase 5');
}
