import { ArrowLeft } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import CenarioSakura from '../../components/CenarioSakura/CenarioSakura';
import styles from './acesso-negado.module.css';

export const metadata = {
    title: 'Acesso negado',
};

export default function AcessoNegadoPage() {
    return (
        <main className={styles.pagina}>
            <CenarioSakura />
            <section
                className={styles.cartao}
                aria-labelledby="titulo-acesso-negado"
            >
                <div className={styles.ilustracao}>
                    <Image
                        src="/axoloti.gif"
                        alt="Um axolote explorando o BioVerse"
                        width={300}
                        height={225}
                        unoptimized
                        priority
                        className={styles.axolote}
                    />
                </div>

                <p className={styles.codigo}>Erro 403</p>
                <h1 id="titulo-acesso-negado" className={styles.titulo}>
                    Acesso negado
                </h1>
                <p className={styles.descricao}>
                    Você não tem permissão para acessar esta área. Volte ao
                    início e continue explorando o BioVerse.
                </p>

                <div className={styles.acoes}>
                    <Link href="/" className={styles.botaoPrincipal}>
                        <ArrowLeft size={18} aria-hidden="true" />
                        Voltar ao início
                    </Link>
                </div>
            </section>
        </main>
    );
}
