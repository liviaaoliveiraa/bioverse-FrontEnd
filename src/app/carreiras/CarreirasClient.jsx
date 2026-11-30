'use client';

import Image from 'next/image';
import { ChevronDown } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import CenarioSakura from '../../components/CenarioSakura/CenarioSakura';
import styles from './carreira.module.css';

const BLOCOS_LISTA = [
    { chave: 'cursos_relacionados', titulo: 'Cursos relacionados' },
    { chave: 'profissoes', titulo: 'Profissões relacionadas' },
    { chave: 'habilidades', titulo: 'Habilidades necessárias' },
];

function ImagemCarreira({ carreira }) {
    const [erroImagem, setErroImagem] = useState(false);

    if (!carreira.img || erroImagem) return null;

    return (
        <Image
            src={carreira.img}
            alt={`Imagem de ${carreira.nome}`}
            width={800}
            height={450}
            className={styles.imagemDetalhe}
            loading="lazy"
            unoptimized
            onError={() => setErroImagem(true)}
        />
    );
}

function CartaoCarreira({ carreira, selecionada, aoSelecionar }) {
    return (
        <article className={styles.cartao}>
            <span className={styles.area}>{carreira.area}</span>
            <h2 className={styles.cartaoTitulo}>{carreira.nome}</h2>
            <p className={styles.cartaoResumo}>{carreira.descricao}</p>
            <span className={styles.acaoCartao}>Clique para ver todas as informações</span>
            <button
                type="button"
                className={styles.botaoAbrirCartao}
                aria-label={`Ver detalhes da carreira: ${carreira.nome}`}
                aria-expanded={selecionada}
                aria-controls="detalhes-carreira"
                onClick={(evento) => aoSelecionar(carreira, evento.currentTarget)}
            />
        </article>
    );
}

