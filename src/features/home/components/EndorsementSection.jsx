import React from 'react';

import modiji from '../../../assets/images/modiji.png';

const EndorsementSection = () => {
    return (
        <section className="py-16 bg-white overflow-hidden">
            <div className="container mx-auto px-4">
                <h2 className="text-3xl font-bold text-gray-900 mb-12">Accolades & Endorsements</h2>
                <div className="flex flex-col lg:flex-row items-center gap-12">

                    <div className="lg:w-1/2">
                        <div className="relative">
                            <span className="text-6xl text-gray-200 absolute -top-4 -left-2 font-serif">“</span>
                            <p className="relative z-10 text-gray-700 leading-relaxed text-lg mb-6 pt-6 pl-8">
                                I hope the initiatives of National Cyber Safety and Security Standards will establish and convey the most effective ways and means of protecting our National Security against the worst sort of cyber attacks and provide the best safe guards against the cyber criminals threatening our Nation and its Integrity. I wish all the success to the National Cyber Safety and Security Standards in its crusade to protect the Nation.
                            </p>
                            <div className="pl-8">
                                <div className="font-bold text-brand-red text-xl">SHRI. NARENDRA MODI</div>
                                <div className="text-sm text-gray-500 font-medium">Hon'ble Prime Minister of India</div>
                            </div>
                        </div>
                    </div>

                    <div className="lg:w-1/2 flex justify-center lg:justify-end">
                        <img src={modiji} alt="Shri Narendra Modi" className="h-auto max-h-[500px] w-full object-contain" />
                    </div>
                </div>
            </div>
        </section>
    );
};

export default EndorsementSection;
