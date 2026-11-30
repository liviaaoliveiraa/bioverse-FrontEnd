import { SignOutButton } from '@clerk/nextjs';
import { currentUser } from '@clerk/nextjs/server';
import { ArrowLeft, LogOut } from 'lucide-react';
import Link from 'next/link';
import { redirect } from 'next/navigation';
import CenarioSapo from '../../components/CenarioSapo/CenarioSapo';
import styles from './perfil.module.css';

export default async function PerfilPage() {
    const user = await currentUser();
    if (!user) {
        redirect('/login');
    }

    const nome = user.fullName?.trim() || user.username || 'Usuário BioVerse';
    const email =
        user.primaryEmailAddress?.emailAddress
        || user.emailAddresses[0]?.emailAddress
        || 'E-mail não disponível';
    const inicial = nome[0]?.toLocaleUpperCase('pt-BR') || 'U';

    return (
        <main className={styles.page}>
            <div className={styles.fundoCenario}>
                <CenarioSapo preserveAspectRatio="none" />
            </div>
            <section className={styles.card} aria-labelledby="perfil-title">
                <header className={styles.heading}>
                    <div className={styles.avatar} aria-hidden="true">{inicial}</div>
                    <div>
                        <p className={styles.eyebrow}>CONTA BIOVERSE</p>
                        <h1 id="perfil-title">Meu perfil</h1>
                        <p className={styles.name}>{nome}</p>
                    </div>
                </header>

                <dl className={styles.details}>
                    <div className={styles.detail}>
                        <dt>Nome</dt>
                        <dd>{nome}</dd>
                    </div>
                    <div className={styles.detail}>
                        <dt>E-mail</dt>
                        <dd>{email}</dd>
                    </div>
                </dl>

                <div className={styles.actions}>
                    <SignOutButton redirectUrl="/login">
                        <button className={styles.logoutButton} type="button">
                            <LogOut size={18} aria-hidden="true" />
                            Sair da conta
                        </button>
                    </SignOutButton>
                    <Link className={styles.backLink} href="/">
                        <ArrowLeft size={17} aria-hidden="true" />
                        Voltar ao início
                    </Link>
                </div>
            </section>
        </main>
    );
}
