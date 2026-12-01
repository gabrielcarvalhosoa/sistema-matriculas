/**
 * Controller da página professor.html — HU13 (Consultar alunos matriculados).
 * Liga a tela aos models (regras) e aos services (dados).
 */
import { exigirPapel } from '../auth/guarda.js';
import { sair } from '../auth/sessao.js';
import { listarDoProfessor } from '../services/ofertas.service.js';
import { listarAlunosDaOferta } from '../services/matriculas.service.js';
import { PAPEL } from '../models/enums.js';
import { renderizarNavbar } from '../components/navbar.js';
import { mostrarAlerta } from '../components/alerta.js';
import { el, escapar } from '../utils/dom.js';
import { badge } from '../utils/formatar.js';
import { mensagemDeErro } from '../utils/erros.js';

// Estado da página. Fica declarado antes de qualquer await (armadilha do Lab 02:
// variável usada antes de declarada dá ReferenceError).
const estado = { perfil: null, ofertas: [], semestreSelecionado: null };

async function iniciar() {
    renderizarNavbar(el('navbar'), { papel: PAPEL.PROFESSOR, paginaAtiva: 'professor' });
    // Fase 4: estado.perfil = await exigirPapel(PAPEL.PROFESSOR).
    // Fase 7: carregar as ofertas do professor e montar #filtro-semestre.
    // Fase 7: para o semestre escolhido, um item de acordeão por oferta com o total e a lista de alunos.
}

iniciar();
