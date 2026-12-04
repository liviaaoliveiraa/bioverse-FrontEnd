'use client';

import { useRef, useState, useTransition } from 'react';
import { Plus, Trash2 } from 'lucide-react';
import { toast } from 'react-hot-toast';
import { criarQuestao, editarQuestao } from './actions.js';
import styles from '../admin.module.css';

function alternativasIniciais(questao) {
    if (Array.isArray(questao?.alternativas) && questao.alternativas.length >= 2) {
        return [...questao.alternativas];
    }
    return ['', '', '', ''];
}

function letraAlternativa(indice) {
    return String.fromCharCode(65 + indice);
}

export default function QuestaoForm({
    simuladoId,
    questao,
    proximaOrdem,
    onCancel,
    onSaved,
}) {
    const alternativasIniciaisDaQuestao = alternativasIniciais(questao);
    const [valores, setValores] = useState({
        enunciado: questao?.enunciado ?? '',
        alternativas: alternativasIniciaisDaQuestao,
        respostaCorreta: questao?.respostaCorreta ?? 0,
        explicacao: questao?.explicacao ?? '',
        ordem: questao?.ordem ?? proximaOrdem,
    });
    const [idsAlternativas, setIdsAlternativas] = useState(
        () => alternativasIniciaisDaQuestao.map((_, indice) => `alternativa-${indice}`),
    );
    const proximoIdAlternativa = useRef(alternativasIniciaisDaQuestao.length);
    const [erro, setErro] = useState('');
    const [salvando, iniciarTransicao] = useTransition();

    function atualizar(evento) {
        const { name, value } = evento.target;
        setValores((atuais) => ({ ...atuais, [name]: value }));
    }

    function atualizarAlternativa(indice, texto) {
        setValores((atuais) => ({
            ...atuais,
            alternativas: atuais.alternativas.map((alternativa, i) => i === indice ? texto : alternativa),
        }));
    }

    function removerAlternativa(indice) {
        setValores((atuais) => ({
            ...atuais,
            alternativas: atuais.alternativas.filter((_, i) => i !== indice),
            respostaCorreta: atuais.respostaCorreta === indice
                ? Math.max(0, indice - 1)
                : atuais.respostaCorreta > indice
                    ? atuais.respostaCorreta - 1
                    : atuais.respostaCorreta,
        }));
        setIdsAlternativas((atuais) => atuais.filter((_, i) => i !== indice));
    }

    function adicionarAlternativa() {
        setValores((atuais) => ({
            ...atuais,
            alternativas: [...atuais.alternativas, ''],
        }));
        setIdsAlternativas((atuais) => [
            ...atuais,
            `alternativa-${proximoIdAlternativa.current++}`,
        ]);
    }

    function enviar(evento) {
        evento.preventDefault();
        setErro('');

        const alternativas = valores.alternativas.map((alternativa) => alternativa.trim());
        const ordem = Number(valores.ordem);
        if (!valores.enunciado.trim()) {
            setErro('Informe o enunciado da questão.');
            return;
        }
        if (alternativas.length < 2 || alternativas.some((alternativa) => !alternativa)) {
            setErro('Preencha pelo menos duas alternativas e não deixe campos vazios.');
            return;
        }
        if (!Number.isInteger(ordem) || ordem < 0) {
            setErro('A ordem da questão precisa ser um número igual ou maior que zero.');
            return;
        }

        const dados = {
            simuladoId,
            enunciado: valores.enunciado.trim(),
            imagem: questao?.imagem ?? null,
            alternativas,
            respostaCorreta: valores.respostaCorreta,
            explicacao: valores.explicacao.trim() || null,
            ordem,
        };

        iniciarTransicao(async () => {
            try {
                if (questao) {
                    await editarQuestao(questao.id, dados);
                    toast.success('Questão atualizada.');
                } else {
                    await criarQuestao(dados);
                    toast.success('Questão criada.');
                }
                onSaved();
            } catch (falha) {
                const mensagem = falha instanceof Error ? falha.message : 'Não foi possível salvar a questão.';
                setErro(mensagem);
                toast.error(mensagem);
            }
        });
    }

    return (
        <form className={styles.questaoForm} onSubmit={enviar}>
            {erro && <p className={styles.formError} role="alert">{erro}</p>}
            <div className={styles.formGrid}>
                <label className={`${styles.formField} ${styles.formWide}`}>
                    Enunciado *
                    <textarea
                        className={styles.formTextarea}
                        name="enunciado"
                        value={valores.enunciado}
                        onChange={atualizar}
                        required
                        rows={4}
                    />
                </label>
                <fieldset className={`${styles.alternativesField} ${styles.formWide}`}>
                    <legend>Alternativas — marque a correta *</legend>
                    <div className={styles.alternativesList}>
                        {valores.alternativas.map((alternativa, indice) => (
                            <div className={styles.alternativeRow} key={idsAlternativas[indice]}>
                                <label className={styles.correctOption}>
                                    <input
                                        type="radio"
                                        name="respostaCorreta"
                                        value={indice}
                                        checked={valores.respostaCorreta === indice}
                                        onChange={() => setValores((atuais) => ({ ...atuais, respostaCorreta: indice }))}
                                        aria-label={`Marcar alternativa ${letraAlternativa(indice)} como correta`}
                                    />
                                    <span>{letraAlternativa(indice)} correta</span>
                                </label>
                                <label className={styles.alternativeText}>
                                    <span>Alternativa {letraAlternativa(indice)}</span>
                                    <input
                                        className={styles.formInput}
                                        type="text"
                                        value={alternativa}
                                        onChange={(evento) => atualizarAlternativa(indice, evento.target.value)}
                                        required
                                        maxLength={500}
                                    />
                                </label>
                                <button
                                    className={styles.iconAction}
                                    type="button"
                                    disabled={valores.alternativas.length <= 2}
                                    onClick={() => removerAlternativa(indice)}
                                    aria-label={`Remover alternativa ${letraAlternativa(indice)}`}
                                    title="Remover alternativa"
                                >
                                    <Trash2 size={16} aria-hidden="true" />
                                </button>
                            </div>
                        ))}
                    </div>
                    <button
                        className={styles.secondaryButton}
                        type="button"
                        onClick={adicionarAlternativa}
                    >
                        <Plus size={16} aria-hidden="true" /> Adicionar alternativa
                    </button>
                </fieldset>
                <label className={`${styles.formField} ${styles.formWide}`}>
                    Explicação da resposta (opcional)
                    <textarea
                        className={styles.formTextarea}
                        name="explicacao"
                        value={valores.explicacao}
                        onChange={atualizar}
                        rows={3}
                    />
                </label>
                <label className={styles.formField}>
                    Ordem
                    <input
                        className={styles.formInput}
                        type="number"
                        name="ordem"
                        min="0"
                        step="1"
                        value={valores.ordem}
                        onChange={atualizar}
                    />
                </label>
            </div>
            <div className={styles.formActions}>
                <button className={styles.primaryButton} type="submit" disabled={salvando}>
                    {salvando ? 'Salvando...' : questao ? 'Salvar questão' : 'Criar questão'}
                </button>
                <button className={styles.secondaryButton} type="button" onClick={onCancel} disabled={salvando}>
                    Cancelar
                </button>
            </div>
        </form>
    );
}
