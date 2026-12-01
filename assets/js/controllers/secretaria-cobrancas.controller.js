/**
 * Controller da página secretaria-cobrancas.html — HU14 (Consultar notificações de cobrança).
 * Liga a tela aos models (regras) e aos services (dados).
 */
import { exigirPapel } from '../auth/guarda.js';
import { sair } from '../auth/sessao.js';
import { listar } from '../services/cobrancas.service.js';
import { listar as listarSemestres } from '../services/semestres.service.js';
import { resumir } from '../models/notificacao-cobranca.js';
import { PAPEL } from '../models/enums.js';
import { renderizarNavbar } from '../components/navbar.js';
import { mostrarAlerta } from '../components/alerta.js';
import { preencherTabela } from '../components/tabela.js';
import { el, escapar } from '../utils/dom.js';
import { formatarDataHora } from '../utils/datas.js';
import { mensagemDeErro } from '../utils/erros.js';

// Estado da página. Fica declarado antes de qualquer await (armadilha do Lab 02:
// variável usada antes de declarada dá ReferenceError).
const estado = { perfil: null, semestres: [], notificacoes: [], semestreId: '' };

async function iniciar() {
    renderizarNavbar(el('navbar'), { papel: PAPEL.SECRETARIA, paginaAtiva: 'cobrancas' });
    // Fase 4: estado.perfil = await exigirPapel(PAPEL.SECRETARIA).
    // Fase 6: carregar semestres em #filtro-semestre e listar as notificações (resumir() para cada uma).
}

iniciar();
