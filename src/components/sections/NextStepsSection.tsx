'use client';

import { motion } from 'framer-motion';
import { Section } from '../Section';
import { Button } from '../ui/Button';

interface NextStepsSectionProps {
    isLocked?: boolean;
    onRequestAccess?: () => void;
}

const nextSteps = [
    {
        step: '1',
        title: 'Schedule a Call',
        description: 'Book a 30-minute introduction call with our leadership team.',
    },
    {
        step: '2',
        title: 'Deep Dive Session',
        description: 'Detailed walkthrough of our technology, metrics, and roadmap.',
    },
    {
        step: '3',
        title: 'Due Diligence',
        description: 'Full access to our data room, customer references, and documentation.',
    },
    {
        step: '4',
        title: 'Partnership',
        description: 'Finalize terms and join us as a strategic partner and investor.',
    },
];

export function NextStepsSection({ isLocked = false, onRequestAccess }: NextStepsSectionProps) {
    return (
        <Section id="next-steps" isLocked={isLocked}>
            <div className="text-center mb-16">
                <motion.span
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    className="text-sm font-medium text-white/40 uppercase tracking-wider"
                >
                    Next Steps
                </motion.span>
                <motion.h2
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.1 }}
                    className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mt-4"
                >
                    Let&apos;s Build Together
                </motion.h2>
                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.2 }}
                    className="text-lg text-white/60 mt-4 max-w-2xl mx-auto"
                >
                    We are looking for partners who share our vision and want to be part of building something transformative.
                </motion.p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
                {nextSteps.map((item, index) => (
                    <motion.div
                        key={item.step}
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 * index }}
                        className="relative p-6 rounded-2xl bg-gradient-to-b from-white/5 to-transparent border border-white/10"
                    >
                        <div className="absolute -top-3 -left-3 w-8 h-8 rounded-full bg-gradient-to-br from-white to-gray-300 flex items-center justify-center text-black font-bold text-sm">
                            {item.step}
                        </div>
                        <h3 className="text-lg font-semibold text-white mt-2 mb-2">{item.title}</h3>
                        <p className="text-sm text-white/60">{item.description}</p>
                    </motion.div>
                ))}
            </div>

            {/* CTA */}
            <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="text-center p-12 rounded-3xl bg-gradient-to-b from-white/10 to-white/5 border border-white/20"
            >
                <h3 className="text-2xl sm:text-3xl font-bold text-white mb-4">
                    Ready to Learn More?
                </h3>
                <p className="text-white/60 mb-8 max-w-lg mx-auto">
                    We would love to share more about our vision and explore how we can work together. Let&apos;s schedule a conversation.
                </p>

                <div className="flex flex-wrap justify-center gap-4">
                    <Button variant="primary" size="lg" onClick={onRequestAccess}>
                        Schedule a Call
                    </Button>
                    <Button variant="secondary" size="lg">
                        Download Deck
                    </Button>
                </div>

                <div className="mt-8 pt-8 border-t border-white/10">
                    <p className="text-white/40 text-sm mb-4">Questions? Reach out directly:</p>
                    <a href="mailto:investors@company.com" className="text-white hover:text-white/80 transition-colors">
                        investors@company.com
                    </a>
                </div>
            </motion.div>
        </Section>
    );
}
