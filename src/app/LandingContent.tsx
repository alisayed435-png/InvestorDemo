'use client';

import { useState } from 'react';
import { EmailModal } from '@/components/EmailModal';
import {
    HeroSection,
    ProblemSection,
    SolutionSection,
    HowItWorksSection,
    MarketSection,
    CompetitionSection,
    EdgeSection,
    BusinessModelSection,
    RoadmapSection,
    AskSection,
    NextStepsSection,
} from '@/components/sections';

interface LandingContentProps {
    isAuthenticated: boolean;
}

export function LandingContent({ isAuthenticated }: LandingContentProps) {
    const [showModal, setShowModal] = useState(false);

    const isLocked = !isAuthenticated;

    return (
        <>
            {/* Hero is always visible as teaser */}
            <HeroSection
                isAuthenticated={isAuthenticated}
                onRequestAccess={() => setShowModal(true)}
            />

            {/* Problem section - partially visible as teaser */}
            <ProblemSection isLocked={isLocked} />

            {/* Remaining sections - locked until authenticated */}
            <SolutionSection isLocked={isLocked} />
            <HowItWorksSection isLocked={isLocked} />
            <MarketSection isLocked={isLocked} />
            <CompetitionSection isLocked={isLocked} />
            <EdgeSection isLocked={isLocked} />
            <BusinessModelSection isLocked={isLocked} />
            <RoadmapSection isLocked={isLocked} />
            <AskSection isLocked={isLocked} />
            <NextStepsSection
                isLocked={isLocked}
                onRequestAccess={() => setShowModal(true)}
            />

            {/* Email modal */}
            {showModal && <EmailModal onClose={() => setShowModal(false)} />}
        </>
    );
}
