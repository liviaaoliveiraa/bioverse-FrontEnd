import { ArrowRight, ClipboardList, Newspaper } from 'lucide-react';
import Link from 'next/link';
import { requireAdmin } from '../../lib/auth.js';
import styles from './admin.module.css';
import { listarNoticiasAdmin } from './noticias/actions.js';
import { listarQuestoesAdmin } from './simulados/actions.js';

export const metadata = {
    title: 'Painel administrativo',
};

function extrairNoticias(resposta) {
    if (Array.isArray(resposta)) return resposta;
    if (Array.isArray(resposta?.noticias)) return resposta.noticias;
    throw new Error('A API retornou uma lista de notícias em formato inválido.');
}

function formatarData(valor) {
    if (!valor || !Number.isFinite(Date.parse(valor))) return 'Data indisponível';
    return new Intl.DateTimeFormat('pt-BR', { dateStyle: 'medium', timeZone: 'UTC' }).format(new Date(valor));
}

function publicado(noticia) {
    return Boolean(noticia.publicado ?? noticia.publicada ?? noticia.status === 'publicada');
}

function extrairQuestoes(resposta) {
    const questoes = resposta?.questoes;
    if (!Array.isArray(questoes)) {
        throw new Error('A API retornou uma lista de questões em formato inválido.');
    }
    if (questoes.some((questao) => (
        !questao
        || !Number.isInteger(questao.id)
        || !Number.isInteger(questao.simuladoId)
        || typeof questao.enunciado !== 'string'
        || !questao.enunciado.trim()
        || !Number.isInteger(questao.ordem)
    ))) {
        throw new Error('A API retornou uma questão com dados inválidos.');
    }
    return questoes;
}

export default async function AdminPage() {
    await requireAdmin();

    let noticias = [];
    let questoes = [];
    let erroNoticias = '';
    let erroQuestoes = '';
    const [resultadoNoticias, resultadoQuestoes] = await Promise.allSettled([
        listarNoticiasAdmin(),
        listarQuestoesAdmin(),
    ]);

    if (resultadoNoticias.status === 'fulfilled') {
        try {
            noticias = extrairNoticias(resultadoNoticias.value);
        } catch (erro) {
            erroNoticias = erro instanceof Error ? erro.message : 'Não foi possível carregar as notícias.';
        }
    } else {
        erroNoticias = resultadoNoticias.reason instanceof Error
            ? resultadoNoticias.reason.message
            : 'Não foi possível carregar as notícias.';
    }

    if (resultadoQuestoes.status === 'fulfilled') {
        try {
            questoes = extrairQuestoes(resultadoQuestoes.value);
        } catch (erro) {
            erroQuestoes = erro instanceof Error ? erro.message : 'Não foi possível carregar as questões.';
        }
    } else {
        erroQuestoes = resultadoQuestoes.reason instanceof Error
            ? resultadoQuestoes.reason.message
            : 'Não foi possível carregar as questões.';
    }

    const recentes = [...noticias]
        .sort((a, b) => Date.parse(b.data || 0) - Date.parse(a.data || 0))
        .slice(0, 5);
    const questoesRecentes = [...questoes]
        .sort((a, b) => b.id - a.id)
        .slice(0, 5);
    const estatisticas = [
        { label: 'Notícias cadastradas', value: erroNoticias ? '—' : noticias.length, Icon: Newspaper, note: 'Total registrado no portal' },
        { label: 'Questões criadas', value: erroQuestoes ? '—' : questoes.length, Icon: ClipboardList, note: 'Total cadastrado nos simulados' },
    ];

    return (
        <>
            <div className={styles.pageHeading}>
                <div>
                    <h1>Visão geral</h1>
                    <p>Acompanhe os principais indicadores do BioVerse.</p>
                </div>
            </div>

            {erroNoticias && <div className={styles.errorState} role="alert">Não foi possível carregar os dados das notícias. {erroNoticias}</div>}
            {erroQuestoes && <div className={styles.errorState} role="alert">Não foi possível carregar os dados das questões. {erroQuestoes}</div>}

            <section className={styles.statsGrid} aria-label="Resumo do portal">
                {estatisticas.map(({ label, value, Icon, note }) => (
                    <article className={styles.statCard} key={label}>
                        <div className={styles.statHeader}>
                            <span className={styles.statLabel}>{label}</span>
                            <span className={styles.statIcon}>
                                <Icon size={18} aria-hidden="true" />
                            </span>
                        </div>
                        <div className={styles.statValue}>{value}</div>
                        <div className={styles.statFootnote}>{note}</div>
                    </article>
                ))}
            </section>

            <section className={styles.panel}>
                <div className={styles.panelHeading}>
                    <h2>Notícias recentes</h2>
                    <Link className={styles.textLink} href="/admin/noticias">Ver todas <ArrowRight size={14} /></Link>
                </div>
                {recentes.length ? recentes.map((noticia) => (
                    <div className={styles.recentRow} key={noticia.id}>
                        <span className={styles.recentTitle}>{noticia.titulo}</span>
                        <span className={styles.mutedText}>{formatarData(noticia.data)}</span>
                        <span className={`${styles.statusBadge} ${!publicado(noticia) ? styles.statusDraft : ''}`}>{publicado(noticia) ? 'Publicada' : 'Rascunho'}</span>
                    </div>
                )) : !erroNoticias && <p className={styles.emptyState}>Cadastre a primeira notícia do portal para começar.</p>}
            </section>

            <section className={`${styles.panel} ${styles.recentQuestionsPanel}`}>
                <div className={styles.panelHeading}>
                    <h2>Questões recentes</h2>
                    <Link className={styles.textLink} href="/admin/simulados">Ver todas <ArrowRight size={14} /></Link>
                </div>
                {questoesRecentes.length ? questoesRecentes.map((questao) => (
                    <div className={styles.recentRow} key={questao.id}>
                        <span className={styles.recentTitle}>{questao.enunciado}</span>
                        <span className={styles.mutedText}>Simulado #{questao.simuladoId}</span>
                        <span className={styles.statusBadge}>Questão {questao.ordem}</span>
                    </div>
                )) : !erroQuestoes && <p className={styles.emptyState}>Ainda não há questões cadastradas.</p>}
            </section>
        </>
    );
}
