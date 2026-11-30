import 'server-only';

import { API_URL } from './api.js';

export async function isSeedAdministrator(user) {
    const primaryEmailAddress = user?.primaryEmailAddress;
    const email = primaryEmailAddress?.emailAddress?.trim();

    if (!email || primaryEmailAddress.verification?.status !== 'verified') {
        return false;
    }

    const apiKey = process.env.API_KEY?.trim();
    if (!apiKey) {
        throw new Error('API_KEY não configurada. Defina essa variável no ambiente do servidor.');
    }

    const resposta = await fetch(
        `${API_URL}/administradores/email/${encodeURIComponent(email)}`,
        {
            cache: 'no-store',
            headers: { 'x-api-key': apiKey },
        },
    );

    if (resposta.status === 404) return false;
    if (!resposta.ok) {
        throw new Error(`Falha ao verificar administrador no backend (${resposta.status}).`);
    }

    let resultado;
    try {
        resultado = await resposta.json();
    } catch {
        throw new Error('O backend retornou dados inválidos ao verificar administrador.');
    }

    const administrador = resultado?.data;
    if (
        !administrador
        || typeof administrador.email !== 'string'
        || typeof administrador.ativo !== 'boolean'
    ) {
        throw new Error('O backend retornou dados inválidos ao verificar administrador.');
    }

    return administrador.ativo
        && administrador.email.trim().toLocaleLowerCase('pt-BR') === email.toLocaleLowerCase('pt-BR');
}
