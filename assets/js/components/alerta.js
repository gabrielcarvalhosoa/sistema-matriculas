/**
 * Pacote components: mensagens de sucesso e erro (alertas do Bootstrap).
 */
import { escapar } from '../utils/dom.js';

/**
 * Mostra um alerta dentro do container, substituindo o anterior.
 * @param {HTMLElement} container
 * @param {string} mensagem
 * @param {'success'|'danger'|'warning'|'info'} [tipo='danger']
 */
export function mostrarAlerta(container, mensagem, tipo = 'danger') {
    container.innerHTML = `
        <div class="alert alert-${tipo} alert-dismissible fade show" role="alert">
            ${escapar(mensagem)}
            <button type="button" class="btn-close" data-bs-dismiss="alert" aria-label="Fechar"></button>
        </div>`;
}

/**
 * Remove o alerta do container.
 * @param {HTMLElement} container
 */
export function limparAlerta(container) {
    container.innerHTML = '';
}
