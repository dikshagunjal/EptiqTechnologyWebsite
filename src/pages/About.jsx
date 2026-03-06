import React from 'react';
import { motion } from 'framer-motion';
import { FaUsers, FaLightbulb, FaRocket, FaHandshake, FaGlobe, FaCogs, FaShieldAlt } from 'react-icons/fa';

const About = () => {
    const values = [
        { icon: <FaUsers />, title: "Customer Centric", desc: "We put our customers at the heart of everything we do, ensuring every solution is tailored to specific operational needs." },
        { icon: <FaLightbulb />, title: "Agile Innovation", desc: "Constant pursuit of cutting-edge technology and creative solutions to stay ahead of the industrial curve." },
        { icon: <FaRocket />, title: "Precision Execution", desc: "Delivering high-quality results with speed, precision, and architectural integrity in every deployment." },
        { icon: <FaHandshake />, title: "Global Integrity", desc: "Building long-term international trusts through transparency, ethics, and consistent delivery excellence." }
    ];

    return (
        <div className="bg-transparent">
            {/* Split Hero Section */}
            <section className="relative pt-32 pb-24 overflow-hidden bg-transparent">
                <div className="absolute inset-0 opacity-10 pointer-events-none">
                    <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-brand-primary rounded-full blur-[150px]"></div>
                    <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-brand-secondary rounded-full blur-[100px]"></div>
                </div>

                <div className="container relative z-10 text-center">
                    <motion.span
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="inline-block px-4 py-1.5 bg-brand-primary/10 text-brand-pink border border-brand-primary/20 rounded-full text-[10px] font-bold uppercase tracking-[0.3em] mb-6"
                    >
                        Our Global Identity
                    </motion.span>
                    <h1 className="text-4xl md:text-7xl font-heading font-bold text-white mb-8 leading-tight">
                        Empowering Industrial <span className="text-gradient">Intelligence</span>
                    </h1>
                    <p className="text-slate-400 max-w-3xl mx-auto text-lg md:text-xl leading-relaxed">
                        Eptiq Technologies is a global digital transformation engine, engineering the future of manufacturing through AI, IoT, and Cloud-native platforms.
                    </p>
                </div>
            </section>

            {/* Mission & Vision Section */}
            <section className="section-padding">
                <div className="container">
                    <div className="grid lg:grid-cols-12 gap-16 items-center font-sans">
                        <motion.div
                            initial={{ opacity: 0, x: -30 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            className="lg:col-span-7"
                        >
                            <h2 className="text-4xl md:text-5xl font-heading font-bold mb-8 text-white leading-tight">
                                Engineering a <span className="text-gradient">Smarter World</span>
                            </h2>
                            <div className="space-y-6 text-slate-400 text-lg leading-relaxed mb-10">
                                <p>
                                    Our mission is to bridge the gap between traditional manufacturing and the software-defined future.
                                    We provide modular frameworks that integrate floor execution with enterprise intelligence, allowing
                                    organizations to respond to market changes with unprecedented speed.
                                </p>
                                <p>
                                    We envision a world of autonomous production systems where edge intelligence drives sustainability,
                                    eliminates waste, and ensures operational excellence at every node of the supply chain.
                                </p>
                            </div>

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 md:gap-10">
                                <div className="border-l-4 border-brand-primary pl-6">
                                    <div className="text-3xl md:text-4xl font-heading font-bold text-white">15+</div>
                                    <div className="text-slate-400 font-bold uppercase text-[10px] tracking-widest mt-2">Years of Innovation</div>
                                </div>
                                <div className="border-l-4 border-brand-secondary pl-6">
                                    <div className="text-3xl md:text-4xl font-heading font-bold text-white">320+</div>
                                    <div className="text-slate-400 font-bold uppercase text-[10px] tracking-widest mt-2">Enterprise Deployments</div>
                                </div>
                            </div>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, scale: 0.9 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            className="lg:col-span-5 relative"
                        >
                            <div className="rounded-[3rem] overflow-hidden border border-white/5">
                                <img
                                    src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=800&q=80"
                                    alt="Collaboration"
                                    className="w-full aspect-[4/5] object-cover"
                                />
                            </div>
                            <div className="absolute -bottom-6 -left-6 bg-brand-primary p-8 rounded-3xl text-white hidden md:block">
                                <FaGlobe className="text-4xl mb-4" />
                                <div className="text-xs font-bold uppercase tracking-widest">Global Reach</div>
                            </div>
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* Core Pillars */}
            <section className="section-padding bg-transparent pt-10">
                <div className="container">
                    <div className="text-center max-w-3xl mx-auto mb-10">
                        <span className="text-brand-pink font-bold uppercase tracking-widest text-xs">Architectural Foundation</span>
                        <h2 className="text-4xl md:text-5xl font-heading font-bold mt-4 mb-6 text-white">Our Core Pillars</h2>
                        <p className="text-slate-500">The values that define every line of code we write and every solution we deploy.</p>
                    </div>

                    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                        {values.map((v, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: i * 0.1 }}
                                className="bg-white/5 backdrop-blur-md p-10 rounded-[2.5rem] border border-white/10 transition-all group"
                            >
                                <div className="w-14 h-14 bg-white/5 text-brand-primary rounded-2xl flex items-center justify-center text-2xl mb-8 group-hover:bg-brand-primary group-hover:text-white transition-all">
                                    {v.icon}
                                </div>
                                <h4 className="text-xl font-heading font-bold mb-4 text-white">{v.title}</h4>
                                <p className="text-slate-400 leading-relaxed text-sm md:text-base">{v.desc}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Global Presence Block */}
            <section className="section-padding bg-transparent relative overflow-hidden">
                <div className="container">
                    <div className="bg-white/5 backdrop-blur-xl rounded-[3rem] p-12 md:p-20 relative overflow-hidden border border-white/10">
                        <div className="absolute top-0 right-0 w-full h-full opacity-10">
                            <div className="absolute top-0 right-0 bg-brand-primary w-[400px] h-[400px] rounded-full blur-[100px]"></div>
                        </div>

                        <div className="relative z-10 grid lg:grid-cols-2 gap-16 items-center">
                            <div>
                                <h2 className="text-3xl md:text-5xl font-heading font-bold text-white mb-8 leading-tight">
                                    Operating Across <span className="text-gradient">Four Continents</span>
                                </h2>
                                <p className="text-slate-400 text-lg mb-10 leading-relaxed">
                                    With our primary engineering hub in Pune, India, and satellite offices in North America and Europe,
                                    we provide 24/7 global support for mission-critical manufacturing operations.
                                </p>
                                <div className="flex gap-12">
                                    <div className="flex items-center gap-4 text-white">
                                        <FaCogs className="text-brand-primary text-3xl" />
                                        <div>
                                            <div className="text-2xl font-bold">24/7</div>
                                            <div className="text-[10px] uppercase font-bold tracking-widest text-slate-500">Global Support</div>
                                        </div>
                                    </div>
                                    <div className="flex items-center gap-4 text-white">
                                        <FaShieldAlt className="text-brand-secondary text-3xl" />
                                        <div>
                                            <div className="text-2xl font-bold">Industry 4.0</div>
                                            <div className="text-[10px] uppercase font-bold tracking-widest text-slate-500">Security Standards</div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className="hidden lg:block">
                                <img
                                    src="https://images.unsplash.com/photo-1526772662000-3f88f10405ff?auto=format&fit=crop&w=800&q=80"
                                    alt="Global Network"
                                    className="rounded-[2.5rem] opacity-60 border border-white/5"
                                />
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default About;
