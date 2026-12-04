import { requireAdmin } from '../../../../lib/auth.js';
import styles from '../../admin.module.css';
import { listarCategoriasNoticiasAdmin } from '../actions.js';
import NoticiaForm from '../NoticiaForm.jsx';

export const metadata = {
    title: 'Cadastrar notícia',
};

export default async function NovaNoticiaPage() {
    await requireAdmin();
    let categorias = [];
    let erroCategorias = '';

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
                <h1>Nova notícia</h1>
                <p>Preencha os dados para publicar uma notícia no BioVerse.</p>
            </div>
        </div>
        {erroCategorias && <div className={styles.errorState} role="alert">Não foi possível carregar as categorias. {erroCategorias}</div>}
        <NoticiaForm categorias={categorias} />
    </>;
}
