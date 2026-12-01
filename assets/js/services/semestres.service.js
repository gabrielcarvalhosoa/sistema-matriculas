/**
 * Pacote services: acesso à tabela "semestres" do Supabase.
 * Representa Semestre e os métodos Secretaria.abrirPeriodo() e encerrarPeriodo().
 * Cada função devolve os dados ou lança um Error com a mensagem do banco.
 */
import { supabase } from '../api/supabase.js';
import { naoImplementado } from '../utils/erros.js';

/**
 * Semestres, do mais recente para o mais antigo.
 * Chamada prevista: from('semestres').select().order('identificador', { ascending: false })
 */
export async function listar() {
    throw naoImplementado('semestres.listar', 'Fase 5');
}

/**
 * O semestre com matrículas abertas, ou null (I03).
 * Chamada prevista: from('semestres').select().eq('status', 'matriculas_abertas').maybeSingle()
 */
export async function obterComMatriculasAbertas() {
    throw naoImplementado('semestres.obterComMatriculasAbertas', 'Fase 6');
}

/**
 * Cria um semestre em planejamento (HU06).
 * Chamada prevista: from('semestres').insert(...)
 */
export async function criar({ identificador, inicioMatriculas, fimMatriculas }) {
    throw naoImplementado('semestres.criar', 'Fase 5');
}

/**
 * Edita identificador e datas de um semestre em planejamento.
 * Chamada prevista: from('semestres').update(dados).eq('id', id)
 */
export async function atualizar(id, dados) {
    throw naoImplementado('semestres.atualizar', 'Fase 5');
}

/**
 * Exclui um semestre em planejamento.
 * Chamada prevista: from('semestres').delete().eq('id', id)
 */
export async function excluir(id) {
    throw naoImplementado('semestres.excluir', 'Fase 5');
}

/**
 * Semestre.abrir() — HU07. O banco confere se há ofertas.
 * Chamada prevista: from('semestres').update({ status: 'matriculas_abertas' }).eq('id', id)
 */
export async function abrirPeriodo(id) {
    throw naoImplementado('semestres.abrirPeriodo', 'Fase 5');
}

/**
 * Semestre.encerrar() — HU08, RN04. Função transacional do banco; devolve o resultado por oferta.
 * Chamada prevista: supabase.rpc('encerrar_periodo', { p_semestre_id: id })
 */
export async function encerrarPeriodo(id) {
    throw naoImplementado('semestres.encerrarPeriodo', 'Fase 7');
}
