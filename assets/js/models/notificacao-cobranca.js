/**
 * Pacote models: regras da classe NotificacaoCobranca do diagrama de classes.
 * Funções puras: recebem dados (linhas do banco, em snake_case) e devolvem uma
 * resposta. Não acessam o banco nem a tela.
 * Resultado das validações: { ok: boolean, motivo?: string }.
 */
import { naoImplementado } from '../utils/erros.js';

/**
 * Resumo de uma notificação para a tela de cobranças (HU14).
 * Os itens são montados pelo banco em confirmar_inscricao().
 * @param {{ itens: Array<{ codigo: string, disciplina: string, tipo: string }> }} notificacao
 * @returns {{ total: number, obrigatorias: number, optativas: number }}
 */
export function resumir(notificacao) {
    throw naoImplementado('notificacaoCobranca.resumir', 'Fase 6');
}
