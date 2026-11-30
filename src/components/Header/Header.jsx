'use client';

import { useUser } from '@clerk/nextjs';
import { Menu, Search, UserRound } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import Drawer from '../Drawer/Drawer';
import styles from './Header.module.css';

export default function Header({ children }) {
    const [isDrawerOpen, setIsDrawerOpen] = useState(false);
    const [isScrolled, setIsScrolled] = useState(false);
    const [isSearchOpen, setIsSearchOpen] = useState(false);
    const [searchQuery, setSearchQuery] = useState('');

    const searchInputRef = useRef(null);
    const pathname = usePathname();
    const router = useRouter();

    const { isLoaded, isSignedIn } = useUser();

    const isAdminRoute = pathname.startsWith('/admin');
    const isNewsPage = pathname === '/noticias' || pathname.startsWith('/noticias/');
    const isNewsListing = pathname === '/noticias';
    const profileHref = isLoaded && isSignedIn ? '/perfil' : '/login';

    const openDrawer = () => setIsDrawerOpen(true);
    const closeDrawer = () => setIsDrawerOpen(false);

    const handleNavigation = (event, destination) => {
        if (destination === '/' || (isLoaded && isSignedIn)) return;

        event.preventDefault();
        closeDrawer();
        router.push('/login');
    };

    useEffect(() => {
        if (isSearchOpen) {
            searchInputRef.current?.focus();
        }
    }, [isSearchOpen]);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 15);
        };

        handleScroll();
        window.addEventListener('scroll', handleScroll, { passive: true });

        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const handleSearch = (event) => {
        event.preventDefault();

        const pesquisa = searchQuery.trim();

        if (!pesquisa) return;

        const termo = pesquisa
            .normalize('NFD')
            .replace(/[\u0300-\u036f]/g, '')
            .toLowerCase();

        const paginas = [
            {
                palavras: ['noticia', 'noticias', 'ciencia', 'descobertas', 'pesquisa cientifica'],
                rota: '/noticias',
            },
            {
                palavras: ['carreira', 'carreiras', 'profissao', 'profissoes', 'trabalho'],
                rota: '/carreiras',
            },
            {
                palavras: ['dica', 'dicas', 'estudo', 'estudos', 'aprendizado'],
                rota: '/dicas',
            },
            {
                palavras: ['estagio', 'estagios', 'oportunidade', 'oportunidades'],
                rota: '/estagios',
            },
            {
                palavras: ['simulado', 'simulados', 'questao', 'questoes', 'prova'],
                rota: '/simulado',
            },
            {
                palavras: ['video', 'videos', 'videoaula', 'videoaulas'],
                rota: '/videos',
            },
            {
                palavras: ['sobre', 'equipe', 'projeto', 'bioverse', 'quem somos'],
                rota: '/sobre',
            },
        ];

        const paginaEncontrada = paginas.find((pagina) =>
            pagina.palavras.some((palavra) => termo.includes(palavra))
        );

        const destino = paginaEncontrada
            ? paginaEncontrada.rota
            : `/noticias?busca=${encodeURIComponent(pesquisa)}`;

        setIsSearchOpen(false);
        if (!isLoaded || !isSignedIn) {
            router.push('/login');
            return;
        }

        router.push(destino);
    };

    return (
        <>
            {!isAdminRoute && (
                <header
                    className={`${styles.header} ${isNewsPage ? styles.newsHeader : ''} ${isNewsListing ? styles.newsListingHeader : ''} ${isScrolled ? styles.scrolled : styles.top}`}
                >
                    <div className={styles.container}>
                        <div className={styles.leftGroup}>
                            <button
                                type="button"
                                onClick={openDrawer}
                                className={styles.iconBtn}
                                aria-label="Abrir menu"
                            >
                                <Menu size={24} aria-hidden="true" />
                            </button>

                            <div
                                className={`${styles.searchControl} ${isSearchOpen ? styles.searchControlOpen : ''}`}
                            >
                                <button
                                    type="button"
                                    onClick={() => {
                                        if (isSearchOpen && searchQuery.trim()) {
                                            handleSearch({ preventDefault: () => {} });
                                        } else {
                                            setIsSearchOpen((prev) => !prev);
                                        }
                                    }}
                                    className={styles.iconBtn}
                                    aria-label={isSearchOpen ? 'Pesquisar ou fechar pesquisa' : 'Abrir pesquisa'}
                                    aria-expanded={isSearchOpen}
                                    aria-controls="header-search"
                                >
                                    <Search size={24} aria-hidden="true" />
                                </button>

                                <form onSubmit={handleSearch}>
                                    <input
                                        ref={searchInputRef}
                                        id="header-search"
                                        type="search"
                                        className={styles.searchInput}
                                        placeholder="Pesquisar..."
                                        aria-label="Pesquisar"
                                        aria-hidden={!isSearchOpen}
                                        tabIndex={isSearchOpen ? 0 : -1}
                                        value={searchQuery}
                                        onChange={(event) => setSearchQuery(event.target.value)}
                                        onKeyDown={(event) => {
                                            if (event.key === 'Escape') {
                                                setIsSearchOpen(false);
                                            }
                                        }}
                                    />
                                </form>
                            </div>
                        </div>

                        <Link
                            href={profileHref}
                            className={styles.iconBtn}
                            aria-label={isLoaded && isSignedIn ? 'Meu perfil' : 'Entrar'}
                        >
                            <UserRound size={24} aria-hidden="true" />
                        </Link>
                    </div>
                </header>
            )}

            <div className={`${styles.pageShell} ${isNewsPage ? styles.newsPageShell : ''} ${isNewsListing ? styles.newsListingShell : ''}`}>
                <Drawer
                    isOpen={isDrawerOpen}
                    onClose={closeDrawer}
                    onNavigate={handleNavigation}
                />
                {children}
            </div>
        </>
    );
}