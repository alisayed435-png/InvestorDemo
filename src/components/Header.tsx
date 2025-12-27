'use client';

import { useState } from 'react';
import { Logo } from './Logo';
import { Button } from './ui/Button';
import { EmailModal } from './EmailModal';
import { logout } from '@/app/actions/auth';

interface HeaderProps {
    isAuthenticated: boolean;
}

export function Header({ isAuthenticated }: HeaderProps) {
    const [showModal, setShowModal] = useState(false);
    const [isLoggingOut, setIsLoggingOut] = useState(false);

    const handleLogout = async () => {
        setIsLoggingOut(true);
        await logout();
        setIsLoggingOut(false);
    };

    return (
        <>
            <header className="fixed top-0 left-0 right-0 z-50 bg-black/80 backdrop-blur-md border-b border-white/10">
                <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
                    <Logo />

                    <div className="flex items-center gap-4">
                        {/* Investor Only Badge */}
                        <span className="hidden sm:inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-xs text-white/60">
                            <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                                <path fillRule="evenodd" d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z" clipRule="evenodd" />
                            </svg>
                            Investor Only
                        </span>

                        {isAuthenticated ? (
                            <Button
                                variant="secondary"
                                size="sm"
                                onClick={handleLogout}
                                isLoading={isLoggingOut}
                            >
                                Logout
                            </Button>
                        ) : (
                            <Button
                                variant="primary"
                                size="sm"
                                onClick={() => setShowModal(true)}
                            >
                                Request Access
                            </Button>
                        )}
                    </div>
                </div>
            </header>

            {showModal && <EmailModal onClose={() => setShowModal(false)} />}
        </>
    );
}
