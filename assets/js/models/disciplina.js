/**
 * Pacote models: regras da classe Disciplina do diagrama de classes.
 * Funções puras: recebem dados (linhas do banco, em snake_case) e devolvem uma
 * resposta. Não acessam o banco nem a tela.
 * Resultado das validações: { ok: boolean, motivo?: string }.
 */
import { TIPO_DISCIPLINA } from './enums.js';

/**
 * Valida os dados de uma disciplina (HU05): código, nome, tipo e curso.
 * A unicidade do código é garantida pelo banco.
 * @param {{ codigo: string, nome: string, tipo: string, curso_id: number|string }} dados
 * @returns {{ ok: boolean, motivo?: string }}
 */
export function validarDisciplina(dados) {
    if (!(dados.codigo ?? '').trim()) return { ok: false, motivo: 'Informe o código da disciplina.' };
    if (!(dados.nome ?? '').trim()) return { ok: false, motivo: 'Informe o nome da disciplina.' };
    if (!Object.values(TIPO_DISCIPLINA).includes(dados.tipo)) {
        return { ok: false, motivo: 'Escolha se a disciplina é obrigatória ou optativa.' };
    }
    if (!dados.curso_id) return { ok: false, motivo: 'Escolha o curso da disciplina.' };
    return { ok: true };
}
