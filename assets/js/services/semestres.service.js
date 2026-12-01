/**
 * Pacote services: acesso à tabela "semestres" do Supabase.
 * Representa Semestre e os métodos Secretaria.abrirPeriodo() e encerrarPeriodo().
 * Cada função devolve os dados ou lança um Error com a mensagem do banco.
 */
import { supabase } from '../api/supabase.js';
import { naoImplementado } from '../utils/erros.js';

/**
 * Semestres, do mais recente para o mais antigo.
 */
export async function listar() {
    const { data, error } = await supabase
        .from('semestres').select('*').order('identificador', { ascending: false });
    if (error) throw error;
    return data;
}

/**
 * O semestre com matrículas abertas, ou null (I03).
 */
export async function obterComMatriculasAbertas() {
    const { data, error } = await supabase
        .from('semestres').select('*').eq('status', 'matriculas_abertas').maybeSingle();
    if (error) throw error;
    return data;
}

/**
 * Cria um semestre em planejamento (HU06).
 */
export async function criar({ identificador, inicioMatriculas, fimMatriculas }) {
    const { data, error } = await supabase
        .from('semestres')
        .insert({ identificador: identificador.trim(), inicio_matriculas: inicioMatriculas, fim_matriculas: fimMatriculas })
        .select().single();
    if (error) throw error;
    return data;
}

/**
 * Edita identificador e datas de um semestre (o banco recusa se estiver encerrado).
 * @param {number|string} id
 * @param {{ identificador: string, inicioMatriculas: string, fimMatriculas: string }} dados
 */
export async function atualizar(id, dados) {
    const { error } = await supabase
        .from('semestres')
        .update({ identificador: dados.identificador.trim(), inicio_matriculas: dados.inicioMatriculas, fim_matriculas: dados.fimMatriculas })
        .eq('id', Number(id));
    if (error) throw error;
}

/**
 * Exclui um semestre em planejamento.
 */
export async function excluir(id) {
    const { error } = await supabase.from('semestres').delete().eq('id', Number(id));
    if (error) throw error;
}

/**
 * Semestre.abrir() — HU07. O banco confere se há ofertas.
 */
export async function abrirPeriodo(id) {
    const { error } = await supabase
        .from('semestres').update({ status: 'matriculas_abertas' }).eq('id', Number(id));
    if (error) throw error;
}

/**
 * Semestre.encerrar() — HU08, RN04. Função transacional do banco; devolve o resultado por oferta.
 * Chamada prevista: supabase.rpc('encerrar_periodo', { p_semestre_id: id })
 */
export async function encerrarPeriodo(id) {
    throw naoImplementado('semestres.encerrarPeriodo', 'Fase 7');
}
