'use client';

import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import styles from './videos.module.css';

export default function VideosFiltrados({ videos }) {
  const [disciplinaSelecionada, setDisciplinaSelecionada] = useState('');
  const disciplinas = [...new Set(
    videos
      .map((video) => video.disciplina.trim())
      .filter(Boolean),
  )].sort((a, b) => a.localeCompare(b, 'pt-BR'));
  const opcoes = [
    { chave: 'todas', valor: '', rotulo: 'Todas' },
    ...disciplinas.map((disciplina) => ({
      chave: `disciplina-${disciplina}`,
      valor: disciplina,
      rotulo: disciplina,
    })),
  ];
  const videosFiltrados = disciplinaSelecionada
    ? videos.filter((video) => video.disciplina.trim() === disciplinaSelecionada)
    : videos;

  return (
    <>
      <div className={styles.filtrosVideos}>
        <details className={styles.seletorDisciplina}>
          <summary
            className={styles.filtroDisciplina}
            aria-label={`Filtrar vídeos por disciplina. Seleção atual: ${disciplinaSelecionada || 'Todas'}.`}
          >
            <span>{disciplinaSelecionada || 'Filtrar por disciplina'}</span>
            <ChevronDown size={18} aria-hidden="true" />
          </summary>
          <ul className={styles.opcoesDisciplina} aria-label="Disciplinas dos vídeos">
            {opcoes.map((opcao) => (
              <li key={opcao.chave}>
                <button
                  type="button"
                  className={`${styles.opcaoDisciplina} ${opcao.valor === disciplinaSelecionada ? styles.opcaoDisciplinaAtiva : ''}`}
                  aria-pressed={opcao.valor === disciplinaSelecionada}
                  onClick={(evento) => {
                    setDisciplinaSelecionada(opcao.valor);
                    evento.currentTarget.closest('details').open = false;
                  }}
                >
                  {opcao.rotulo}
                </button>
              </li>
            ))}
          </ul>
        </details>
      </div>
      <section className={styles.listaVideos} aria-label="Vídeos de Biologia">
        {videosFiltrados.length > 0
          ? videosFiltrados.map((video) => (
            <article className={styles.cardVideo} key={video.id}>
              <div className={styles.areaMiniatura}>
                <img
                  className={styles.miniatura}
                  src={video.thumbnail}
                  alt={`Miniatura do vídeo: ${video.titulo}`}
                  loading="lazy"
                />
                <span className={`${styles.duracao} secondaryText`}>
                  {video.duracao.replace(/:{2,}/g, ':')}
                </span>
              </div>
              <div className={styles.dadosVideo}>
                <span className={`${styles.disciplina} secondaryText`}>{video.disciplina}</span>
                <h2>{video.titulo}</h2>
                <p>{video.descricao}</p>
                <a
                  className={styles.linkVideo}
                  href={video.url}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Assistir vídeo
                </a>
              </div>
            </article>
          ))
          : <p className={styles.semVideos}>{videos.length ? 'Nenhum vídeo nesta disciplina.' : 'Nenhum vídeo publicado no momento.'}</p>}
      </section>
    </>
  );
}
