'use client';

import { useMemo, useState } from 'react';
import { ClipboardList, Plus } from 'lucide-react';
import Link from 'next/link';
import styles from '../admin.module.css';

export default function SimuladosTable({ simulados }) {
    const [busca, setBusca] = useState('');

    const filtrados = useMemo(() => simulados.filter((simulado) => (
        simulado.titulo.toLocaleLowerCase('pt-BR').includes(busca.toLocaleLowerCase('pt-BR'))
    )), [simulados, busca]);

    return (
        <section className={styles.panel}>
            <div className={styles.toolbar}>
                <input
                    className={styles.searchInput}
                    type="search"
                    placeholder="Buscar por título..."
                    aria-label="Buscar simulados por título"
                    value={busca}
                    onChange={(evento) => setBusca(evento.target.value)}
                />
            </div>
            <div className={styles.tableWrap}>
                <table className={styles.table}>
                    <thead>
                        <tr>
                            <th>Simulado</th>
                            <th>Tempo</th>
                            <th>Questões</th>
                            <th>Status</th>
                            <th aria-label="Ações" />
                        </tr>
                    </thead>
                    <tbody>
                        {filtrados.map((simulado) => (
                            <tr key={simulado.id}>
                                <td>
                                    <div className={styles.tableTitle}>
                                        <span className={styles.simuladoThumb} aria-hidden="true">
                                            <ClipboardList size={19} />
                                        </span>
                                        <span>
                                            <strong>{simulado.titulo}</strong>
                                            {simulado.disciplina && <small>{simulado.disciplina}</small>}
                                        </span>
                                    </div>
                                </td>
                                <td>{simulado.tempo ? `${simulado.tempo} min` : '—'}</td>
                                <td>{simulado.quantidade_questoes ?? '—'}</td>
                                <td>
                                    <span className={`${styles.statusBadge} ${!simulado.publicado ? styles.statusDraft : ''}`}>
                                        {simulado.publicado ? 'Publicado' : 'Rascunho'}
                                    </span>
                                </td>
                                <td>
                                    <div className={styles.actions}>
                                        <Link
                                            href={`/admin/simulados/${simulado.id}`}
                                            className={styles.iconAction}
                                            aria-label={`Adicionar ou gerenciar questões de ${simulado.titulo}`}
                                            title="Adicionar ou gerenciar questões"
                                        >
                                            <Plus size={16} aria-hidden="true" />
                                        </Link>
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
                {filtrados.length === 0 && (
                    <p className={styles.emptyState}>
                        {simulados.length ? 'Nenhum simulado corresponde à busca.' : 'Ainda não há simulados cadastrados.'}
                    </p>
                )}
            </div>
        </section>
    );
}
