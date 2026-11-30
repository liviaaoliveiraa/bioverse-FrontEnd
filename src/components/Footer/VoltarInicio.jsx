'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ArrowLeft } from 'lucide-react';
import styles from './Footer.module.css';

export default function VoltarInicio() {
    const pathname = usePathname();
    const content = (
        <>
            <ArrowLeft size={16} aria-hidden="true" />
            <span>Voltar para o início</span>
        </>
    );

    if (pathname === '/') {
        return (
            <button
                type="button"
                className={styles.homeButton}
                onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            >
                {content}
            </button>
        );
    }

    return (
        <Link href="/#top" className={styles.homeButton}>
            {content}
        </Link>
    );
}
