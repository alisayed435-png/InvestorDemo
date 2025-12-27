'use client';

import { motion } from 'framer-motion';
import { Section } from '../Section';

interface RoadmapSectionProps {
    isLocked?: boolean;
}

const milestones = [
    {
        quarter: 'Q1 2024',
        title: 'Platform Launch',
        description: 'Successfully launched our core platform with initial customer onboarding and feature set.',
        status: 'completed',
    },
    {
        quarter: 'Q2 2024',
        title: 'Market Expansion',
        description: 'Expanded to new geographic regions and added enterprise-tier features.',
        status: 'completed',
    },
    {
        quarter: 'Q3 2024',
        title: 'Scale Operations',
        description: 'Tripled engineering team and launched our developer API and marketplace.',
        status: 'current',
    },
    {
        quarter: 'Q4 2024',
        title: 'Strategic Partnerships',
        description: 'Signed major partnerships with industry leaders to accelerate distribution.',
        status: 'upcoming',
    },
    {
        quarter: 'Q1 2025',
        title: 'Enterprise Edition',
        description: 'Released enterprise version with advanced security, compliance, and customization.',
        status: 'upcoming',
    },
];

const traction = [
    { label: 'Monthly Active Users', value: '150K+', growth: '+45% MoM' },
    { label: 'Revenue', value: '$1.2M', growth: '+85% YoY' },
    { label: 'Enterprise Clients', value: '45', growth: '+12 this quarter' },
    { label: 'NPS Score', value: '72', growth: '+8 points' },
];

export function RoadmapSection({ isLocked = false }: RoadmapSectionProps) {
    return (
        <Section id="roadmap" isLocked={isLocked}>
            <div className="text-center mb-16">
                <motion.span
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    className="text-sm font-medium text-white/40 uppercase tracking-wider"
                >
                    Roadmap and Traction
                </motion.span>
                <motion.h2
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.1 }}
                    className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mt-4"
                >
                    Where We Are Going
                </motion.h2>
            </div>

            {/* Traction metrics */}
            <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16"
            >
                {traction.map((metric, index) => (
                    <motion.div
                        key={metric.label}
                        initial={{ opacity: 0, scale: 0.9 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 * index }}
                        className="p-6 rounded-2xl bg-gradient-to-b from-white/5 to-transparent border border-white/10 text-center"
                    >
                        <p className="text-3xl font-bold text-white mb-1">{metric.value}</p>
                        <p className="text-sm text-white/60 mb-2">{metric.label}</p>
                        <span className="inline-flex items-center gap-1 px-2 py-1 rounded-full bg-emerald-500/10 text-emerald-400 text-xs">
                            <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                            </svg>
                            {metric.growth}
                        </span>
                    </motion.div>
                ))}
            </motion.div>

            {/* Timeline */}
            <div className="relative">
                {/* Vertical line */}
                <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-white/20 via-white/10 to-transparent" />

                <div className="space-y-8">
                    {milestones.map((milestone, index) => (
                        <motion.div
                            key={milestone.quarter}
                            initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.1 * index }}
                            className={`relative flex items-center ${index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
                                } gap-8`}
                        >
                            {/* Dot */}
                            <div className="absolute left-4 md:left-1/2 -translate-x-1/2 w-3 h-3 rounded-full z-10"
                                style={{
                                    background: milestone.status === 'completed'
                                        ? 'linear-gradient(135deg, #10B981, #06B6D4)'
                                        : milestone.status === 'current'
                                            ? 'linear-gradient(135deg, #F59E0B, #EF4444)'
                                            : '#374151',
                                    boxShadow: milestone.status === 'current' ? '0 0 20px rgba(245, 158, 11, 0.5)' : 'none',
                                }}
                            />

                            {/* Content */}
                            <div className={`ml-12 md:ml-0 md:w-1/2 ${index % 2 === 0 ? 'md:pr-12 md:text-right' : 'md:pl-12'}`}>
                                <span className="text-sm font-medium text-white/40">{milestone.quarter}</span>
                                <h4 className="text-lg font-semibold text-white mt-1">{milestone.title}</h4>
                                <p className="text-sm text-white/60 mt-1">{milestone.description}</p>
                            </div>

                            {/* Spacer for alternating layout */}
                            <div className="hidden md:block md:w-1/2" />
                        </motion.div>
                    ))}
                </div>
            </div>
        </Section>
    );
}
