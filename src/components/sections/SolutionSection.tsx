'use client';

import { motion } from 'framer-motion';
import { Section } from '../Section';

interface SolutionSectionProps {
    isLocked?: boolean;
}

const features = [
    {
        title: 'Unified Platform',
        description: 'All your tools in one place, eliminating data silos and streamlining workflows.',
    },
    {
        title: 'Instant Deployment',
        description: 'Get up and running in minutes with our intuitive onboarding process.',
    },
    {
        title: 'Enterprise Security',
        description: 'Bank-grade encryption and compliance certifications protect your data.',
    },
    {
        title: 'Infinite Scalability',
        description: 'Our architecture grows with you, from startup to enterprise scale.',
    },
];

export function SolutionSection({ isLocked = false }: SolutionSectionProps) {
    return (
        <Section id="solution" isLocked={isLocked}>
            <div className="grid lg:grid-cols-2 gap-16 items-center">
                {/* Visual */}
                <motion.div
                    initial={{ opacity: 0, x: -40 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    className="relative"
                >
                    <div className="aspect-square max-w-md mx-auto relative">
                        {/* Background gradient */}
                        <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/20 via-cyan-500/10 to-transparent rounded-3xl blur-xl" />

                        {/* SVG Illustration */}
                        <svg
                            viewBox="0 0 400 400"
                            className="w-full h-full relative z-10"
                            fill="none"
                        >
                            {/* Main container */}
                            <rect x="50" y="50" width="300" height="300" rx="24" fill="white" fillOpacity="0.02" stroke="white" strokeOpacity="0.1" strokeWidth="2" />

                            {/* Feature blocks */}
                            <rect x="80" y="80" width="140" height="90" rx="12" fill="white" fillOpacity="0.05" stroke="white" strokeOpacity="0.15" />
                            <rect x="80" y="190" width="140" height="90" rx="12" fill="white" fillOpacity="0.05" stroke="white" strokeOpacity="0.15" />
                            <rect x="180" y="130" width="140" height="90" rx="12" fill="white" fillOpacity="0.08" stroke="white" strokeOpacity="0.2" />
                            <rect x="180" y="240" width="140" height="90" rx="12" fill="white" fillOpacity="0.05" stroke="white" strokeOpacity="0.15" />

                            {/* Checkmarks */}
                            <circle cx="110" cy="120" r="12" fill="url(#solutionGradient)" />
                            <path d="M105 120L108 123L115 116" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />

                            <circle cx="110" cy="230" r="12" fill="url(#solutionGradient)" />
                            <path d="M105 230L108 233L115 226" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />

                            <circle cx="210" cy="170" r="12" fill="url(#solutionGradient)" />
                            <path d="M205 170L208 173L215 166" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />

                            <circle cx="210" cy="280" r="12" fill="url(#solutionGradient)" />
                            <path d="M205 280L208 283L215 276" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />

                            {/* Lines placeholder */}
                            <rect x="130" y="115" width="70" height="6" rx="3" fill="white" fillOpacity="0.2" />
                            <rect x="130" y="128" width="50" height="4" rx="2" fill="white" fillOpacity="0.1" />

                            <defs>
                                <linearGradient id="solutionGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                                    <stop offset="0%" stopColor="#10B981" />
                                    <stop offset="100%" stopColor="#06B6D4" />
                                </linearGradient>
                            </defs>
                        </svg>
                    </div>
                </motion.div>

                {/* Content */}
                <div>
                    <motion.span
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        viewport={{ once: true }}
                        className="text-sm font-medium text-white/40 uppercase tracking-wider"
                    >
                        The Solution
                    </motion.span>
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 }}
                        className="text-3xl sm:text-4xl font-bold text-white mt-4 mb-6"
                    >
                        A Better Way Forward
                    </motion.h2>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.2 }}
                        className="text-lg text-white/60 mb-8"
                    >
                        Our platform reimagines how businesses operate, combining powerful automation with an intuitive interface that teams actually love using.
                    </motion.p>

                    <div className="grid sm:grid-cols-2 gap-6">
                        {features.map((feature, index) => (
                            <motion.div
                                key={feature.title}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: 0.1 * index }}
                                className="flex gap-4"
                            >
                                <div className="flex-shrink-0 w-6 h-6 rounded-full bg-gradient-to-br from-emerald-500 to-cyan-500 flex items-center justify-center">
                                    <svg className="w-3 h-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                                    </svg>
                                </div>
                                <div>
                                    <h4 className="text-white font-medium mb-1">{feature.title}</h4>
                                    <p className="text-sm text-white/50">{feature.description}</p>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </div>
        </Section>
    );
}
