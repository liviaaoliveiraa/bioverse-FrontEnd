import './globals.css';
import { ptBR } from '@clerk/localizations';
import { ClerkProvider } from '@clerk/nextjs';
import { Toaster } from 'react-hot-toast';
import SiteFooter from '../components/Footer/SiteFooter.jsx';
import Header from '../components/Header/Header';

export const metadata = {
    title: {
        default: 'BioVerse',
        template: '%s | BioVerse',
    },
    icons: {
        icon: '/elemento.png',
    },
};

export default function RootLayout({ children }) {
    return (
        <html lang="pt-BR">
            <body>
                <ClerkProvider
                    localization={ptBR}
                    signInUrl="/login"
                    signInFallbackRedirectUrl="/perfil"
                >
                    <Header>
                        <div style={{ flex: 1 }}>{children}</div>
                        <SiteFooter />
                    </Header>
                    <Toaster />
                </ClerkProvider>
            </body>
        </html>
    );
}
