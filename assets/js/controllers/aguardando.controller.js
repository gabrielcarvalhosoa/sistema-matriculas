/**
 * Controller da página aguardando.html — HU02 (usuário pendente ou recusado).
 * Liga a tela aos models (regras) e aos services (dados).
 */
import { obterPerfilAtual, sair } from '../auth/sessao.js';
import { paginaInicial } from '../models/usuario.js';
import { STATUS_CADASTRO } from '../models/enums.js';
import { el } from '../utils/dom.js';

// Estado da página. Fica declarado antes de qualquer await (armadilha do Lab 02:
// variável usada antes de declarada dá ReferenceError).
const estado = { perfil: null };

async function iniciar() {
    // Fase 4: carregar o perfil; se já estiver aprovado, ir para paginaInicial(perfil).
    // Fase 4: se estiver recusado, trocar o texto de #mensagem-status.
    // Fase 4: #botao-sair chama sair().
}

iniciar();
