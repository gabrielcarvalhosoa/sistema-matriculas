/**
 * Controller da página index.html — HU02 (Fazer login).
 * Liga a tela aos models (regras) e aos services (dados).
 */
import { entrar, obterPerfilAtual } from '../auth/sessao.js';
import { paginaInicial } from '../models/usuario.js';
import { mostrarAlerta, limparAlerta } from '../components/alerta.js';
import { el, lerFormulario } from '../utils/dom.js';
import { mensagemDeErro } from '../utils/erros.js';

// Estado da página. Fica declarado antes de qualquer await (armadilha do Lab 02:
// variável usada antes de declarada dá ReferenceError).
const estado = { enviando: false };

const form = el('form-login');
const botao = form.querySelector('button[type="submit"]');

function definirEnviando(enviando) {
    estado.enviando = enviando;
    botao.disabled = enviando;
    botao.innerHTML = enviando
        ? '<span class="spinner-border spinner-border-sm me-2" aria-hidden="true"></span>Entrando...'
        : 'Entrar';
}

async function aoEnviar(evento) {
    evento.preventDefault();
    if (estado.enviando) return;
    limparAlerta(el('alerta'));
    const { email, senha } = lerFormulario(form);
    if (!email || !senha) {
        mostrarAlerta(el('alerta'), 'Informe e-mail e senha.');
        return;
    }
    definirEnviando(true);
    try {
        const perfil = await entrar(email, senha);
        window.location.replace(paginaInicial(perfil));
    } catch (erro) {
        mostrarAlerta(el('alerta'), mensagemDeErro(erro));
        definirEnviando(false);
    }
}

async function iniciar() {
    form.addEventListener('submit', aoEnviar);
    // Quem já está logado não precisa ver o login.
    try {
        const perfil = await obterPerfilAtual();
        if (perfil) window.location.replace(paginaInicial(perfil));
    } catch (erro) {
        console.error(erro);
    }
}

iniciar();
