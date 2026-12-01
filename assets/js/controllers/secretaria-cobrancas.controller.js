/**
 * Controller da página secretaria-cobrancas.html — HU14 (Consultar notificações de cobrança).
 * Liga a tela aos models (regras) e aos services (dados).
 */
import { prepararPagina } from './pagina-protegida.js';
import { listar } from '../services/cobrancas.service.js';
import { listar as listarSemestres } from '../services/semestres.service.js';
import { resumir } from '../models/notificacao-cobranca.js';
import { PAPEL } from '../models/enums.js';
import { mostrarAlerta } from '../components/alerta.js';
import { preencherTabela } from '../components/tabela.js';
import { el, escapar } from '../utils/dom.js';
import { formatarDataHora } from '../utils/datas.js';
import { mensagemDeErro } from '../utils/erros.js';

// Estado da página. Fica declarado antes de qualquer await (armadilha do Lab 02:
// variável usada antes de declarada dá ReferenceError).
const estado = { perfil: null, semestres: [], notificacoes: [], semestreId: '' };

function desenhar() {
    preencherTabela(el('tabela-cobrancas'), estado.notificacoes, (n) => {
        const r = resumir(n);
        const itens = n.itens.map((i) => `<li><code>${escapar(i.codigo)}</code> ${escapar(i.disciplina)}</li>`).join('');
        return `
        <tr>
            <td class="text-nowrap">${formatarDataHora(n.criada_em)}</td>
            <td>${escapar(n.aluno?.nome ?? '')}</td>
            <td>${escapar(n.aluno?.ra ?? '')}</td>
            <td>${escapar(n.semestre?.identificador ?? '')}</td>
            <td>
                <div class="small text-muted mb-1">${r.total} disciplina(s): ${r.obrigatorias} obrigatória(s), ${r.optativas} optativa(s)</div>
                <ul class="list-unstyled small mb-0">${itens}</ul>
            </td>
        </tr>`;
    }, 'Nenhuma inscrição confirmada ainda.');
}

async function carregar() {
    try {
        estado.notificacoes = await listar({ semestreId: estado.semestreId });
        desenhar();
    } catch (erro) {
        mostrarAlerta(el('alerta'), mensagemDeErro(erro));
    }
}

async function iniciar() {
    estado.perfil = await prepararPagina({ papel: PAPEL.SECRETARIA, paginaAtiva: 'cobrancas' });
    el('filtro-semestre').addEventListener('change', (e) => { estado.semestreId = e.target.value; carregar(); });
    try {
        estado.semestres = await listarSemestres();
        el('filtro-semestre').innerHTML = '<option value="">Todos</option>' +
            estado.semestres.map((s) => `<option value="${s.id}">${escapar(s.identificador)}</option>`).join('');
    } catch (erro) {
        mostrarAlerta(el('alerta'), mensagemDeErro(erro));
    }
    await carregar();
}

iniciar();
