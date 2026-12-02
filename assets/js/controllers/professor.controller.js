/**
 * Controller da página professor.html — HU13 (Consultar alunos matriculados).
 * Liga a tela aos models (regras) e aos services (dados).
 */
import { prepararPagina } from './pagina-protegida.js';
import { listarDoProfessor } from '../services/ofertas.service.js';
import { listarAlunosDaOferta } from '../services/matriculas.service.js';
import { MINIMO_ALUNOS, CAPACIDADE } from '../models/oferta.js';
import { PAPEL, STATUS_SEMESTRE } from '../models/enums.js';
import { mostrarAlerta } from '../components/alerta.js';
import { el, escapar } from '../utils/dom.js';
import { badge } from '../utils/formatar.js';
import { mensagemDeErro } from '../utils/erros.js';

// Estado da página. Fica declarado antes de qualquer await (armadilha do Lab 02:
// variável usada antes de declarada dá ReferenceError).
const estado = { perfil: null, ofertas: [], semestres: [], semestreSelecionado: null, alunos: new Map() };

function cartaoDaTurma(oferta) {
    const alunos = estado.alunos.get(oferta.id) ?? [];
    const linhas = alunos.map((m) => `
        <tr>
            <td>${escapar(m.aluno.nome)}</td>
            <td>${escapar(m.aluno.ra)}</td>
            <td><a href="mailto:${escapar(m.aluno.email)}">${escapar(m.aluno.email)}</a></td>
            <td>${badge(m.status)}</td>
        </tr>`).join('');
    const aviso = oferta.status === 'aberta' && alunos.length < MINIMO_ALUNOS
        ? `<div class="small text-warning-emphasis">Com menos de ${MINIMO_ALUNOS} alunos, a turma será cancelada no encerramento.</div>`
        : '';
    return `
    <section class="card shadow-sm mb-3" aria-label="Turma ${escapar(oferta.disciplina.codigo)}">
        <div class="card-header bg-white d-flex flex-wrap justify-content-between align-items-center gap-2">
            <div>
                <h2 class="h5 mb-0"><code>${escapar(oferta.disciplina.codigo)}</code> ${escapar(oferta.disciplina.nome)}</h2>
                <span class="small text-muted">${escapar(oferta.disciplina.curso?.nome ?? '')}</span> ${badge(oferta.disciplina.tipo)}
                ${aviso}
            </div>
            <div class="text-end">
                ${badge(oferta.status)}
                <div class="small text-muted mt-1"><strong>${alunos.length}</strong> / ${CAPACIDADE} alunos</div>
            </div>
        </div>
        ${alunos.length
            ? `<div class="table-responsive"><table class="table align-middle mb-0">
                   <thead class="table-light"><tr><th>Aluno</th><th>RA</th><th>E-mail</th><th>Matrícula</th></tr></thead>
                   <tbody>${linhas}</tbody></table></div>`
            : `<div class="card-body text-center text-muted">${oferta.status === 'cancelada'
                ? `Turma cancelada no encerramento por ter menos de ${MINIMO_ALUNOS} alunos.`
                : 'Nenhum aluno matriculado.'}</div>`}
    </section>`;
}

function desenhar() {
    const ofertas = estado.ofertas.filter((o) => o.semestre_id === estado.semestreSelecionado);
    el('lista-turmas').innerHTML = ofertas.length
        ? ofertas.map(cartaoDaTurma).join('')
        : '<div class="card shadow-sm"><div class="card-body text-center text-muted py-4">Você não leciona disciplinas neste semestre.</div></div>';
}

async function carregarAlunos() {
    const ofertas = estado.ofertas.filter((o) => o.semestre_id === estado.semestreSelecionado);
    const listas = await Promise.all(ofertas.map((o) => listarAlunosDaOferta(o.id)));
    estado.alunos = new Map(ofertas.map((o, i) => [o.id, listas[i]]));
    desenhar();
}

async function iniciar() {
    estado.perfil = await prepararPagina({ papel: PAPEL.PROFESSOR, paginaAtiva: 'professor' });
    try {
        estado.ofertas = await listarDoProfessor(estado.perfil.id);
    } catch (erro) {
        mostrarAlerta(el('alerta'), mensagemDeErro(erro));
        return;
    }
    // Semestres em que o professor leciona, do mais recente para o mais antigo.
    // Turmas em planejamento ainda não têm alunos, mas já aparecem para o professor se preparar.
    const porId = new Map(estado.ofertas.map((o) => [o.semestre.id, o.semestre]));
    estado.semestres = [...porId.values()].sort((a, b) => b.identificador.localeCompare(a.identificador));
    if (!estado.semestres.length) {
        el('filtro-semestre').closest('div').classList.add('d-none');
        el('lista-turmas').innerHTML = '<div class="card shadow-sm"><div class="card-body text-center text-muted py-4">Você ainda não leciona nenhuma disciplina.</div></div>';
        return;
    }
    // Preferência: matrículas abertas → último encerrado (turmas em andamento) → planejamento.
    const preferido = estado.semestres.find((s) => s.status === STATUS_SEMESTRE.MATRICULAS_ABERTAS)
        ?? estado.semestres.find((s) => s.status === STATUS_SEMESTRE.ENCERRADO)
        ?? estado.semestres[0];
    estado.semestreSelecionado = preferido.id;
    el('filtro-semestre').innerHTML = estado.semestres
        .map((s) => `<option value="${s.id}" ${s.id === preferido.id ? 'selected' : ''}>${escapar(s.identificador)}</option>`).join('');
    el('filtro-semestre').addEventListener('change', async (e) => {
        estado.semestreSelecionado = Number(e.target.value);
        await carregarAlunos().catch((erro) => mostrarAlerta(el('alerta'), mensagemDeErro(erro)));
    });
    await carregarAlunos().catch((erro) => mostrarAlerta(el('alerta'), mensagemDeErro(erro)));
}

iniciar();
