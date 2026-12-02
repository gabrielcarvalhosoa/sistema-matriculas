/**
 * Controller da página secretaria-usuarios.html — HU03 (Gerenciar usuários).
 * Liga a tela aos models (regras) e aos services (dados).
 */
import { prepararPagina } from './pagina-protegida.js';
import { listarPendentes, listarUsuarios, aprovar, recusar, atualizar, renomear } from '../services/perfis-service.js';
import { listar as listarCursos } from '../services/cursos-service.js';
import { validarAprovacao, validarNome } from '../models/secretaria.js';
import { PAPEL, STATUS_CADASTRO } from '../models/enums.js';
import { mostrarAlerta, limparAlerta } from '../components/alerta.js';
import { preencherTabela } from '../components/tabela.js';
import { confirmar } from '../components/modal-confirmacao.js';
import { el, escapar, lerFormulario } from '../utils/dom.js';
import { formatarDataHora } from '../utils/datas.js';
import { badge, rotulo } from '../utils/formatar.js';
import { mensagemDeErro } from '../utils/erros.js';

// Estado da página. Fica declarado antes de qualquer await (armadilha do Lab 02:
// variável usada antes de declarada dá ReferenceError).
// modo: 'aprovar' (pendente ou recusado), 'editar' (aluno/professor) ou 'nome' (secretaria).
const estado = { perfil: null, cursos: [], pendentes: [], usuarios: [], selecionado: null, modo: null };

const form = el('form-usuario');
const modal = () => window.bootstrap.Modal.getOrCreateInstance(el('modal-usuario'));

// ----------------------------------------------------------------------------- desenho

function botao(acao, id, texto, classe, icone) {
    return `<button type="button" class="btn btn-sm ${classe}" data-acao="${acao}" data-id="${id}">
                <i class="bi ${icone} me-1" aria-hidden="true"></i>${texto}</button>`;
}

function desenharPendentes() {
    el('total-pendentes').textContent = estado.pendentes.length;
    preencherTabela(el('tabela-pendentes'), estado.pendentes, (u) => `
        <tr>
            <td>${escapar(u.nome)}</td>
            <td>${escapar(u.email)}</td>
            <td>${formatarDataHora(u.criado_em)}</td>
            <td class="text-end text-nowrap">
                ${botao('aprovar', u.id, 'Aprovar', 'btn-primary', 'bi-check-lg')}
                ${botao('recusar', u.id, 'Recusar', 'btn-outline-danger', 'bi-x-lg')}
            </td>
        </tr>`, 'Nenhum cadastro aguardando aprovação.');
}

function desenharUsuarios() {
    preencherTabela(el('tabela-usuarios'), estado.usuarios, (u) => {
        const acao = u.status === STATUS_CADASTRO.APROVADO
            ? botao('editar', u.id, 'Editar', 'btn-outline-secondary', 'bi-pencil')
            : botao('aprovar', u.id, 'Aprovar', 'btn-outline-primary', 'bi-check-lg');
        return `
        <tr>
            <td>${escapar(u.nome)}${u.id === estado.perfil.id ? ' <span class="badge text-bg-light">você</span>' : ''}</td>
            <td>${escapar(u.email)}</td>
            <td>${u.papel ? rotulo(u.papel) : '—'}</td>
            <td>${escapar(u.curso?.nome ?? '—')}</td>
            <td>${escapar(u.ra ?? '—')}</td>
            <td>${badge(u.status)}</td>
            <td class="text-end">${acao}</td>
        </tr>`;
    }, 'Nenhum usuário cadastrado.');
}

function preencherCursos() {
    el('usuario-curso').innerHTML = '<option value="">Escolha o curso</option>' +
        estado.cursos.map((c) => `<option value="${c.id}">${escapar(c.nome)}</option>`).join('');
}

function alternarCamposAluno() {
    const papel = el('usuario-papel').value;
    el('campos-aluno').classList.toggle('d-none', estado.modo === 'nome' || papel !== PAPEL.ALUNO);
}

// ----------------------------------------------------------------------------- dados

