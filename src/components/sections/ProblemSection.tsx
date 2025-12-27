'use client';

import { motion } from 'framer-motion';
import { Section } from '../Section';

interface ProblemSectionProps {
    isLocked?: boolean;
}

const problems = [
    {
        icon: (
            <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
        ),
        title: 'Fragmented Solutions',
        description: 'Current tools are scattered across multiple platforms, creating inefficiencies and data silos that slow down teams.',
    },
    {
        icon: (
            <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 10V3L4 14h7v7l9-11h-7z" />
            </svg>
        ),
        title: 'Slow Implementation',
        description: 'Legacy systems take months to deploy and require extensive training, delaying time-to-value for organizations.',
    },
    {
        icon: (
            <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
            </svg>
        ),
        title: 'Limited Scalability',
        description: 'Traditional solutions struggle to handle growth, forcing companies to rebuild infrastructure as they expand.',
    },
];

export function ProblemSection({ isLocked = false }: ProblemSectionProps) {
    return (
        <Section id="problem" isLocked={isLocked}>
            <div className="text-center mb-16">
                <motion.span
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    className="text-sm font-medium text-white/40 uppercase tracking-wider"
                >
                    The Problem
                </motion.span>
                <motion.h2
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.1 }}
                    className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mt-4"
                >
                    Current Solutions Are Broken
                </motion.h2>
                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.2 }}
                    className="text-lg text-white/60 mt-4 max-w-2xl mx-auto"
                >
                    Businesses today face significant challenges with outdated technology stacks that cannot keep pace with modern demands.
                </motion.p>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
                {problems.map((problem, index) => (
                    <motion.div
                        key={problem.title}
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 * index }}
                        className="group relative p-8 rounded-2xl bg-gradient-to-b from-white/5 to-transparent border border-white/10 hover:border-white/20 transition-colors"
                    >
                        <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-red-500/20 to-orange-500/20 flex items-center justify-center text-white/80 mb-6">
                            {problem.icon}
                        </div>
                        <h3 className="text-xl font-semibold text-white mb-3">{problem.title}</h3>
                        <p className="text-white/60">{problem.description}</p>

                        {/* Decorative gradient */}
                        <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-red-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                    </motion.div>
                ))}
            </div>
        </Section>
    );
}
