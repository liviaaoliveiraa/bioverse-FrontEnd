import 'server-only';

import { auth } from '@clerk/nextjs/server';
import axios from 'axios';
import { API_URL } from '../../lib/api.js';
import { requireAdmin } from '../../lib/auth.js';

export async function chamarApiAdmin(caminho, metodo = 'GET', dados) {
    await requireAdmin();
    const { getToken } = await auth();
    const token = await getToken();

    if (!token) {
        throw new Error('Não foi possível obter a sessão de autenticação.');
    }

    const apiKey = process.env.API_KEY?.trim();
    if (!apiKey) {
        throw new Error('API_KEY não configurada. Defina essa variável no ambiente do servidor.');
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
                || erro.response?.data?.erro
                || erro.response?.data?.detalhes
                || erro.message;
            throw new Error(`Falha na API (${erro.response?.status || 'sem resposta'}): ${detalhe}`);
        }
        throw erro;
    }
}
