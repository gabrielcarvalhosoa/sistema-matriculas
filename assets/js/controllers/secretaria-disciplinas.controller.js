/**
 * Controller da página secretaria-disciplinas.html — HU05 (Manter disciplinas).
 * Liga a tela aos models (regras) e aos services (dados).
 */
import { exigirPapel } from '../auth/guarda.js';
import { sair } from '../auth/sessao.js';
import { listar, criar, atualizar, excluir } from '../services/disciplinas.service.js';
import { listar as listarCursos } from '../services/cursos.service.js';
import { validarDisciplina } from '../models/disciplina.js';
import { PAPEL } from '../models/enums.js';
import { renderizarNavbar } from '../components/navbar.js';
import { mostrarAlerta } from '../components/alerta.js';
import { preencherTabela } from '../components/tabela.js';
import { confirmar } from '../components/modal-confirmacao.js';
import { el, escapar, lerFormulario } from '../utils/dom.js';
import { badge } from '../utils/formatar.js';
import { mensagemDeErro } from '../utils/erros.js';

// Estado da página. Fica declarado antes de qualquer await (armadilha do Lab 02:
// variável usada antes de declarada dá ReferenceError).
const estado = { perfil: null, cursos: [], disciplinas: [], filtros: { cursoId: '', tipo: '' } };

async function iniciar() {
    renderizarNavbar(el('navbar'), { papel: PAPEL.SECRETARIA, paginaAtiva: 'disciplinas' });
    // Fase 4: estado.perfil = await exigirPapel(PAPEL.SECRETARIA).
    // Fase 5: carregar cursos nos selects; listar disciplinas com os filtros.
    // Fase 5: submit valida com validarDisciplina() e chama criar() ou atualizar(); Excluir pede confirmação.
}

iniciar();
