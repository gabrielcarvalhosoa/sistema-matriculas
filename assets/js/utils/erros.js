/**
 * Pacote utils: tratamento de erros.
 */

/**
 * Erro padrão dos stubs da etapa de Projeto Estrutural.
 * @param {string} funcao - nome no formato "modulo.funcao"
 * @param {string} fase - fase do plano em que a função será implementada
 * @returns {Error}
 */
export function naoImplementado(funcao, fase) {
    return new Error(`${funcao}: ainda não implementado (previsto para a ${fase}).`);
}

/**
 * Extrai uma mensagem legível de um erro do Supabase ou do JavaScript.
 * As mensagens das regras de negócio vêm prontas do banco (triggers em schema.sql).
 * @param {unknown} erro
 * @returns {string}
 */
export function mensagemDeErro(erro) {
    if (!erro) return 'Erro desconhecido.';
    if (typeof erro === 'string') return erro;
    if (erro.code && TRADUCOES[erro.code]) return TRADUCOES[erro.code];
    const mensagem = erro.message || '';
    // Erros do PostgreSQL vindos da API (PostgREST) trazem o código SQLSTATE.
    if (erro.code === '23505' || erro.code === '23503' || erro.code === '23514') {
        const regra = Object.keys(RESTRICOES).find((nome) => mensagem.includes(nome));
        if (regra) return RESTRICOES[regra];
        if (erro.code === '23505') return 'Já existe um registro com esses dados.';
        if (erro.code === '23503') return 'Não é possível excluir: há outros registros ligados a este.';
        return 'Dados inválidos.';
    }
    if (erro.code === '42501') return 'Você não tem permissão para esta ação.';
    for (const [trecho, traducao] of TRECHOS) {
        if (mensagem.includes(trecho)) return traducao;
    }
    return mensagem || 'Erro desconhecido.';
}

// Códigos de erro do Supabase Auth (supabase-js v2) traduzidos para o usuário.
const TRADUCOES = {
    invalid_credentials: 'E-mail ou senha incorretos.',
    user_already_exists: 'Já existe uma conta com este e-mail.',
    email_exists: 'Já existe uma conta com este e-mail.',
    weak_password: 'Senha fraca: use pelo menos 6 caracteres.',
    email_address_invalid: 'E-mail inválido.',
    email_not_confirmed: 'Confirme seu e-mail antes de entrar.',
    over_email_send_rate_limit: 'Muitos cadastros em pouco tempo. Aguarde alguns minutos e tente de novo.',
    over_request_rate_limit: 'Muitas tentativas em pouco tempo. Aguarde alguns minutos e tente de novo.',
    signup_disabled: 'O cadastro de novas contas está desativado.',
};

// Restrições do schema.sql (unique, foreign key e check) pelo nome.
const RESTRICOES = {
    cursos_nome_key: 'Já existe um curso com este nome.',
    disciplinas_codigo_key: 'Já existe uma disciplina com este código.',
    semestres_identificador_key: 'Já existe um semestre com este identificador.',
    perfis_ra_key: 'Este RA já pertence a outro aluno.',
    uma_oferta_por_disciplina: 'Esta disciplina já está no currículo do semestre.',
    um_semestre_aberto: 'Já existe outro semestre com matrículas abertas. Encerre-o antes.',
    uma_matricula_ativa_por_oferta: 'O aluno já está matriculado nesta disciplina.',
    disciplinas_curso_id_fkey: 'Não é possível excluir o curso: ele tem disciplinas cadastradas.',
    perfis_curso_id_fkey: 'Não é possível excluir o curso: há alunos vinculados a ele.',
    ofertas_disciplina_id_fkey: 'Não é possível excluir a disciplina: ela já foi oferecida em algum semestre.',
    ofertas_professor_id_fkey: 'Não é possível excluir: o professor leciona ofertas.',
    aluno_aprovado_tem_curso_e_ra: 'Aluno aprovado precisa de curso e RA.',
    aprovado_tem_papel: 'Usuário aprovado precisa de um papel.',
    periodo_valido: 'O fim das matrículas não pode ser antes do início.',
    cursos_creditos_check: 'Os créditos devem ser maiores que zero.',
};

// Mensagens em inglês (quando o erro não traz código) e falhas de rede.
const TRECHOS = [
    ['Invalid login credentials', TRADUCOES.invalid_credentials],
    ['User already registered', TRADUCOES.user_already_exists],
    ['Email not confirmed', TRADUCOES.email_not_confirmed],
    ['Failed to fetch', 'Sem conexão com o servidor. Verifique sua internet.'],
    ['NetworkError', 'Sem conexão com o servidor. Verifique sua internet.'],
    ['row-level security', 'Você não tem permissão para esta ação.'],
];
