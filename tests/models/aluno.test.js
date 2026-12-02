/**
 * Testes das regras de Aluno, Oferta, Matricula e NotificacaoCobranca.
 * Rodar com: npm test
 */
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { contarPorTipo, podeMatricular, podeCancelar, podeConfirmarInscricao } from '../../assets/js/models/aluno.js';
import { temVaga, vagasRestantes, CAPACIDADE } from '../../assets/js/models/oferta.js';
import { estaAtiva, transicaoPermitida } from '../../assets/js/models/matricula.js';
import { resumir, estaDesatualizada } from '../../assets/js/models/notificacao-cobranca.js';

const HOJE = '2027-01-15';
const semestre = { status: 'matriculas_abertas', inicio_matriculas: '2027-01-10', fim_matriculas: '2027-01-20' };
const aluno = { curso_id: 1 };
let proximoId = 1;
const oferta = (tipo = 'obrigatoria', extra = {}) => ({ id: proximoId++, status: 'aberta', disciplina: { tipo, curso_id: 1 }, ...extra });
const matricula = (o, status = 'ativa') => ({ id: proximoId++, oferta_id: o.id, status, oferta: o });
const pode = (o, matriculasAtivas = [], extra = {}) =>
    podeMatricular({ aluno, oferta: o, inscritos: 0, matriculasAtivas, semestre, hoje: HOJE, ...extra });

test('contarPorTipo: conta só as matrículas ativas, por tipo (HU12)', () => {
    const ms = [matricula(oferta()), matricula(oferta()), matricula(oferta('optativa')), matricula(oferta(), 'cancelada')];
    assert.deepEqual(contarPorTipo(ms), { obrigatoria: 2, optativa: 1 });
    assert.deepEqual(contarPorTipo([]), { obrigatoria: 0, optativa: 0 });
});

test('podeMatricular: caso válido (HU09)', () => {
    assert.deepEqual(pode(oferta()), { ok: true });
});

test('podeMatricular: limite de 4 obrigatórias e 2 optativas (RN01)', () => {
    const quatro = [1, 2, 3, 4].map(() => matricula(oferta()));
    assert.equal(pode(oferta(), quatro).motivo, 'Limite de 4 obrigatórias atingido.');
    assert.equal(pode(oferta('optativa'), quatro).ok, true, 'optativa ainda cabe');
    const duas = [matricula(oferta('optativa')), matricula(oferta('optativa'))];
    assert.equal(pode(oferta('optativa'), duas).motivo, 'Limite de 2 optativas atingido.');
    const comCancelada = [1, 2, 3].map(() => matricula(oferta())).concat(matricula(oferta(), 'cancelada'));
    assert.equal(pode(oferta(), comCancelada).ok, true, 'cancelada não conta para o limite');
});

test('podeMatricular: fora do período (RN02)', () => {
    assert.equal(pode(oferta(), [], { hoje: '2027-01-21' }).motivo, 'Fora do período de matrículas.');
    assert.equal(pode(oferta(), [], { semestre: { ...semestre, status: 'encerrado' } }).ok, false);
});

test('podeMatricular: turma lotada com 60 inscritos (RN03)', () => {
    assert.equal(pode(oferta(), [], { inscritos: 59 }).ok, true);
    assert.equal(pode(oferta(), [], { inscritos: 60 }).motivo, 'Turma lotada.');
    assert.equal(pode(oferta('obrigatoria', { status: 'lotada' })).motivo, 'Turma lotada.');
});

test('podeMatricular: disciplina de outro curso (RN05)', () => {
    const outra = oferta('obrigatoria', { disciplina: { tipo: 'obrigatoria', curso_id: 2 } });
    assert.equal(pode(outra).motivo, 'A disciplina não pertence ao seu curso.');
});

test('podeMatricular: matrícula duplicada (RN06), mas pode refazer após cancelar', () => {
    const o = oferta();
    assert.equal(pode(o, [matricula(o)]).motivo, 'Você já está matriculado nesta disciplina.');
    assert.equal(pode(o, [matricula(o, 'cancelada')]).ok, true);
});

test('podeCancelar: só ativa e dentro do período (HU10)', () => {
    const o = oferta();
    assert.deepEqual(podeCancelar(matricula(o), semestre, HOJE), { ok: true });
    assert.equal(podeCancelar(matricula(o, 'efetivada'), semestre, HOJE).ok, false);
    assert.equal(podeCancelar(matricula(o), semestre, '2027-01-25').ok, false);
});

test('podeConfirmarInscricao: precisa de matrícula ativa e período aberto (HU11, RN07)', () => {
    assert.deepEqual(podeConfirmarInscricao([matricula(oferta())], semestre, HOJE), { ok: true });
    assert.equal(podeConfirmarInscricao([], semestre, HOJE).ok, false);
    assert.equal(podeConfirmarInscricao([matricula(oferta(), 'cancelada')], semestre, HOJE).ok, false);
    assert.equal(podeConfirmarInscricao([matricula(oferta())], semestre, '2027-02-01').ok, false);
});

test('Oferta: vagas e capacidade (RN03)', () => {
    assert.equal(CAPACIDADE, 60);
    assert.equal(vagasRestantes(0), 60);
    assert.equal(vagasRestantes(58), 2);
    assert.equal(vagasRestantes(61), 0, 'nunca negativo');
    assert.equal(temVaga({ status: 'aberta' }, 59), true);
    assert.equal(temVaga({ status: 'aberta' }, 60), false);
    assert.equal(temVaga({ status: 'cancelada' }, 0), false);
});

test('Matricula: ciclo de vida do diagrama de estados', () => {
    assert.equal(estaAtiva({ status: 'ativa' }), true);
    assert.equal(estaAtiva({ status: 'efetivada' }), false);
    for (const para of ['cancelada', 'efetivada', 'nao_efetivada']) assert.equal(transicaoPermitida('ativa', para), true);
    assert.equal(transicaoPermitida('cancelada', 'ativa'), false);
    assert.equal(transicaoPermitida('efetivada', 'cancelada'), false);
});

test('NotificacaoCobranca: resumo e detecção de confirmação desatualizada (HU11, HU14)', () => {
    const n = { itens: [{ oferta_id: 1, tipo: 'obrigatoria' }, { oferta_id: 2, tipo: 'obrigatoria' }, { oferta_id: 3, tipo: 'optativa' }] };
    assert.deepEqual(resumir(n), { total: 3, obrigatorias: 2, optativas: 1 });
    const iguais = [{ oferta_id: 1, status: 'ativa' }, { oferta_id: 2, status: 'ativa' }, { oferta_id: 3, status: 'ativa' }];
    assert.equal(estaDesatualizada(n, iguais), false);
    assert.equal(estaDesatualizada(n, [...iguais.slice(0, 2), { oferta_id: 3, status: 'cancelada' }]), true, 'cancelou depois');
    assert.equal(estaDesatualizada(n, [...iguais, { oferta_id: 4, status: 'ativa' }]), true, 'matriculou depois');
    assert.equal(estaDesatualizada(null, iguais), false, 'sem confirmação não está "desatualizada"');
    const encerradas = [{ oferta_id: 1, status: 'efetivada' }, { oferta_id: 2, status: 'nao_efetivada' }, { oferta_id: 3, status: 'efetivada' }];
    assert.equal(estaDesatualizada(n, encerradas), false, 'depois do encerramento compara com efetivadas e não efetivadas');
    assert.equal(estaDesatualizada(n, [...encerradas, { oferta_id: 9, status: 'nao_efetivada' }]), true, 'mudança feita depois da confirmação continua aparecendo');
});
