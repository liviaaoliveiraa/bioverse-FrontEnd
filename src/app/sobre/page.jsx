import CenarioSapo from '../../components/CenarioSapo/CenarioSapo';
import EquipeCards from './EquipeCards';
import styles from './sobre.module.css';

const equipePadrao = [
    {
        nome: 'Daniel Casalli',
        funcao: 'Desenvolvedor',
        bio: 'Estudante de Desenvolvimento de Sistemas, participa da construção e implementação das funcionalidades do BioVerse.',
        foto: 'https://avatars.githubusercontent.com/u/197295431?v=4',
        ordem: 1,
    },
    {
        nome: 'Bianca Teodoro',
        funcao: 'Desenvolvedora',
        bio: 'Atua no desenvolvimento da plataforma, colaborando na implementação de funcionalidades e na construção das soluções do BioVerse.',
        foto: 'https://avatars.githubusercontent.com/u/201223146?s=130&v=4',
        ordem: 2,
    },
    {
        nome: 'Gustavo Victor',
        funcao: 'Desenvolvedor',
        bio: 'Atua no desenvolvimento do sistema, colaborando na implementação de recursos e soluções para o BioVerse.',
        foto: 'https://avatars.githubusercontent.com/u/196837781?s=130&v=4',
        ordem: 3,
    },
    {
        nome: 'Yasmin Crisostomo',
        funcao: 'Desenvolvedora',
        bio: 'Contribui para a criação e evolução da plataforma, participando do desenvolvimento das funcionalidades do projeto.',
        foto: 'https://lh3.googleusercontent.com/a-/ALV-UjX1az4Ii6JAhwQqJ_XLtcMt_6sE7c7BsCYS95Qx0zDMnlY5qb1t=s240-p-k-rw-no',
        ordem: 4,
    },
    {
        nome: 'Beatriz Miotto',
        funcao: 'Desenvolvedora',
        bio: 'Atua no desenvolvimento do front-end e back-end, trabalhando na construção das interfaces, funcionalidades e integração do sistema.',
        foto: 'https://avatars.githubusercontent.com/u/197295679?v=4',
        ordem: 5,
    },
    {
        nome: 'Livia Oliveira',
        funcao: 'Product Owner (PO)',
        bio: 'Responsável por alinhar as necessidades do projeto, organizar as demandas e acompanhar o desenvolvimento das entregas.',
        foto: 'https://avatars.githubusercontent.com/u/202319744?v=4',
        ordem: 6,
    },
    {
        nome: 'Murilo Milan',
        funcao: 'Desenvolvedor',
        bio: 'Participa da implementação das funcionalidades do BioVerse, contribuindo para o desenvolvimento e aprimoramento da plataforma.',
        foto: 'https://avatars.githubusercontent.com/u/197281503?v=4',
        ordem: 7,
    },
];

async function buscarEquipe() {
    try {
        const resposta = await fetch(
            `${process.env.BACKEND_URL || 'http://localhost:3000'}/api/membros-equipe`,
            {
                headers: {
                    'x-api-key': process.env.API_KEY || '',
                },
                cache: 'no-store',
            }
        );

        if (!resposta.ok) return equipePadrao;

        const dados = await resposta.json();

        if (!Array.isArray(dados) || dados.length === 0) {
            return equipePadrao;
        }

        return dados
            .filter((membro) => membro.ativo !== false)
            .sort((a, b) => a.ordem - b.ordem);
    } catch {
        return equipePadrao;
    }
}

export default async function SobrePage() {
    const equipe = await buscarEquipe();

    return (
        <main className={styles.pagina}>
            <section className={styles.hero}>
                <CenarioSapo />

                <div className={styles.heroConteudo}>
                    <span className={styles.etiqueta}>NOSSO UNIVERSO</span>
                    <h1>Conheça a BioVerse</h1>
                    <p>
                        Um espaço onde a curiosidade encontra a ciência
                        e cada descoberta abre caminho para um novo aprendizado.
                    </p>
                    <a href="#projeto" className={styles.botao}>
                        Conheça nosso projeto
                    </a>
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
                        <span className={styles.flor}>✿</span>
                        <h3>Nosso objetivo</h3>
                        <p>
                            Incentivar a aprendizagem, aproximar a Biologia
                            do cotidiano e apresentar possibilidades de
                            formação e atuação profissional na área.
                        </p>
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

                    <EquipeCards equipe={equipe} />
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
                            <span>✦</span>
                            <h3>Marcelo Carboni</h3>
                            <p>
                                Agradecemos pela orientação, pelos ensinamentos
                                e pelas contribuições durante o desenvolvimento
                                da BioVerse.
                            </p>
                        </article>

                        <article className={styles.professorCard}>
                            <span>✦</span>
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
                        <span>React</span>
                        <span>Next.js</span>
                        <span>Node.js</span>
                        <span>Prisma</span>
                        <span>PostgreSQL</span>
                    </div>
                </section>

                <footer className={styles.rodape}>
                    <span>✿</span>
                    <p>BioVerse — Conhecimento que floresce.</p>
                    <span>✿</span>
                </footer>
            </div>
        </main>
    );
}