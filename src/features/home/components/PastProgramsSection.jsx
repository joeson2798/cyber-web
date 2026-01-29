import React from 'react';
import { ArrowRight } from 'lucide-react';
import national1 from '../../../assets/images/national1.png';
import national2 from '../../../assets/images/national2.png';
import national3 from '../../../assets/images/national3.png';

const PastProgramsSection = () => {
    const programs = [
        {
            id: 1,
            image: national1,
            title: "XII National Cyber Defence Summit 2019",
            description: "A national-level summit bringing together policymakers, defence leaders, and cybersecurity experts to discuss emerging cyber threats and national defence strategies.",
            location: "India, September 2025"
        },
        {
            id: 2,
            image: national2,
            title: "XII National Cyber Defence Summit 2019",
            description: "A national-level summit bringing together policymakers, defence leaders, and cybersecurity experts to discuss emerging cyber threats and national defence strategies.",
            location: "India, September 2025"
        },
        {
            id: 3,
            image: national3,
            title: "XII National Cyber Defence Summit 2019",
            description: "A national-level summit bringing together policymakers, defence leaders, and cybersecurity experts to discuss emerging cyber threats and national defence strategies.",
            location: "India, September 2025"
        }
    ];

    return (
        <section className="py-16 bg-white">
            <div className="container mx-auto px-4">
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-4">
                    <h2 className="text-3xl font-bold text-gray-900">Past Programs</h2>
                    <button className="bg-brand-red text-white py-2.5 px-6 rounded-full font-bold text-sm hover:bg-red-700 transition-colors flex items-center gap-2 group mt-4 md:mt-0">
                        View all <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                    </button>
                </div>

                <p className="text-gray-500 mb-12 max-w-3xl">
                    Summits, Conferences, and Workshops conducted to strengthen India’s cybersecurity ecosystem.
                </p>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {programs.map((program) => (
                        <div key={program.id} className="bg-white border border-gray-200 rounded-2xl overflow-hidden hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 ease-in-out cursor-pointer flex flex-col h-full">
                            <div className="h-48 overflow-hidden p-4 pb-0">
                                <img
                                    src={program.image}
                                    alt={program.title}
                                    className="w-full h-full object-cover rounded-t-xl"
                                />
                            </div>
                            <div className="p-6 flex flex-col flex-grow">
                                <h3 className="text-xl font-bold text-gray-900 mb-3 leading-tight">
                                    {program.title}
                                </h3>
                                <p className="text-gray-500 text-sm leading-relaxed mb-6 flex-grow">
                                    {program.description}
                                </p>
                                <div className="text-gray-900 font-semibold text-sm mt-auto">
                                    {program.location}
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default PastProgramsSection;
