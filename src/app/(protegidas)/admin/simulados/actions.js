'use server';

import { revalidatePath } from 'next/cache';
import { chamarApiAdmin } from '../adminApi.js';

function validarId(id, nome) {
    const valor = Number(id);
    if (!Number.isInteger(valor) || valor <= 0) {
        throw new Error(`Identificador de ${nome} inválido.`);
    }
    return valor;
}

function validarQuestao(dados) {
    validarId(dados?.simuladoId, 'simulado');
    if (!dados || typeof dados.enunciado !== 'string' || !dados.enunciado.trim()) {
        throw new Error('Informe o enunciado da questão.');
    }
    if (
        !Array.isArray(dados.alternativas)
        || dados.alternativas.length < 2
        || dados.alternativas.some((alternativa) => typeof alternativa !== 'string' || !alternativa.trim())
    ) {
        throw new Error('Informe pelo menos duas alternativas, sem deixar campos vazios.');
    }
    if (
        !Number.isInteger(dados.respostaCorreta)
        || dados.respostaCorreta < 0
        || dados.respostaCorreta >= dados.alternativas.length
    ) {
        throw new Error('Marque uma alternativa correta.');
    }
    if (!Number.isInteger(dados.ordem) || dados.ordem < 0) {
        throw new Error('A ordem da questão precisa ser um número igual ou maior que zero.');
    }
}

function revalidarSimulado(id) {
    revalidatePath('/admin/simulados');
    if (id) revalidatePath(`/admin/simulados/${id}`);
    revalidatePath('/simulado');
    revalidatePath('/simulado/questoes');
}

export async function listarSimuladosAdmin() {
    const resposta = await chamarApiAdmin('/simulados');
    const simulados = Array.isArray(resposta)
        ? resposta
        : resposta?.simulados ?? resposta?.dados ?? resposta?.data;
    if (!Array.isArray(simulados)) {
        throw new Error('A API retornou uma lista de simulados em formato inválido.');
    }
    if (simulados.length > 0) return simulados;

    const respostaQuestoes = await chamarApiAdmin('/questoes-simulados');
    const questoes = respostaQuestoes?.questoes;
    if (!Array.isArray(questoes)) {
        throw new Error('A API retornou uma lista de questões em formato inválido.');
    }
    if (questoes.some((questao) => (
        !questao
        || !Number.isInteger(questao.simuladoId)
        || questao.simuladoId <= 0
    ))) {
        throw new Error('A API retornou uma questão sem identificação de simulado válida.');
    }

    const ids = [...new Set(questoes.map((questao) => questao.simuladoId))];
    return Promise.all(ids.map(async (id) => {
        const dados = await chamarApiAdmin(`/simulados/${id}`);
        const simulado = dados?.simulado ?? dados?.data ?? dados;
        if (
            !simulado
            || simulado.id !== id
            || typeof simulado.titulo !== 'string'
            || typeof simulado.publicado !== 'boolean'
        ) {
            throw new Error('A API retornou um simulado com dados inválidos.');
        }
        return simulado;
    }));
}

export async function buscarSimuladoAdmin(id) {
    const simuladoId = validarId(id, 'simulado');
    return chamarApiAdmin(`/simulados/${simuladoId}`);
}

export async function listarQuestoesAdmin(simuladoId) {
    const caminho = simuladoId === undefined
        ? '/questoes-simulados'
        : `/questoes-simulados?simuladoId=${validarId(simuladoId, 'simulado')}`;
    return chamarApiAdmin(caminho);
}

export async function criarQuestao(dados) {
    validarQuestao(dados);
    const resposta = await chamarApiAdmin('/questoes-simulados', 'POST', dados);
    revalidarSimulado(dados.simuladoId);
    return resposta;
}

export async function editarQuestao(id, dados) {
    const questaoId = validarId(id, 'questão');
    validarQuestao(dados);
    const resposta = await chamarApiAdmin(`/questoes-simulados/${questaoId}`, 'PUT', dados);
    revalidarSimulado(dados.simuladoId);
    return resposta;
}

export async function excluirQuestao(id, simuladoId) {
    const questaoId = validarId(id, 'questão');
    const idSimulado = validarId(simuladoId, 'simulado');
    await chamarApiAdmin(`/questoes-simulados/${questaoId}`, 'DELETE');
    revalidarSimulado(idSimulado);
}
