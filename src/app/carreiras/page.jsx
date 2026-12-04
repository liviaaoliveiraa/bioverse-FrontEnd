import { chamarApi } from '../lib/api.js';
import CarreirasClient from './CarreirasClient';

export const dynamic = 'force-dynamic';

export const metadata = {
    title: 'Carreiras',
};

const CAMPOS_LISTA = ['cursos_relacionados', 'profissoes', 'habilidades'];

async function buscarCarreiras() {
    const dados = await chamarApi('/carreiras', { cache: 'no-store' });

    if (!Array.isArray(dados?.carreiras)) {
        throw new Error('A API retornou a lista de carreiras em um formato inválido.');
    }

    const carreiraInvalida = dados.carreiras.some((carreira) => (
        !carreira
        || !Number.isFinite(carreira.id)
        || typeof carreira.nome !== 'string'
        || typeof carreira.descricao !== 'string'
        || typeof carreira.area !== 'string'
        || typeof carreira.img !== 'string'
        || typeof carreira.salario_medio !== 'string'
        || CAMPOS_LISTA.some((campo) => (
            !Array.isArray(carreira[campo])
            || carreira[campo].some((item) => typeof item !== 'string')
        ))
    ));

    if (carreiraInvalida) {
        throw new Error('A API retornou uma carreira com dados inválidos.');
    }

    return dados.carreiras;
}

export default async function CarreirasPage() {
    let carreiras = [];
    let erroCarreiras = false;

    try {
        carreiras = await buscarCarreiras();
    } catch (erro) {
        console.error('Não foi possível carregar as carreiras do BioVerse:', erro);
        erroCarreiras = true;
    }

    return <CarreirasClient carreiras={carreiras} erroCarreiras={erroCarreiras} />;
}
