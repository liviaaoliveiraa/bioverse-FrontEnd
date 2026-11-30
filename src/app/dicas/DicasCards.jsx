'use client';

import Image from 'next/image';
import { useCallback, useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import styles from './dicas.module.css';

function ImagemDica({ dica }) {
    const [erroImagem, setErroImagem] = useState(false);

    if (!dica.img || erroImagem) return null;

    return (
        <Image
            src={dica.img}
            alt={`Imagem relacionada a ${dica.titulo}`}
            width={640}
            height={360}
            className={styles.imagemDica}
            loading="lazy"
            unoptimized
            onError={() => setErroImagem(true)}
        />
    );
}

export default function DicasCards({ dicas, erroDicas }) {
    const [dicaAberta, setDicaAberta] = useState(null);
    const [popoutFechando, setPopoutFechando] = useState(false);
    const botaoFecharRef = useRef(null);
    const timerFechamentoRef = useRef(null);

    const fecharPopout = useCallback(() => {
        if (timerFechamentoRef.current !== null) return;
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
            setDicaAberta(null);
            return;
        }

        setPopoutFechando(true);
        timerFechamentoRef.current = window.setTimeout(() => {
            timerFechamentoRef.current = null;
            setDicaAberta(null);
            setPopoutFechando(false);
        }, 180);
    }, []);

    useEffect(() => {
        if (!dicaAberta) return undefined;

        const elementoAnterior = document.activeElement;
        const overflowAnterior = document.body.style.overflow;
        document.body.style.overflow = 'hidden';
        botaoFecharRef.current?.focus();

        const fecharComEscape = (event) => {
            if (event.key === 'Escape') fecharPopout();
        };
        window.addEventListener('keydown', fecharComEscape);

        return () => {
            document.body.style.overflow = overflowAnterior;
            window.removeEventListener('keydown', fecharComEscape);
            if (elementoAnterior instanceof HTMLElement) elementoAnterior.focus();
        };
    }, [dicaAberta, fecharPopout]);

    useEffect(() => () => {
        if (timerFechamentoRef.current !== null) {
            window.clearTimeout(timerFechamentoRef.current);
        }
    }, []);

    const popout = dicaAberta && createPortal(
        <div
            className={`${styles.popoutBackdrop} ${popoutFechando ? styles.popoutBackdropFechando : ''}`}
        >
            <section
                className={`${styles.popout} ${popoutFechando ? styles.popoutFechando : ''}`}
                role="dialog"
                aria-modal="true"
                aria-labelledby="dica-titulo"
                onKeyDown={(event) => {
                    if (event.key !== 'Tab') return;

                    const focaveis = event.currentTarget.querySelectorAll(
                        'button:not([disabled]), a[href], [tabindex]:not([tabindex="-1"])',
                    );
                    const primeiro = focaveis[0];
                    const ultimo = focaveis[focaveis.length - 1];

                    if (event.shiftKey && document.activeElement === primeiro) {
                        event.preventDefault();
                        ultimo?.focus();
                    } else if (!event.shiftKey && document.activeElement === ultimo) {
                        event.preventDefault();
                        primeiro?.focus();
                    }
                }}
            >
                <button
                    ref={botaoFecharRef}
                    className={styles.botaoFechar}
                    type="button"
                    onClick={fecharPopout}
                    aria-label="Fechar dica"
                >
                    ×
                </button>
                <h2 id="dica-titulo">{dicaAberta.titulo}</h2>
                {dicaAberta.conteudo
                    .split(/\r?\n\s*\r?\n/)
                    .filter(Boolean)
                    .map((paragrafo) => (
                        <p key={paragrafo}>{paragrafo}</p>
                    ))}
                {dicaAberta.urlFonte && (
                    <a
                        className={styles.linkFonte}
                        href={dicaAberta.urlFonte}
                        target="_blank"
                        rel="noopener noreferrer"
                    >
                        Consultar fonte
                    </a>
                )}
            </section>
        </div>,
        document.body,
    );

    return (
        <>
            <section className={styles.gradeDicas} aria-label="Dicas de estudo">
                {erroDicas
                    ? <p className={styles.estadoDicas} role="alert">Não foi possível carregar as dicas. Tente novamente mais tarde.</p>
                    : dicas.length > 0
                        ? dicas.map((dica) => (
                            <article className={styles.cardDica} key={dica.id}>
                                <ImagemDica dica={dica} />
                                <div className={styles.etiquetasDica}>
                                    <span className={styles.categoriaDica}>{dica.categoria}</span>
                                    {dica.destaque && <span className={styles.destaqueDica}>Destaque</span>}
                                </div>
                                <h2>{dica.titulo}</h2>
                                <p>{dica.descricao}</p>
                                <button
                                    type="button"
                                    className={styles.botaoDica}
                                    onClick={() => {
                                        setPopoutFechando(false);
                                        setDicaAberta(dica);
                                    }}
                                >
                                    Ver dica
                                </button>
                            </article>
                        ))
                        : <p className={styles.estadoDicas} role="status">Nenhuma dica disponível no momento.</p>}
            </section>
            {popout}
        </>
    );
}
