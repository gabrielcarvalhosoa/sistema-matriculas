/**
 * Controller da página secretaria-semestres.html — HU06, HU07, HU08.
 * Liga a tela aos models (regras) e aos services (dados).
 */
import { exigirPapel } from '../auth/guarda.js';
import { sair } from '../auth/sessao.js';
import { listar, criar, excluir, abrirPeriodo, encerrarPeriodo } from '../services/semestres.service.js';
import { listarPorSemestre, contarInscritos, criar as criarOferta, excluir as excluirOferta } from '../services/ofertas.service.js';
import { listar as listarDisciplinas } from '../services/disciplinas.service.js';
import { listarProfessores } from '../services/perfis.service.js';
import { validarSemestre, podeAbrir, podeEncerrar } from '../models/semestre.js';
import { avaliarEncerramento } from '../models/oferta.js';
import { PAPEL } from '../models/enums.js';
import { renderizarNavbar } from '../components/navbar.js';
import { mostrarAlerta } from '../components/alerta.js';
import { preencherTabela } from '../components/tabela.js';
import { confirmar } from '../components/modal-confirmacao.js';
import { el, escapar, lerFormulario } from '../utils/dom.js';
import { formatarData } from '../utils/datas.js';
import { badge } from '../utils/formatar.js';
import { mensagemDeErro } from '../utils/erros.js';

// Estado da página. Fica declarado antes de qualquer await (armadilha do Lab 02:
// variável usada antes de declarada dá ReferenceError).
const estado = { perfil: null, semestres: [], selecionado: null, ofertas: [], inscritos: new Map(), disciplinas: [], professores: [] };

async function iniciar() {
    renderizarNavbar(el('navbar'), { papel: PAPEL.SECRETARIA, paginaAtiva: 'semestres' });
    // Fase 4: estado.perfil = await exigirPapel(PAPEL.SECRETARIA).
    // Fase 5: listar semestres; ao selecionar, carregar o currículo (ofertas + inscritos).
    // Fase 5: #form-semestre → validarSemestre() + criar(); #form-oferta → criarOferta() (só em planejamento).
    // Fase 5: #botao-abrir → podeAbrir() + confirmar() + abrirPeriodo().
    // Fase 7: #botao-encerrar → prévia com avaliarEncerramento() em #modal-encerrar → encerrarPeriodo().
}

iniciar();
