import React from 'react';
import { ArrowRight } from 'lucide-react';
import awardImage from '../../../assets/images/award.png';
import mediaImage from '../../../assets/images/media.png';

const AwardsMediaSection = () => {
    return (
        <section className="py-20 bg-[#F8FAFC]">
            <div className="container mx-auto px-4">
                <h2 className="text-3xl font-bold text-gray-900 mb-12">Awards and Media</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">

                    {/* Card 1 */}
                    <div className="bg-white border border-gray-100 p-10 rounded-3xl flex items-center justify-between shadow-sm hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 ease-in-out cursor-pointer h-80">
                        <div className="max-w-[55%] flex flex-col h-full justify-center">
                            <h3 className="text-xl font-bold text-gray-900 mb-4">Awards and Recognitions</h3>
                            <p className="text-gray-500 mb-8 text-sm leading-relaxed line-clamp-3">
                                National and institutional recognitions for excellence in cybersecurity standards.
                            </p>
                            <button className="bg-brand-red text-white py-3 px-6 rounded-full font-bold text-sm hover:bg-red-700 transition-colors flex items-center gap-2 w-fit group">
                                View Awards <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                            </button>
                        </div>
                        <div className="flex-shrink-0 h-full flex items-center">
                            <img src={awardImage} alt="Awards" className="w-56 h-56 object-contain" />
                        </div>
                    </div>

                    {/* Card 2 */}
                    <div className="bg-white border border-gray-100 p-10 rounded-3xl flex items-center justify-between shadow-sm hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 ease-in-out cursor-pointer h-80">
                        <div className="max-w-[55%] flex flex-col h-full justify-center">
                            <h3 className="text-xl font-bold text-gray-900 mb-4">Press & Media</h3>
                            <p className="text-gray-500 mb-8 text-sm leading-relaxed line-clamp-3">
                                Coverage, announcements, and publications featuring our initiatives.
                            </p>
                            <button className="bg-brand-red text-white py-3 px-6 rounded-full font-bold text-sm hover:bg-red-700 transition-colors flex items-center gap-2 w-fit group">
                                View Media <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                            </button>
                        </div>
                        <div className="flex-shrink-0 h-full flex items-center">
                            <img src={mediaImage} alt="Media" className="w-56 h-56 object-contain" />
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default AwardsMediaSection;
