import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FaChevronRight, FaMapMarkerAlt, FaGlobe, FaCogs, FaProjectDiagram, FaCloud, FaShieldAlt, FaChartBar, FaHeadset, FaIndustry, FaMicrochip, FaChartLine, FaRobot } from 'react-icons/fa';
import { services } from '../data/services';
import { products } from '../data/products';

const Sitemap = () => {
    const mainLinks = [
        { name: 'Home', path: '/' },
        { name: 'About Us', path: '/about' },
        { name: 'Services', path: '/services' },
        { name: 'Products', path: '/products' },
        { name: 'Careers', path: '/careers' },
        { name: 'Contact', path: '/contact' },
    ];

    const legalLinks = [
        { name: 'Privacy Policy', path: '/privacy' },
        { name: 'Terms of Service', path: '/terms' },
        { name: 'Cookie Policy', path: '/cookies' },
    ];

    return (
        <div className="bg-transparent min-h-screen">
            {/* Hero Section */}
            <section className="relative pt-32 pb-20 overflow-hidden bg-brand-navy">
                <div className="absolute inset-0 opacity-10 pointer-events-none">
                    <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-brand-blue rounded-full blur-[150px]"></div>
                    <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-brand-cyan rounded-full blur-[100px]"></div>
                </div>

                <div className="container relative z-10 text-center">
                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-4xl md:text-6xl font-heading font-bold text-white mb-6"
                    >
                        Site <span className="text-gradient">Map</span>
                    </motion.h1>
                    <p className="text-slate-400 max-w-2xl mx-auto text-lg leading-relaxed">
                        A comprehensive overview of our digital presence and services.
                    </p>
                </div>
            </section>

            {/* Sitemap Grid */}
            <section className="py-20">
                <div className="container">
                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-12">

                        {/* Main Pages */}
                        <div className="bg-white p-10 rounded-[2.5rem] border border-slate-100">
                            <h3 className="text-2xl font-heading font-bold text-slate-900 mb-8 flex items-center gap-3">
                                <span className="w-2 h-8 bg-brand-blue rounded-full"></span>
                                Main Pages
                            </h3>
                            <ul className="space-y-4">
                                {mainLinks.map((link) => (
                                    <li key={link.path}>
                                        <Link to={link.path} className="text-slate-600 hover:text-brand-blue flex items-center gap-2 group transition-all font-medium">
                                            <FaChevronRight className="text-[10px] text-slate-300 group-hover:text-brand-blue transition-colors" />
                                            {link.name}
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        {/* Services */}
                        <div className="bg-white p-10 rounded-[2.5rem] border border-slate-100">
                            <h3 className="text-2xl font-heading font-bold text-slate-900 mb-8 flex items-center gap-3">
                                <span className="w-2 h-8 bg-brand-cyan rounded-full"></span>
                                Services
                            </h3>
                            <ul className="space-y-4">
                                {services.map((service) => (
                                    <li key={service.id}>
                                        <Link to={`/services/${service.id}`} className="text-slate-600 hover:text-brand-blue flex items-center gap-2 group transition-all font-medium">
                                            <FaChevronRight className="text-[10px] text-slate-300 group-hover:text-brand-blue transition-colors" />
                                            {service.title}
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        {/* Products */}
                        <div className="bg-white p-10 rounded-[2.5rem] shadow-sm border border-slate-100 lg:row-span-2">
                            <h3 className="text-2xl font-heading font-bold text-slate-900 mb-8 flex items-center gap-3">
                                <span className="w-2 h-8 bg-brand-blue rounded-full"></span>
                                Products
                            </h3>
                            <ul className="space-y-4">
                                {products.map((product) => (
                                    <li key={product.id}>
                                        <Link to={`/products/${product.id}`} className="text-slate-600 hover:text-brand-blue flex items-center gap-2 group transition-all font-medium">
                                            <FaChevronRight className="text-[10px] text-slate-300 group-hover:text-brand-blue transition-colors" />
                                            {product.name}
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        {/* Legal */}
                        <div className="bg-white p-10 rounded-[2.5rem] border border-slate-100">
                            <h3 className="text-2xl font-heading font-bold text-slate-900 mb-8 flex items-center gap-3">
                                <span className="w-2 h-8 bg-slate-200 rounded-full"></span>
                                Legal & Policy
                            </h3>
                            <ul className="space-y-4">
                                {legalLinks.map((link) => (
                                    <li key={link.path}>
                                        <Link to={link.path} className="text-slate-600 hover:text-brand-blue flex items-center gap-2 group transition-all font-medium">
                                            <FaChevronRight className="text-[10px] text-slate-300 group-hover:text-brand-blue transition-colors" />
                                            {link.name}
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        {/* Contact Info */}
                        <div className="bg-brand-navy p-10 rounded-[2.5rem] text-white">
                            <h3 className="text-2xl font-heading font-bold mb-8">Global Office</h3>
                            <div className="space-y-6">
                                <div className="flex gap-4">
                                    <FaMapMarkerAlt className="text-brand-blue mt-1 shrink-0" />
                                    <p className="text-slate-400 text-sm">
                                        137, Gera's Imperium Rise Hinjawadi Phase II, Hinjawadi, Pune, Maharashtra 411057.
                                    </p>
                                </div>
                                <div className="flex gap-4">
                                    <FaGlobe className="text-brand-blue mt-1 shrink-0" />
                                    <p className="text-slate-400 text-sm">
                                        Operating Across Four Continents
                                    </p>
                                </div>
                                <Link to="/contact" className="inline-block mt-4 px-8 py-3 bg-brand-blue text-white rounded-xl text-sm font-bold hover:bg-white hover:text-brand-navy transition-all">
                                    Get In Touch
                                </Link>
                            </div>
                        </div>

                    </div>
                </div>
            </section>

            {/* Decorative Top Line */}
            <div className="w-full h-px bg-gradient-to-r from-transparent via-white/20 to-transparent"></div>

            {/* Transparent Full-Width Map Layout */}
            <section className="relative w-full h-[500px] bg-transparent overflow-hidden">
                {/* Map with Transparency Mask */}
                <div
                    className="absolute inset-0 w-full h-full opacity-90"
                >
                    <iframe
                        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3594.3987025483343!2d73.71548897496491!3d18.596369782511964!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x46328235476945a1%3A0xefeadb1c4e1e3d0b!2sEptiq%20Technologies!5e1!3m2!1sen!2sin!4v1772513587289!5m2!1sen!2sin"
                        width="100%"
                        height="100%"
                        style={{ border: 0 }}
                        allowFullScreen=""
                        loading="lazy"
                        referrerPolicy="no-referrer-when-downgrade"
                        title="HQ Map"
                        className="w-full h-full object-cover"
                    ></iframe>
                </div>
            </section>

            {/* Decorative Bottom Line (Attaches to Footer) */}
            <div className="w-full h-px bg-gradient-to-r from-transparent via-white/20 to-transparent"></div>
        </div>
    );
};

export default Sitemap;
