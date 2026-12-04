'use client';

import { Pencil, Plus, Trash2 } from 'lucide-react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useMemo, useState, useTransition } from 'react';
import { toast } from 'react-hot-toast';
import styles from '../admin.module.css';
import ConfirmarExclusao from '../ConfirmarExclusao.jsx';
import { excluirNoticia } from './actions.js';

function publicada(noticia) {
    return Boolean(noticia.publicado ?? noticia.publicada ?? noticia.status === 'publicada');
}

function dataLegivel(data) {
    if (!data || !Number.isFinite(Date.parse(data))) return '—';
    return new Intl.DateTimeFormat('pt-BR', { dateStyle: 'medium', timeZone: 'UTC' }).format(new Date(data));
}

export default function NoticiasTable({ noticias }) {
    const router = useRouter();
    const [busca, setBusca] = useState('');
    const [filtro, setFiltro] = useState('todas');
    const [categoriaSelecionada, setCategoriaSelecionada] = useState('');
    const [excluindo, iniciarTransicao] = useTransition();
    const [noticiaParaExcluir, setNoticiaParaExcluir] = useState(null);

    const categorias = useMemo(() => [...new Set(
        noticias
            .map((noticia) => typeof noticia?.categoria === 'string' ? noticia.categoria.trim() : '')
            .filter(Boolean),
    )].sort((a, b) => a.localeCompare(b, 'pt-BR')), [noticias]);

    const filtradas = useMemo(() => noticias.filter((noticia) => {
        const correspondeTitulo = (noticia.titulo || '').toLocaleLowerCase('pt-BR').includes(busca.toLocaleLowerCase('pt-BR'));
        const correspondeStatus = filtro === 'todas' || publicada(noticia) === (filtro === 'publicadas');
        const correspondeCategoria = !categoriaSelecionada || noticia.categoria === categoriaSelecionada;
        return correspondeTitulo && correspondeStatus && correspondeCategoria;
    }), [noticias, busca, filtro, categoriaSelecionada]);

    function excluir(id, titulo) {
        setNoticiaParaExcluir({ id, titulo });
    }

    function confirmarExclusao() {
        if (!noticiaParaExcluir || excluindo) return;

        iniciarTransicao(async () => {
            try {
                await excluirNoticia(noticiaParaExcluir.id);
                toast.success('Notícia excluída.');
                setNoticiaParaExcluir(null);
                router.refresh();
            } catch (erro) {
                toast.error(erro instanceof Error ? erro.message : 'Não foi possível excluir a notícia.');
            }
        });
    }

    return (
        <section className={styles.panel}>
            <div className={styles.toolbar}>
                <input
                    className={styles.searchInput}
                    type="search"
                    placeholder="Buscar por título..."
                    aria-label="Buscar notícias por título"
                    value={busca}
                    onChange={(evento) => setBusca(evento.target.value)}
                />
                <select className={styles.filterSelect} aria-label="Filtrar por status" value={filtro} onChange={(evento) => setFiltro(evento.target.value)}>
                    <option value="todas">Todos os status</option>
                    <option value="publicadas">Publicadas</option>
                    <option value="rascunhos">Rascunhos</option>
                </select>
                <Link href="/admin/noticias/nova" className={styles.primaryButton} style={{ marginLeft: 'auto' }}>
                    <Plus size={17} /> Cadastrar notícia
                </Link>
            </div>
            <nav className={styles.categoryTabs} aria-label="Filtrar notícias por categoria">
                <button
                    className={`${styles.categoryTab} ${!categoriaSelecionada ? styles.categoryTabActive : ''}`}
                    type="button"
                    aria-pressed={!categoriaSelecionada}
                    onClick={() => setCategoriaSelecionada('')}
                >
                    Todas
                </button>
                {categorias.map((categoria) => (
                    <button
                        className={`${styles.categoryTab} ${categoriaSelecionada === categoria ? styles.categoryTabActive : ''}`}
                        key={categoria}
                        type="button"
                        aria-pressed={categoriaSelecionada === categoria}
                        onClick={() => setCategoriaSelecionada(categoria)}
                    >
                        {categoria}
                    </button>
                ))}
            </nav>
            <div className={styles.tableWrap}>
                <table className={styles.table}>
                    <thead>
                        <tr>
                            <th>Notícia</th>
                            <th>Data</th>
                            <th>Status</th>
                            <th aria-label="Ações" />
                        </tr>
                    </thead>
                    <tbody>
                        {filtradas.map((noticia) => (
                            <tr key={noticia.id}>
                                <td>
                                    <div className={styles.tableTitle}>
                                        {noticia.img
                                            ? <img className={styles.newsThumb} src={noticia.img} alt="" />
                                            : <span className={styles.newsThumb} aria-hidden="true" />}
                                        <span>{noticia.titulo}</span>
                                    </div>
                                </td>
                                <td>{dataLegivel(noticia.data)}</td>
                                <td><span className={`${styles.statusBadge} ${!publicada(noticia) ? styles.statusDraft : ''}`}>{publicada(noticia) ? 'Publicada' : 'Rascunho'}</span></td>
                                <td>
                                    <div className={styles.actions}>
                                        <Link href={`/admin/noticias/${noticia.id}`} className={styles.iconAction} aria-label={`Editar ${noticia.titulo}`} title="Editar">
                                            <Pencil size={16} />
                                        </Link>
                                        <button className={styles.iconAction} type="button" disabled={excluindo} onClick={() => excluir(noticia.id, noticia.titulo)} aria-label={`Excluir ${noticia.titulo}`} title="Excluir">
                                            <Trash2 size={16} />
                                        </button>
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
                {filtradas.length === 0 && <p className={styles.emptyState}>{noticias.length ? 'Nenhuma notícia corresponde à busca ou ao filtro.' : 'Ainda não há notícias cadastradas.'}</p>}
            </div>
            <ConfirmarExclusao
                open={Boolean(noticiaParaExcluir)}
                title="Excluir notícia?"
                description={
                    noticiaParaExcluir
                        ? `Tem certeza que deseja excluir "${noticiaParaExcluir.titulo}"? Essa ação não pode ser desfeita.`
                        : ''
                }
                pending={excluindo}
                onCancel={() => setNoticiaParaExcluir(null)}
                onConfirm={confirmarExclusao}
            />
        </section>
    );
}
