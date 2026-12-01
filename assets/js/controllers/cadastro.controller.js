/**
 * Controller da página cadastro.html — HU01 (Solicitar cadastro).
 * Liga a tela aos models (regras) e aos services (dados).
 */
import { cadastrar } from '../auth/sessao.js';
import { validarCadastro } from '../models/usuario.js';
import { mostrarAlerta, limparAlerta } from '../components/alerta.js';
import { el, lerFormulario } from '../utils/dom.js';
import { mensagemDeErro } from '../utils/erros.js';

// Estado da página. Fica declarado antes de qualquer await (armadilha do Lab 02:
// variável usada antes de declarada dá ReferenceError).
const estado = { enviando: false };

const form = el('form-cadastro');
const botao = form.querySelector('button[type="submit"]');

function definirEnviando(enviando) {
    estado.enviando = enviando;
    botao.disabled = enviando;
    botao.innerHTML = enviando
        ? '<span class="spinner-border spinner-border-sm me-2" aria-hidden="true"></span>Criando conta...'
        : 'Criar conta';
}

async function aoEnviar(evento) {
    evento.preventDefault();
    if (estado.enviando) return;
    limparAlerta(el('alerta'));
    const dados = lerFormulario(form);
    const validacao = validarCadastro(dados);
    if (!validacao.ok) {
        mostrarAlerta(el('alerta'), validacao.motivo);
        return;
    }
    definirEnviando(true);
    try {
        const { comSessao } = await cadastrar(dados);
        if (comSessao) {
            window.location.replace('aguardando.html');
            return;
        }
        // Só acontece se "Confirm email" estiver ligado no Supabase.
        form.reset();
        mostrarAlerta(el('alerta'), 'Conta criada. Confirme pelo link enviado ao seu e-mail e depois entre.', 'success');
        definirEnviando(false);
    } catch (erro) {
        mostrarAlerta(el('alerta'), mensagemDeErro(erro));
        definirEnviando(false);
    }
}

async function iniciar() {
    form.addEventListener('submit', aoEnviar);
}

iniciar();
