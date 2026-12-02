/**
 * Controller da página aluno.html — HU09, HU10, HU11, HU12.
 * Liga a tela aos models (regras) e aos services (dados).
 */
import { prepararPagina } from './pagina-protegida.js';
import { listar as listarSemestres } from '../services/semestres-service.js';
import { listarPorSemestre, contarInscritos } from '../services/ofertas-service.js';
import { listarMinhas, matricular, cancelar } from '../services/matriculas-service.js';
import { confirmarInscricao, listar as listarCobrancas } from '../services/cobrancas-service.js';
import { contarPorTipo, podeMatricular, podeCancelar, podeConfirmarInscricao } from '../models/aluno.js';
import { vagasRestantes, CAPACIDADE } from '../models/oferta.js';
import { estaAtiva } from '../models/matricula.js';
import { estaComMatriculasAbertas } from '../models/semestre.js';
import { estaDesatualizada } from '../models/notificacao-cobranca.js';
import { PAPEL, STATUS_SEMESTRE, TIPO_DISCIPLINA, LIMITE_POR_TIPO } from '../models/enums.js';
import { mostrarAlerta, limparAlerta } from '../components/alerta.js';
import { preencherTabela } from '../components/tabela.js';
import { confirmar } from '../components/modal-confirmacao.js';
import { el, escapar } from '../utils/dom.js';
import { hojeISO, formatarData, formatarDataHora } from '../utils/datas.js';
import { badge } from '../utils/formatar.js';
import { mensagemDeErro } from '../utils/erros.js';

// Estado da página. Fica declarado antes de qualquer await (armadilha do Lab 02:
// variável usada antes de declarada dá ReferenceError).
const estado = {
    perfil: null, semestres: [], semestre: null, ofertas: [], inscritos: new Map(),
    matriculas: [], notificacoes: [], ocupado: false,
};

const aberto = () => estaComMatriculasAbertas(estado.semestre, hojeISO());
const ativas = () => estado.matriculas.filter(estaAtiva);

// ----------------------------------------------------------------------------- desenho

function desenharCabecalho() {
    const s = estado.semestre;
    el('info-semestre').innerHTML = aberto()
        ? `${escapar(s.identificador)} · ${badge(s.status)} · até ${formatarData(s.fim_matriculas)}`
        : `${escapar(s.identificador)} · ${badge(s.status)} · matrículas fechadas`;
    const contagem = contarPorTipo(estado.matriculas);
    el('contador-obrigatorias').textContent =
        `${contagem[TIPO_DISCIPLINA.OBRIGATORIA]} / ${LIMITE_POR_TIPO[TIPO_DISCIPLINA.OBRIGATORIA]}`;
    el('contador-optativas').textContent =
        `${contagem[TIPO_DISCIPLINA.OPTATIVA]} / ${LIMITE_POR_TIPO[TIPO_DISCIPLINA.OPTATIVA]}`;
    el('secao-ofertas').classList.toggle('d-none', !aberto());
    // Os contadores servem aos limites da matrícula; num semestre fechado eles confundem.
    document.querySelectorAll('.contador').forEach((c) => c.classList.toggle('d-none', !aberto()));
}

// Ordem de exibição: ativas e efetivadas, depois não efetivadas, canceladas por último.
const ORDEM_SITUACAO = { ativa: 0, efetivada: 0, nao_efetivada: 1, cancelada: 2 };

function desenharOfertas() {
    const hoje = hojeISO();
    preencherTabela(el('tabela-ofertas'), estado.ofertas, (o) => {
        const inscritos = estado.inscritos.get(o.id) ?? 0;
        const regra = podeMatricular({
            aluno: estado.perfil, oferta: o, inscritos, matriculasAtivas: ativas(), semestre: estado.semestre, hoje,
        });
        const jaMatriculado = ativas().some((m) => m.oferta_id === o.id);
        const acao = jaMatriculado
            ? '<span class="badge text-bg-success"><i class="bi bi-check2 me-1" aria-hidden="true"></i>Matriculado</span>'
            : `<button type="button" class="btn btn-sm btn-primary" data-acao="matricular" data-id="${o.id}"
                       ${regra.ok ? '' : 'disabled'}>Matricular</button>
               ${regra.ok ? '' : `<div class="small text-muted mt-1">${escapar(regra.motivo)}</div>`}`;
        return `
        <tr>
            <td><code>${escapar(o.disciplina.codigo)}</code></td>
            <td>${escapar(o.disciplina.nome)}</td>
            <td>${badge(o.disciplina.tipo)}</td>
            <td>${escapar(o.professor?.nome ?? '')}</td>
            <td class="text-center">${vagasRestantes(inscritos)} <span class="text-muted small">/ ${CAPACIDADE}</span></td>
            <td class="text-end">${acao}</td>
        </tr>`;
    }, 'Nenhuma disciplina do seu curso foi oferecida neste semestre.');
}

