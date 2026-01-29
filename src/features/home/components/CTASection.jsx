import React from 'react';
import { ArrowLeft } from 'lucide-react';

const CTASection = () => {
    return (
        <section className="bg-primary-blue py-6 border-b-4 border-white/10">
            <div className="container mx-auto px-4 lg:px-8">
                <div className="flex flex-col md:flex-row items-center justify-center gap-8 text-center md:text-left">
                    <h3 className="text-base md:text-lg font-bold text-white tracking-wide">
                        Strengthening India’s Cyber Security Ecosystem Through Standards & Innovation
                    </h3>
                    <button className="bg-brand-red text-white px-6 py-2.5 rounded-full font-bold text-base hover:bg-red-700 transition-colors shadow-lg whitespace-nowrap">
                        Become a Member
                    </button>
                </div>
            </div>
        </section>
    );
};

export default CTASection;
