import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { FaBars, FaTimes, FaArrowRight } from 'react-icons/fa';

const Header = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const location = useLocation();

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 20);
        };

        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    useEffect(() => {
        setIsOpen(false);
    }, [location.pathname]);

    const navLinks = [
        // { title: 'Home', path: '/' },
        { title: 'About', path: '/about' },
        { title: 'Products', path: '/products' },
        { title: 'Services', path: '/services' },
        { title: 'Careers', path: '/careers' },
        { title: 'Contact', path: '/contact' },
    ];

    return (
        <header className="fixed top-0 left-0 w-full z-[1000] transition-all duration-300">
            {/* Nav Bar Wrapper */}
            <div className="relative w-full h-[70px] flex items-center backdrop-blur-md bg-[#020202]/[.75] border-b border-white/5 px-4 sm:px-6">
                <div className="container flex justify-between items-center h-full">
                    <Link to="/" className="flex items-center group shrink-0 relative z-[1100]">
                        <img
                            src="/images/eptiq2.png"
                            alt="Eptiq Logo"
                            className="h-24 sm:h-32 lg:h-40 w-auto transition-all duration-300"
                        />
                    </Link>

                    {/* Desktop Nav */}
                    <nav className="hidden lg:flex items-center gap-10 ml-auto">
                        <div className="flex items-center gap-8">
                            {navLinks.map((link) => (
                                <Link
                                    key={link.path}
                                    to={link.path}
                                    className={`font-manrope font-bold uppercase tracking-widest text-sm transition-all duration-300 relative group ${location.pathname === link.path
                                        ? 'text-brand-cyan'
                                        : 'text-white/80 hover:text-brand-cyan'
                                        }`}
                                >
                                    {link.title}
                                    <span
                                        className={`absolute -bottom-1 left-0 h-[2px] bg-brand-cyan transition-all duration-300 ${location.pathname === link.path ? 'w-full' : 'w-0 group-hover:w-full'
                                            }`}
                                    />
                                </Link>
                            ))}
                        </div>

                        {/* CTA Button */}
                        <Link
                            to="/contact"
                            className="ml-20 px-14 py-3 bg-brand-dynamic text-white rounded-2xl font-manrope font-bold uppercase tracking-widest text-[14px] hover:translate-y-[-2px] transition-all duration-300 flex items-center gap-2"
                        >
                            Get a Demo <FaArrowRight className="text-[10px]" />
                        </Link>
                    </nav>

                    {/* Mobile Controls */}
                    <div className="lg:hidden flex items-center text-white relative z-[1100]">
                        <button
                            onClick={() => setIsOpen(!isOpen)}
                            className="w-12 h-12 flex items-center justify-center rounded-xl bg-white/5 border border-white/10 text-xl transition-all active:scale-95"
                            aria-label="Toggle Menu"
                        >
                            {isOpen ? <FaTimes /> : <FaBars />}
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile Menu Dropdown */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: '-100%' }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: '-100%' }}
                        transition={{ type: 'spring', damping: 25, stiffness: 200 }}
                        className="fixed inset-x-0 top-0 z-[1050] bg-[#020202]/98 backdrop-blur-3xl lg:hidden flex flex-col items-center pt-[100px] pb-12 shadow-2xl border-b border-white/10"
                    >
                        {/* Dropdown Close Button */}
                        <button
                            onClick={() => setIsOpen(false)}
                            className="absolute top-6 right-6 w-10 h-10 flex items-center justify-center rounded-full bg-white/5 border border-white/10 text-white text-lg hover:bg-white/10 transition-all"
                        >
                            <FaTimes />
                        </button>

                        {/* Background Decoration */}
                        <div className="absolute top-0 right-0 w-[300px] h-[300px] bg-brand-blue/10 rounded-full blur-[120px] pointer-events-none"></div>

                        <nav className="flex flex-col items-center gap-6 z-10 w-full px-10">
                            {navLinks.map((link, i) => (
                                <motion.div
                                    key={link.path}
                                    initial={{ opacity: 0, y: -10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: i * 0.05 }}
                                    onClick={() => setIsOpen(false)}
                                >
                                    <Link
                                        to={link.path}
                                        className={`text-lg sm:text-xl font-heading font-bold uppercase tracking-[0.3em] transition-all ${location.pathname === link.path
                                            ? 'text-brand-cyan'
                                            : 'text-white/60 hover:text-white'
                                            }`}
                                    >
                                        {link.title}
                                    </Link>
                                </motion.div>
                            ))}

                            <motion.div
                                initial={{ opacity: 0, y: -10 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: navLinks.length * 0.05 }}
                                className="mt-6 w-full flex justify-center"
                            >
                                <Link
                                    to="/contact"
                                    onClick={() => setIsOpen(false)}
                                    className="px-14 py-7 bg-brand-blue text-white rounded-[2rem] font-heading font-bold uppercase tracking-widest text-xs shadow-lg shadow-brand-blue/40"
                                >
                                    Get a Demo
                                </Link>
                            </motion.div>
                        </nav>
                    </motion.div>
                )}
            </AnimatePresence>
        </header>
    );
};

export default Header;