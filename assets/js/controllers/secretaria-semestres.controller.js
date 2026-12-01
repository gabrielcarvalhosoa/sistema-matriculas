/**
 * Controller da página secretaria-semestres.html — HU06, HU07, HU08.
 * Liga a tela aos models (regras) e aos services (dados).
 */
import { prepararPagina } from './pagina-protegida.js';
import { listar, criar, atualizar, excluir, abrirPeriodo, encerrarPeriodo } from '../services/semestres.service.js';
import { listarPorSemestre, contarInscritos, criar as criarOferta, excluir as excluirOferta } from '../services/ofertas.service.js';
import { listar as listarDisciplinas } from '../services/disciplinas.service.js';
import { listarProfessores } from '../services/perfis.service.js';
import { validarSemestre, podeAbrir, podeEncerrar, encerramentoAntecipado } from '../models/semestre.js';
import { avaliarEncerramento } from '../models/oferta.js';
import { PAPEL, STATUS_SEMESTRE, STATUS_OFERTA } from '../models/enums.js';
import { mostrarAlerta, limparAlerta } from '../components/alerta.js';
import { preencherTabela } from '../components/tabela.js';
import { confirmar } from '../components/modal-confirmacao.js';
import { el, escapar, lerFormulario } from '../utils/dom.js';
import { formatarData, hojeISO } from '../utils/datas.js';
import { badge } from '../utils/formatar.js';
import { mensagemDeErro } from '../utils/erros.js';

// Estado da página. Fica declarado antes de qualquer await (armadilha do Lab 02:
// variável usada antes de declarada dá ReferenceError).
const estado = {
    perfil: null, semestres: [], selecionado: null, ofertas: [], inscritos: new Map(),
    disciplinas: [], professores: [],
};

const formSemestre = el('form-semestre');
const formOferta = el('form-oferta');
const emPlanejamento = () => estado.selecionado?.status === STATUS_SEMESTRE.PLANEJAMENTO;

// ----------------------------------------------------------------------------- semestres

function desenharSemestres() {
    const lista = el('lista-semestres');
    if (!estado.semestres.length) {
        lista.innerHTML = '<div class="list-group-item text-center text-muted py-4">Nenhum semestre criado.</div>';
        return;
    }
    lista.innerHTML = estado.semestres.map((s) => `
        <button type="button" class="list-group-item list-group-item-action ${s.id === estado.selecionado?.id ? 'active' : ''}"
                data-id="${s.id}" ${s.id === estado.selecionado?.id ? 'aria-current="true"' : ''}>
            <div class="d-flex justify-content-between align-items-center">
                <strong>${escapar(s.identificador)}</strong>${badge(s.status)}
            </div>
            <small>Matrículas: ${formatarData(s.inicio_matriculas)} a ${formatarData(s.fim_matriculas)}</small>
        </button>`).join('');
}

async function carregarSemestres(idParaSelecionar) {
    try {
        estado.semestres = await listar();
        const id = idParaSelecionar ?? estado.selecionado?.id ?? estado.semestres[0]?.id;
        estado.selecionado = estado.semestres.find((s) => s.id === id) ?? null;
        desenharSemestres();
        await carregarCurriculo();
    } catch (erro) {
        mostrarAlerta(el('alerta'), mensagemDeErro(erro));
    }
}

function limparFormularioSemestre() {
    formSemestre.reset();
    el('semestre-id').value = '';
    el('titulo-form-semestre').textContent = 'Novo semestre';
    el('botao-salvar-semestre').textContent = 'Criar semestre';
    el('botao-cancelar-edicao').classList.add('d-none');
}

function editarSemestre() {
    const s = estado.selecionado;
    el('semestre-id').value = s.id;
    el('semestre-identificador').value = s.identificador;
    el('semestre-inicio').value = s.inicio_matriculas;
    el('semestre-fim').value = s.fim_matriculas;
    el('titulo-form-semestre').textContent = `Editar ${s.identificador}`;
    el('botao-salvar-semestre').textContent = 'Salvar';
    el('botao-cancelar-edicao').classList.remove('d-none');
    el('semestre-identificador').focus();
}

