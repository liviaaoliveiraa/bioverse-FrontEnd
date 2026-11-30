'use client';

import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';
import CenarioSakura from '../../components/CenarioSakura/CenarioSakura';
import styles from './carreira.module.css';

const CARREIRAS = [
    {
        id: 'biologo-conservacao',
        nome: 'Biólogo especializado em Conservação da Biodiversidade',
        area: 'Meio Ambiente e Biodiversidade',
        descricao: [
            'O biólogo especializado em conservação da biodiversidade trabalha para compreender, proteger e recuperar os ecossistemas naturais. Seu trabalho envolve estudar animais, plantas, fungos e outros organismos, identificando os fatores que ameaçam sua sobrevivência.',
            'Esse profissional pode participar de projetos de recuperação de áreas degradadas, monitoramento de espécies ameaçadas, criação de estratégias de preservação e avaliação dos impactos causados pelas atividades humanas.',
            'A profissão é especialmente importante em países como o Brasil, que possui uma enorme diversidade de ambientes naturais, incluindo Amazônia, Cerrado, Mata Atlântica, Caatinga, Pantanal e Pampa.',
        ],
        diaADia: [
            'Realiza pesquisas em ambientes naturais.',
            'Identifica espécies de animais e plantas.',
            'Acompanha populações de espécies ameaçadas.',
            'Coleta dados sobre condições ambientais.',
            'Participa de projetos de recuperação de ecossistemas.',
            'Produz relatórios e estudos científicos.',
            'Desenvolve estratégias para reduzir impactos ambientais.',
        ],
        cursos: ['Ciências Biológicas', 'Ecologia', 'Gestão Ambiental', 'Ciências Ambientais'],
        profissoes: [
            'Biólogo conservacionista',
            'Ecólogo',
            'Analista de biodiversidade',
            'Consultor ambiental',
            'Pesquisador em conservação',
        ],
        habilidades: [
            'Conhecimento de ecologia e zoologia',
            'Identificação de espécies',
            'Capacidade de observação',
            'Interpretação de dados científicos',
            'Trabalho em equipe',
            'Conhecimento sobre legislação ambiental',
        ],
        ondeTrabalhar: [
            'Institutos de pesquisa',
            'Unidades de conservação',
            'Organizações ambientais',
            'Consultorias ambientais',
            'Universidades',
            'Órgãos públicos ambientais',
        ],
        salario:
            'Não existe um valor único confiável para essa especialidade. A remuneração depende do cargo, região, experiência e instituição contratante.',
    },
    {
        id: 'geneticista',
        nome: 'Geneticista',
        area: 'Saúde e Biotecnologia',
        descricao: [
            'O geneticista é o profissional que estuda os genes, o DNA, os cromossomos e os mecanismos responsáveis pela transmissão das características hereditárias dos organismos.',
            'A genética é uma das áreas mais importantes da Biologia moderna, pois ajuda a compreender desde características físicas dos seres vivos até doenças hereditárias, evolução das espécies e diversidade genética das populações.',
            'Na pesquisa científica, esse profissional pode investigar alterações genéticas relacionadas a doenças, estudar a evolução de determinadas espécies e desenvolver técnicas para identificar características presentes no material genético.',
            'A área também possui aplicações na agricultura, na conservação ambiental, na medicina e na biotecnologia.',
        ],
        diaADia: [
            'Estuda e analisa sequências de DNA.',
            'Investiga genes e mutações genéticas.',
            'Participa de pesquisas sobre doenças hereditárias.',
            'Realiza experimentos laboratoriais.',
            'Utiliza equipamentos de análise molecular.',
            'Interpreta resultados de exames e pesquisas, conforme sua habilitação profissional.',
            'Desenvolve estudos sobre hereditariedade e evolução.',
        ],
        cursos: ['Ciências Biológicas', 'Biotecnologia', 'Biomedicina', 'Genética', 'Ciências da Saúde'],
        profissoes: [
            'Pesquisador em genética',
            'Geneticista',
            'Pesquisador em biologia molecular',
            'Especialista em genômica',
            'Pesquisador em biotecnologia',
        ],
        habilidades: [
            'Conhecimento aprofundado em genética',
            'Biologia molecular',
            'Bioquímica',
            'Interpretação de dados',
            'Raciocínio lógico',
            'Precisão em atividades laboratoriais',
        ],
        ondeTrabalhar: [
            'Laboratórios de pesquisa',
            'Universidades',
            'Institutos de biotecnologia',
            'Centros de pesquisa genética',
            'Empresas farmacêuticas',
            'Instituições de pesquisa em saúde',
        ],
        salario:
            'Varia conforme a função, formação, especialização e experiência. Não há um salário único para todos os profissionais que trabalham com genética.',
    },
    {
        id: 'microbiologista',
        nome: 'Microbiologista',
        area: 'Saúde e Pesquisa Científica',
        descricao: [
            'O microbiologista estuda organismos microscópicos, como bactérias, fungos, protozoários e outros microrganismos. Esses seres podem ser encontrados praticamente em todos os ambientes, incluindo água, solo, ar e até mesmo no corpo humano.',
            'Apesar de muitos microrganismos estarem associados a doenças, diversos deles são essenciais para a manutenção da vida. Algumas bactérias participam da digestão, outras auxiliam na decomposição da matéria orgânica e determinadas espécies são utilizadas na fabricação de alimentos e medicamentos.',
            'O microbiologista procura compreender como esses organismos vivem, se reproduzem, interagem com outros seres e influenciam o ambiente.',
        ],
        diaADia: [
            'Cultiva e identifica microrganismos.',
            'Analisa amostras biológicas e ambientais.',
            'Estuda bactérias e fungos.',
            'Investiga microrganismos causadores de doenças.',
            'Desenvolve pesquisas sobre resistência microbiana.',
            'Realiza experimentos utilizando microscópios e equipamentos laboratoriais.',
            'Participa de processos de controle de qualidade.',
        ],
        cursos: ['Ciências Biológicas', 'Biomedicina', 'Biotecnologia', 'Microbiologia', 'Farmácia'],
        profissoes: [
            'Pesquisador em microbiologia',
            'Microbiologista ambiental',
            'Analista microbiológico',
            'Pesquisador em bacteriologia',
            'Pesquisador em micologia',
        ],
        habilidades: [
            'Conhecimento de microbiologia',
            'Técnicas de cultivo e identificação',
            'Biossegurança',
            'Atenção aos detalhes',
            'Organização laboratorial',
            'Interpretação de resultados científicos',
        ],
        ondeTrabalhar: [
            'Laboratórios de pesquisa',
            'Hospitais e instituições de saúde, conforme habilitação',
            'Indústrias alimentícias',
            'Empresas farmacêuticas',
            'Universidades',
            'Instituições de pesquisa ambiental',
        ],
        salario: 'Depende da função, da instituição e da experiência profissional.',
    },
    {
        id: 'biologo-marinho',
        nome: 'Biólogo Marinho',
        area: 'Meio Ambiente e Biodiversidade',
        descricao: [
            'O biólogo marinho estuda os organismos que vivem nos ambientes aquáticos, principalmente nos mares e oceanos. Sua atuação envolve a compreensão dos ecossistemas marinhos, das relações entre as espécies e dos impactos provocados pelas atividades humanas.',
            'Esse profissional pode estudar corais, peixes, tartarugas, mamíferos marinhos, algas e diversos organismos microscópicos.',
            'Uma parte importante do trabalho está relacionada à conservação dos oceanos, especialmente diante de problemas como poluição plástica, pesca excessiva, mudanças climáticas e destruição de habitats.',
        ],
        diaADia: [
            'Pesquisa organismos marinhos.',
            'Monitora recifes de corais.',
            'Estuda populações de peixes e tartarugas.',
            'Analisa a qualidade da água.',
            'Participa de projetos de conservação.',
            'Realiza pesquisas de campo.',
            'Avalia os impactos ambientais sobre os ecossistemas marinhos.',
        ],
        cursos: ['Ciências Biológicas', 'Biologia Marinha', 'Oceanografia', 'Ecologia', 'Ciências do Mar'],
        profissoes: [
            'Pesquisador marinho',
            'Ecólogo marinho',
            'Analista de conservação marinha',
            'Pesquisador em oceanografia biológica',
            'Consultor ambiental',
        ],
        habilidades: [
            'Conhecimento de zoologia e ecologia',
            'Identificação de espécies marinhas',
            'Capacidade de observação',
            'Conhecimento de estatística',
            'Trabalho de campo',
            'Conhecimento de ambientes aquáticos',
        ],
        ondeTrabalhar: [
            'Aquários e instituições científicas',
            'Universidades',
            'Organizações de conservação marinha',
            'Institutos de pesquisa',
            'Consultorias ambientais',
            'Órgãos de proteção ambiental',
        ],
        salario: 'Varia conforme a especialização, o cargo e o local de trabalho.',
    },
    {
        id: 'micologista',
        nome: 'Micologista',
        area: 'Pesquisa e Biodiversidade',
        descricao: [
            'O micologista é o profissional especializado no estudo dos fungos, organismos fundamentais para o equilíbrio dos ecossistemas. Eles atuam na decomposição da matéria orgânica, participam da reciclagem de nutrientes e estabelecem relações ecológicas com plantas e outros organismos.',
            'Os fungos também possuem grande importância econômica e científica. São utilizados na produção de alimentos, medicamentos, enzimas e diversos produtos biotecnológicos.',
            'O trabalho do micologista pode envolver a identificação de espécies, o estudo de doenças causadas por fungos, a pesquisa de novas substâncias e a análise de sua participação nos ecossistemas.',
        ],
        diaADia: [
            'Identifica e classifica espécies de fungos.',
            'Coleta amostras em ambientes naturais.',
            'Analisa estruturas microscópicas.',
            'Investiga fungos associados a doenças.',
            'Pesquisa aplicações industriais e farmacêuticas.',
            'Estuda relações entre fungos, plantas e animais.',
            'Participa de projetos de conservação da diversidade fúngica.',
        ],
        cursos: ['Ciências Biológicas', 'Biotecnologia', 'Microbiologia', 'Biologia Molecular', 'Ciências Ambientais'],
        profissoes: [
            'Pesquisador em micologia',
            'Micologista',
            'Pesquisador em microbiologia',
            'Especialista em biotecnologia de fungos',
            'Pesquisador em fitopatologia',
        ],
        habilidades: [
            'Conhecimento de microbiologia',
            'Identificação de fungos',
            'Técnicas de microscopia',
            'Trabalho laboratorial',
            'Pesquisa científica',
            'Conhecimento de ecologia',
        ],
        ondeTrabalhar: [
            'Universidades',
            'Herbários e coleções científicas',
            'Laboratórios',
            'Indústrias alimentícias',
            'Institutos de pesquisa',
            'Empresas de biotecnologia',
        ],
        salario:
            'Não existe uma média única para essa especialização; depende da atividade profissional e da instituição.',
    },
    {
        id: 'professor-pesquisador',
        nome: 'Professor e Pesquisador em Biologia',
        area: 'Educação e Pesquisa',
        descricao: [
            'O professor e pesquisador em Biologia trabalha com a produção e a transmissão do conhecimento científico. Pode atuar no ensino de conteúdos relacionados à vida, aos organismos, à evolução, à genética, à ecologia e ao funcionamento dos ecossistemas.',
            'Na área acadêmica, também pode desenvolver pesquisas, orientar estudantes, publicar artigos científicos e participar de projetos de investigação em diferentes especialidades biológicas.',
            'Essa carreira é importante porque contribui para a formação de novos profissionais e para a divulgação do conhecimento científico à sociedade.',
        ],
        diaADia: [
            'Prepara aulas e atividades práticas.',
            'Ensina conceitos de Biologia.',
            'Desenvolve experimentos educacionais.',
            'Orienta trabalhos científicos.',
            'Realiza pesquisas acadêmicas.',
            'Publica artigos e trabalhos científicos.',
            'Participa de eventos e projetos educacionais.',
        ],
        cursos: [
            'Ciências Biológicas – Licenciatura',
            'Ciências Biológicas – Bacharelado',
            'Educação',
            'Pós-graduação em áreas específicas da Biologia',
        ],
        profissoes: [
            'Professor de Biologia',
            'Pesquisador científico',
            'Professor universitário',
            'Divulgador científico',
            'Orientador de projetos científicos',
        ],
        habilidades: [
            'Comunicação',
            'Didática',
            'Conhecimento científico',
            'Escrita acadêmica',
            'Pensamento crítico',
            'Organização e planejamento',
        ],
        ondeTrabalhar: [
            'Escolas',
            'Universidades',
            'Institutos de pesquisa',
            'Museus de Ciências',
            'Centros de educação ambiental',
            'Instituições científicas',
        ],
        salario:
            'Depende da rede de ensino, nível de formação, carga horária e instituição contratante.',
    },
];

