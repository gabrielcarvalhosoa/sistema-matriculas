/**
 * Testes das regras de Usuario (assets/js/models/usuario.js).
 * Rodar com: npm test   (ou: node --test)
 */
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { estaAprovado, paginaInicial, validarCadastro } from '../../assets/js/models/usuario.js';

const perfil = (papel, status) => ({ papel, status });

test('estaAprovado: só aprovado e com papel (RN08)', () => {
    assert.equal(estaAprovado(perfil('aluno', 'aprovado')), true);
    assert.equal(estaAprovado(perfil('aluno', 'pendente')), false);
    assert.equal(estaAprovado(perfil('professor', 'recusado')), false);
    assert.equal(estaAprovado(perfil(null, 'aprovado')), false);
    assert.equal(estaAprovado(null), false);
});

test('paginaInicial: cada papel vai para sua página (HU02)', () => {
    assert.equal(paginaInicial(perfil('aluno', 'aprovado')), 'aluno.html');
    assert.equal(paginaInicial(perfil('professor', 'aprovado')), 'professor.html');
    assert.equal(paginaInicial(perfil('secretaria', 'aprovado')), 'secretaria-usuarios.html');
});

test('paginaInicial: pendente ou recusado vai para aguardando (HU02)', () => {
    assert.equal(paginaInicial(perfil(null, 'pendente')), 'aguardando.html');
    assert.equal(paginaInicial(perfil('aluno', 'recusado')), 'aguardando.html');
});

const valido = { nome: 'Gabriel Soares', email: 'gabriel@exemplo.com', senha: 'segredo1', confirmacao: 'segredo1' };

test('validarCadastro: dados corretos passam (HU01)', () => {
    assert.deepEqual(validarCadastro(valido), { ok: true });
});

test('validarCadastro: recusa cada campo inválido com mensagem (HU01)', () => {
    const casos = [
        [{ nome: '  ' }, 'Informe seu nome completo.'],
        [{ email: 'gabriel@' }, 'Informe um e-mail válido.'],
        [{ email: 'sem arroba.com' }, 'Informe um e-mail válido.'],
        [{ senha: '12345', confirmacao: '12345' }, 'A senha precisa ter pelo menos 6 caracteres.'],
        [{ confirmacao: 'outra-senha' }, 'As senhas não conferem.'],
    ];
    for (const [alteracao, motivo] of casos) {
        assert.deepEqual(validarCadastro({ ...valido, ...alteracao }), { ok: false, motivo });
    }
});

test('validarCadastro: ignora espaços nas pontas do nome e do e-mail', () => {
    assert.equal(validarCadastro({ ...valido, nome: '  Ana Lima  ', email: ' ana@exemplo.com ' }).ok, true);
});
