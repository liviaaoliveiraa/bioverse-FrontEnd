'use client';

import { useState } from 'react';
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
            <nav className={styles.filtrosCategorias} aria-label="Categorias das notícias">
                <button
                    className={`${styles.filtroCategoria} ${!categoriaSelecionada ? styles.filtroCategoriaAtivo : ''}`}
                    type="button"
                    aria-pressed={!categoriaSelecionada}
                    onClick={() => setCategoriaSelecionada('')}
                >
                    Todas
                </button>
                {categorias.map((categoria) => (
                    <button
                        className={`${styles.filtroCategoria} ${categoriaSelecionada === categoria ? styles.filtroCategoriaAtivo : ''}`}
                        key={categoria}
                        type="button"
                        aria-pressed={categoriaSelecionada === categoria}
                        onClick={() => setCategoriaSelecionada(categoria)}
                    >
                        {categoria}
                    </button>
                ))}
            </nav>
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
