/**
 * Pacote models: regras da classe Secretaria do diagrama de classes.
 * Funções puras: recebem dados (linhas do banco, em snake_case) e devolvem uma
 * resposta. Não acessam o banco nem a tela.
 * Resultado das validações: { ok: boolean, motivo?: string }.
 */
import { PAPEL } from './enums.js';

const PAPEIS_APROVAVEIS = [PAPEL.ALUNO, PAPEL.PROFESSOR];

/**
 * Regra de Secretaria.aprovarCadastro(usuario, papel, cursoId, ra) — HU03:
 * nome com pelo menos 3 letras; papel aluno ou professor; para aluno, curso e RA.
 * Vale também para a edição de um usuário já aprovado (inclusive a correção do nome).
 * A gravação é feita por perfis.service.aprovar() ou atualizar().
 * @param {{ nome: string, papel: string, cursoId?: number|string, ra?: string }} dados
 * @returns {{ ok: boolean, motivo?: string }}
 */
export function validarAprovacao(dados) {
    const nome = validarNome(dados.nome);
    if (!nome.ok) return nome;
    if (!PAPEIS_APROVAVEIS.includes(dados.papel)) return { ok: false, motivo: 'Escolha o papel: aluno ou professor.' };
    if (dados.papel === PAPEL.ALUNO) {
        if (!dados.cursoId) return { ok: false, motivo: 'Escolha o curso do aluno.' };
        if (!(dados.ra ?? '').trim()) return { ok: false, motivo: 'Informe o número de matrícula (RA).' };
    }
    return { ok: true };
}

/**
 * Correção de nome pela secretaria (HU03): pelo menos 3 letras.
 * Usada sozinha quando o usuário editado é da secretaria (o papel dela não muda pela tela).
 * @param {string} nome
 * @returns {{ ok: boolean, motivo?: string }}
 */
export function validarNome(nome) {
    if ((nome ?? '').trim().length < 3) return { ok: false, motivo: 'Informe o nome completo.' };
    return { ok: true };
}
