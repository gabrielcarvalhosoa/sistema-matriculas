/**
 * Controller da página secretaria-cursos.html — HU04 (Manter cursos).
 * Liga a tela aos models (regras) e aos services (dados).
 */
import { prepararPagina } from './pagina-protegida.js';
import { listar, criar, atualizar, excluir } from '../services/cursos.service.js';
import { validarCurso } from '../models/curso.js';
import { PAPEL } from '../models/enums.js';
import { mostrarAlerta, limparAlerta } from '../components/alerta.js';
import { preencherTabela } from '../components/tabela.js';
import { confirmar } from '../components/modal-confirmacao.js';
import { el, escapar, lerFormulario } from '../utils/dom.js';
import { mensagemDeErro } from '../utils/erros.js';

// Estado da página. Fica declarado antes de qualquer await (armadilha do Lab 02:
// variável usada antes de declarada dá ReferenceError).
const estado = { perfil: null, cursos: [] };

const form = el('form-curso');

function desenhar() {
    preencherTabela(el('tabela-cursos'), estado.cursos, (c) => `
        <tr>
            <td>${escapar(c.nome)}</td>
            <td class="text-center">${c.creditos}</td>
            <td class="text-end text-nowrap">
                <button type="button" class="btn btn-sm btn-outline-secondary" data-acao="editar" data-id="${c.id}">
                    <i class="bi bi-pencil me-1" aria-hidden="true"></i>Editar</button>
                <button type="button" class="btn btn-sm btn-outline-danger" data-acao="excluir" data-id="${c.id}">
                    <i class="bi bi-trash me-1" aria-hidden="true"></i>Excluir</button>
            </td>
        </tr>`, 'Nenhum curso cadastrado.');
}

async function carregar() {
    try {
        estado.cursos = await listar();
        desenhar();
    } catch (erro) {
        mostrarAlerta(el('alerta'), mensagemDeErro(erro));
    }
}

// Volta o formulário ao modo "Novo curso". Chamada pelo evento reset do formulário;
// não pode chamar form.reset() aqui, senão o evento se repete sem fim.
function voltarAoModoNovo() {
    el('curso-id').value = '';
    el('titulo-form-curso').textContent = 'Novo curso';
}

function limparFormulario() {
    form.reset(); // dispara o evento reset, que chama voltarAoModoNovo()
}

function editar(id) {
    const curso = estado.cursos.find((c) => c.id === id);
    el('curso-id').value = curso.id;
    el('curso-nome').value = curso.nome;
    el('curso-creditos').value = curso.creditos;
    el('titulo-form-curso').textContent = `Editar ${curso.nome}`;
    el('curso-nome').focus();
}

async function remover(id) {
    const curso = estado.cursos.find((c) => c.id === id);
    const ok = await confirmar({
        titulo: 'Excluir curso',
        mensagem: `Excluir o curso ${curso.nome}? Cursos com disciplinas ou alunos não podem ser excluídos.`,
        textoBotao: 'Excluir',
        perigo: true,
    });
    if (!ok) return;
    try {
        await excluir(id);
        mostrarAlerta(el('alerta'), `Curso ${curso.nome} excluído.`, 'success');
        if (Number(el('curso-id').value) === id) limparFormulario();
        await carregar();
    } catch (erro) {
        mostrarAlerta(el('alerta'), mensagemDeErro(erro));
    }
}

async function salvar(evento) {
    evento.preventDefault();
    limparAlerta(el('alerta'));
    const dados = lerFormulario(form);
    const validacao = validarCurso(dados);
    if (!validacao.ok) {
        mostrarAlerta(el('alerta'), validacao.motivo);
        return;
    }
    try {
        if (dados.id) await atualizar(dados.id, dados);
        else await criar(dados);
        mostrarAlerta(el('alerta'), dados.id ? 'Curso atualizado.' : 'Curso cadastrado.', 'success');
        limparFormulario();
        await carregar();
    } catch (erro) {
        mostrarAlerta(el('alerta'), mensagemDeErro(erro));
    }
}

async function iniciar() {
    estado.perfil = await prepararPagina({ papel: PAPEL.SECRETARIA, paginaAtiva: 'cursos' });
    form.addEventListener('submit', salvar);
    form.addEventListener('reset', voltarAoModoNovo);
    el('tabela-cursos').addEventListener('click', (evento) => {
        const alvo = evento.target.closest('button[data-acao]');
        if (!alvo) return;
        const id = Number(alvo.dataset.id);
        if (alvo.dataset.acao === 'editar') editar(id);
        if (alvo.dataset.acao === 'excluir') remover(id);
    });
    await carregar();
}

iniciar();
