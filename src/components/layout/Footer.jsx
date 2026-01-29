import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import ncdBrand from '../../assets/icons/ncd-brand.png';

const Footer = () => {
    return (
        <footer className="bg-[#F8FAFC] text-gray-900 pt-16 pb-8 border-t border-gray-100">
            <div className="container mx-auto px-4">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
                    {/* Column 1: Brand & About */}
                    <div className="pr-4">
                        <div className="mb-6">
                            <img src={ncdBrand} alt="National Cyber Security Standards" className="h-16 object-contain" />
                        </div>
                        <p className="text-gray-600 text-sm mb-8 leading-relaxed">
                            National Cyber Security Standards has been started with a great vision to safeguard the nation from the current threats in the cyber space
                        </p>

                        <div>
                            <p className="text-gray-500 text-sm mb-3">Have Something in your mind</p>
                            <Link to="/contact" className="text-primary-blue font-bold text-lg flex items-center gap-2 hover:gap-3 transition-all">
                                Reach Out To Us <ArrowRight size={20} />
                            </Link>
                        </div>
                    </div>

                    {/* Column 2: Quick Links */}
                    <div className="lg:pl-8">
                        <h3 className="font-bold text-primary-blue text-lg mb-6">Quick Links</h3>
                        <ul className="space-y-4 text-sm text-gray-600">
                            <li><Link to="/about" className="hover:text-brand-red transition-colors">About NCSS</Link></li>
                            <li><Link to="/programmes" className="hover:text-brand-red transition-colors">Programmes</Link></li>
                            <li><Link to="/video-gallery" className="hover:text-brand-red transition-colors">Video Gallery</Link></li>
                            <li><Link to="/media" className="hover:text-brand-red transition-colors">Press & Media</Link></li>
                            <li><Link to="/awards" className="hover:text-brand-red transition-colors">Awards & Recognitions</Link></li>
                            <li><Link to="/terms" className="hover:text-brand-red transition-colors">Terms & Conditions</Link></li>
                            <li><Link to="/privacy" className="hover:text-brand-red transition-colors">Privacy Policy</Link></li>
                            <li><Link to="/disclaimer" className="hover:text-brand-red transition-colors">Disclaimer Policy</Link></li>
                        </ul>
                    </div>

                    {/* Column 3: Membership */}
                    <div>
                        <h3 className="font-bold text-primary-blue text-lg mb-6">Membership</h3>
                        <ul className="space-y-4 text-sm text-gray-600">
                            <li><Link to="/membership/about" className="hover:text-brand-red transition-colors">About Membership</Link></li>
                            <li><Link to="/membership/join" className="hover:text-brand-red transition-colors">Become a Member</Link></li>
                            <li><Link to="/membership/fee" className="hover:text-brand-red transition-colors">Subscription Fee</Link></li>
                        </ul>
                    </div>

                    {/* Column 4: NCSR&D Center */}
                    <div>
                        <h3 className="font-bold text-primary-blue text-lg mb-6">NCSR&D Center in India</h3>
                        <ul className="space-y-4 text-sm text-gray-600">
                            <li><Link to="/center" className="hover:text-brand-red transition-colors">NCSR&D Center</Link></li>
                            <li><Link to="/benefits" className="hover:text-brand-red transition-colors">Benifits</Link></li>
                        </ul>
                    </div>
                </div>

                <div className="border-t border-gray-200 pt-8">
                    <p className="text-gray-400 text-xs text-center md:text-left">
                        &copy; {new Date().getFullYear()} National Cyber Security Standards, All Rights Reserved.
                    </p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
