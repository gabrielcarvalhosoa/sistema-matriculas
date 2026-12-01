/**
 * Controller da página secretaria-usuarios.html — HU03 (Gerenciar usuários).
 * Liga a tela aos models (regras) e aos services (dados).
 */
import { exigirPapel } from '../auth/guarda.js';
import { sair } from '../auth/sessao.js';
import { listarPendentes, listarUsuarios, aprovar, recusar, atualizar } from '../services/perfis.service.js';
import { listar as listarCursos } from '../services/cursos.service.js';
import { validarAprovacao } from '../models/secretaria.js';
import { PAPEL } from '../models/enums.js';
import { renderizarNavbar } from '../components/navbar.js';
import { mostrarAlerta } from '../components/alerta.js';
import { preencherTabela } from '../components/tabela.js';
import { confirmar } from '../components/modal-confirmacao.js';
import { el, escapar, lerFormulario } from '../utils/dom.js';
import { formatarDataHora } from '../utils/datas.js';
import { badge } from '../utils/formatar.js';
import { mensagemDeErro } from '../utils/erros.js';

// Estado da página. Fica declarado antes de qualquer await (armadilha do Lab 02:
// variável usada antes de declarada dá ReferenceError).
const estado = { perfil: null, cursos: [], pendentes: [], usuarios: [], selecionado: null };

async function iniciar() {
    renderizarNavbar(el('navbar'), { papel: PAPEL.SECRETARIA, paginaAtiva: 'usuarios' });
    // Fase 4: estado.perfil = await exigirPapel(PAPEL.SECRETARIA).
    // Fase 5: carregar cursos, pendentes e usuários; preencher as duas tabelas.
    // Fase 5: botão Aprovar abre #modal-aprovar; no submit, validarAprovacao() e aprovar().
    // Fase 5: botão Recusar pede confirmação e chama recusar().
}

iniciar();
