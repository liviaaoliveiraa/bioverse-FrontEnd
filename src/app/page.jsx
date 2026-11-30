import Image from 'next/image';
import { BookOpen, Briefcase, ClipboardCheck, Info } from 'lucide-react';
import logoBranca from '../assets/escrita-clara.png';
import CenarioSakura from '../components/CenarioSakura/CenarioSakura';
import CardMateria from '../components/CardMateria/CardMateria';
import CardNoticia from '../components/CardNoticia/CardNoticia';
import CarrosselNoticias from '../components/CardNoticia/CarrosselNoticias';
import { buscarNoticias } from './lib/noticias.js';
import styles from './page.module.css';

const acessos = [
    {
        icone: <BookOpen size={32} aria-hidden="true" />,
        titulo: 'Matérias',
        link: '/materias',
    },
    {
        icone: <ClipboardCheck size={32} aria-hidden="true" />,
        titulo: 'Simulado',
        link: '/simulado',
    },
    {
        icone: <Briefcase size={32} aria-hidden="true" />,
        titulo: 'Carreiras',
        link: '/carreiras',
    },
    {
        icone: <Info size={32} aria-hidden="true" />,
        titulo: 'Sobre nós',
        link: '/sobre',
    },
];

export default async function Home() {
    let noticias = [];
    let erroNoticias = '';
    try {
        noticias = await buscarNoticias();
    } catch (erro) {
        console.error('Não foi possível carregar as notícias do BioVerse:', erro);
        erroNoticias = erro instanceof Error ? erro.message : 'Erro inesperado ao carregar notícias.';
    }

    return (
        <>
            <main id="top" className={styles.page}>
                <CenarioSakura />

                <div className={styles.conteudo}>
                    <div className={styles.logoFrame}>
                        <Image
                            src={logoBranca}
                            alt="BioVerse"
                            className={styles.logo}
                            unoptimized
                            priority
                        />
                        <div className={styles.sparklesLayer} aria-hidden="true">
                            <span className={`${styles.sparkle} ${styles.s1}`}>✦</span>
                            <span className={`${styles.sparkle} ${styles.s2}`}>✧</span>
                            <span className={`${styles.sparkle} ${styles.s3}`}>✦</span>
                            <span className={`${styles.sparkle} ${styles.s4}`}>✧</span>
                            <span className={`${styles.sparkle} ${styles.s5}`}>✦</span>
                            <span className={`${styles.sparkle} ${styles.s6}`}>✧</span>
                        </div>
                    </div>
                </div>

                <aside className={styles.apresentacao} aria-label="Apresentação do BioVerse">
                    <Image
                        src="/axoloti.gif"
                        alt="Axolote animado apresentando o site"
                        width={1000}
                        height={637}
                        unoptimized
                        className={styles.axolote}
                    />
                    <div className={styles.balao}>
                        <p>
                            Esse site nasceu para transformar os seus estudos em Biologia. Reunimos conteúdos
                            essenciais do ensino médio e vestibulares de um jeito simples, acolhedor e
                            direto ao ponto. <strong>Da menor célula aos maiores ecossistemas!</strong>
                        </p>
                    </div>
                </aside>
            </main>

            <section className={styles.acessos} aria-label="Acessos principais">
                <div className={styles.gradeAcessos}>
                    {acessos.map((acesso) => (
                        <CardMateria key={acesso.link} {...acesso} />
                    ))}
                </div>

                <aside className={styles.apresentacaoSapo} aria-label="Orientação do sapo">
                    <div className={`${styles.balao} ${styles.balaoSapo}`}>
                        <p>
                            A Biologia não para de evoluir, e o que acontece hoje na ciência pode cair na sua próxima prova! Confira as notícias mais recentes da área e <strong>fique por dentro das principais descobertas.</strong>
                        </p>
                    </div>
                    <Image
                        src="/frog.gif"
                        alt="Sapo animado indicando os cards de conteúdo"
                        width={300}
                        height={225}
                        unoptimized
                        className={styles.sapo}
                    />
                </aside>

                <section className={styles.noticias} aria-label="Notícias de Biologia">
                    <CarrosselNoticias
                        ariaLabel="Carrossel de notícias de Biologia"
                    >
                        {erroNoticias
                            ? <p className={styles.erroNoticias} role="alert">{erroNoticias}</p>
                            : noticias.length > 0
                                ? noticias.map((noticia) => (
                                    <CardNoticia
                                        key={noticia.id}
                                        id={noticia.id}
                                        titulo={noticia.titulo}
                                        resumo={noticia.resumo}
                                        imagem={noticia.img}
                                        data={noticia.data}
                                    />
                                ))
                                : <p className={styles.semNoticias}>Nenhuma notícia publicada no momento.</p>
                        }
                    </CarrosselNoticias>
                </section>
            </section>
        </>
    );
}