import React from 'react';
import { ArrowRight } from 'lucide-react';
import fingerIcon from '../../../assets/icons/finger.png';
import memberIcon from '../../../assets/icons/member.png';
import membershipIcon from '../../../assets/icons/membership.png';

const MembershipCard = ({ icon, title, description, benefits }) => (
    <div className="bg-white p-8 rounded-xl shadow-lg hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 ease-in-out border border-gray-100 flex flex-col h-full cursor-pointer">
        <div className="flex items-start gap-4 mb-6">
            <div className="w-14 h-14 bg-primary-blue rounded-full flex items-center justify-center flex-shrink-0">
                <img src={icon} alt={title} className="w-7 h-7 object-contain brightness-0 invert" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 leading-tight pt-1">{title}</h3>
        </div>
        <p className="text-gray-600 mb-6 text-sm leading-relaxed">{description}</p>
        <div className="mb-8 flex-grow">
            <h4 className="font-bold text-sm mb-3">Key Benefits:</h4>
            <ul className="text-sm text-gray-500 space-y-2 list-disc list-outside ml-4">
                {benefits.map((b, i) => <li key={i} className="pl-1">{b}</li>)}
            </ul>
        </div>
        <div className="flex items-center gap-4 mt-auto pt-6 border-t border-gray-50">
            <button className="flex-1 py-2.5 px-4 rounded-full border border-gray-200 text-gray-600 font-medium hover:bg-gray-50 transition-colors text-sm text-center">
                View more
            </button>
            <button className="flex-1 bg-brand-red text-white py-2.5 px-4 rounded-full font-bold text-sm hover:bg-red-700 transition-colors flex items-center justify-center gap-2 group">
                Apply Now <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
            </button>
        </div>
    </div>
);

const MembershipSection = () => {
    return (
        <section className="py-16 bg-white border-t border-gray-50">
            <div className="container mx-auto px-4">
                <h2 className="text-3xl font-bold text-gray-900 mb-12">Partner With NCSS</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    <MembershipCard
                        icon={fingerIcon}
                        title="National Cyber Security R&D Centres"
                        description="Collaborate with NCSS-recognized Research & Development Centres to advance cyber security innovation, research, and capacity building across India."
                        benefits={[
                            "Principal will consider as Academic Council Member",
                            "30% discount can avail on Cyber Security courses",
                            "e-Certificate will be issued"
                        ]}
                    />
                    <MembershipCard
                        icon={memberIcon}
                        title="Associate Membership"
                        description="Join NCSS as an Associate Member to participate in cyber security initiatives, access standards and publications, and contribute to national cyber resilience."
                        benefits={[
                            "Principal will consider as Academic Council Member",
                            "30% discount can avail on Cyber Security courses",
                            "e-Certificate will be issued"
                        ]}
                    />
                    <MembershipCard
                        icon={membershipIcon}
                        title="Corporate Membership"
                        description="Collaborate with NCSS-recognized Research & Development Centres to advance cyber security innovation, research, and capacity building across India."
                        benefits={[
                            "Principal will consider as Academic Council Member",
                            "30% discount can avail on Cyber Security courses",
                            "e-Certificate will be issued"
                        ]}
                    />
                </div>
            </div>
        </section>
    );
};

export default MembershipSection;
