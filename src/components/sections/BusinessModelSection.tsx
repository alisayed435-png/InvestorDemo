'use client';

import { motion } from 'framer-motion';
import { Section } from '../Section';

interface BusinessModelSectionProps {
    isLocked?: boolean;
}

const tiers = [
    {
        name: 'Starter',
        price: '$99',
        period: '/month',
        description: 'Perfect for small teams getting started',
        features: ['Up to 10 users', 'Core features', 'Email support'],
        highlight: false,
    },
    {
        name: 'Professional',
        price: '$299',
        period: '/month',
        description: 'For growing teams with advanced needs',
        features: ['All Starter features', 'Unlimited users', 'Priority support', 'Advanced analytics'],
        highlight: true,
    },
    {
        name: 'Enterprise',
        price: 'Custom',
        period: '',
        description: 'Tailored solutions for large organizations',
        features: ['All Pro features', 'Custom integrations', 'SLA guarantees', 'Dedicated support'],
        highlight: false,
    },
];

const revenueStreams = [
    { label: 'SaaS Subscriptions', percentage: 70 },
    { label: 'Professional Services', percentage: 20 },
    { label: 'Marketplace', percentage: 10 },
];

export function BusinessModelSection({ isLocked = false }: BusinessModelSectionProps) {
    return (
        <Section id="business-model" isLocked={isLocked}>
            <div className="text-center mb-16">
                <motion.span
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    className="text-sm font-medium text-white/40 uppercase tracking-wider"
                >
                    Business Model
                </motion.span>
                <motion.h2
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.1 }}
                    className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mt-4"
                >
                    How We Make Money
                </motion.h2>
            </div>

            {/* Pricing tiers */}
            <div className="grid md:grid-cols-3 gap-6 mb-16">
                {tiers.map((tier, index) => (
                    <motion.div
                        key={tier.name}
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 * index }}
                        className={`relative p-8 rounded-2xl border ${tier.highlight
                            ? 'bg-gradient-to-b from-white/10 to-white/5 border-white/30'
                            : 'bg-gradient-to-b from-white/5 to-transparent border-white/10'
                            }`}
                    >
                        {tier.highlight && (
                            <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-1 bg-white text-black text-xs font-medium rounded-full">
                                Most Popular
                            </div>
                        )}

                        <h3 className="text-xl font-semibold text-white mb-2">{tier.name}</h3>
                        <p className="text-white/60 text-sm mb-4">{tier.description}</p>

                        <div className="flex items-baseline gap-1 mb-6">
                            <span className="text-4xl font-bold text-white">{tier.price}</span>
                            <span className="text-white/60">{tier.period}</span>
                        </div>

                        <ul className="space-y-3">
                            {tier.features.map((feature) => (
                                <li key={feature} className="flex items-center gap-3 text-sm text-white/70">
                                    <svg className="w-4 h-4 text-emerald-500 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                                    </svg>
                                    {feature}
                                </li>
                            ))}
                        </ul>
                    </motion.div>
                ))}
            </div>

            {/* Revenue breakdown */}
            <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="p-8 rounded-2xl bg-gradient-to-b from-white/5 to-transparent border border-white/10"
            >
                <h3 className="text-xl font-semibold text-white mb-6">Revenue Breakdown</h3>
                <div className="space-y-4">
                    {revenueStreams.map((stream, index) => (
                        <div key={stream.label}>
                            <div className="flex justify-between text-sm mb-2">
                                <span className="text-white/70">{stream.label}</span>
                                <span className="text-white font-medium">{stream.percentage}%</span>
                            </div>
                            <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                                <motion.div
                                    initial={{ width: 0 }}
                                    whileInView={{ width: `${stream.percentage}%` }}
                                    viewport={{ once: true }}
                                    transition={{ delay: 0.2 + index * 0.1, duration: 0.8 }}
                                    className="h-full bg-gradient-to-r from-blue-500 to-cyan-500 rounded-full"
                                />
                            </div>
                        </div>
                    ))}
                </div>
            </motion.div>
        </Section>
    );
}
