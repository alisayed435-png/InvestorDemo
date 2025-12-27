import { cookies } from 'next/headers';
import { getIronSession } from 'iron-session';
import { SessionData, sessionOptions, defaultSession } from './session';

export async function getSession() {
    const cookieStore = await cookies();
    const session = await getIronSession<SessionData>(cookieStore, sessionOptions);

    if (!session.isLoggedIn) {
        session.isLoggedIn = defaultSession.isLoggedIn;
    }

    return session;
}

export async function isAuthenticated(): Promise<boolean> {
    const session = await getSession();
    return session.isLoggedIn === true;
}

export async function login(email: string) {
    const session = await getSession();
    session.email = email;
    session.isLoggedIn = true;
    await session.save();
}

export async function logout() {
    const session = await getSession();
    session.destroy();
}
