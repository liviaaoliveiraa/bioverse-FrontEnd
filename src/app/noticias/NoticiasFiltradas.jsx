'use client';

import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import CardNoticia from '../../components/CardNoticia/CardNoticia';
import styles from './noticias.module.css';

export default function NoticiasFiltradas({ noticias }) {
    const [categoriaSelecionada, setCategoriaSelecionada] = useState('');
    const categorias = [...new Set(
        noticias
            .map((noticia) => typeof noticia?.categoria === 'string' ? noticia.categoria.trim() : '')
            .filter(Boolean),
    )].sort((a, b) => a.localeCompare(b, 'pt-BR'));
    const filtradas = categoriaSelecionada
        ? noticias.filter((noticia) => noticia.categoria === categoriaSelecionada)
        : noticias;

    return (
        <>
            <div className={styles.filtrosCategorias}>
                <details className={styles.seletorCategoria}>
                    <summary
                        className={styles.filtroCategoria}
                        aria-label={`Filtrar notícias por categoria. Seleção atual: ${categoriaSelecionada || 'Todas'}.`}
                    >
                        <span>{categoriaSelecionada || 'Filtrar por categoria'}</span>
                        <ChevronDown size={18} aria-hidden="true" />
                    </summary>
                    <ul className={styles.opcoesCategoria} aria-label="Categorias das notícias">
                        {['Todas', ...categorias].map((categoria) => (
                            <li key={categoria}>
                                <button
                                    type="button"
                                    className={`${styles.opcaoCategoria} ${categoria === (categoriaSelecionada || 'Todas') ? styles.opcaoCategoriaAtiva : ''}`}
                                    aria-pressed={categoria === (categoriaSelecionada || 'Todas')}
                                    onClick={(evento) => {
                                        setCategoriaSelecionada(categoria === 'Todas' ? '' : categoria);
                                        evento.currentTarget.closest('details').open = false;
                                    }}
                                >
                                    {categoria}
                                </button>
                            </li>
                        ))}
                    </ul>
                </details>
            </div>
            <section className={styles.lista} aria-label="Todas as notícias">
                {filtradas.map((noticia) => (
                    <CardNoticia
                        key={noticia.id}
                        id={noticia.id}
                        titulo={noticia.titulo}
                        resumo={noticia.resumo}
                        imagem={noticia.img}
                        data={noticia.data}
                    />
                ))}
                {filtradas.length === 0 && (
                    <p className={styles.semResultados}>Nenhuma notícia nesta categoria.</p>
                )}
            </section>
        </>
    );
}
