/**
 * Controller da página secretaria-disciplinas.html — HU05 (Manter disciplinas).
 * Liga a tela aos models (regras) e aos services (dados).
 */
import { prepararPagina } from './pagina-protegida.js';
import { listar, criar, atualizar, excluir } from '../services/disciplinas.service.js';
import { listar as listarCursos } from '../services/cursos.service.js';
import { validarDisciplina } from '../models/disciplina.js';
import { PAPEL } from '../models/enums.js';
import { mostrarAlerta, limparAlerta } from '../components/alerta.js';
import { preencherTabela } from '../components/tabela.js';
import { confirmar } from '../components/modal-confirmacao.js';
import { el, escapar, lerFormulario } from '../utils/dom.js';
import { badge } from '../utils/formatar.js';
import { mensagemDeErro } from '../utils/erros.js';

// Estado da página. Fica declarado antes de qualquer await (armadilha do Lab 02:
// variável usada antes de declarada dá ReferenceError).
const estado = { perfil: null, cursos: [], disciplinas: [], filtros: { cursoId: '', tipo: '' } };

const form = el('form-disciplina');

function desenhar() {
    preencherTabela(el('tabela-disciplinas'), estado.disciplinas, (d) => `
        <tr>
            <td><code>${escapar(d.codigo)}</code></td>
            <td>${escapar(d.nome)}</td>
            <td>${badge(d.tipo)}</td>
            <td>${escapar(d.curso?.nome ?? '')}</td>
            <td class="text-end text-nowrap">
                <button type="button" class="btn btn-sm btn-outline-secondary" data-acao="editar" data-id="${d.id}">
                    <i class="bi bi-pencil me-1" aria-hidden="true"></i>Editar</button>
                <button type="button" class="btn btn-sm btn-outline-danger" data-acao="excluir" data-id="${d.id}">
                    <i class="bi bi-trash me-1" aria-hidden="true"></i>Excluir</button>
            </td>
        </tr>`, 'Nenhuma disciplina encontrada.');
}

function preencherCursos() {
    const opcoes = estado.cursos.map((c) => `<option value="${c.id}">${escapar(c.nome)}</option>`).join('');
    el('disciplina-curso').innerHTML = '<option value="">Escolha o curso</option>' + opcoes;
    el('filtro-curso').innerHTML = '<option value="">Todos os cursos</option>' + opcoes;
}

async function carregarDisciplinas() {
    try {
        estado.disciplinas = await listar(estado.filtros);
        desenhar();
    } catch (erro) {
        mostrarAlerta(el('alerta'), mensagemDeErro(erro));
    }
}

// Volta o formulário ao modo "Nova disciplina". Chamada pelo evento reset do formulário;
// não pode chamar form.reset() aqui, senão o evento se repete sem fim.
function voltarAoModoNovo() {
    el('disciplina-id').value = '';
    el('titulo-form-disciplina').textContent = 'Nova disciplina';
}

function limparFormulario() {
    form.reset(); // dispara o evento reset, que chama voltarAoModoNovo()
}

function editar(id) {
    const d = estado.disciplinas.find((x) => x.id === id);
    el('disciplina-id').value = d.id;
    el('disciplina-codigo').value = d.codigo;
    el('disciplina-nome').value = d.nome;
    el('disciplina-tipo').value = d.tipo;
    el('disciplina-curso').value = d.curso_id;
    el('titulo-form-disciplina').textContent = `Editar ${d.codigo}`;
    el('disciplina-codigo').focus();
}

async function remover(id) {
    const d = estado.disciplinas.find((x) => x.id === id);
    const ok = await confirmar({
        titulo: 'Excluir disciplina',
        mensagem: `Excluir ${d.codigo} — ${d.nome}? Disciplinas que já foram oferecidas não podem ser excluídas.`,
        textoBotao: 'Excluir',
        perigo: true,
    });
    if (!ok) return;
    try {
        await excluir(id);
        mostrarAlerta(el('alerta'), `Disciplina ${d.codigo} excluída.`, 'success');
        if (Number(el('disciplina-id').value) === id) limparFormulario();
        await carregarDisciplinas();
    } catch (erro) {
        mostrarAlerta(el('alerta'), mensagemDeErro(erro));
    }
}

async function salvar(evento) {
    evento.preventDefault();
    limparAlerta(el('alerta'));
    const dados = lerFormulario(form);
    const validacao = validarDisciplina(dados);
    if (!validacao.ok) {
        mostrarAlerta(el('alerta'), validacao.motivo);
        return;
    }
    const registro = { codigo: dados.codigo, nome: dados.nome, tipo: dados.tipo, cursoId: dados.curso_id };
    try {
        if (dados.id) await atualizar(dados.id, registro);
        else await criar(registro);
        mostrarAlerta(el('alerta'), dados.id ? 'Disciplina atualizada.' : 'Disciplina cadastrada.', 'success');
        limparFormulario();
        await carregarDisciplinas();
    } catch (erro) {
        mostrarAlerta(el('alerta'), mensagemDeErro(erro));
    }
}

async function iniciar() {
    estado.perfil = await prepararPagina({ papel: PAPEL.SECRETARIA, paginaAtiva: 'disciplinas' });
    form.addEventListener('submit', salvar);
    form.addEventListener('reset', voltarAoModoNovo);
    el('filtro-curso').addEventListener('change', (e) => { estado.filtros.cursoId = e.target.value; carregarDisciplinas(); });
    el('filtro-tipo').addEventListener('change', (e) => { estado.filtros.tipo = e.target.value; carregarDisciplinas(); });
    el('tabela-disciplinas').addEventListener('click', (evento) => {
        const alvo = evento.target.closest('button[data-acao]');
        if (!alvo) return;
        const id = Number(alvo.dataset.id);
        if (alvo.dataset.acao === 'editar') editar(id);
        if (alvo.dataset.acao === 'excluir') remover(id);
    });
    try {
        estado.cursos = await listarCursos();
        preencherCursos();
    } catch (erro) {
        mostrarAlerta(el('alerta'), mensagemDeErro(erro));
    }
    await carregarDisciplinas();
}

iniciar();
