/**
 * Controller da página aguardando.html — HU02 (usuário pendente ou recusado).
 * Liga a tela aos models (regras) e aos services (dados).
 */
import { obterPerfilAtual, sair } from '../auth/sessao.js';
import { estaAprovado, paginaInicial } from '../models/usuario.js';
import { STATUS_CADASTRO } from '../models/enums.js';
import { el, escapar } from '../utils/dom.js';

// Estado da página. Fica declarado antes de qualquer await (armadilha do Lab 02:
// variável usada antes de declarada dá ReferenceError).
const estado = { perfil: null };

async function iniciar() {
    el('botao-sair').addEventListener('click', sair);
    el('botao-verificar').addEventListener('click', () => window.location.reload());

    try {
        estado.perfil = await obterPerfilAtual();
    } catch (erro) {
        console.error(erro);
    }
    if (!estado.perfil) {
        window.location.replace('index.html');
        return;
    }
    if (estaAprovado(estado.perfil)) {
        window.location.replace(paginaInicial(estado.perfil));
        return;
    }

    el('saudacao').textContent = `Olá, ${estado.perfil.nome}!`;
    if (estado.perfil.status === STATUS_CADASTRO.RECUSADO) {
        el('titulo-status').textContent = 'Cadastro recusado';
        el('icone-status').className = 'bi bi-x-circle display-5 text-danger';
        el('mensagem-status').innerHTML =
            `O cadastro de <strong>${escapar(estado.perfil.email)}</strong> foi recusado pela secretaria. ` +
            'Se acredita que houve um engano, procure a secretaria.';
        el('botao-verificar').classList.add('d-none');
    }
    document.body.removeAttribute('data-protegida');
}

iniciar();
