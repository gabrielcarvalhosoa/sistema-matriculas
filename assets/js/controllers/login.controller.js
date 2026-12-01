/**
 * Controller da página index.html — HU02 (Fazer login).
 * Liga a tela aos models (regras) e aos services (dados).
 */
import { entrar, obterPerfilAtual } from '../auth/sessao.js';
import { paginaInicial } from '../models/usuario.js';
import { mostrarAlerta } from '../components/alerta.js';
import { el, lerFormulario } from '../utils/dom.js';
import { mensagemDeErro } from '../utils/erros.js';

// Estado da página. Fica declarado antes de qualquer await (armadilha do Lab 02:
// variável usada antes de declarada dá ReferenceError).
const estado = { enviando: false };

async function iniciar() {
    // Fase 4: se já houver sessão (obterPerfilAtual), ir direto para paginaInicial(perfil).
    // Fase 4: no submit de #form-login, chamar entrar(email, senha) e redirecionar para paginaInicial(perfil).
    // Fase 4: em caso de erro, mostrarAlerta(el('alerta'), mensagemDeErro(erro)).
}

iniciar();
