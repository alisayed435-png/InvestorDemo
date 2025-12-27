'use client';

import { motion } from 'framer-motion';
import { Section } from '../Section';

interface CompetitionSectionProps {
    isLocked?: boolean;
}

const competitors = [
    { name: 'Legacy Vendor A', feature1: false, feature2: true, feature3: false, feature4: false },
    { name: 'Point Solution B', feature1: true, feature2: false, feature3: false, feature4: true },
    { name: 'Startup C', feature1: false, feature2: false, feature3: true, feature4: false },
    { name: 'Our Solution', feature1: true, feature2: true, feature3: true, feature4: true, isUs: true },
];

const features = ['Modern Architecture', 'Enterprise Scale', 'Real-Time Analytics', 'API-First Design'];

export function CompetitionSection({ isLocked = false }: CompetitionSectionProps) {
    return (
        <Section id="competition" isLocked={isLocked}>
            <div className="text-center mb-16">
                <motion.span
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    className="text-sm font-medium text-white/40 uppercase tracking-wider"
                >
                    Competition
                </motion.span>
                <motion.h2
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.1 }}
                    className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mt-4"
                >
                    Competitive Landscape
                </motion.h2>
                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.2 }}
                    className="text-lg text-white/60 mt-4 max-w-2xl mx-auto"
                >
                    We are entering a fragmented market with legacy incumbents and niche point solutions. Our comprehensive platform provides the only complete solution.
                </motion.p>
            </div>

            {/* Comparison table */}
            <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="overflow-x-auto"
            >
                <table className="w-full min-w-[600px]">
                    <thead>
                        <tr className="border-b border-white/10">
                            <th className="text-left py-4 px-4 text-white/60 font-medium"></th>
                            {features.map((feature) => (
                                <th key={feature} className="text-center py-4 px-4 text-white/60 font-medium text-sm">
                                    {feature}
                                </th>
                            ))}
                        </tr>
                    </thead>
                    <tbody>
                        {competitors.map((competitor, index) => (
                            <motion.tr
                                key={competitor.name}
                                initial={{ opacity: 0, x: -20 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: 0.05 * index }}
                                className={`border-b border-white/5 ${competitor.isUs
                                    ? 'bg-gradient-to-r from-white/5 to-transparent'
                                    : ''
                                    }`}
                            >
                                <td className={`py-4 px-4 font-medium ${competitor.isUs ? 'text-white' : 'text-white/70'}`}>
                                    {competitor.name}
                                </td>
                                {[competitor.feature1, competitor.feature2, competitor.feature3, competitor.feature4].map((has, i) => (
                                    <td key={i} className="text-center py-4 px-4">
                                        {has ? (
                                            <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-emerald-500/20">
                                                <svg className="w-4 h-4 text-emerald-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                                                </svg>
                                            </span>
                                        ) : (
                                            <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-red-500/10">
                                                <svg className="w-4 h-4 text-red-500/60" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                                                </svg>
                                            </span>
                                        )}
                                    </td>
                                ))}
                            </motion.tr>
                        ))}
                    </tbody>
                </table>
            </motion.div>
        </Section>
    );
}