async function carregar() {
    try {
        [estado.cursos, estado.pendentes, estado.usuarios] = await Promise.all([
            listarCursos(), listarPendentes(), listarUsuarios(),
        ]);
        preencherCursos();
        desenharPendentes();
        desenharUsuarios();
    } catch (erro) {
        mostrarAlerta(el('alerta'), mensagemDeErro(erro));
    }
}

// ----------------------------------------------------------------------------- ações

function abrirModal(id, modo) {
    const usuario = estado.usuarios.find((u) => u.id === id) ?? estado.pendentes.find((u) => u.id === id);
    estado.selecionado = usuario;
    estado.modo = usuario.papel === PAPEL.SECRETARIA ? 'nome' : modo;

    limparAlerta(el('alerta-modal'));
    form.reset();
    el('titulo-modal-usuario').textContent = estado.modo === 'aprovar' ? 'Aprovar cadastro' : 'Editar usuário';
    el('botao-salvar-usuario').textContent = estado.modo === 'aprovar' ? 'Aprovar' : 'Salvar';
    el('usuario-email').textContent = usuario.email;
    el('usuario-nome').value = usuario.nome;
    el('usuario-papel').value = usuario.papel === PAPEL.PROFESSOR ? PAPEL.PROFESSOR : PAPEL.ALUNO;
    el('usuario-curso').value = usuario.curso_id ?? '';
    el('usuario-ra').value = usuario.ra ?? '';
    // A secretaria só corrige o nome de contas da secretaria; o papel dela não muda pela tela.
    el('usuario-papel').closest('.mb-3').classList.toggle('d-none', estado.modo === 'nome');
    alternarCamposAluno();
    modal().show();
}

async function salvar(evento) {
    evento.preventDefault();
    limparAlerta(el('alerta-modal'));
    const dados = lerFormulario(form);
    const validacao = estado.modo === 'nome' ? validarNome(dados.nome) : validarAprovacao(dados);
    if (!validacao.ok) {
        mostrarAlerta(el('alerta-modal'), validacao.motivo);
        return;
    }
    try {
        const { id } = estado.selecionado;
        if (estado.modo === 'nome') await renomear(id, dados.nome);
        else if (estado.modo === 'aprovar') await aprovar(id, dados);
        else await atualizar(id, dados);
        modal().hide();
        mostrarAlerta(el('alerta'), estado.modo === 'aprovar'
            ? `${dados.nome.trim()} foi aprovado(a) como ${rotulo(dados.papel).toLowerCase()}.`
            : 'Usuário atualizado.', 'success');
        await carregar();
    } catch (erro) {
        mostrarAlerta(el('alerta-modal'), mensagemDeErro(erro));
    }
}

async function recusarCadastro(id) {
    const usuario = estado.pendentes.find((u) => u.id === id);
    const ok = await confirmar({
        titulo: 'Recusar cadastro',
        mensagem: `Recusar o cadastro de ${usuario.nome} (${usuario.email})? A pessoa não terá acesso ao sistema.`,
        textoBotao: 'Recusar',
        perigo: true,
    });
    if (!ok) return;
    try {
        await recusar(id);
        mostrarAlerta(el('alerta'), `Cadastro de ${usuario.nome} recusado.`, 'warning');
        await carregar();
    } catch (erro) {
        mostrarAlerta(el('alerta'), mensagemDeErro(erro));
    }
}

function aoClicarNaTabela(evento) {
    const alvo = evento.target.closest('button[data-acao]');
    if (!alvo) return;
    const { acao, id } = alvo.dataset;
    if (acao === 'aprovar') abrirModal(id, 'aprovar');
    if (acao === 'editar') abrirModal(id, 'editar');
    if (acao === 'recusar') recusarCadastro(id);
}

async function iniciar() {
    estado.perfil = await prepararPagina({ papel: PAPEL.SECRETARIA, paginaAtiva: 'usuarios' });
    el('tabela-pendentes').addEventListener('click', aoClicarNaTabela);
    el('tabela-usuarios').addEventListener('click', aoClicarNaTabela);
    el('usuario-papel').addEventListener('change', alternarCamposAluno);
    form.addEventListener('submit', salvar);
    await carregar();
}

iniciar();
