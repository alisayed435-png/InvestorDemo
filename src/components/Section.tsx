'use client';

import { ReactNode, useRef } from 'react';
import { motion, useInView } from 'framer-motion';

interface SectionProps {
    id: string;
    children: ReactNode;
    className?: string;
    isLocked?: boolean;
}

export function Section({ id, children, className = '', isLocked = false }: SectionProps) {
    const ref = useRef<HTMLElement>(null);
    const isInView = useInView(ref, { once: true, margin: '-100px' });

    return (
        <section
            id={id}
            ref={ref}
            className={`min-h-screen flex items-center justify-center relative ${className}`}
        >
            <motion.div
                initial={{ opacity: 0, y: 40 }}
                animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
                transition={{ duration: 0.8, ease: 'easeOut' }}
                className="w-full max-w-7xl mx-auto px-6 py-24"
            >
                {children}
            </motion.div>

            {/* Lock overlay for unauthenticated sections */}
            {isLocked && (
                <div className="absolute inset-0 backdrop-blur-lg bg-black/60 flex items-center justify-center z-10">
                    <div className="text-center">
                        <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-white/5 border border-white/10 mb-4">
                            <svg className="w-8 h-8 text-white/40" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                            </svg>
                        </div>
                        <p className="text-white/60 text-sm">
                            Request access to view this section
                        </p>
                    </div>
                </div>
            )}
        </section>
    );
}
