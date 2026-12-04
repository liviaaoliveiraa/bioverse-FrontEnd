import Image from 'next/image';
import {
    ArrowUpRight,
    Building2,
    CalendarDays,
    Clock,
    MapPin,
    Wallet,
} from 'lucide-react';
import Link from 'next/link';
import CenarioSapo from '../../components/CenarioSapo/CenarioSapo';
import { chamarApi } from '../lib/api';
import styles from './estagio.module.css';

export const metadata = {
    title: 'Estágios | Bioverse',
    description: 'Oportunidades de estágio na área de Biologia.',
};

function normalizarEstagio(item) {
    return {
        id: item.id ?? item._id,
        titulo: item.titulo ?? item.cargo ?? item.nome ?? 'Estágio',
        empresa: item.empresa ?? item.instituicao ?? '',
        local: item.local ?? item.cidade ?? '',
        modalidade: item.modalidade ?? '',
        area: item.area ?? '',
        descricao: item.descricao ?? '',
        bolsa: item.bolsa ?? item.remuneracao ?? item.salario ?? '',
        prazo: item.prazo ?? item.dataLimite ?? '',
        link: item.link ?? item.url ?? '',
    };
}

async function buscarEstagios() {
    try {
        const json = await chamarApi('/estagios', {
            next: { revalidate: 300 },
        });
        const lista = Array.isArray(json)
            ? json
            : (json.dados ?? json.data ?? json.estagios ?? []);

        return { estagios: lista.map(normalizarEstagio) };
    } catch (error) {
        return {
            erro:
                error instanceof Error
                    ? error.message
                    : 'Não foi possível conectar ao servidor. Tente novamente em instantes.',
        };
    }
}

function formatarData(valor) {
    const data = new Date(valor);
    return Number.isNaN(data.getTime())
        ? valor
        : data.toLocaleDateString('pt-BR');
}

export default async function EstagiosPage({ searchParams }) {
    const { modalidade: modalidadeAtiva } = await searchParams;
    const { estagios = [], erro } = await buscarEstagios();

    const modalidades = [
        ...new Set(estagios.map((e) => e.modalidade).filter(Boolean)),
    ];
    const visiveis = modalidadeAtiva
        ? estagios.filter((e) => e.modalidade === modalidadeAtiva)
        : estagios;

    return (
        <main className={styles.pagina}>
            <div className={styles.fundoCenario}>
                <CenarioSapo preserveAspectRatio="none" />
            </div>
            <div className={styles.conteudo}>
                <h1 className={styles.titulo}>
                    <span className={styles.logoEstagiosFrame}>
                        <Image
                            src="/estagios.png"
                            alt="Estágios"
                            width={1383}
                            height={597}
                            priority
                            className={styles.logoEstagios}
                        />
                        <span className={styles.sparklesEstagios} aria-hidden="true">
                            <span className={`${styles.sparkleEstagio} ${styles.sparkleEstagioUm}`}>✦</span>
                            <span className={`${styles.sparkleEstagio} ${styles.sparkleEstagioDois}`}>✧</span>
                            <span className={`${styles.sparkleEstagio} ${styles.sparkleEstagioTres}`}>✦</span>
                            <span className={`${styles.sparkleEstagio} ${styles.sparkleEstagioQuatro}`}>✧</span>
                            <span className={`${styles.sparkleEstagio} ${styles.sparkleEstagioCinco}`}>✦</span>
                            <span className={`${styles.sparkleEstagio} ${styles.sparkleEstagioSeis}`}>✧</span>
                        </span>
                    </span>
                </h1>

                {erro && (
                    <p role="alert" className={styles.erro}>
                        {erro}
                    </p>
                )}

                {!erro && modalidades.length > 0 && (
                    <nav
                        className={styles.filtros}
                        aria-label="Filtrar por modalidade"
                    >
                        <Link
                            href="/estagio"
                            className={`${styles.filtro} ${!modalidadeAtiva ? styles.filtroAtivo : ''}`}
                            aria-current={!modalidadeAtiva ? 'page' : undefined}
                        >
                            Todas
                        </Link>
                        {modalidades.map((modalidade) => (
                            <Link
                                key={modalidade}
                                href={`/estagio?modalidade=${encodeURIComponent(modalidade)}`}
                                className={`${styles.filtro} ${modalidade === modalidadeAtiva ? styles.filtroAtivo : ''}`}
                                aria-current={
                                    modalidade === modalidadeAtiva
                                        ? 'page'
                                        : undefined
                                }
                            >
                                {modalidade}
                            </Link>
                        ))}
                    </nav>
                )}

                {!erro && visiveis.length === 0 && (
                    <p className={styles.vazio}>
                        Nenhum estágio disponível no momento. Volte em breve!
                    </p>
                )}

                <div className={styles.grade}>
                    {visiveis.map((estagio, indice) => (
                        <article
                            key={estagio.id ?? indice}
                            className={styles.cartao}
                        >
                            {estagio.area && (
                                <span className={styles.area}>
                                    {estagio.area}
                                </span>
                            )}
                            <h2 className={styles.cartaoTitulo}>
                                {estagio.titulo}
                            </h2>

                            <ul className={styles.meta}>
                                {estagio.empresa && (
                                    <li>
                                        <Building2
                                            size={15}
                                            aria-hidden="true"
                                        />
                                        {estagio.empresa}
                                    </li>
                                )}
                                {estagio.local && (
                                    <li>
                                        <MapPin size={15} aria-hidden="true" />
                                        {estagio.local}
                                    </li>
                                )}
                                {estagio.modalidade && (
                                    <li>
                                        <Clock size={15} aria-hidden="true" />
                                        {estagio.modalidade}
                                    </li>
                                )}
                                {estagio.bolsa && (
                                    <li>
                                        <Wallet size={15} aria-hidden="true" />
                                        {estagio.bolsa}
                                    </li>
                                )}
                                {estagio.prazo && (
                                    <li>
                                        <CalendarDays
                                            size={15}
                                            aria-hidden="true"
                                        />
                                        Até {formatarData(estagio.prazo)}
                                    </li>
                                )}
                            </ul>

                            {estagio.descricao && (
                                <p className={styles.descricao}>
                                    {estagio.descricao}
                                </p>
                            )}

                            {/^https?:\/\//.test(estagio.link) && (
                                <a
                                    className={styles.botao}
                                    href={estagio.link}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                >
                                    Candidatar-se
                                    <ArrowUpRight
                                        size={16}
                                        aria-hidden="true"
                                    />
                                </a>
                            )}
                        </article>
                    ))}
                </div>
            </div>
        </main>
    );
}
