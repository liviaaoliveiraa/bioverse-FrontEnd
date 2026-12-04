import { redirect } from 'next/navigation';

export const metadata = {
    title: 'Entrar no painel',
};

export default function AdminLoginRedirect() {
    redirect('/cadastro');
}
