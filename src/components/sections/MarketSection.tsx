'use client';

import { motion } from 'framer-motion';
import { Section } from '../Section';

interface MarketSectionProps {
    isLocked?: boolean;
}

const marketStats = [
    { value: '$150B', label: 'Total Addressable Market' },
    { value: '$45B', label: 'Serviceable Addressable Market' },
    { value: '$8B', label: 'Serviceable Obtainable Market' },
];

export function MarketSection({ isLocked = false }: MarketSectionProps) {
    return (
        <Section id="market" isLocked={isLocked}>
            <div className="grid lg:grid-cols-2 gap-16 items-center">
                {/* Content */}
                <div>
                    <motion.span
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        viewport={{ once: true }}
                        className="text-sm font-medium text-white/40 uppercase tracking-wider"
                    >
                        Market Opportunity
                    </motion.span>
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 }}
                        className="text-3xl sm:text-4xl font-bold text-white mt-4 mb-6"
                    >
                        Massive Market Potential
                    </motion.h2>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.2 }}
                        className="text-lg text-white/60 mb-8"
                    >
                        The global enterprise software market is undergoing rapid transformation. Digital-first companies are demanding modern solutions that legacy vendors cannot provide, creating a multi-billion dollar opportunity.
                    </motion.p>

                    <div className="space-y-6">
                        {marketStats.map((stat, index) => (
                            <motion.div
                                key={stat.label}
                                initial={{ opacity: 0, x: -20 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: 0.1 * index }}
                                className="flex items-center gap-4"
                            >
                                <div className="text-3xl font-bold text-white">{stat.value}</div>
                                <div className="text-white/60">{stat.label}</div>
                            </motion.div>
                        ))}
                    </div>
                </div>

                {/* Visual - Market size chart */}
                <motion.div
                    initial={{ opacity: 0, x: 40 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    className="relative"
                >
                    <div className="aspect-square max-w-md mx-auto relative">
                        {/* Background glow */}
                        <div className="absolute inset-0 bg-gradient-to-br from-violet-500/20 via-fuchsia-500/10 to-transparent rounded-full blur-3xl" />

                        {/* TAM/SAM/SOM circles */}
                        <svg
                            viewBox="0 0 400 400"
                            className="w-full h-full relative z-10"
                            fill="none"
                        >
                            {/* TAM - Largest */}
                            <circle
                                cx="200"
                                cy="200"
                                r="160"
                                fill="url(#marketGradient1)"
                                fillOpacity="0.1"
                                stroke="white"
                                strokeOpacity="0.2"
                                strokeWidth="2"
                            />
                            <text x="200" y="60" textAnchor="middle" fill="white" fillOpacity="0.6" fontSize="12" fontWeight="500">
                                TAM: $150B
                            </text>

                            {/* SAM - Medium */}
                            <circle
                                cx="200"
                                cy="200"
                                r="110"
                                fill="url(#marketGradient2)"
                                fillOpacity="0.15"
                                stroke="white"
                                strokeOpacity="0.3"
                                strokeWidth="2"
                            />
                            <text x="200" y="105" textAnchor="middle" fill="white" fillOpacity="0.7" fontSize="12" fontWeight="500">
                                SAM: $45B
                            </text>

                            {/* SOM - Smallest */}
                            <circle
                                cx="200"
                                cy="200"
                                r="60"
                                fill="url(#marketGradient3)"
                                fillOpacity="0.3"
                                stroke="white"
                                strokeOpacity="0.5"
                                strokeWidth="2"
                            />
                            <text x="200" y="200" textAnchor="middle" fill="white" fontSize="14" fontWeight="600">
                                SOM
                            </text>
                            <text x="200" y="218" textAnchor="middle" fill="white" fillOpacity="0.8" fontSize="12">
                                $8B
                            </text>

                            <defs>
                                <radialGradient id="marketGradient1" cx="50%" cy="50%" r="50%">
                                    <stop offset="0%" stopColor="#8B5CF6" stopOpacity="0.3" />
                                    <stop offset="100%" stopColor="#8B5CF6" stopOpacity="0" />
                                </radialGradient>
                                <radialGradient id="marketGradient2" cx="50%" cy="50%" r="50%">
                                    <stop offset="0%" stopColor="#A855F7" stopOpacity="0.4" />
                                    <stop offset="100%" stopColor="#A855F7" stopOpacity="0" />
                                </radialGradient>
                                <radialGradient id="marketGradient3" cx="50%" cy="50%" r="50%">
                                    <stop offset="0%" stopColor="#D946EF" stopOpacity="0.6" />
                                    <stop offset="100%" stopColor="#D946EF" stopOpacity="0.2" />
                                </radialGradient>
                            </defs>
                        </svg>
                    </div>
                </motion.div>
            </div>
        </Section>
    );
}
