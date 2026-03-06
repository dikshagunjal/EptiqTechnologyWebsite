import React from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FaArrowLeft, FaCheckCircle, FaCogs, FaProjectDiagram, FaCloud, FaShieldAlt, FaChartBar, FaArrowRight, FaChromecast, FaMobile, FaDatabase, FaIndustry, FaUsers } from 'react-icons/fa';
import { getServiceById } from '../data/services';

const iconMap = {
    FaCogs,
    FaProjectDiagram,
    FaCloud,
    FaShieldAlt,
    FaChartBar,
    FaChromecast,
    FaMobile,
    FaDatabase,
    FaIndustry,
    FaUsers
};

const ServiceDetail = () => {
    const { serviceId } = useParams();
    const navigate = useNavigate();
    const service = getServiceById(serviceId);

    if (!service) {
        return (
            <div className="pt-24 pb-20 text-center">
                <div className="container mx-auto px-6">
                    <h2 className="text-4xl font-heading font-bold mb-4">Service Not Found</h2>
                    <Link to="/services" className="bg-brand-blue text-white px-8 py-4 rounded-xl font-heading font-bold">Back to Services</Link>
                </div>
            </div>
        );
    }

    const Icon = iconMap[service.icon] || FaCogs;

    return (
        <div className="pt-10 pb-20 bg-transparent">
            {/* Hero Section */}
            <section className="bg-transparent py-10 text-white relative overflow-hidden">
                <div className="absolute inset-0 z-0 bg-transparent"></div>

                <div className="container mx-auto px-6 relative z-10 text-center">
                    <div className="w-full flex justify-start">
                        <motion.button
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            className="group flex items-center gap-3 bg-white/5 backdrop-blur-md border border-white/10 px-5 py-2.5 rounded-full text-slate-400 font-bold uppercase text-[10px] tracking-[0.3em] mb-12 hover:text-brand-cyan hover:bg-white/10 transition-all"
                            onClick={() => navigate(-1)}
                        >
                            <FaArrowLeft className="group-hover:-translate-x-2 transition-transform duration-300" /> Professional Services
                        </motion.button>
                    </div>

                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="w-24 h-24 bg-white/10 backdrop-blur-md rounded-3xl flex items-center justify-center text-5xl mb-10 border border-white/20 mx-auto"
                        style={{ color: service.themeColor || "#ffffffff" }}
                    >
                        <Icon />
                    </motion.div>

                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-3xl md:text-5xl font-heading font-bold mb-6 tracking-tighter leading-tight"
                        style={{ color: service.themeColor || "#ffffff" }}
                    >
                        {service.title}
                    </motion.h1>

                    <motion.span
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.2 }}
                        className="inline-block px-5 py-1.5 rounded-full text-[9px] font-bold uppercase tracking-[0.4em] mb-10 border"
                        style={{
                            backgroundColor: `${service.themeColor}15` || "rgba(255, 255, 255, 1)",
                            color: service.themeColor || "#fefefeff",
                            borderColor: `${service.themeColor}30` || "rgba(255, 255, 255, 1)"
                        }}
                    >
                        {service.tagline}
                    </motion.span>

                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.3 }}
                        className="text-slate-400 text-sm md:text-base max-w-3xl mb-12 leading-relaxed mx-auto"
                    >
                        {service.description}
                    </motion.p>

                    <div className="flex flex-col sm:flex-row gap-6 justify-center">
                        <Link
                            to="/contact"
                            className="text-white px-12 py-5 rounded-2xl font-heading font-bold uppercase tracking-[0.2em] text-xs hover:bg-white transition-all"
                            style={{
                                backgroundColor: service.themeColor || "#0066FF"
                            }}
                        >
                            Partner with Us
                        </Link>
                        <Link to="/products" className="bg-white/5 backdrop-blur-md border border-white/10 text-white px-12 py-5 rounded-2xl font-heading font-bold uppercase tracking-[0.2em] text-xs hover:bg-white/10 transition-all">
                            View Platforms
                        </Link>
                    </div>
                </div>
                <div
                    className="absolute bottom-0 left-0 w-full h-[1px]"
                    style={{ background: `linear-gradient(to right, transparent, ${service.themeColor || "#00f3ff"}33, transparent)` }}
                ></div>
            </section>

            {/* Implementation Process */}
            <section className="py-10 bg-transparent relative overflow-hidden">
                <div className="container mx-auto px-6 relative z-10">
                    <div className="text-center mb-16">
                        <span
                            className="inline-block px-4 py-1.5 rounded-full text-[9px] font-bold uppercase tracking-[0.4em] mb-8 border"
                            style={{
                                backgroundColor: `${service.themeColor}15`,
                                color: service.themeColor,
                                borderColor: `${service.themeColor}30`
                            }}
                        >
                            Methodology
                        </span>
                        <h2 className="text-3xl md:text-4xl font-heading font-bold mb-4 tracking-tighter text-white">
                            Transformation <span style={{ color: service.themeColor }}>Lifecycle</span>
                        </h2>
                        <p className="text-slate-400 text-base max-w-2xl mx-auto">A structured, data-driven approach to integrating Industry 4.0 frameworks into your legacy ecosystem.</p>
                    </div>

                    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                        {service.process.map((step, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.1 }}
                                className="bg-white/5 backdrop-blur-md p-10 rounded-[40px] border border-white/10 relative group hover:border-brand-blue/20 transition-all"
                            >
                                <div
                                    className="font-heading font-extrabold text-7xl absolute top-6 right-8 opacity-10 group-hover:opacity-20 transition-opacity"
                                    style={{ color: service.themeColor }}
                                >
                                    0{index + 1}
                                </div>
                                <h3 className="text-lg font-heading font-bold text-white mb-4 pt-12">{step.title}</h3>
                                <p className="text-slate-400 text-sm leading-relaxed">{step.detail}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Operational Outcomes */}
            <section className="py-10 bg-transparent">
                <div className="container mx-auto px-6">
                    <div className="flex flex-col lg:flex-row items-center gap-20">
                        <div className="lg:w-1/2">
                            <h2 className="text-3xl md:text-4xl font-heading font-bold mb-8 tracking-tighter text-white leading-tight">
                                Strategic <br />
                                <span style={{ color: service.themeColor }}>Outcomes</span>
                            </h2>
                            <div className="space-y-6">
                                {service.outcomes.map((outcome, index) => (
                                    <div key={index} className="flex items-start gap-6 group">
                                        <div
                                            className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0 transition-all"
                                            style={{ backgroundColor: `${service.themeColor}10`, color: service.themeColor }}
                                        >
                                            <FaCheckCircle className="text-xs" />
                                        </div>
                                        <div>
                                            <p className="text-lg font-heading font-semibold text-slate-300 tracking-tight">{outcome}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                            <div className="mt-16">
                                <Link
                                    to="/contact"
                                    className="inline-flex items-center gap-3 font-heading font-bold uppercase text-xs tracking-[0.3em] group hover:gap-6 transition-all"
                                    style={{ color: service.themeColor }}
                                >
                                    Initiate Partnership <FaArrowRight />
                                </Link>
                            </div>
                        </div>
                        <div className="lg:w-1/2">
                            <div className="relative">
                                <div
                                    className="absolute inset-0 blur-[100px] rounded-full opacity-30"
                                    style={{ backgroundColor: service.themeColor }}
                                ></div>
                                <img src={service.image} alt="Outcome" className="relative z-10 rounded-[60px] border border-white/10" />
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section className="py-10 px-6 bg-transparent">
                <div className="container mx-auto max-w-5xl">
                    <div className="bg-white/5 backdrop-blur-xl p-16 md:p-24 rounded-[60px] text-center text-white relative overflow-hidden group border border-white/10">
                        <div
                            className="absolute top-0 right-0 w-96 h-96 rounded-full blur-[100px] -mr-48 -mt-48 group-hover:scale-150 transition-transform duration-1000 opacity-20"
                            style={{ backgroundColor: service.themeColor }}
                        ></div>
                        <h2 className="text-4xl md:text-6xl font-heading font-bold mb-8 tracking-tighter">
                            Ready to Scale Your <span style={{ color: service.themeColor }}>Digital Core</span>?
                        </h2>
                        <p className="text-slate-400 text-lg md:text-xl mb-12 max-w-2xl mx-auto">Schedule a workshop with our lead solution architects to map your transformation roadmap.</p>
                        <Link
                            to="/contact"
                            className="inline-block text-white px-12 py-5 rounded-2xl font-heading font-bold uppercase tracking-[0.2em] text-xs hover:bg-white transition-all hover:text-brand-blue"
                            style={{ backgroundColor: service.themeColor }}
                        >
                            Book Architecture Review
                        </Link>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default ServiceDetail;
