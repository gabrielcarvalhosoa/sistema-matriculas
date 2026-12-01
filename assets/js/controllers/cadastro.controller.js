/**
 * Controller da página cadastro.html — HU01 (Solicitar cadastro).
 * Liga a tela aos models (regras) e aos services (dados).
 */
import { cadastrar } from '../auth/sessao.js';
import { validarCadastro } from '../models/usuario.js';
import { mostrarAlerta } from '../components/alerta.js';
import { el, lerFormulario } from '../utils/dom.js';
import { mensagemDeErro } from '../utils/erros.js';

// Estado da página. Fica declarado antes de qualquer await (armadilha do Lab 02:
// variável usada antes de declarada dá ReferenceError).
const estado = { enviando: false };

async function iniciar() {
    // Fase 4: no submit de #form-cadastro, validarCadastro(dados); se ok, cadastrar(dados).
    // Fase 4: sucesso → ir para aguardando.html; erro (ex.: e-mail já usado) → mostrarAlerta.
}

iniciar();
