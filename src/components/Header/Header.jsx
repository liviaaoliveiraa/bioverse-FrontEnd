'use client';

import { useUser } from '@clerk/nextjs';
import { Menu, Search, UserRound } from 'lucide-react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useCallback, useEffect, useRef, useState } from 'react';
import Drawer from '../Drawer/Drawer';
import styles from './Header.module.css';

function normalizarTexto(texto) {
    return texto
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .toLocaleLowerCase('pt-BR');
}

function encontrarTextoNaPagina(pesquisa) {
    const termo = normalizarTexto(pesquisa);
    const raiz = document.body;
    const selecaoAtual = window.getSelection();
    selecaoAtual?.removeAllRanges();
    window.CSS?.highlights?.delete('page-search-result');

    const arvore = document.createTreeWalker(raiz, NodeFilter.SHOW_TEXT, {
        acceptNode(no) {
            const elemento = no.parentElement;
            if (
                !no.nodeValue?.trim()
                || elemento?.closest('header, script, style, noscript, [aria-hidden="true"], [role="status"]')
                || !elemento?.getClientRects().length
            ) {
                return NodeFilter.FILTER_REJECT;
            }

            return NodeFilter.FILTER_ACCEPT;
        },
    });

    let no = arvore.nextNode();
    while (no) {
        const textoOriginal = no.nodeValue;
        let textoNormalizado = '';
        const intervalos = [];
        let deslocamento = 0;

        for (const caractere of textoOriginal) {
            const trechoNormalizado = normalizarTexto(caractere);
            textoNormalizado += trechoNormalizado;
            for (let indice = 0; indice < trechoNormalizado.length; indice += 1) {
                intervalos.push({
                    inicio: deslocamento,
                    fim: deslocamento + caractere.length,
                });
            }
            deslocamento += caractere.length;
        }

        const indice = textoNormalizado.indexOf(termo);
        if (indice >= 0) {
            const inicio = intervalos[indice]?.inicio;
            const fim = intervalos[indice + termo.length - 1]?.fim;
            if (inicio !== undefined && fim !== undefined) {
                const intervalo = document.createRange();
                intervalo.setStart(no, inicio);
                intervalo.setEnd(no, fim);

                if (window.CSS?.highlights && typeof window.Highlight === 'function') {
                    window.CSS.highlights.set('page-search-result', new window.Highlight(intervalo));
                } else {
                    const selecao = window.getSelection();
                    if (!selecao) return false;
                    selecao.addRange(intervalo);
                }

                const destino = no.parentElement.closest('h1, h2, h3, h4, h5, h6, p, li, article, section, div')
                    || no.parentElement;
                destino?.scrollIntoView({
                    behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth',
                    block: 'center',
                });
                return true;
            }
        }

        no = arvore.nextNode();
    }

    return false;
}

export default function Header({ children }) {
    const [isDrawerOpen, setIsDrawerOpen] = useState(false);
    const [isScrolled, setIsScrolled] = useState(false);
    const [isSearchOpen, setIsSearchOpen] = useState(false);
    const [searchQuery, setSearchQuery] = useState('');

    const searchInputRef = useRef(null);
    const previousSignedInRef = useRef(null);
    const pathname = usePathname();
    const router = useRouter();

    const { isLoaded, isSignedIn } = useUser();

    const isAdminRoute = pathname.startsWith('/admin');
    const isNewsPage = pathname === '/noticias' || pathname.startsWith('/noticias/');
    const isNewsListing = pathname === '/noticias';
    const profileHref = isLoaded && isSignedIn ? '/perfil' : '/login';
    const [searchMessage, setSearchMessage] = useState('');

    const openDrawer = () => setIsDrawerOpen(true);
    const closeDrawer = useCallback(() => setIsDrawerOpen(false), []);

    const handleNavigation = (event, destination) => {
        if (destination === '/' || (isLoaded && isSignedIn)) return;

        event.preventDefault();
        closeDrawer();
        router.push('/login');
    };

    useEffect(() => {
        if (pathname) closeDrawer();
    }, [pathname, closeDrawer]);

    useEffect(() => {
        if (!isLoaded) return;

        if (previousSignedInRef.current === false && isSignedIn) {
            window.location.reload();
        }

        previousSignedInRef.current = isSignedIn;
    }, [isLoaded, isSignedIn]);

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
        event?.preventDefault();

        const pesquisa = searchQuery.trim();

        if (!pesquisa) return;

        if (encontrarTextoNaPagina(pesquisa)) {
            setSearchMessage('');
            setIsSearchOpen(false);
            return;
        }

        setSearchMessage(`Nenhum resultado para “${pesquisa}” nesta página.`);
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
                                            handleSearch();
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
                                        onChange={(event) => {
                                            setSearchQuery(event.target.value);
                                            setSearchMessage('');
                                        }}
                                        onKeyDown={(event) => {
                                            if (event.key === 'Escape') {
                                                setIsSearchOpen(false);
                                                setSearchMessage('');
                                            }
                                        }}
                                    />
                                    {searchMessage && (
                                        <span className={styles.searchStatus} role="status">
                                            {searchMessage}
                                        </span>
                                    )}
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