async function salvarSemestre(evento) {
    evento.preventDefault();
    limparAlerta(el('alerta'));
    const dados = lerFormulario(formSemestre);
    const validacao = validarSemestre(dados);
    if (!validacao.ok) {
        mostrarAlerta(el('alerta'), validacao.motivo);
        return;
    }
    const registro = {
        identificador: dados.identificador, inicioMatriculas: dados.inicio_matriculas, fimMatriculas: dados.fim_matriculas,
    };
    try {
        let id = Number(dados.id);
        if (id) await atualizar(id, registro);
        else id = (await criar(registro)).id;
        mostrarAlerta(el('alerta'), dados.id ? 'Semestre atualizado.' : `Semestre ${registro.identificador} criado. Agora monte o currículo.`, 'success');
        limparFormularioSemestre();
        await carregarSemestres(id);
    } catch (erro) {
        mostrarAlerta(el('alerta'), mensagemDeErro(erro));
    }
}

async function excluirSemestre() {
    const s = estado.selecionado;
    const ok = await confirmar({
        titulo: 'Excluir semestre',
        mensagem: `Excluir o semestre ${s.identificador} e o currículo dele (${estado.ofertas.length} disciplina(s))?`,
        textoBotao: 'Excluir', perigo: true,
    });
    if (!ok) return;
    try {
        await excluir(s.id);
        estado.selecionado = null;
        mostrarAlerta(el('alerta'), `Semestre ${s.identificador} excluído.`, 'success');
        await carregarSemestres();
    } catch (erro) {
        mostrarAlerta(el('alerta'), mensagemDeErro(erro));
    }
}

async function abrirMatriculas() {
    const s = estado.selecionado;
    const regra = podeAbrir(s, estado.ofertas.length);
    if (!regra.ok) {
        mostrarAlerta(el('alerta'), regra.motivo);
        return;
    }
    const ok = await confirmar({
        titulo: 'Abrir matrículas',
        mensagem: `Abrir as matrículas de ${s.identificador} (${formatarData(s.inicio_matriculas)} a ${formatarData(s.fim_matriculas)})? ` +
                  'Depois disso o currículo não pode mais ser alterado.',
        textoBotao: 'Abrir matrículas',
    });
    if (!ok) return;
    try {
        await abrirPeriodo(s.id);
        mostrarAlerta(el('alerta'), `Matrículas de ${s.identificador} abertas.`, 'success');
        await carregarSemestres(s.id);
    } catch (erro) {
        mostrarAlerta(el('alerta'), mensagemDeErro(erro));
    }
}

// ----------------------------------------------------------------------------- encerramento (HU08)

const modalEncerrar = () => window.bootstrap.Modal.getOrCreateInstance(el('modal-encerrar'));

function abrirPreviaEncerramento() {
    const s = estado.selecionado;
    const regra = podeEncerrar(s);
    if (!regra.ok) {
        mostrarAlerta(el('alerta'), regra.motivo);
        return;
    }
    // Prévia calculada pela mesma regra que o banco aplica (RN04).
    const previa = estado.ofertas.map((o) => {
        const inscritos = estado.inscritos.get(o.id) ?? 0;
        return { oferta: o, inscritos, resultado: avaliarEncerramento(inscritos) };
    });
    const ativadas = previa.filter((p) => p.resultado === STATUS_OFERTA.ATIVA).length;
    el('titulo-modal-encerrar').textContent = `Encerrar período de ${s.identificador}`;
    el('aviso-antecipado').innerHTML = encerramentoAntecipado(s, hojeISO())
        ? `<div class="alert alert-warning py-2">O período só termina em <strong>${formatarData(s.fim_matriculas)}</strong>.
           Encerrando agora, os alunos não poderão mais se matricular nem cancelar.</div>`
        : '';
    el('resumo-previa').textContent =
        `${ativadas} turma(s) serão ativadas e ${previa.length - ativadas} cancelada(s).`;
    el('tabela-previa').innerHTML = previa.map((p) => `
        <tr>
            <td><code>${escapar(p.oferta.disciplina.codigo)}</code> ${escapar(p.oferta.disciplina.nome)}</td>
            <td class="text-center">${p.inscritos}</td>
            <td>${badge(p.resultado)}</td>
        </tr>`).join('');
    el('botao-confirmar-encerramento').disabled = false;
    modalEncerrar().show();
}

