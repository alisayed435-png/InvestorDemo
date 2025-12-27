'use client';

import { useState, useTransition } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Button } from './ui/Button';
import { Input } from './ui/Input';
import { submitEmail, demoLogin } from '@/app/actions/auth';

interface EmailModalProps {
    onClose: () => void;
}

export function EmailModal({ onClose }: EmailModalProps) {
    const [error, setError] = useState<string | null>(null);
    const [isPending, startTransition] = useTransition();
    const [isDemoLoading, setIsDemoLoading] = useState(false);

    const handleSubmit = async (formData: FormData) => {
        setError(null);
        startTransition(async () => {
            const result = await submitEmail(formData);
            if (result.success) {
                onClose();
            } else {
                setError(result.error || 'An error occurred');
            }
        });
    };

    const handleDemoLogin = async () => {
        setIsDemoLoading(true);
        const result = await demoLogin();
        if (result.success) {
            onClose();
        } else {
            setError(result.error || 'An error occurred');
        }
        setIsDemoLoading(false);
    };

    return (
        <AnimatePresence>
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="fixed inset-0 z-50 flex items-center justify-center p-4"
            >
                {/* Backdrop */}
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="absolute inset-0 bg-black/80 backdrop-blur-sm"
                    onClick={onClose}
                />

                {/* Modal */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.95, y: 20 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.95, y: 20 }}
                    transition={{ type: 'spring', damping: 25, stiffness: 300 }}
                    className="relative w-full max-w-md bg-gradient-to-b from-gray-900 to-black border border-white/10 rounded-2xl p-8 shadow-2xl"
                >
                    {/* Close button */}
                    <button
                        onClick={onClose}
                        className="absolute top-4 right-4 text-white/40 hover:text-white transition-colors"
                    >
                        <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                        </svg>
                    </button>

                    {/* Content */}
                    <div className="text-center mb-8">
                        <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-white/5 border border-white/10 mb-4">
                            <svg className="w-8 h-8 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                            </svg>
                        </div>
                        <h2 className="text-2xl font-bold text-white mb-2">
                            Investor Access
                        </h2>
                        <p className="text-white/60 text-sm">
                            Enter your email to view the full investor deck.
                        </p>
                    </div>

                    {/* Form */}
                    <form action={handleSubmit} className="space-y-4">
                        {/* Honeypot field - hidden from users */}
                        <input
                            type="text"
                            name="website"
                            tabIndex={-1}
                            autoComplete="off"
                            className="absolute opacity-0 pointer-events-none"
                            aria-hidden="true"
                        />

                        <Input
                            type="email"
                            name="email"
                            label="Email Address"
                            placeholder="you@company.com"
                            required
                            autoFocus
                            error={error || undefined}
                        />

                        <Button
                            type="submit"
                            variant="primary"
                            size="lg"
                            className="w-full"
                            isLoading={isPending}
                        >
                            Get Access
                        </Button>
                    </form>

                    {/* Divider */}
                    <div className="relative my-6">
                        <div className="absolute inset-0 flex items-center">
                            <div className="w-full border-t border-white/10" />
                        </div>
                        <div className="relative flex justify-center text-sm">
                            <span className="px-4 bg-gray-900 text-white/40">or</span>
                        </div>
                    </div>

                    {/* Demo button */}
                    <Button
                        type="button"
                        variant="ghost"
                        size="md"
                        className="w-full"
                        onClick={handleDemoLogin}
                        isLoading={isDemoLoading}
                    >
                        Continue with Demo Access
                    </Button>

                    {/* Privacy note */}
                    <p className="text-center text-xs text-white/40 mt-6">
                        Your information is kept private and secure.
                        <br />
                        We do not share your data with third parties.
                    </p>
                </motion.div>
            </motion.div>
        </AnimatePresence>
    );
}
