'use client';

import { motion } from 'framer-motion';
import { Section } from '../Section';

interface AskSectionProps {
    isLocked?: boolean;
}

const fundingUse = [
    { label: 'Product Development', percentage: 40 },
    { label: 'Sales & Marketing', percentage: 30 },
    { label: 'Team Expansion', percentage: 20 },
    { label: 'Operations', percentage: 10 },
];

export function AskSection({ isLocked = false }: AskSectionProps) {
    return (
        <Section id="ask" isLocked={isLocked}>
            <div className="grid lg:grid-cols-2 gap-16 items-center">
                {/* Content */}
                <div>
                    <motion.span
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        viewport={{ once: true }}
                        className="text-sm font-medium text-white/40 uppercase tracking-wider"
                    >
                        The Ask
                    </motion.span>
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 }}
                        className="text-3xl sm:text-4xl font-bold text-white mt-4 mb-6"
                    >
                        Join Our Journey
                    </motion.h2>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.2 }}
                        className="p-8 rounded-2xl bg-gradient-to-br from-white/10 to-white/5 border border-white/20 mb-8"
                    >
                        <p className="text-white/60 mb-4">We are raising</p>
                        <p className="text-5xl font-bold text-white mb-2">$15M</p>
                        <p className="text-white/60">Series A</p>

                        <div className="mt-6 pt-6 border-t border-white/10 grid grid-cols-2 gap-4 text-center">
                            <div>
                                <p className="text-2xl font-bold text-white">$80M</p>
                                <p className="text-sm text-white/50">Pre-money Valuation</p>
                            </div>
                            <div>
                                <p className="text-2xl font-bold text-white">18-24 mo</p>
                                <p className="text-sm text-white/50">Runway</p>
                            </div>
                        </div>
                    </motion.div>

                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.3 }}
                        className="text-white/60"
                    >
                        We are looking for strategic partners who share our vision for transforming the industry. This round will fuel our expansion into new markets and accelerate product development.
                    </motion.p>
                </div>

                {/* Use of Funds */}
                <motion.div
                    initial={{ opacity: 0, x: 40 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    className="relative"
                >
                    <h3 className="text-xl font-semibold text-white mb-8">Use of Funds</h3>

                    {/* Pie chart representation */}
                    <div className="flex items-center gap-8">
                        <div className="relative w-48 h-48 flex-shrink-0">
                            <svg viewBox="0 0 100 100" className="w-full h-full -rotate-90">
                                {fundingUse.reduce((acc: Array<{ offset: number; length: number; color: string }>, item, index) => {
                                    const colors = ['#3B82F6', '#10B981', '#F59E0B', '#8B5CF6'];
                                    const previousTotal = acc.reduce((sum, i) => sum + i.length, 0);
                                    acc.push({
                                        offset: previousTotal,
                                        length: item.percentage,
                                        color: colors[index],
                                    });
                                    return acc;
                                }, []).map((segment, index) => (
                                    <circle
                                        key={index}
                                        cx="50"
                                        cy="50"
                                        r="40"
                                        fill="none"
                                        stroke={segment.color}
                                        strokeWidth="20"
                                        strokeDasharray={`${segment.length * 2.51} ${251 - segment.length * 2.51}`}
                                        strokeDashoffset={-segment.offset * 2.51}
                                        className="transition-all duration-500"
                                    />
                                ))}
                            </svg>
                            <div className="absolute inset-0 flex items-center justify-center text-white font-bold text-lg">
                                $15M
                            </div>
                        </div>

                        <div className="space-y-3">
                            {fundingUse.map((item, index) => {
                                const colors = ['bg-blue-500', 'bg-emerald-500', 'bg-amber-500', 'bg-violet-500'];
                                return (
                                    <motion.div
                                        key={item.label}
                                        initial={{ opacity: 0, x: 20 }}
                                        whileInView={{ opacity: 1, x: 0 }}
                                        viewport={{ once: true }}
                                        transition={{ delay: 0.1 * index }}
                                        className="flex items-center gap-3"
                                    >
                                        <div className={`w-3 h-3 rounded-full ${colors[index]}`} />
                                        <span className="text-white/70 text-sm">{item.label}</span>
                                        <span className="text-white font-medium text-sm">{item.percentage}%</span>
                                    </motion.div>
                                );
                            })}
                        </div>
                    </div>
                </motion.div>
            </div>
        </Section>
    );
}