async function confirmarEncerramento() {
    const s = estado.selecionado;
    const botao = el('botao-confirmar-encerramento');
    botao.disabled = true;
    try {
        const resultado = await encerrarPeriodo(s.id);
        const ativadas = resultado.filter((r) => r.status_final === STATUS_OFERTA.ATIVA).length;
        modalEncerrar().hide();
        mostrarAlerta(el('alerta'),
            `Período de ${s.identificador} encerrado: ${ativadas} turma(s) ativada(s) e ${resultado.length - ativadas} cancelada(s).`,
            'success');
        await carregarSemestres(s.id);
    } catch (erro) {
        modalEncerrar().hide();
        mostrarAlerta(el('alerta'), mensagemDeErro(erro));
    }
}

// ----------------------------------------------------------------------------- currículo

function desenharCurriculo() {
    const s = estado.selecionado;
    el('info-semestre-selecionado').innerHTML = s
        ? `${escapar(s.identificador)} · ${badge(s.status)} · ${estado.ofertas.length} disciplina(s)`
        : 'Selecione um semestre';

    el('botao-editar-semestre').disabled = !s || s.status === STATUS_SEMESTRE.ENCERRADO;
    el('botao-excluir-semestre').disabled = !emPlanejamento();
    el('botao-abrir').disabled = !emPlanejamento();
    el('botao-encerrar').disabled = !podeEncerrar(s ?? {}).ok;

    formOferta.querySelectorAll('select, button').forEach((c) => { c.disabled = !emPlanejamento(); });

    if (!s) {
        preencherTabela(el('tabela-curriculo'), [], () => '', 'Selecione um semestre.');
        return;
    }
    preencherTabela(el('tabela-curriculo'), estado.ofertas, (o) => `
        <tr>
            <td><code>${escapar(o.disciplina.codigo)}</code></td>
            <td>${escapar(o.disciplina.nome)}<br><small class="text-muted">${escapar(o.disciplina.curso?.nome ?? '')}</small></td>
            <td>${badge(o.disciplina.tipo)}</td>
            <td>${escapar(o.professor?.nome ?? '')}</td>
            <td class="text-center">${estado.inscritos.get(o.id) ?? 0}</td>
            <td>${badge(o.status)}</td>
            <td class="text-end">${emPlanejamento()
                ? `<button type="button" class="btn btn-sm btn-outline-danger" data-acao="remover" data-id="${o.id}">
                       <i class="bi bi-x-lg me-1" aria-hidden="true"></i>Remover</button>`
                : ''}</td>
        </tr>`, emPlanejamento() ? 'Currículo vazio. Adicione as disciplinas acima.' : 'Nenhuma disciplina no currículo.');
}

