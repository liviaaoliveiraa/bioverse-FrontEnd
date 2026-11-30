import { ArrowLeft, BookOpen } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import CenarioSapo from '../../components/CenarioSapo/CenarioSapo';
import styles from './not-found.module.css';

export default function NotFound() {
    return (
        <main className={styles.pagina}>
            <CenarioSapo />
            <section
                className={styles.cartao}
                aria-labelledby="titulo-not-found"
            >
                <div className={styles.ilustracao}>
                    <Image
                        src="/frog.gif"
                        alt="Um sapinho explorando o caminho"
                        width={300}
                        height={225}
                        unoptimized
                        priority
                        className={styles.sapo}
                    />
                </div>

                <p className={styles.codigo}>Erro 404</p>
                <h1 id="titulo-not-found" className={styles.titulo}>
                    Parece que você se perdeu!
                </h1>
                <p className={styles.descricao}>
                    Essa página não está por aqui. Que tal voltar para a trilha
                    e continuar explorando o BioVerse?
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
