/**
 * Pacote utils: textos de exibição para os valores guardados no banco.
 */

const ROTULOS = {
    aluno: 'Aluno',
    professor: 'Professor',
    secretaria: 'Secretaria',
    pendente: 'Pendente',
    aprovado: 'Aprovado',
    recusado: 'Recusado',
    obrigatoria: 'Obrigatória',
    optativa: 'Optativa',
    planejamento: 'Planejamento',
    matriculas_abertas: 'Matrículas abertas',
    encerrado: 'Encerrado',
    aberta: 'Aberta',
    lotada: 'Lotada',
    ativa: 'Ativa',
    cancelada: 'Cancelada',
    efetivada: 'Efetivada',
    nao_efetivada: 'Não efetivada',
};

/**
 * Rótulo em português para um valor do banco.
 * @param {string} valor
 * @returns {string}
 */
export function rotulo(valor) {
    return ROTULOS[valor] ?? valor ?? '';
}

const CORES = {
    aprovado: 'success', ativa: 'success', efetivada: 'success', matriculas_abertas: 'success',
    pendente: 'warning', lotada: 'warning', planejamento: 'secondary',
    recusado: 'danger', cancelada: 'danger', nao_efetivada: 'danger',
    aberta: 'primary', encerrado: 'dark', obrigatoria: 'primary', optativa: 'optativa',
};

/**
 * HTML de um badge do Bootstrap para um status.
 * @param {string} valor
 * @returns {string}
 */
export function badge(valor) {
    return `<span class="badge text-bg-${CORES[valor] ?? 'secondary'}">${rotulo(valor)}</span>`;
}
