import { requireAdmin } from '../../../lib/auth.js';
import styles from '../admin.module.css';
import { listarNoticiasAdmin } from './actions.js';
import NoticiasTable from './NoticiasTable.jsx';

export const metadata = {
    title: 'Gerenciar notícias',
};

export default async function AdminNoticiasPage() {
    await requireAdmin();
    let noticias = [];
    let erro = '';

    try {
        const resposta = await listarNoticiasAdmin();
        noticias = Array.isArray(resposta) ? resposta : resposta?.noticias;
        if (!Array.isArray(noticias)) throw new Error('A API retornou uma lista em formato inválido.');
    } catch (falha) {
        erro = falha instanceof Error ? falha.message : 'Não foi possível carregar as notícias.';
    }

    return <>
        <div className={styles.pageHeading}>
            <div>
                <h1>Notícias</h1>
                <p>Gerencie publicações, rascunhos e atualizações do portal.</p>
            </div>
        </div>
        {erro
            ? <div className={styles.errorState} role="alert">Erro ao carregar notícias: {erro}</div>
            : <NoticiasTable noticias={noticias} />}
    </>;
}
