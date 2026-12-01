/**
 * Pacote models: regras da classe NotificacaoCobranca do diagrama de classes.
 * Funções puras: recebem dados (linhas do banco, em snake_case) e devolvem uma
 * resposta. Não acessam o banco nem a tela.
 * Resultado das validações: { ok: boolean, motivo?: string }.
 */
import { TIPO_DISCIPLINA } from './enums.js';
import { estaAtiva } from './matricula.js';

/**
 * Resumo de uma notificação para a tela de cobranças (HU14).
 * Os itens são montados pelo banco em confirmar_inscricao().
 * @param {{ itens: Array<{ codigo: string, disciplina: string, tipo: string }> }} notificacao
 * @returns {{ total: number, obrigatorias: number, optativas: number }}
 */
export function resumir(notificacao) {
    const itens = notificacao?.itens ?? [];
    return {
        total: itens.length,
        obrigatorias: itens.filter((i) => i.tipo === TIPO_DISCIPLINA.OBRIGATORIA).length,
        optativas: itens.filter((i) => i.tipo === TIPO_DISCIPLINA.OPTATIVA).length,
    };
}

/**
 * A última notificação enviada ainda corresponde às matrículas ativas? (HU11)
 * Se o aluno matriculou ou cancelou depois de confirmar, a cobrança está desatualizada
 * e ele precisa confirmar de novo.
 * @param {{ itens: Array<{ oferta_id: number }> }|null} notificacao - a mais recente
 * @param {Array<{ status: string, oferta_id: number }>} matriculas
 * @returns {boolean}
 */
export function estaDesatualizada(notificacao, matriculas) {
    if (!notificacao) return false;
    const enviadas = new Set(notificacao.itens.map((i) => i.oferta_id));
    const ativas = matriculas.filter(estaAtiva).map((m) => m.oferta_id);
    return ativas.length !== enviadas.size || ativas.some((id) => !enviadas.has(id));
}
