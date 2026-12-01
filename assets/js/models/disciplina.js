/**
 * Pacote models: regras da classe Disciplina do diagrama de classes.
 * Funções puras: recebem dados (linhas do banco, em snake_case) e devolvem uma
 * resposta. Não acessam o banco nem a tela.
 * Resultado das validações: { ok: boolean, motivo?: string }.
 */
import { naoImplementado } from '../utils/erros.js';

/**
 * Valida os dados de uma disciplina (HU05): código, nome, tipo e curso.
 * A unicidade do código é garantida pelo banco.
 * @param {{ codigo: string, nome: string, tipo: string, curso_id: number|string }} dados
 * @returns {{ ok: boolean, motivo?: string }}
 */
export function validarDisciplina(dados) {
    throw naoImplementado('disciplina.validarDisciplina', 'Fase 5');
}