function desenharMinhas() {
    const hoje = hojeISO();
    const ordenadas = [...estado.matriculas].sort((a, b) =>
        (ORDEM_SITUACAO[a.status] - ORDEM_SITUACAO[b.status])
        || a.oferta.disciplina.codigo.localeCompare(b.oferta.disciplina.codigo));
    preencherTabela(el('tabela-minhas'), ordenadas, (m) => {
        const regra = podeCancelar(m, estado.semestre, hoje);
        return `
        <tr class="${m.status === 'cancelada' ? 'text-muted' : ''}">
            <td><code>${escapar(m.oferta.disciplina.codigo)}</code> ${escapar(m.oferta.disciplina.nome)}</td>
            <td>${badge(m.oferta.disciplina.tipo)}</td>
            <td>${escapar(m.oferta.professor?.nome ?? '')}</td>
            <td>${badge(m.status)}</td>
            <td>${badge(m.oferta.status)}</td>
            <td class="text-end">${regra.ok
                ? `<button type="button" class="btn btn-sm btn-outline-danger" data-acao="cancelar" data-id="${m.id}">
                       <i class="bi bi-x-lg me-1" aria-hidden="true"></i>Cancelar</button>`
                : ''}</td>
        </tr>`;
    }, 'Você ainda não tem matrículas neste semestre.');
}

function desenharConfirmacao() {
    const regra = podeConfirmarInscricao(ativas(), estado.semestre, hojeISO());
    el('botao-confirmar').disabled = !regra.ok || estado.ocupado;
    el('botao-confirmar').classList.toggle('d-none', !aberto());

    const ultima = estado.notificacoes[0] ?? null;
    const desatualizada = estaDesatualizada(ultima, estado.matriculas);
    const info = el('info-confirmacao');
    const mostrar = (classe, texto) => { info.className = `small mb-0 ${classe}`; info.textContent = texto; };

    if (aberto()) {
        if (!ultima) mostrar('text-warning-emphasis', 'Inscrição ainda não confirmada: a cobrança só é gerada depois da confirmação.');
        else if (desatualizada) mostrar('text-warning-emphasis', `Você alterou suas matrículas depois da última confirmação (${formatarDataHora(ultima.criada_em)}). Confirme de novo.`);
        else mostrar('text-success', `Inscrição confirmada em ${formatarDataHora(ultima.criada_em)}.`);
        return;
    }
    // Semestre fechado: só informa, sem pedir ação.
    if (!ultima) mostrar('text-muted', 'Nenhuma inscrição foi confirmada neste semestre.');
    else if (desatualizada) mostrar('text-warning-emphasis', `Última confirmação enviada em ${formatarDataHora(ultima.criada_em)}. Ela não inclui alterações feitas depois dessa data.`);
    else mostrar('text-muted', `Última confirmação enviada em ${formatarDataHora(ultima.criada_em)}.`);
}

function desenhar() {
    desenharCabecalho();
    desenharOfertas();
    desenharMinhas();
    desenharConfirmacao();
}

// ----------------------------------------------------------------------------- dados

async function carregarSemestre() {
    const id = estado.semestre.id;
    const [ofertas, inscritos, matriculas, notificacoes] = await Promise.all([
        listarPorSemestre(id), contarInscritos(id), listarMinhas(id), listarCobrancas({ semestreId: id }),
    ]);
    // RN05: só as ofertas do curso do aluno.
    estado.ofertas = ofertas.filter((o) => o.disciplina.curso_id === estado.perfil.curso_id);
    estado.inscritos = inscritos;
    estado.matriculas = matriculas;
    estado.notificacoes = notificacoes;
    desenhar();
}

async function recarregar() {
    try {
        await carregarSemestre();
    } catch (erro) {
        mostrarAlerta(el('alerta'), mensagemDeErro(erro));
    }
}

