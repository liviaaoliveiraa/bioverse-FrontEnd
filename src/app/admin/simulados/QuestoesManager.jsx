'use client';

import { useState, useTransition } from 'react';
import { Check, Pencil, Plus, Trash2 } from 'lucide-react';
import { toast } from 'react-hot-toast';
import { useRouter } from 'next/navigation';
import { excluirQuestao } from './actions.js';
import QuestaoForm from './QuestaoForm.jsx';
import styles from '../admin.module.css';

function letraAlternativa(indice) {
    return String.fromCharCode(65 + indice);
}

function alternativasComChaves(questao) {
    const ocorrencias = new Map();
    return questao.alternativas.map((texto, indice) => {
        const ocorrencia = ocorrencias.get(texto) ?? 0;
        ocorrencias.set(texto, ocorrencia + 1);
        return {
            id: `${questao.id}-${texto}-${ocorrencia}`,
            indice,
            texto,
        };
    });
}

export default function QuestoesManager({ simuladoId, questoes }) {
    const router = useRouter();
    const [criando, setCriando] = useState(false);
    const [editandoId, setEditandoId] = useState(null);
    const [excluindo, iniciarTransicao] = useTransition();
    const questaoEditada = questoes.find((questao) => questao.id === editandoId);
    const proximaOrdem = questoes.reduce((maior, questao) => Math.max(maior, questao.ordem), 0) + 1;

    function excluir(questao) {
        if (!window.confirm('Excluir esta questão? Essa ação não pode ser desfeita.')) return;

        iniciarTransicao(async () => {
            try {
                await excluirQuestao(questao.id, simuladoId);
                toast.success('Questão excluída.');
                router.refresh();
            } catch (erro) {
                toast.error(erro instanceof Error ? erro.message : 'Não foi possível excluir a questão.');
            }
        });
    }

    function concluirEdicao() {
        setCriando(false);
        setEditandoId(null);
        router.refresh();
    }

    return (
        <section className={`${styles.panel} ${styles.questoesPanel}`}>
            <div className={styles.panelHeading}>
                <div>
                    <h2>Questões</h2>
                    <span className={styles.mutedText}>{questoes.length} cadastrada(s)</span>
                </div>
                {!criando && !questaoEditada && (
                    <button
                        className={styles.primaryButton}
                        type="button"
                        onClick={() => setCriando(true)}
                    >
                        <Plus size={17} aria-hidden="true" /> Adicionar questão
                    </button>
                )}
            </div>

            {(criando || questaoEditada) && (
                <div className={styles.questaoFormWrap}>
                    <h3>{questaoEditada ? 'Editar questão' : 'Nova questão'}</h3>
                    <QuestaoForm
                        key={questaoEditada?.id ?? 'nova'}
                        simuladoId={simuladoId}
                        questao={questaoEditada}
                        proximaOrdem={proximaOrdem}
                        onCancel={() => {
                            setCriando(false);
                            setEditandoId(null);
                        }}
                        onSaved={concluirEdicao}
                    />
                </div>
            )}

            <div className={styles.questaoList}>
                {questoes.map((questao) => (
                    <article className={styles.questaoCard} key={questao.id}>
                        <div className={styles.questaoSummary}>
                            <span className={styles.mutedText}>Questão {questao.ordem}</span>
                            <h3>{questao.enunciado}</h3>
                            <ul>
                                {alternativasComChaves(questao).map(({ id, indice, texto }) => (
                                    <li key={id}>
                                        {letraAlternativa(indice)}. {texto}
                                        {indice === questao.respostaCorreta && (
                                            <span className={styles.correctAnswer}>
                                                <Check size={14} aria-hidden="true" /> Correta
                                            </span>
                                        )}
                                    </li>
                                ))}
                            </ul>
                        </div>
                        <div className={styles.actions}>
                            <button
                                className={styles.iconAction}
                                type="button"
                                disabled={excluindo || criando || Boolean(questaoEditada)}
                                onClick={() => setEditandoId(questao.id)}
                                aria-label={`Editar questão ${questao.ordem}`}
                                title="Editar questão"
                            >
                                <Pencil size={16} aria-hidden="true" />
                            </button>
                            <button
                                className={styles.iconAction}
                                type="button"
                                disabled={excluindo}
                                onClick={() => excluir(questao)}
                                aria-label={`Excluir questão ${questao.ordem}`}
                                title="Excluir questão"
                            >
                                <Trash2 size={16} aria-hidden="true" />
                            </button>
                        </div>
                    </article>
                ))}
                {questoes.length === 0 && !criando && (
                    <p className={styles.emptyState}>Este simulado ainda não tem questões.</p>
                )}
            </div>
        </section>
    );
}
