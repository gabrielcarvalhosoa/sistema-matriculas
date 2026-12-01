/**
 * Testes das regras de Secretaria, Curso, Disciplina e Semestre.
 * Rodar com: npm test
 */
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { validarAprovacao, validarNome } from '../../assets/js/models/secretaria.js';
import { validarCurso } from '../../assets/js/models/curso.js';
import { validarDisciplina } from '../../assets/js/models/disciplina.js';
import { validarSemestre, podeAbrir, estaComMatriculasAbertas } from '../../assets/js/models/semestre.js';

test('validarAprovacao: aluno precisa de nome, curso e RA (HU03)', () => {
    const aluno = { nome: 'Ana Souza', papel: 'aluno', cursoId: '1', ra: 'ES0001' };
    assert.deepEqual(validarAprovacao(aluno), { ok: true });
    assert.equal(validarAprovacao({ ...aluno, cursoId: '' }).motivo, 'Escolha o curso do aluno.');
    assert.equal(validarAprovacao({ ...aluno, ra: '   ' }).motivo, 'Informe o número de matrícula (RA).');
    assert.equal(validarAprovacao({ ...aluno, nome: 'An' }).motivo, 'Informe o nome completo.');
});

test('validarAprovacao: professor não precisa de curso nem RA (HU03)', () => {
    assert.deepEqual(validarAprovacao({ nome: 'Paulo Lima', papel: 'professor' }), { ok: true });
});

test('validarAprovacao: pela tela só se aprova aluno ou professor (D04)', () => {
    assert.equal(validarAprovacao({ nome: 'Fulano Silva', papel: 'secretaria' }).ok, false);
    assert.equal(validarAprovacao({ nome: 'Fulano Silva', papel: '' }).ok, false);
});

test('validarNome: correção de nome pela secretaria (HU03)', () => {
    assert.equal(validarNome('Secretaria Acadêmica').ok, true);
    assert.equal(validarNome('  ab ').ok, false);
    assert.equal(validarNome(undefined).ok, false);
});

test('validarCurso: nome e créditos inteiros positivos (HU04)', () => {
    assert.deepEqual(validarCurso({ nome: 'Engenharia de Software', creditos: '240' }), { ok: true });
    assert.equal(validarCurso({ nome: '', creditos: '240' }).ok, false);
    for (const creditos of ['0', '-5', '2.5', 'abc', '']) {
        assert.equal(validarCurso({ nome: 'Curso', creditos }).ok, false, `créditos "${creditos}" deveria ser recusado`);
    }
});

test('validarDisciplina: código, nome, tipo e curso (HU05)', () => {
    const d = { codigo: 'ES101', nome: 'Algoritmos', tipo: 'obrigatoria', curso_id: '1' };
    assert.deepEqual(validarDisciplina(d), { ok: true });
    assert.equal(validarDisciplina({ ...d, tipo: 'optativa' }).ok, true);
    assert.equal(validarDisciplina({ ...d, tipo: 'eletiva' }).ok, false);
    assert.equal(validarDisciplina({ ...d, codigo: ' ' }).ok, false);
    assert.equal(validarDisciplina({ ...d, curso_id: '' }).ok, false);
});

test('validarSemestre: formato do identificador e período (HU06)', () => {
    const s = { identificador: '2027/1', inicio_matriculas: '2027-01-10', fim_matriculas: '2027-01-20' };
    assert.deepEqual(validarSemestre(s), { ok: true });
    assert.equal(validarSemestre({ ...s, identificador: '2027/2' }).ok, true);
    for (const identificador of ['2027-1', '27/1', '2027/3', '']) {
        assert.equal(validarSemestre({ ...s, identificador }).ok, false, identificador);
    }
    assert.equal(validarSemestre({ ...s, fim_matriculas: '2027-01-09' }).motivo, 'O fim das matrículas não pode ser antes do início.');
    assert.equal(validarSemestre({ ...s, fim_matriculas: '2027-01-10' }).ok, true, 'um único dia é permitido');
});

test('podeAbrir: em planejamento e com ofertas (HU07)', () => {
    assert.deepEqual(podeAbrir({ status: 'planejamento' }, 3), { ok: true });
    assert.equal(podeAbrir({ status: 'planejamento' }, 0).ok, false);
    assert.equal(podeAbrir({ status: 'matriculas_abertas' }, 3).ok, false);
    assert.equal(podeAbrir({ status: 'encerrado' }, 3).ok, false);
});

test('estaComMatriculasAbertas: status e data dentro do período (RN02)', () => {
    const s = { status: 'matriculas_abertas', inicio_matriculas: '2027-01-10', fim_matriculas: '2027-01-20' };
    assert.equal(estaComMatriculasAbertas(s, '2027-01-10'), true);
    assert.equal(estaComMatriculasAbertas(s, '2027-01-20'), true);
    assert.equal(estaComMatriculasAbertas(s, '2027-01-21'), false);
    assert.equal(estaComMatriculasAbertas(s, '2027-01-09'), false);
    assert.equal(estaComMatriculasAbertas({ ...s, status: 'planejamento' }, '2027-01-15'), false);
});
