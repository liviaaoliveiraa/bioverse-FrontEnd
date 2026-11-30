import { auth, clerkClient } from '@clerk/nextjs/server';
import { redirect } from 'next/navigation';
import { isSeedAdministrator } from './seedAdmin.js';

export async function requireAdmin() {
    const { userId } = await auth();
    if (!userId) redirect('/cadastro');

    const client = await clerkClient();
    const user = await client.users.getUser(userId);

    if (!(await isSeedAdministrator(user))) {
        redirect('/acesso-negado');
    }

    return userId;
}
