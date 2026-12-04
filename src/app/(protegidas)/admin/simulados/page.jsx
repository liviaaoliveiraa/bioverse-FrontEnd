import { requireAdmin } from '../../../lib/auth.js';
import styles from '../admin.module.css';
import { listarSimuladosAdmin } from './actions.js';
import SimuladosTable from './SimuladosTable.jsx';

export const metadata = {
    title: 'Gerenciar simulados',
};

export default async function AdminSimuladosPage() {
    await requireAdmin();
    let simulados = [];
    let erro = '';

    try {
        const resposta = await listarSimuladosAdmin();
        simulados = Array.isArray(resposta) ? resposta : resposta?.simulados;
        if (!Array.isArray(simulados)) {
            throw new Error('A API retornou uma lista de simulados em formato inválido.');
        }
        if (simulados.some((simulado) => (
            !simulado
            || !Number.isFinite(simulado.id)
            || typeof simulado.titulo !== 'string'
            || typeof simulado.publicado !== 'boolean'
        ))) {
            throw new Error('A API retornou um simulado com dados inválidos.');
        }
    } catch (falha) {
        erro = falha instanceof Error ? falha.message : 'Não foi possível carregar os simulados.';
    }

    return (
        <>
            <div className={styles.pageHeading}>
                <div>
                    <h1>Simulados</h1>
                    <p>Selecione um simulado existente para adicionar e organizar questões e alternativas.</p>
                </div>
            </div>
            {erro
                ? <div className={styles.errorState} role="alert">Erro ao carregar simulados: {erro}</div>
                : <SimuladosTable simulados={simulados} />}
        </>
    );
}
