/**
 * Testes das regras de encerramento do período (HU08, RN04).
 * Rodar com: npm test
 */
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { avaliarEncerramento, MINIMO_ALUNOS } from '../../assets/js/models/oferta.js';
import { podeEncerrar, encerramentoAntecipado } from '../../assets/js/models/semestre.js';

test('avaliarEncerramento: 3 ou mais inscritos ativam a turma, menos de 3 cancelam (RN04)', () => {
    assert.equal(MINIMO_ALUNOS, 3);
    assert.equal(avaliarEncerramento(0), 'cancelada');
    assert.equal(avaliarEncerramento(2), 'cancelada');
    assert.equal(avaliarEncerramento(3), 'ativa');
    assert.equal(avaliarEncerramento(60), 'ativa');
});

test('podeEncerrar: só com matrículas abertas (HU08)', () => {
    assert.deepEqual(podeEncerrar({ status: 'matriculas_abertas' }), { ok: true });
    assert.equal(podeEncerrar({ status: 'planejamento' }).ok, false);
    assert.equal(podeEncerrar({ status: 'encerrado' }).ok, false);
    assert.equal(podeEncerrar(null).ok, false);
});

test('encerramentoAntecipado: avisa quando o período ainda não terminou', () => {
    const s = { fim_matriculas: '2027-01-20' };
    assert.equal(encerramentoAntecipado(s, '2027-01-19'), true);
    assert.equal(encerramentoAntecipado(s, '2027-01-20'), false, 'no último dia não é antecipado');
    assert.equal(encerramentoAntecipado(s, '2027-01-25'), false);
});
