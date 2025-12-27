'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

const sections = [
    'hero',
    'problem',
    'solution',
    'how-it-works',
    'market',
    'competition',
    'edge',
    'business-model',
    'roadmap',
    'ask',
    'next-steps',
];

export function ProgressIndicator() {
    const [activeSection, setActiveSection] = useState(0);

    useEffect(() => {
        const handleScroll = () => {
            const scrollPosition = window.scrollY + window.innerHeight / 2;

            for (let i = sections.length - 1; i >= 0; i--) {
                const element = document.getElementById(sections[i]);
                if (element && element.offsetTop <= scrollPosition) {
                    setActiveSection(i);
                    break;
                }
            }
        };

        window.addEventListener('scroll', handleScroll, { passive: true });
        handleScroll(); // Initial check

        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const scrollToSection = (sectionId: string) => {
        const element = document.getElementById(sectionId);
        if (element) {
            element.scrollIntoView({ behavior: 'smooth' });
        }
    };

    return (
        <div className="fixed right-6 top-1/2 -translate-y-1/2 z-40 hidden lg:flex flex-col gap-3">
            {sections.map((section, index) => (
                <button
                    key={section}
                    onClick={() => scrollToSection(section)}
                    className="group relative flex items-center justify-end"
                    aria-label={`Go to ${section.replace('-', ' ')} section`}
                >
                    {/* Label */}
                    <span className="absolute right-6 opacity-0 group-hover:opacity-100 transition-opacity duration-200 text-xs text-white/60 whitespace-nowrap capitalize">
                        {section.replace('-', ' ')}
                    </span>

                    {/* Dot */}
                    <motion.div
                        className={`w-2 h-2 rounded-full transition-colors duration-300 ${activeSection === index
                                ? 'bg-white'
                                : 'bg-white/30 hover:bg-white/50'
                            }`}
                        animate={{
                            scale: activeSection === index ? 1.5 : 1,
                        }}
                        transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                    />
                </button>
            ))}
        </div>
    );
}
