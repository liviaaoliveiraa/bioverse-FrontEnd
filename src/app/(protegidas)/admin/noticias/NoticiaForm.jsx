'use client';

import { useState, useTransition } from 'react';
import { toast } from 'react-hot-toast';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { criarNoticia, editarNoticia } from './actions.js';
import styles from '../admin.module.css';

const valoresIniciais = {
    titulo: '',
    resumo: '',
    conteudo_completo: '',
    img: '',
    categoria: '',
    fonte: '',
    data: new Date().toISOString().slice(0, 10),
    publicada: false,
};

function textoData(valor) {
    if (!valor || !Number.isFinite(Date.parse(valor))) return '';
    return new Date(valor).toISOString().slice(0, 10);
}

export default function NoticiaForm({ noticia, id, categorias = [] }) {
    const router = useRouter();
    const [valores, setValores] = useState({
        ...valoresIniciais,
        ...noticia,
        conteudo_completo: noticia?.conteudo_completo ?? noticia?.conteudo ?? '',
        data: noticia ? textoData(noticia.data) : valoresIniciais.data,
        publicada: Boolean(noticia?.publicada ?? noticia?.publicado),
    });
    const [erro, setErro] = useState('');
    const [salvando, iniciarTransicao] = useTransition();

    function atualizar(evento) {
        const { name, value, type, checked } = evento.target;
        setValores((atuais) => ({ ...atuais, [name]: type === 'checkbox' ? checked : value }));
    }

    function enviar(evento) {
        evento.preventDefault();
        setErro('');

        if (!valores.titulo.trim() || !valores.resumo.trim() || !valores.data) {
            setErro('Preencha título, resumo e data de publicação.');
            return;
        }

        iniciarTransicao(async () => {
            try {
                const dadosNoticia = { ...valores };
                delete dadosNoticia.autor;
                delete dadosNoticia.conteudo;
                delete dadosNoticia.publicado;

                if (id) {
                    await editarNoticia(id, dadosNoticia);
                    toast.success('Notícia atualizada com sucesso.');
                } else {
                    await criarNoticia(dadosNoticia);
                    toast.success('Notícia cadastrada com sucesso.');
                }
                router.push('/admin/noticias');
                router.refresh();
            } catch (falha) {
                const mensagem = falha instanceof Error ? falha.message : 'Não foi possível salvar a notícia.';
                setErro(mensagem);
                toast.error(mensagem);
            }
        });
    }

    return (
        <form className={`${styles.panel} ${styles.formPanel}`} onSubmit={enviar}>
            {erro && <p className={styles.formError} role="alert">{erro}</p>}
            <div className={styles.formGrid}>
                <label className={`${styles.formField} ${styles.formWide}`}>
                    Título *
                    <input className={styles.formInput} name="titulo" value={valores.titulo || ''} onChange={atualizar} required maxLength={180} />
                </label>
                <label className={`${styles.formField} ${styles.formWide}`}>
                    Resumo *
                    <textarea className={styles.formTextarea} name="resumo" value={valores.resumo || ''} onChange={atualizar} required maxLength={500} />
                </label>
                <label className={`${styles.formField} ${styles.formWide}`}>
                    Conteúdo completo
                    <textarea className={styles.formTextarea} name="conteudo_completo" value={valores.conteudo_completo || ''} onChange={atualizar} rows={8} />
                </label>
                <label className={`${styles.formField} ${styles.formWide}`}>
                    URL da imagem
                    <input className={styles.formInput} type="url" name="img" value={valores.img || ''} onChange={atualizar} placeholder="https://..." />
                </label>
                <label className={styles.formField}>
                    Categoria
                    <select className={styles.formInput} name="categoria" value={valores.categoria || ''} onChange={atualizar}>
                        <option value="">Selecione uma categoria</option>
                        {valores.categoria && !categorias.includes(valores.categoria) && (
                            <option value={valores.categoria}>{valores.categoria}</option>
                        )}
                        {categorias.map((categoria) => (
                            <option key={categoria} value={categoria}>{categoria}</option>
                        ))}
                    </select>
                </label>
                <label className={styles.formField}>
                    Fonte
                    <input className={styles.formInput} type="url" name="fonte" value={valores.fonte || ''} onChange={atualizar} placeholder="https://..." />
                </label>
                <label className={styles.formField}>
                    Data de publicação *
                    <input className={styles.formInput} type="date" name="data" value={valores.data || ''} onChange={atualizar} required />
                </label>
                <label className={styles.formField}>
                    Status
                    <span>
                        <input type="checkbox" name="publicada" checked={Boolean(valores.publicada)} onChange={atualizar} /> Publicar notícia
                    </span>
                </label>
            </div>
            <div className={styles.formActions}>
                <button className={styles.primaryButton} type="submit" disabled={salvando}>
                    {salvando ? 'Salvando...' : 'Salvar notícia'}
                </button>
                <Link className={styles.secondaryButton} href="/admin/noticias">Cancelar</Link>
            </div>
        </form>
    );
}
