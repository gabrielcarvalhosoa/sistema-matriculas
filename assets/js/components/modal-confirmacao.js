/**
 * Pacote components: janela de confirmação (Bootstrap Modal).
 * Usada antes de ações que não podem ser desfeitas: cancelar matrícula,
 * excluir registros, abrir e encerrar o período.
 */
import { naoImplementado } from '../utils/erros.js';

/**
 * Abre o modal e resolve com true (confirmou) ou false (cancelou).
 * @param {{ titulo: string, mensagem: string, textoBotao?: string, perigo?: boolean }} opcoes
 * @returns {Promise<boolean>}
 */
export function confirmar(opcoes) {
    throw naoImplementado('modalConfirmacao.confirmar', 'Fase 5');
}
