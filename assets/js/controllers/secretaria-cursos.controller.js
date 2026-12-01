/**
 * Controller da página secretaria-cursos.html — HU04 (Manter cursos).
 * Liga a tela aos models (regras) e aos services (dados).
 */
import { exigirPapel } from '../auth/guarda.js';
import { sair } from '../auth/sessao.js';
import { listar, criar, atualizar, excluir } from '../services/cursos.service.js';
import { validarCurso } from '../models/curso.js';
import { PAPEL } from '../models/enums.js';
import { renderizarNavbar } from '../components/navbar.js';
import { mostrarAlerta } from '../components/alerta.js';
import { preencherTabela } from '../components/tabela.js';
import { confirmar } from '../components/modal-confirmacao.js';
import { el, escapar, lerFormulario } from '../utils/dom.js';
import { mensagemDeErro } from '../utils/erros.js';

// Estado da página. Fica declarado antes de qualquer await (armadilha do Lab 02:
// variável usada antes de declarada dá ReferenceError).
const estado = { perfil: null, cursos: [] };

async function iniciar() {
    renderizarNavbar(el('navbar'), { papel: PAPEL.SECRETARIA, paginaAtiva: 'cursos' });
    // Fase 4: estado.perfil = await exigirPapel(PAPEL.SECRETARIA).
    // Fase 5: listar cursos em #tabela-cursos; Editar preenche #form-curso.
    // Fase 5: submit valida com validarCurso() e chama criar() ou atualizar(); Excluir pede confirmação.
}

iniciar();
