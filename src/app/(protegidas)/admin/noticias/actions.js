'use server';

import { revalidatePath } from 'next/cache';
import { chamarApiAdmin } from '../adminApi.js';

function validarNoticia(dados) {
    if (!dados?.titulo?.trim() || !dados.resumo?.trim() || !dados.data) {
        throw new Error('Título, resumo e data de publicação são obrigatórios.');
    }
}

export async function listarNoticiasAdmin() {
    return chamarApiAdmin('/noticias');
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
    return chamarApiAdmin(`/noticias/${encodeURIComponent(id)}`);
}

export async function criarNoticia(dados) {
    validarNoticia(dados);
    const noticia = await chamarApiAdmin('/noticias', 'POST', dados);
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
    const noticia = await chamarApiAdmin(`/noticias/${encodeURIComponent(id)}`, 'PUT', dados);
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
    await chamarApiAdmin(`/noticias/${encodeURIComponent(id)}`, 'DELETE');
    revalidatePath('/admin');
    revalidatePath('/admin/noticias');
    revalidatePath('/noticias');
    revalidatePath('/noticias/[id]', 'page');
    revalidatePath('/');
}