// ----------------------------------------------------------------------------- ações

async function executar(acao) {
    if (estado.ocupado) return;
    estado.ocupado = true;
    document.querySelectorAll('main button').forEach((b) => { b.disabled = true; });
    try {
        await acao();
    } catch (erro) {
        mostrarAlerta(el('alerta'), mensagemDeErro(erro));
    } finally {
        estado.ocupado = false;
        await recarregar();
    }
}

function aoMatricular(id) {
    const oferta = estado.ofertas.find((o) => o.id === id);
    return executar(async () => {
        limparAlerta(el('alerta'));
        await matricular(id);
        mostrarAlerta(el('alerta'), `Matrícula em ${oferta.disciplina.nome} realizada.`, 'success');
    });
}

async function aoCancelar(id) {
    const m = estado.matriculas.find((x) => x.id === id);
    const ok = await confirmar({
        titulo: 'Cancelar matrícula',
        mensagem: `Cancelar a matrícula em ${m.oferta.disciplina.nome}? A vaga será liberada para outros alunos.`,
        textoBotao: 'Cancelar matrícula', perigo: true,
    });
    if (!ok) return;
    await executar(async () => {
        limparAlerta(el('alerta'));
        await cancelar(id);
        mostrarAlerta(el('alerta'), `Matrícula em ${m.oferta.disciplina.nome} cancelada.`, 'warning');
    });
}

async function aoConfirmar() {
    const regra = podeConfirmarInscricao(ativas(), estado.semestre, hojeISO());
    if (!regra.ok) {
        mostrarAlerta(el('alerta'), regra.motivo);
        return;
    }
    const lista = ativas().map((m) => m.oferta.disciplina.nome).join(', ');
    const ok = await confirmar({
        titulo: 'Confirmar inscrição',
        mensagem: `Enviar ao sistema de cobranças sua inscrição em ${ativas().length} disciplina(s): ${lista}?`,
        textoBotao: 'Confirmar inscrição',
    });
    if (!ok) return;
    await executar(async () => {
        limparAlerta(el('alerta'));
        const notificacao = await confirmarInscricao(estado.semestre.id);
        mostrarAlerta(el('alerta'),
            `Inscrição confirmada: ${notificacao.itens.length} disciplina(s) enviadas ao sistema de cobranças.`, 'success');
    });
}

// ----------------------------------------------------------------------------- início

async function iniciar() {
    estado.perfil = await prepararPagina({ papel: PAPEL.ALUNO, paginaAtiva: 'aluno' });

    el('tabela-ofertas').addEventListener('click', (e) => {
        const b = e.target.closest('button[data-acao="matricular"]');
        if (b) aoMatricular(Number(b.dataset.id));
    });
    el('tabela-minhas').addEventListener('click', (e) => {
        const b = e.target.closest('button[data-acao="cancelar"]');
        if (b) aoCancelar(Number(b.dataset.id));
    });
    el('botao-confirmar').addEventListener('click', aoConfirmar);
    el('filtro-semestre').addEventListener('change', async (e) => {
        limparAlerta(el('alerta'));
        estado.semestre = estado.semestres.find((s) => s.id === Number(e.target.value));
        await recarregar();
    });

    try {
        // Semestres em planejamento ainda não são visíveis para o aluno.
        estado.semestres = (await listarSemestres()).filter((s) => s.status !== STATUS_SEMESTRE.PLANEJAMENTO);
    } catch (erro) {
        mostrarAlerta(el('alerta'), mensagemDeErro(erro));
        return;
    }
    if (!estado.semestres.length) {
        el('info-semestre').textContent = 'Nenhum semestre com matrículas abertas no momento.';
        el('filtro-semestre').closest('div').classList.add('d-none');
        el('secao-ofertas').classList.add('d-none');
        preencherTabela(el('tabela-minhas'), [], () => '', 'Você ainda não tem matrículas.');
        return;
    }
    estado.semestre = estado.semestres.find((s) => s.status === STATUS_SEMESTRE.MATRICULAS_ABERTAS) ?? estado.semestres[0];
    el('filtro-semestre').innerHTML = estado.semestres
        .map((s) => `<option value="${s.id}" ${s.id === estado.semestre.id ? 'selected' : ''}>${escapar(s.identificador)}</option>`)
        .join('');
    await recarregar();
}

iniciar();
