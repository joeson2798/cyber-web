import React from 'react';
import { ArrowRight } from 'lucide-react';
import heroBg from '../../../assets/images/Hero_image.png';

const HeroSection = () => {
    return (
        <section className="relative bg-primary-blue text-white overflow-hidden min-h-[85vh] lg:min-h-[70vh] flex items-center">
            <div
                className="absolute inset-0 z-0 bg-cover bg-center opacity-80"
                style={{ backgroundImage: `url(${heroBg})` }}
            ></div>
            <div className="absolute inset-0 z-0 bg-gradient-to-r from-black/80 to-transparent"></div>

            <div className="container mx-auto px-4 relative z-10 flex flex-col lg:flex-row items-center justify-between">
                <div className="max-w-4xl text-left">
                    <h1 className="text-3xl lg:text-5xl xl:text-6xl font-bold mb-4 leading-tight tracking-tight">
                        National Cyber <br />
                        Security Standards
                    </h1>
                    <h2 className="text-lg lg:text-2xl xl:text-3xl font-bold text-brand-red mb-6 leading-snug underline decoration-2 underline-offset-4">
                        A Mission to Build India as a Cyber Security <br /> Capital by 2035
                    </h2>
                    <p className="text-sm lg:text-base xl:text-lg text-gray-200 mb-8 max-w-xl lg:max-w-2xl leading-relaxed font-light opacity-90">
                        Executive summary in an era of rapid digital transformation and increasing cyber threats, the need for robust cyber security infrastructure has never been more critical
                    </p>
                    <div className="flex flex-col sm:flex-row space-y-3 sm:space-y-0 sm:space-x-5">
                        <button className="bg-brand-red text-white px-6 py-3 lg:px-8 lg:py-3.5 rounded-full font-bold text-sm lg:text-base hover:bg-red-700 transition-all flex items-center justify-center shadow-lg hover:shadow-brand-red/50">
                            Partner with NCSS <ArrowRight size={18} className="ml-2" />
                        </button>
                        <button className="bg-white text-brand-red px-6 py-3 lg:px-8 lg:py-3.5 rounded-full font-bold text-sm lg:text-base hover:bg-gray-50 transition-all shadow-lg">
                            Explore Membership
                        </button>
                    </div>
                </div>

                {/* Stats Overlay */}
                <div className="mt-10 lg:mt-0 lg:absolute lg:top-1/2 lg:-translate-y-1/2 lg:right-12 xl:right-24 pointer-events-none text-right">
                    <div className="space-y-6 lg:space-y-8 flex flex-col items-end">
                        <div className="flex flex-col items-end">
                            <div className="text-3xl lg:text-4xl xl:text-5xl font-bold text-white mb-1 shadow-sm">350+</div>
                            <div className="text-xs lg:text-sm text-gray-300 font-light tracking-wide leading-tight">
                                National Cyber<br />Security R&D Centres
                            </div>
                        </div>
                        <div className="flex flex-col items-end">
                            <div className="text-3xl lg:text-4xl xl:text-5xl font-bold text-white mb-1 shadow-sm">100%</div>
                            <div className="text-xs lg:text-sm text-gray-300 font-light tracking-wide leading-tight">
                                Focus on National<br />Cyber Resilience
                            </div>
                        </div>
                        <div className="flex flex-col items-end">
                            <div className="text-2xl lg:text-3xl xl:text-4xl font-bold text-white mb-1 shadow-sm">Pan-India</div>
                            <div className="text-xs lg:text-sm text-gray-300 font-light tracking-wide leading-tight">
                                Research & Skill<br />Network
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default HeroSection;
