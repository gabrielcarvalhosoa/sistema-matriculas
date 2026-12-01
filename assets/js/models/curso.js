/**
 * Pacote models: regras da classe Curso do diagrama de classes.
 * Funções puras: recebem dados (linhas do banco, em snake_case) e devolvem uma
 * resposta. Não acessam o banco nem a tela.
 * Resultado das validações: { ok: boolean, motivo?: string }.
 */

/**
 * Valida os dados de um curso (HU04): nome preenchido e créditos inteiro positivo.
 * @param {{ nome: string, creditos: number|string }} dados
 * @returns {{ ok: boolean, motivo?: string }}
 */
export function validarCurso(dados) {
    if (!(dados.nome ?? '').trim()) return { ok: false, motivo: 'Informe o nome do curso.' };
    const creditos = Number(dados.creditos);
    if (!Number.isInteger(creditos) || creditos <= 0) {
        return { ok: false, motivo: 'Os créditos devem ser um número inteiro maior que zero.' };
    }
    return { ok: true };
}
