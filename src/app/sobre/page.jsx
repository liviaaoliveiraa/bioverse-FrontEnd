import Image from 'next/image';
import CenarioSapo from '../../components/CenarioSapo/CenarioSapo';
import { chamarApi } from '../lib/api.js';
import EquipeCards from './EquipeCards';
import ProjetoLink from './ProjetoLink';
import styles from './sobre.module.css';

export const dynamic = 'force-dynamic';

export const metadata = {
    title: 'Sobre nós',
};

const tecnologias = [
    {
        nome: 'React',
        descricao: 'Biblioteca JavaScript para criar interfaces de usuário reutilizáveis.',
    },
    {
        nome: 'Next.js',
        descricao: 'Framework baseado em React para estruturar aplicações web.',
    },
    {
        nome: 'Node.js',
        descricao: 'Ambiente que permite executar JavaScript fora do navegador.',
    },
    {
        nome: 'Prisma',
        descricao: 'ORM que facilita a comunicação entre a aplicação e o banco de dados.',
    },
    {
        nome: 'PostgreSQL',
        descricao: 'Sistema de banco de dados relacional que armazena e organiza dados.',
    },
];

async function buscarEquipe() {
    const dados = await chamarApi('/membros-equipe', { cache: 'no-store' });

    if (!Array.isArray(dados)) {
        throw new Error('A API retornou a equipe em um formato inválido.');
    }

    const equipe = dados.filter((membro) => membro?.ativo !== false);
    if (equipe.some((membro) => (
        !membro
        || typeof membro.nome !== 'string'
        || typeof membro.funcao !== 'string'
        || typeof membro.bio !== 'string'
        || !Number.isFinite(membro.ordem)
    ))) {
        throw new Error('A API retornou um membro da equipe com dados inválidos.');
    }

    return equipe.sort((a, b) => a.ordem - b.ordem);
}

export default async function SobrePage() {
    let equipe = [];
    let erroEquipe = false;

    try {
        equipe = await buscarEquipe();
    } catch (erro) {
        console.error('Não foi possível carregar os membros da equipe do BioVerse:', erro);
        erroEquipe = true;
    }

    return (
        <main className={styles.pagina}>
            <section className={styles.hero}>
                <CenarioSapo />

                <div className={styles.heroConteudo}>
                    <h1 className={styles.heroTitulo}>
                        <span className={styles.heroTituloFrame}>
                            <Image
                                src="/sobrenos.png"
                                alt="Sobre nós"
                                width={1116}
                                height={548}
                                priority
                                className={styles.heroTituloImagem}
                            />
                            <span className={styles.sparklesSobre} aria-hidden="true">
                                <span className={`${styles.sparkleSobre} ${styles.sparkleSobreUm}`}>✦</span>
                                <span className={`${styles.sparkleSobre} ${styles.sparkleSobreDois}`}>✧</span>
                                <span className={`${styles.sparkleSobre} ${styles.sparkleSobreTres}`}>✦</span>
                                <span className={`${styles.sparkleSobre} ${styles.sparkleSobreQuatro}`}>✧</span>
                                <span className={`${styles.sparkleSobre} ${styles.sparkleSobreCinco}`}>✦</span>
                                <span className={`${styles.sparkleSobre} ${styles.sparkleSobreSeis}`}>✧</span>
                            </span>
                        </span>
                    </h1>
                    <p>
                        Um espaço onde a curiosidade encontra a ciência
                        e cada descoberta abre caminho para um novo aprendizado.
                    </p>
                    <ProjetoLink />
                </div>
            </section>

            <div className={styles.conteudo}>
                <section id="projeto" className={styles.projeto}>
                    <div className={styles.projetoTexto}>
                        <span className={styles.subtitulo}>SOBRE O PROJETO</span>
                        <h2>Aprender também é uma aventura!</h2>
                        <p>
                            O BioVerse é um portal educacional dedicado ao ensino
                            de Biologia. Nossa proposta é reunir, em um só lugar,
                            conteúdos que ajudem estudantes a descobrir mais
                            sobre a vida, a natureza e o mundo científico.
                        </p>
                        <p>
                            Por meio de notícias, dicas de estudo, informações
                            sobre carreiras, oportunidades de estágio, simulados
                            e vídeos, buscamos tornar o aprendizado mais
                            acessível, interessante e conectado com a realidade.
                        </p>
                    </div>

                    <aside className={styles.objetivo}>
                        <div className={styles.objetivoBalao}>
                            <h3>Nosso objetivo</h3>
                            <p>
                                Incentivar a aprendizagem, aproximar a Biologia
                                do cotidiano e apresentar possibilidades de
                                formação e atuação profissional na área.
                            </p>
                        </div>
                        <Image
                            src="/frog.gif"
                            alt="Sapinho falando sobre o objetivo do projeto"
                            width={300}
                            height={225}
                            unoptimized
                            className={styles.objetivoSapo}
                        />
                    </aside>
                </section>

                <section className={styles.equipe}>
                    <div className={styles.tituloSecao}>
                        <span className={styles.subtitulo}>QUEM FAZ ACONTECER</span>
                        <h2>Conheça nossa equipe</h2>
                        <p>
                            Um projeto feito de ideias, colaboração e muita
                            dedicação.
                        </p>
                    </div>

                    {erroEquipe
                        ? <p className={styles.estadoEquipe} role="alert">Não foi possível carregar as informações da equipe. Tente novamente mais tarde.</p>
                        : equipe.length > 0
                            ? <EquipeCards equipe={equipe} />
                            : <p className={styles.estadoEquipe} role="status">Nenhum membro da equipe está disponível no momento.</p>}
                </section>

                <section className={styles.professores}>
                    <div className={styles.tituloSecao}>
                        <span className={styles.subtitulo}>NOSSA GRATIDÃO</span>
                        <h2>Quem nos orienta</h2>
                        <p>
                            Nosso agradecimento aos professores que fizeram
                            parte dessa jornada.
                        </p>
                    </div>

                    <div className={styles.professoresGrade}>
                        <article className={styles.professorCard}>
                            <h3>Marcelo Carboni</h3>
                            <p>
                                Agradecemos pela orientação, pelos ensinamentos
                                e pelas contribuições durante o desenvolvimento
                                do BioVerse.
                            </p>
                        </article>

                        <article className={styles.professorCard}>
                            <h3>Thiago Ferreira</h3>
                            <p>
                                Agradecemos pelo acompanhamento, incentivo e
                                compartilhamento de conhecimentos ao longo
                                dessa experiência.
                            </p>
                        </article>
                    </div>
                </section>

                <section className={styles.final}>
                    <span className={styles.subtitulo}>PROJETO INTEGRADOR · SENAI VALINHOS</span>
                    <h2>Da ideia à construção</h2>
                    <p>
                        O BioVerse nasceu como um Projeto Integrador do curso
                        de Desenvolvimento de Sistemas. Ao longo do processo,
                        unimos tecnologia, criatividade e trabalho em equipe
                        para desenvolver uma plataforma com propósito
                        educacional.
                    </p>

                    <div className={styles.tecnologias}>
                        {tecnologias.map((tecnologia) => (
                            <article className={styles.tecnologia} key={tecnologia.nome}>
                                <h3>{tecnologia.nome}</h3>
                                <p>{tecnologia.descricao}</p>
                            </article>
                        ))}
                    </div>
                </section>

            </div>
        </main>
    );
}