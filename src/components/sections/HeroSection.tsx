'use client';

import { motion } from 'framer-motion';
import { Section } from '../Section';
import { Button } from '../ui/Button';

interface HeroSectionProps {
    isAuthenticated: boolean;
    onRequestAccess: () => void;
}

export function HeroSection({ isAuthenticated, onRequestAccess }: HeroSectionProps) {
    return (
        <Section id="hero">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
                {/* Text Content */}
                <div className="order-2 lg:order-1">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                        className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-sm text-white/60 mb-6"
                    >
                        <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                        Now Raising Series A
                    </motion.div>

                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.3 }}
                        className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight mb-6"
                    >
                        Transforming How{' '}
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-white/50">
                            Businesses Scale
                        </span>
                    </motion.h1>

                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.4 }}
                        className="text-lg text-white/60 mb-8 max-w-lg"
                    >
                        We are building the next generation platform that helps companies accelerate growth, reduce costs, and deliver exceptional customer experiences.
                    </motion.p>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.5 }}
                        className="flex flex-wrap gap-4"
                    >
                        {!isAuthenticated && (
                            <Button variant="primary" size="lg" onClick={onRequestAccess}>
                                View Investor Deck
                            </Button>
                        )}
                        <Button variant="secondary" size="lg">
                            Learn More
                        </Button>
                    </motion.div>

                    {/* Metrics */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.6 }}
                        className="grid grid-cols-3 gap-8 mt-12 pt-8 border-t border-white/10"
                    >
                        <div>
                            <p className="text-2xl sm:text-3xl font-bold text-white">$12M</p>
                            <p className="text-sm text-white/50">ARR</p>
                        </div>
                        <div>
                            <p className="text-2xl sm:text-3xl font-bold text-white">150K+</p>
                            <p className="text-sm text-white/50">Users</p>
                        </div>
                        <div>
                            <p className="text-2xl sm:text-3xl font-bold text-white">85%</p>
                            <p className="text-sm text-white/50">YoY Growth</p>
                        </div>
                    </motion.div>
                </div>

                {/* Visual */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.4, duration: 0.6 }}
                    className="order-1 lg:order-2 relative"
                >
                    <div className="aspect-square max-w-lg mx-auto relative">
                        {/* Gradient orbs */}
                        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-gradient-to-r from-purple-500/20 to-blue-500/20 rounded-full blur-3xl" />
                        <div className="absolute top-1/4 right-1/4 w-40 h-40 bg-gradient-to-r from-cyan-500/20 to-teal-500/20 rounded-full blur-2xl" />

                        {/* Abstract SVG */}
                        <svg
                            viewBox="0 0 400 400"
                            className="w-full h-full relative z-10"
                            fill="none"
                        >
                            {/* Outer ring */}
                            <circle
                                cx="200"
                                cy="200"
                                r="150"
                                stroke="url(#heroGradient)"
                                strokeWidth="2"
                                strokeDasharray="10 5"
                            />
                            {/* Inner ring */}
                            <circle
                                cx="200"
                                cy="200"
                                r="100"
                                stroke="white"
                                strokeWidth="1"
                                strokeOpacity="0.2"
                            />
                            {/* Center */}
                            <circle
                                cx="200"
                                cy="200"
                                r="50"
                                fill="url(#heroGradientFill)"
                                fillOpacity="0.1"
                                stroke="white"
                                strokeWidth="2"
                                strokeOpacity="0.3"
                            />
                            {/* Nodes */}
                            <circle cx="200" cy="50" r="10" fill="white" fillOpacity="0.8" />
                            <circle cx="350" cy="200" r="10" fill="white" fillOpacity="0.6" />
                            <circle cx="200" cy="350" r="10" fill="white" fillOpacity="0.8" />
                            <circle cx="50" cy="200" r="10" fill="white" fillOpacity="0.6" />

                            {/* Connecting lines */}
                            <line x1="200" y1="60" x2="200" y2="150" stroke="white" strokeOpacity="0.3" strokeWidth="1" />
                            <line x1="340" y1="200" x2="250" y2="200" stroke="white" strokeOpacity="0.3" strokeWidth="1" />
                            <line x1="200" y1="340" x2="200" y2="250" stroke="white" strokeOpacity="0.3" strokeWidth="1" />
                            <line x1="60" y1="200" x2="150" y2="200" stroke="white" strokeOpacity="0.3" strokeWidth="1" />

                            <defs>
                                <linearGradient id="heroGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                                    <stop offset="0%" stopColor="white" stopOpacity="0.5" />
                                    <stop offset="100%" stopColor="white" stopOpacity="0.1" />
                                </linearGradient>
                                <radialGradient id="heroGradientFill" cx="50%" cy="50%" r="50%">
                                    <stop offset="0%" stopColor="white" />
                                    <stop offset="100%" stopColor="white" stopOpacity="0" />
                                </radialGradient>
                            </defs>
                        </svg>
                    </div>
                </motion.div>
            </div>
        </Section>
    );
}