const AREAS = ['Todas', ...new Set(CARREIRAS.map((carreira) => carreira.area))];

const BLOCOS_LISTA = [
    { chave: 'diaADia', titulo: 'O que esse profissional faz no dia a dia?' },
    { chave: 'cursos', titulo: 'Cursos relacionados' },
    { chave: 'profissoes', titulo: 'Profissões relacionadas' },
    { chave: 'habilidades', titulo: 'Habilidades necessárias' },
    { chave: 'ondeTrabalhar', titulo: 'Onde pode trabalhar?' },
];

function CartaoCarreira({ carreira, selecionada, aoSelecionar }) {
    return (
        <article className={styles.cartao}>
            <span className={styles.area}>{carreira.area}</span>
            <h2 className={styles.cartaoTitulo}>{carreira.nome}</h2>
            <p className={styles.cartaoResumo}>{carreira.descricao[0]}</p>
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

export default function CarreirasPage() {
    const [areaAtiva, setAreaAtiva] = useState('Todas');
    const [carreiraSelecionada, setCarreiraSelecionada] = useState(null);
    const detalhesRef = useRef(null);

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
        areaAtiva === 'Todas' ? CARREIRAS : CARREIRAS.filter((carreira) => carreira.area === areaAtiva);

    return (
        <main className={styles.pagina}>
            <div className={styles.fundoCenario}>
                <CenarioSakura />
            </div>
            <div className={styles.conteudo}>
                <h1 className={styles.titulo}>
                    <Image
                        src="/carreiras.png"
                        alt="Carreiras em Biologia"
                        width={1379}
                        height={613}
                        priority
                        className={styles.logoCarreiras}
                    />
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

                <div className={styles.filtros} role="group" aria-label="Filtrar carreiras por área">
                    {AREAS.map((area) => (
                        <button
                            key={area}
                            type="button"
                            className={`${styles.filtro} ${area === areaAtiva ? styles.filtroAtivo : ''}`}
                            aria-pressed={area === areaAtiva}
                            onClick={() => {
                                setCarreiraSelecionada(null);
                                setAreaAtiva(area);
                            }}
                        >
                            {area}
                        </button>
                    ))}
                </div>

                <div className={styles.grade}>
                    {carreirasFiltradas.map((carreira) => (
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
                    ))}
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

                            {carreiraSelecionada.descricao.map((paragrafo) => (
                                <p key={paragrafo} className={styles.paragrafo}>
                                    {paragrafo}
                                </p>
                            ))}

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
                                <p className={styles.paragrafo}>{carreiraSelecionada.salario}</p>
                            </section>
                        </div>
                    )}
                </dialog>
            </div>
        </main>
    );
}
