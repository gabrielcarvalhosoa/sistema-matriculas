/**
 * Pacote models: regras da classe Secretaria do diagrama de classes.
 * Funções puras: recebem dados (linhas do banco, em snake_case) e devolvem uma
 * resposta. Não acessam o banco nem a tela.
 * Resultado das validações: { ok: boolean, motivo?: string }.
 */
import { naoImplementado } from '../utils/erros.js';

/**
 * Regra de Secretaria.aprovarCadastro(usuario, papel, cursoId, ra) — HU03:
 * papel obrigatório; para aluno, curso e RA também.
 * A gravação é feita por perfis.service.aprovar().
 * @param {{ papel: string, cursoId?: number, ra?: string }} dados
 * @returns {{ ok: boolean, motivo?: string }}
 */
export function validarAprovacao(dados) {
    throw naoImplementado('secretaria.validarAprovacao', 'Fase 5');
}
