import Link from 'next/link';
import { requireAdmin } from '../../../../lib/auth.js';
import styles from '../../admin.module.css';
import { buscarSimuladoAdmin, listarQuestoesAdmin } from '../actions.js';
import QuestoesManager from '../QuestoesManager.jsx';

export const metadata = {
    title: 'Questões do simulado',
};

function validarQuestoes(questoes, simuladoId) {
    if (questoes.some((questao) => (
        !questao
        || !Number.isInteger(questao.id)
        || questao.simuladoId !== simuladoId
        || typeof questao.enunciado !== 'string'
        || !questao.enunciado.trim()
        || !Array.isArray(questao.alternativas)
        || questao.alternativas.length < 2
        || questao.alternativas.some((alternativa) => typeof alternativa !== 'string' || !alternativa.trim())
        || !Number.isInteger(questao.respostaCorreta)
        || questao.respostaCorreta < 0
        || questao.respostaCorreta >= questao.alternativas.length
        || !Number.isInteger(questao.ordem)
    ))) {
        throw new Error('A API retornou uma questão do simulado com dados inválidos.');
    }
}

export default async function AdminEditarSimuladoPage({ params }) {
    await requireAdmin();
    const { id } = await params;
    const simuladoId = Number(id);
    let simulado = null;
    let questoes = [];
    let erroSimulado = '';
    let erroQuestoes = '';

    if (!Number.isInteger(simuladoId) || simuladoId <= 0) {
        erroSimulado = 'Identificador do simulado inválido.';
    } else {
        try {
            const resposta = await buscarSimuladoAdmin(simuladoId);
            simulado = resposta?.simulado ?? resposta?.data ?? resposta;
            if (
                !simulado
                || simulado.id !== simuladoId
                || typeof simulado.titulo !== 'string'
                || typeof simulado.publicado !== 'boolean'
            ) {
                throw new Error('O simulado solicitado não foi encontrado ou possui dados inválidos.');
            }
        } catch (falha) {
            erroSimulado = falha instanceof Error ? falha.message : 'Não foi possível carregar o simulado.';
        }

        if (simulado) {
            try {
                const respostaQuestoes = await listarQuestoesAdmin(simuladoId);
                questoes = respostaQuestoes?.questoes;
                if (!Array.isArray(questoes)) {
                    throw new Error('A API retornou uma lista de questões em formato inválido.');
                }
                validarQuestoes(questoes, simuladoId);
            } catch (falha) {
                erroQuestoes = falha instanceof Error
                    ? falha.message
                    : 'Não foi possível carregar as questões.';
            }
        }
    }

    return (
        <>
            <div className={styles.pageHeading}>
                <div>
                    <h1>{simulado ? `Questões: ${simulado.titulo}` : 'Questões do simulado'}</h1>
                    <p>Adicione, edite ou remova questões, alternativas e respostas corretas.</p>
                </div>
                <Link href="/admin/simulados" className={styles.secondaryButton}>Voltar</Link>
            </div>
            {erroSimulado
                ? <div className={styles.errorState} role="alert">Erro ao carregar simulado: {erroSimulado}</div>
                : erroQuestoes
                    ? <div className={styles.errorState} role="alert">Erro ao carregar questões: {erroQuestoes}</div>
                    : <QuestoesManager simuladoId={simuladoId} questoes={questoes} />}
        </>
    );
}
