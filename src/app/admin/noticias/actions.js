'use server';

import { auth } from '@clerk/nextjs/server';
import axios from 'axios';
import { revalidatePath } from 'next/cache';
import { API_URL } from '../../lib/api.js';
import { requireAdmin } from '../../lib/auth.js';

async function chamarApi(caminho, metodo = 'GET', dados) {
    await requireAdmin();
    const { getToken } = await auth();
    const token = await getToken();

    if (!token) {
        throw new Error('Não foi possível obter a sessão de autenticação.');
    }

    const apiKey = process.env.API_KEY?.trim();
    if (!apiKey) {
        throw new Error(
            'API_KEY não configurada. Defina essa variável no ambiente do servidor.',
        );
    }

    try {
        const resposta = await axios({
            url: `${API_URL}${caminho}`,
            method: metodo,
            data: dados,
            headers: {
                Authorization: `Bearer ${token}`,
                'x-api-key': apiKey,
                'Content-Type': 'application/json',
            },
        });
        return resposta.data;
    } catch (erro) {
        if (axios.isAxiosError(erro)) {
            const detalhe = erro.response?.data?.message
                || erro.response?.data?.error
                || erro.message;
            throw new Error(`Falha na API (${erro.response?.status || 'sem resposta'}): ${detalhe}`);
        }
        throw erro;
    }
}

function validarNoticia(dados) {
    if (!dados?.titulo?.trim() || !dados.resumo?.trim() || !dados.data) {
        throw new Error('Título, resumo e data de publicação são obrigatórios.');
    }
}

export async function listarNoticiasAdmin() {
    return chamarApi('/noticias');
}

export async function listarCategoriasNoticiasAdmin() {
    const resposta = await listarNoticiasAdmin();
    const noticias = Array.isArray(resposta) ? resposta : resposta?.noticias;
    if (!Array.isArray(noticias)) {
        throw new Error('A API retornou uma lista de notícias em formato inválido.');
    }

    return [...new Set(
        noticias
            .map((noticia) => typeof noticia?.categoria === 'string' ? noticia.categoria.trim() : '')
            .filter(Boolean),
    )].sort((a, b) => a.localeCompare(b, 'pt-BR'));
}

export async function buscarNoticiaAdmin(id) {
    if (!id) throw new Error('Identificador da notícia inválido.');
    return chamarApi(`/noticias/${encodeURIComponent(id)}`);
}

export async function criarNoticia(dados) {
    validarNoticia(dados);
    const noticia = await chamarApi('/noticias', 'POST', dados);
    revalidatePath('/admin');
    revalidatePath('/admin/noticias');
    revalidatePath('/noticias');
    revalidatePath('/noticias/[id]', 'page');
    revalidatePath('/');
    return noticia;
}

export async function editarNoticia(id, dados) {
    if (!id) throw new Error('Identificador da notícia inválido.');
    validarNoticia(dados);
    const noticia = await chamarApi(`/noticias/${encodeURIComponent(id)}`, 'PUT', dados);
    revalidatePath('/admin');
    revalidatePath('/admin/noticias');
    revalidatePath(`/admin/noticias/${id}`);
    revalidatePath('/noticias');
    revalidatePath('/noticias/[id]', 'page');
    revalidatePath('/');
    return noticia;
}

export async function excluirNoticia(id) {
    if (!id) throw new Error('Identificador da notícia inválido.');
    await chamarApi(`/noticias/${encodeURIComponent(id)}`, 'DELETE');
    revalidatePath('/admin');
    revalidatePath('/admin/noticias');
    revalidatePath('/noticias');
    revalidatePath('/noticias/[id]', 'page');
    revalidatePath('/');
}
