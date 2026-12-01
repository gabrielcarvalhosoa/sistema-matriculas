/**
 * Controller da página aluno.html — HU09, HU10, HU11, HU12.
 * Liga a tela aos models (regras) e aos services (dados).
 */
import { exigirPapel } from '../auth/guarda.js';
import { sair } from '../auth/sessao.js';
import { obterComMatriculasAbertas } from '../services/semestres.service.js';
import { listarPorSemestre, contarInscritos } from '../services/ofertas.service.js';
import { listarMinhas, matricular, cancelar } from '../services/matriculas.service.js';
import { confirmarInscricao } from '../services/cobrancas.service.js';
import { contarPorTipo, podeMatricular, podeCancelar, podeConfirmarInscricao } from '../models/aluno.js';
import { vagasRestantes } from '../models/oferta.js';
import { PAPEL } from '../models/enums.js';
import { renderizarNavbar } from '../components/navbar.js';
import { mostrarAlerta } from '../components/alerta.js';
import { preencherTabela } from '../components/tabela.js';
import { confirmar } from '../components/modal-confirmacao.js';
import { el, escapar } from '../utils/dom.js';
import { hojeISO } from '../utils/datas.js';
import { badge } from '../utils/formatar.js';
import { mensagemDeErro } from '../utils/erros.js';

// Estado da página. Fica declarado antes de qualquer await (armadilha do Lab 02:
// variável usada antes de declarada dá ReferenceError).
const estado = { perfil: null, semestre: null, ofertas: [], inscritos: new Map(), matriculas: [] };

async function iniciar() {
    renderizarNavbar(el('navbar'), { papel: PAPEL.ALUNO, paginaAtiva: 'aluno' });
    // Fase 4: estado.perfil = await exigirPapel(PAPEL.ALUNO).
    // Fase 6: carregar o semestre aberto, as ofertas do curso do aluno, os inscritos e as matrículas.
    // Fase 6: desenhar #tabela-ofertas com vagas e botão habilitado conforme podeMatricular().
    // Fase 6: desenhar #tabela-minhas, os contadores (contarPorTipo) e o botão de cancelar (podeCancelar).
    // Fase 6: #botao-confirmar chama confirmarInscricao() se podeConfirmarInscricao().
}

iniciar();
