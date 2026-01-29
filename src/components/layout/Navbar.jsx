
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Menu, X, ChevronDown, Globe } from 'lucide-react';
import facebookIcon from '../../assets/icons/facebook.png';
import xIcon from '../../assets/icons/x.png';
import linkedinIcon from '../../assets/icons/linkedin.png';
import youtubeIcon from '../../assets/icons/youtube.png';
import ncdLogo from '../../assets/icons/ncd-brand.png';
import { motion, AnimatePresence } from 'framer-motion';

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);

    // Social Icon Component for Top Bar
    // Social Icon Component for Top Bar
    const SocialIcon = ({ icon, alt }) => (
        <a href="#" className="w-8 h-8 bg-white rounded-full flex items-center justify-center hover:bg-gray-100 transition-colors">
            <img src={icon} alt={alt} className="w-4 h-4 object-contain" />
        </a>
    );

    // Helper for Navigation Links
    const NavLink = ({ title, hasDropdown = false }) => (
        <div className="group relative flex items-center cursor-pointer">
            <Link to="/" className={`${title === 'Home' ? 'font-bold text-black' : 'text-gray-700'} font-medium hover:text-brand-red transition-colors flex items-center`}>
                {title}
                {hasDropdown && <ChevronDown size={14} className="ml-1 mt-0.5 group-hover:rotate-180 transition-transform" />}
            </Link>
        </div>
    );

    return (
        <header className="sticky top-0 z-50 w-full shadow-md font-sans">
            {/* Top Bar - Dark Navy */}
            <div className="bg-primary-blue text-white py-2">
                <div className="container mx-auto px-4 lg:px-8 flex flex-col sm:flex-row justify-between items-center text-sm">
                    {/* Left: Email */}
                    <div className="mb-2 sm:mb-0 text-xs sm:text-sm font-light tracking-wide">
                        support@ncdrc.res.in
                    </div>

                    {/* Right: Language & Socials */}
                    <div className="flex items-center space-x-4">
                        {/* Language Pill */}
                        <div className="bg-white text-gray-800 px-3 py-1 rounded-full flex items-center space-x-1 cursor-pointer hover:bg-gray-100 transition-colors">
                            <span className="text-xs font-bold">3A</span>
                            <span className="text-xs font-semibold">English</span>
                        </div>

                        {/* Social Icons */}
                        <div className="flex items-center space-x-2">
                            <SocialIcon icon={facebookIcon} alt="Facebook" />
                            <SocialIcon icon={xIcon} alt="X" />
                            <SocialIcon icon={linkedinIcon} alt="LinkedIn" />
                            <SocialIcon icon={youtubeIcon} alt="YouTube" />
                        </div>
                    </div>
                </div>
            </div>

            {/* Main Navigation Bar - White */}
            <div className="bg-white py-4 md:py-6">
                <div className="container mx-auto px-4 lg:px-8 flex justify-between items-center">

                    {/* Logo Section */}
                    <Link to="/" className="flex items-center space-x-3 group">
                        <img
                            src={ncdLogo}
                            alt="NCDRC Logo"
                            className="h-16 w-auto object-contain group-hover:scale-105 transition-transform"
                        />
                    </Link>

                    {/* Desktop Navigation */}
                    <nav className="hidden xl:flex items-center space-x-8">
                        <NavLink title="Home" />
                        <NavLink title="About Us" hasDropdown={true} />
                        <NavLink title="Publication" />
                        <NavLink title="NCS R&D Center" hasDropdown={true} />
                        <NavLink title="Membership" hasDropdown={true} />
                        <NavLink title="Programmes" />
                    </nav>

                    {/* CTA Button */}
                    <div className="hidden md:block">
                        <button className="bg-brand-red text-white px-8 py-2.5 rounded-full font-semibold shadow-md hover:bg-[#c4001d] transition-colors transform hover:-translate-y-0.5">
                            Login / Signup
                        </button>
                    </div>

                    {/* Mobile Menu Toggle */}
                    <div className="xl:hidden">
                        <button onClick={() => setIsOpen(!isOpen)} className="text-primary-blue p-2 hover:bg-gray-50 rounded-md transition-colors">
                            {isOpen ? <X size={28} /> : <Menu size={28} />}
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile Navigation Dropdown */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="xl:hidden bg-white border-t border-gray-100 overflow-hidden"
                    >
                        <div className="container mx-auto px-4 py-6 flex flex-col space-y-4">
                            <Link to="/" className="text-gray-800 font-bold text-lg border-b border-gray-100 pb-2">Home</Link>
                            <div className="flex flex-col space-y-2">
                                <div className="flex justify-between items-center text-gray-700 font-medium">About Us <ChevronDown size={16} /></div>
                            </div>
                            <Link to="/publication" className="text-gray-700 font-medium">Publication</Link>
                            <div className="flex justify-between items-center text-gray-700 font-medium">NCS R&D Center <ChevronDown size={16} /></div>
                            <div className="flex justify-between items-center text-gray-700 font-medium">Membership <ChevronDown size={16} /></div>
                            <Link to="/programmes" className="text-gray-700 font-medium">Programmes</Link>

                            <div className="pt-4">
                                <button className="w-full bg-brand-red text-white px-6 py-3 rounded-full font-bold shadow-md">
                                    Login / Signup
                                </button>
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </header>
    );
};
export default Navbar;

