'use client';

import { motion } from 'framer-motion';
import { Section } from '../Section';

interface HowItWorksSectionProps {
    isLocked?: boolean;
}

const steps = [
    {
        number: '01',
        title: 'Sign Up',
        description: 'Create your account in seconds. No credit card required to get started with our free tier.',
    },
    {
        number: '02',
        title: 'Connect',
        description: 'Integrate with your existing tools through our extensive library of pre-built connectors.',
    },
    {
        number: '03',
        title: 'Configure',
        description: 'Customize workflows and settings to match your team processes and requirements.',
    },
    {
        number: '04',
        title: 'Launch',
        description: 'Go live in minutes and start seeing results immediately with real-time analytics.',
    },
];

export function HowItWorksSection({ isLocked = false }: HowItWorksSectionProps) {
    return (
        <Section id="how-it-works" isLocked={isLocked}>
            <div className="text-center mb-16">
                <motion.span
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    className="text-sm font-medium text-white/40 uppercase tracking-wider"
                >
                    How It Works
                </motion.span>
                <motion.h2
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.1 }}
                    className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mt-4"
                >
                    Simple. Fast. Powerful.
                </motion.h2>
            </div>

            <div className="relative">
                {/* Connector line */}
                <div className="hidden lg:block absolute top-16 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent" />

                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {steps.map((step, index) => (
                        <motion.div
                            key={step.number}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.1 * index }}
                            className="relative text-center"
                        >
                            {/* Number circle */}
                            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gradient-to-br from-white/10 to-white/5 border border-white/10 mb-6 relative z-10">
                                <span className="text-2xl font-bold text-white">{step.number}</span>
                            </div>

                            <h3 className="text-xl font-semibold text-white mb-3">{step.title}</h3>
                            <p className="text-white/60">{step.description}</p>

                            {/* Arrow for non-last items on larger screens */}
                            {index < steps.length - 1 && (
                                <div className="hidden lg:block absolute top-8 -right-4 text-white/20">
                                    <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M9 5l7 7-7 7" />
                                    </svg>
                                </div>
                            )}
                        </motion.div>
                    ))}
                </div>
            </div>
        </Section>
    );
}
