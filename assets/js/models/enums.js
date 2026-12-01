/**
 * Pacote models: enumerações do diagrama de classes.
 * Os valores são exatamente os guardados no banco (check constraints em schema.sql).
 */

export const PAPEL = Object.freeze({
    ALUNO: 'aluno',
    PROFESSOR: 'professor',
    SECRETARIA: 'secretaria',
});

export const STATUS_CADASTRO = Object.freeze({
    PENDENTE: 'pendente',
    APROVADO: 'aprovado',
    RECUSADO: 'recusado',
});

export const TIPO_DISCIPLINA = Object.freeze({
    OBRIGATORIA: 'obrigatoria',
    OPTATIVA: 'optativa',
});

export const STATUS_SEMESTRE = Object.freeze({
    PLANEJAMENTO: 'planejamento',
    MATRICULAS_ABERTAS: 'matriculas_abertas',
    ENCERRADO: 'encerrado',
});

export const STATUS_OFERTA = Object.freeze({
    ABERTA: 'aberta',
    LOTADA: 'lotada',
    ATIVA: 'ativa',
    CANCELADA: 'cancelada',
});

export const STATUS_MATRICULA = Object.freeze({
    ATIVA: 'ativa',
    CANCELADA: 'cancelada',
    EFETIVADA: 'efetivada',
    NAO_EFETIVADA: 'nao_efetivada',
});

/** RN01: limite de matrículas ativas por tipo de disciplina, por semestre. */
export const LIMITE_POR_TIPO = Object.freeze({
    [TIPO_DISCIPLINA.OBRIGATORIA]: 4,
    [TIPO_DISCIPLINA.OPTATIVA]: 2,
});
