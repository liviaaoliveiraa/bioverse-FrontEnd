export const API_URL = (
    process.env.API_URL ?? 'https://bioverse-back.onrender.com/api'
).replace(/\/$/, '');

function criarHeadersApi(headers) {
    const apiKey = process.env.API_KEY?.trim();
    if (!apiKey) {
        throw new Error(
            'Erro. API_KEY não configurada. Defina essa variável no ambiente do servidor.',
        );
    }

    const headersApi = new Headers(headers);
    headersApi.set('x-api-key', apiKey);
    return headersApi;
}

export async function chamarApi(caminho, opcoes = {}) {
    const resposta = await fetch(`${API_URL}${caminho}`, {
        ...opcoes,
        headers: criarHeadersApi(opcoes.headers),
    });
    if (!resposta.ok) {
        throw new Error(`Falha na API (${resposta.status})`);
    }
    return resposta.json();
}

export function extrairLista(dados) {
    if (Array.isArray(dados)) return dados;
    if (Array.isArray(dados?.noticias)) return dados.noticias;
    return [];
}

export function extrairNoticia(dados) {
    return dados?.noticia ?? dados ?? null;
}

export function formatarData(data) {
    const valor = new Date(data);
    if (Number.isNaN(valor.getTime())) return '';
    return new Intl.DateTimeFormat('pt-BR', {
        day: '2-digit',
        month: '2-digit',
        year: 'numeric',
        timeZone: 'UTC',
    }).format(valor);
}

export async function buscarNoticiasPublicas() {
    const res = await fetch(`${API_URL}/noticias`, {
        cache: 'no-store',
        headers: criarHeadersApi(),
    });
    if (!res.ok) throw new Error(`Falha ao carregar notícias (${res.status})`);
    return extrairLista(await res.json());
}

export async function buscarNoticiaPublica(id) {
    const res = await fetch(`${API_URL}/noticias/${encodeURIComponent(id)}`, {
        cache: 'no-store',
        headers: criarHeadersApi(),
    });
    if (res.status === 404) return null;
    if (!res.ok) throw new Error(`Falha ao carregar a notícia (${res.status})`);
    return extrairNoticia(await res.json());
}