function preencherOpcoesOferta() {
    const usadas = new Set(estado.ofertas.map((o) => o.disciplina_id));
    const porCurso = new Map();
    for (const d of estado.disciplinas.filter((x) => !usadas.has(x.id))) {
        const curso = d.curso?.nome ?? 'Sem curso';
        if (!porCurso.has(curso)) porCurso.set(curso, []);
        porCurso.get(curso).push(d);
    }
    el('oferta-disciplina').innerHTML = '<option value="">Escolha a disciplina</option>' +
        [...porCurso].map(([curso, lista]) => `<optgroup label="${escapar(curso)}">${lista.map((d) =>
            `<option value="${d.id}">${escapar(d.codigo)} — ${escapar(d.nome)} (${d.tipo === 'obrigatoria' ? 'obrig.' : 'opt.'})</option>`).join('')}</optgroup>`).join('');
    el('oferta-professor').innerHTML = estado.professores.length
        ? '<option value="">Escolha o professor</option>' +
          estado.professores.map((p) => `<option value="${p.id}">${escapar(p.nome)}</option>`).join('')
        : '<option value="">Nenhum professor aprovado</option>';
}

async function carregarCurriculo() {
    if (!estado.selecionado) {
        estado.ofertas = [];
        desenharCurriculo();
        return;
    }
    [estado.ofertas, estado.inscritos] = await Promise.all([
        listarPorSemestre(estado.selecionado.id), contarInscritos(estado.selecionado.id),
    ]);
    preencherOpcoesOferta();
    desenharCurriculo();
}

async function adicionarOferta(evento) {
    evento.preventDefault();
    limparAlerta(el('alerta'));
    const { disciplina_id: disciplinaId, professor_id: professorId } = lerFormulario(formOferta);
    if (!disciplinaId || !professorId) {
        mostrarAlerta(el('alerta'), 'Escolha a disciplina e o professor.');
        return;
    }
    try {
        await criarOferta({ semestreId: estado.selecionado.id, disciplinaId, professorId });
        formOferta.reset();
        await carregarCurriculo();
    } catch (erro) {
        mostrarAlerta(el('alerta'), mensagemDeErro(erro));
    }
}

async function removerOferta(id) {
    const oferta = estado.ofertas.find((o) => o.id === id);
    const ok = await confirmar({
        titulo: 'Remover do currículo',
        mensagem: `Remover ${oferta.disciplina.codigo} — ${oferta.disciplina.nome} do currículo de ${estado.selecionado.identificador}?`,
        textoBotao: 'Remover', perigo: true,
    });
    if (!ok) return;
    try {
        await excluirOferta(id);
        await carregarCurriculo();
    } catch (erro) {
        mostrarAlerta(el('alerta'), mensagemDeErro(erro));
    }
}

// ----------------------------------------------------------------------------- início

async function iniciar() {
    estado.perfil = await prepararPagina({ papel: PAPEL.SECRETARIA, paginaAtiva: 'semestres' });

    formSemestre.addEventListener('submit', salvarSemestre);
    el('botao-cancelar-edicao').addEventListener('click', limparFormularioSemestre);
    el('botao-editar-semestre').addEventListener('click', editarSemestre);
    el('botao-excluir-semestre').addEventListener('click', excluirSemestre);
    el('botao-abrir').addEventListener('click', abrirMatriculas);
    el('botao-encerrar').addEventListener('click', abrirPreviaEncerramento);
    el('botao-confirmar-encerramento').addEventListener('click', confirmarEncerramento);
    formOferta.addEventListener('submit', adicionarOferta);
    el('lista-semestres').addEventListener('click', async (evento) => {
        const item = evento.target.closest('[data-id]');
        if (!item) return;
        limparAlerta(el('alerta'));
        estado.selecionado = estado.semestres.find((s) => s.id === Number(item.dataset.id));
        desenharSemestres();
        await carregarCurriculo().catch((erro) => mostrarAlerta(el('alerta'), mensagemDeErro(erro)));
    });
    el('tabela-curriculo').addEventListener('click', (evento) => {
        const alvo = evento.target.closest('button[data-acao="remover"]');
        if (alvo) removerOferta(Number(alvo.dataset.id));
    });

    try {
        [estado.disciplinas, estado.professores] = await Promise.all([listarDisciplinas(), listarProfessores()]);
    } catch (erro) {
        mostrarAlerta(el('alerta'), mensagemDeErro(erro));
    }
    await carregarSemestres();
}

iniciar();