export default function CarreirasClient({ carreiras, erroCarreiras }) {
    const [areaAtiva, setAreaAtiva] = useState('Todas');
    const [carreiraSelecionada, setCarreiraSelecionada] = useState(null);
    const detalhesRef = useRef(null);
    const areas = ['Todas', ...new Set(carreiras.map((carreira) => carreira.area))];

    useEffect(() => {
        const dialog = detalhesRef.current;
        if (!dialog) return;

        if (carreiraSelecionada && !dialog.open) {
            dialog.showModal();
        } else if (!carreiraSelecionada && dialog.open) {
            dialog.close();
        }
    }, [carreiraSelecionada]);

    const carreirasFiltradas =
        areaAtiva === 'Todas' ? carreiras : carreiras.filter((carreira) => carreira.area === areaAtiva);

    return (
        <main className={styles.pagina}>
            <div className={styles.fundoCenario}>
                <CenarioSakura />
            </div>
            <div className={styles.conteudo}>
                <h1 className={styles.titulo}>
                    <span className={styles.logoCarreirasFrame}>
                        <Image
                            src="/carreiras.png"
                            alt="Carreiras em Biologia"
                            width={1379}
                            height={613}
                            priority
                            className={styles.logoCarreiras}
                        />
                        <span className={styles.sparklesCarreiras} aria-hidden="true">
                            <span className={`${styles.sparkleCarreira} ${styles.sparkleCarreiraUm}`}>✦</span>
                            <span className={`${styles.sparkleCarreira} ${styles.sparkleCarreiraDois}`}>✧</span>
                            <span className={`${styles.sparkleCarreira} ${styles.sparkleCarreiraTres}`}>✦</span>
                            <span className={`${styles.sparkleCarreira} ${styles.sparkleCarreiraQuatro}`}>✧</span>
                            <span className={`${styles.sparkleCarreira} ${styles.sparkleCarreiraCinco}`}>✦</span>
                            <span className={`${styles.sparkleCarreira} ${styles.sparkleCarreiraSeis}`}>✧</span>
                        </span>
                    </span>
                </h1>

                <section className={styles.dicaAxolote} aria-label="Como explorar as carreiras">
                    <div className={styles.textoDica}>
                        <h2 className={styles.tituloDica}>Encontre seu caminho na Biologia</h2>
                        <p>
                            Escolha uma área e clique em um card de carreira para abrir todas as informações.
                        </p>
                    </div>
                    <Image
                        src="/axoloti.gif"
                        alt="Axolote animado explicando como explorar as carreiras"
                        width={1000}
                        height={637}
                        unoptimized
                        className={styles.axolote}
                    />
                </section>

                <div className={styles.filtros}>
                    <details className={styles.seletorArea}>
                        <summary
                            className={styles.filtro}
                            aria-label={`Filtrar por área. Seleção atual: ${areaAtiva}.`}
                        >
                            <span>{areaAtiva === 'Todas' ? 'Filtrar por área' : areaAtiva}</span>
                            <ChevronDown size={18} aria-hidden="true" />
                        </summary>
                        <ul className={styles.opcoesArea} aria-label="Opções de área">
                            {areas.map((area) => (
                                <li key={area}>
                                    <button
                                        type="button"
                                        className={`${styles.opcaoArea} ${area === areaAtiva ? styles.opcaoAreaAtiva : ''}`}
                                        aria-pressed={area === areaAtiva}
                                        onClick={(evento) => {
                                            setCarreiraSelecionada(null);
                                            setAreaAtiva(area);
                                            evento.currentTarget.closest('details').open = false;
                                        }}
                                    >
                                        {area}
                                    </button>
                                </li>
                            ))}
                        </ul>
                    </details>
                </div>

                <div className={styles.grade}>
                    {erroCarreiras
                        ? <p className={styles.estadoCarreiras} role="alert">Não foi possível carregar as carreiras. Tente novamente mais tarde.</p>
                        : carreirasFiltradas.length > 0
                            ? carreirasFiltradas.map((carreira) => (
                                <CartaoCarreira
                                    key={carreira.id}
                                    carreira={carreira}
                                    selecionada={carreiraSelecionada?.id === carreira.id}
                                    aoSelecionar={(selecionada) => {
                                        setCarreiraSelecionada((atual) => (
                                            atual?.id === selecionada.id ? null : selecionada
                                        ));
                                    }}
                                />
                            ))
                            : <p className={styles.estadoCarreiras} role="status">Nenhuma carreira disponível nesta área.</p>}
                </div>

                <dialog
                    ref={detalhesRef}
                    id="detalhes-carreira"
                    className={styles.modalDetalhes}
                    aria-labelledby="titulo-detalhes-carreira"
                    onClose={() => setCarreiraSelecionada(null)}
                    onClick={(evento) => {
                        if (evento.target === evento.currentTarget) {
                            evento.currentTarget.close();
                        }
                    }}
                    onKeyDown={(evento) => {
                        if (evento.key === 'Escape') {
                            evento.preventDefault();
                            evento.currentTarget.close();
                        }
                    }}
                >
                    {carreiraSelecionada && (
                        <div className={styles.conteudoDetalhes}>
                            <header className={styles.cabecalhoDetalhes}>
                                <div>
                                    <span className={styles.area}>{carreiraSelecionada.area}</span>
                                    <h2 id="titulo-detalhes-carreira" className={styles.cartaoTitulo}>
                                        {carreiraSelecionada.nome}
                                    </h2>
                                </div>
                                <button
                                    type="button"
                                    className={styles.botaoFechar}
                                    onClick={() => detalhesRef.current?.close()}
                                >
                                    Fechar
                                </button>
                            </header>

                            <ImagemCarreira carreira={carreiraSelecionada} />
                            <p className={styles.paragrafo}>{carreiraSelecionada.descricao}</p>

                            {BLOCOS_LISTA.map(({ chave, titulo }) => (
                                <section key={chave} className={styles.bloco}>
                                    <h3 className={styles.blocoTitulo}>{titulo}</h3>
                                    <ul className={styles.lista}>
                                        {carreiraSelecionada[chave].map((item) => (
                                            <li key={item}>{item}</li>
                                        ))}
                                    </ul>
                                </section>
                            ))}

                            <section className={styles.bloco}>
                                <h3 className={styles.blocoTitulo}>Salário médio</h3>
                                <p className={styles.paragrafo}>{carreiraSelecionada.salario_medio}</p>
                            </section>
                        </div>
                    )}
                </dialog>
            </div>
        </main>
    );
}
