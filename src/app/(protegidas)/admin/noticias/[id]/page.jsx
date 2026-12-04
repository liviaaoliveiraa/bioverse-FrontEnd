import { requireAdmin } from '../../../../lib/auth.js';
import styles from '../../admin.module.css';
import { buscarNoticiaAdmin, listarCategoriasNoticiasAdmin } from '../actions.js';
import NoticiaForm from '../NoticiaForm.jsx';

export const metadata = {
    title: 'Editar notícia',
};

export default async function EditarNoticiaPage({ params }) {
    await requireAdmin();
    const { id } = await params;
    let noticia;
    let erro = '';
    let categorias = [];
    let erroCategorias = '';
    try {
        const resposta = await buscarNoticiaAdmin(id);
        noticia = resposta?.noticia ?? resposta?.data ?? resposta;
        if (!noticia || String(noticia.id) !== String(id)) {
            throw new Error('A notícia solicitada não foi encontrada.');
        }
    } catch (falha) {
        erro = falha instanceof Error ? falha.message : 'Não foi possível carregar a notícia.';
    }
    try {
        categorias = await listarCategoriasNoticiasAdmin();
    } catch (falha) {
        erroCategorias = falha instanceof Error
            ? falha.message
            : 'Não foi possível carregar as categorias.';
    }

    return <>
        <div className={styles.pageHeading}>
            <div>
                <h1>Editar notícia</h1>
                <p>Atualize as informações da publicação.</p>
            </div>
        </div>
        {erro
            ? <div className={styles.errorState} role="alert">{erro}</div>
            : <>
                {erroCategorias && <div className={styles.errorState} role="alert">Não foi possível carregar as categorias. {erroCategorias}</div>}
                <NoticiaForm noticia={noticia} id={id} categorias={categorias} />
            </>}
    </>;
}
