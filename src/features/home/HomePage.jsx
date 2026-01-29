import React from 'react';
import HeroSection from './components/HeroSection';
import CTASection from './components/CTASection';
import EndorsementSection from './components/EndorsementSection';
import TestimonialSlider from './components/TestimonialSlider';
import MembershipSection from './components/MembershipSection';
import AwardsMediaSection from './components/AwardsMediaSection';
import PastProgramsSection from './components/PastProgramsSection';
import VideoGallerySection from './components/VideoGallerySection';

const HomePage = () => {
    return (
        <div className="flex flex-col">
            <HeroSection />
            <CTASection />
            <EndorsementSection />
            <TestimonialSlider />
            <MembershipSection />
            <AwardsMediaSection />
            <PastProgramsSection />
            <VideoGallerySection />
        </div>
    );
};

export default HomePage;
