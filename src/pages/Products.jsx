import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { FaIndustry, FaCogs, FaChartPie, FaDatabase, FaArrowRight, FaCheckCircle, FaShieldAlt, FaBoxes, FaTools, FaWrench } from 'react-icons/fa';
import FlipCard from '../components/FlipCard';

const Products = () => {
    const productList = [
        {
            id: 'erp-manufacturing',
            icon: <FaCogs />,
            title: "ERP System",
            themeColor: "#DC0E0E",
            description: "Scale-ready Enterprise Resource Planning explicitly designed for manufacturing workflows, integrating planning, inventory, and supply chain in one platform.",
            image: "/images/erp.png",
            link: "/products/erp-manufacturing"
        },
        {
            id: 'mes-system',
            icon: <FaIndustry />,
            title: "MES System",
            themeColor: "#62109F",
            description: "A comprehensive Manufacturing Execution System providing real-time shop floor control, automated data collection, and unified production tracking across global sites.",
            image: "/images/MES.png",
            link: "/products/mes-system"
        },
        {
            id: 'qms-system',
            icon: <FaCheckCircle />,
            title: "Quality Inspection",
            themeColor: "#FE6244",
            description: "Comprehensive digital inspection platform to automate quality gates, ensure ISO compliance, and eliminate defective throughput across the shop floor.",
            image: "/images/qualityinspection.png",
            link: "/products/qms-system"
        },
        {
            id: 'wms-system',
            icon: <FaBoxes />,
            title: "Inventory",
            themeColor: "#62109F",
            description: "Real-time inventory management and warehouse tracking system to optimize stock levels, automate picking, and ensure material availability.",
            image: "/images/inventory.png",
            link: "/products/wms-system"
        },
        {
            id: 'pdi-system',
            icon: <FaShieldAlt />,
            title: "PDI System",
            themeColor: "#DC0E0E",
            description: "Advanced Pre-Delivery Inspection platform to ensure flawless product handover, eliminate last-mile defects, and protect brand integrity through digital verification.",
            image: "/images/pdi-system.png",
            link: "/products/pdi-system"
        },
        {
            id: 'tool-management',
            icon: <FaTools />,
            title: "Tool Management",
            themeColor: "#FE6244",
            description: "Dedicated system for tracking, maintaining, and calibrating industrial tools and production assets to minimize downtime and extend tool life.",
            image: "/images/tool-management.png",
            link: "/products/tool-management"
        },
        {
            id: 'cmms-system',
            icon: <FaWrench />,
            title: "Maintenance",
            themeColor: "#DC0E0E",
            description: "Comprehensive CMMS for preventive maintenance scheduling, work order management, and equipment lifecycle tracking for machine health.",
            image: "/images/maintenance.png",
            link: "/products/cmms-system"
        }
    ];

    return (
        <div className="bg-transparent">
            {/* Hero Section */}
            <section className="relative pt-24 pb-16 overflow-hidden bg-transparent">
                <div className="absolute inset-0 opacity-10 pointer-events-none">
                    <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-brand-blue rounded-full blur-[150px]"></div>
                    <div className="absolute bottom-0 left-0 w-[300px] h-[300px] bg-brand-cyan rounded-full blur-[100px]"></div>
                </div>

                <div className="container relative z-10 text-center px-6">
                    <motion.div initial={{ opacity: 0, scale: 0.97 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.7 }}>
                        <span className="inline-block px-5 py-2 bg-white/5 text-brand-cyan border border-brand-blue/20 rounded-full text-[10px] font-bold uppercase tracking-[0.3em] mb-6 backdrop-blur-md">
                            Software Portfolio
                        </span>
                        <h1 className="text-4xl sm:text-5xl md:text-7xl font-heading font-bold mb-8 leading-tight text-white">
                            Industrial <span className="text-gradient">Platforms</span>
                        </h1>
                        <p className="text-slate-300 max-w-3xl mx-auto text-base sm:text-lg md:text-xl leading-relaxed backdrop-blur-md rounded-[2rem] p-6 lg:p-8">
                            Modular, cloud-native software ecosystems designed to provide unified intelligence across global production sites.
                        </p>
                    </motion.div>
                </div>
            </section>

            {/* Products Grid */}
            <section className="section-padding pt-0">
                <div className="container">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 auto-rows-min">
                        {productList.map((product, index) => {
                            return (
                                <motion.div
                                    key={index}
                                    initial={{ opacity: 0, scale: 0.95 }}
                                    whileInView={{ opacity: 1, scale: 1 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: index * 0.1, duration: 0.5 }}
                                    className="lg:col-span-4 h-full"
                                >
                                    <FlipCard {...product} />
                                </motion.div>
                            );
                        })}
                    </div>
                </div>
            </section>

            {/* Product Philosophy */}
            <section className="section-padding bg-brand-navy/30 backdrop-blur-md border-y border-white/5">
                <div className="container">
                    <div className="grid lg:grid-cols-2 gap-20 items-center">
                        <motion.div
                            initial={{ opacity: 0, x: -30 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                        >
                            <h2 className="text-3xl md:text-5xl font-heading font-bold text-white mb-8 leading-tight">
                                Built for the <span className="text-brand-blue">Software-Defined</span> Factory
                            </h2>
                            <p className="text-slate-400 text-lg leading-relaxed mb-10">
                                Our products aren't just tools; they are the architectural building blocks of the modern industrial enterprise. Every platform is built with three core principles in mind:
                            </p>

                            <div className="space-y-6">
                                {[
                                    { title: "Universal Connectivity", desc: "Native support for legacy PLC protocols and modern MQTT/AMQP standards." },
                                    { title: "Cloud-Native Scalability", desc: "Microservices architecture that scales from a single cell to global multi-site deployments." },
                                    { title: "Security-First Logic", desc: "Built-in SOC2 compliance, end-to-end encryption, and role-based access control." }
                                ].map((item, i) => (
                                    <div key={i} className="flex gap-4">
                                        <FaCheckCircle className="text-brand-blue text-xl shrink-0 mt-1" />
                                        <div>
                                            <h4 className="font-bold text-white mb-1">{item.title}</h4>
                                            <p className="text-slate-400 text-sm">{item.desc}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, scale: 0.95 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            className="relative"
                        >
                            <img
                                src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1000&q=80"
                                alt="Data Visualization"
                                className="rounded-[3rem] border border-white/10"
                            />
                            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-20 h-20 bg-brand-blue rounded-full flex items-center justify-center text-white animate-pulse">
                                <FaChartPie className="text-3xl" />
                            </div>
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* Custom Development CTA */}
            <section className="section-padding">
                <div className="container">
                    <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-[3rem] p-12 md:p-20 relative overflow-hidden text-center">
                        <div className="absolute inset-0 bg-brand-blue/10 blur-[100px] pointer-events-none"></div>
                        <div className="relative z-10 max-w-4xl mx-auto">
                            <h2 className="text-3xl md:text-5xl font-heading font-bold text-white mb-8 leading-tight">
                                Accelerate Your <span className="text-gradient">Digital Core</span>
                            </h2>
                            <p className="text-slate-400 text-lg mb-12 leading-relaxed">
                                Our solution architects are ready to help you map our platforms to your specific operational outcomes. Schedule a private walkthrough today.
                            </p>
                            <div className="flex flex-col sm:flex-row gap-6 justify-center">
                                <Link to="/contact" className="bg-brand-blue text-white px-10 py-5 rounded-2xl font-heading font-bold uppercase tracking-widest text-sm hover:translate-y-[-5px] transition-all">
                                    Request Demo Access
                                </Link>
                                <Link to="/contact" className="border border-white/10 text-white px-10 py-5 rounded-2xl font-heading font-bold uppercase tracking-widest text-sm hover:bg-white/5 transition-all flex items-center justify-center gap-3">
                                    Product Roadmap <FaArrowRight className="text-xs" />
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Products;
