/**
 * Pacote components: janela de confirmação (Bootstrap Modal).
 * Usada antes de ações que não podem ser desfeitas: cancelar matrícula,
 * excluir registros, recusar cadastro, abrir e encerrar o período.
 */
import { escapar } from '../utils/dom.js';

const ID = 'modal-confirmacao';

/** Cria o modal uma única vez e reaproveita nas próximas chamadas. */
function obterModal() {
    let elemento = document.getElementById(ID);
    if (!elemento) {
        document.body.insertAdjacentHTML('beforeend', `
            <div class="modal fade" id="${ID}" tabindex="-1" aria-labelledby="${ID}-titulo" aria-hidden="true">
                <div class="modal-dialog modal-dialog-centered">
                    <div class="modal-content">
                        <div class="modal-header">
                            <h2 class="modal-title h5" id="${ID}-titulo"></h2>
                            <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Fechar"></button>
                        </div>
                        <div class="modal-body" id="${ID}-mensagem"></div>
                        <div class="modal-footer">
                            <button type="button" class="btn btn-outline-secondary" data-bs-dismiss="modal">Cancelar</button>
                            <button type="button" class="btn" id="${ID}-botao"></button>
                        </div>
                    </div>
                </div>
            </div>`);
        elemento = document.getElementById(ID);
    }
    return elemento;
}

/**
 * Abre o modal e resolve com true (confirmou) ou false (cancelou).
 * @param {{ titulo: string, mensagem: string, textoBotao?: string, perigo?: boolean }} opcoes
 * @returns {Promise<boolean>}
 */
export function confirmar({ titulo, mensagem, textoBotao = 'Confirmar', perigo = false }) {
    const elemento = obterModal();
    elemento.querySelector(`#${ID}-titulo`).textContent = titulo;
    elemento.querySelector(`#${ID}-mensagem`).innerHTML = `<p class="mb-0">${escapar(mensagem)}</p>`;
    const botao = elemento.querySelector(`#${ID}-botao`);
    botao.textContent = textoBotao;
    botao.className = `btn ${perigo ? 'btn-danger' : 'btn-primary'}`;

    const modal = window.bootstrap.Modal.getOrCreateInstance(elemento);
    return new Promise((resolver) => {
        let confirmou = false;
        const aoConfirmar = () => { confirmou = true; modal.hide(); };
        const aoFechar = () => {
            botao.removeEventListener('click', aoConfirmar);
            elemento.removeEventListener('hidden.bs.modal', aoFechar);
            resolver(confirmou);
        };
        botao.addEventListener('click', aoConfirmar);
        elemento.addEventListener('hidden.bs.modal', aoFechar);
        modal.show();
    });
}
