import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { FaUsers, FaProjectDiagram, FaAward, FaGlobe, FaMicrochip, FaIndustry, FaRobot, FaCloud, FaChartLine, FaCheckCircle, FaCogs, FaLaptopCode, FaArrowRight, FaShieldAlt, FaLightbulb, FaTools, FaBoxes, FaWrench } from 'react-icons/fa'
import FlipCard from '../components/FlipCard'
import ServiceNotchCard from '../components/ServiceNotchCard'
import ReviewsSection from '../components/ReviewsSection'
import CountUp from 'react-countup'

const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: {
            staggerChildren: 0.1,
        },
    },
}

const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } }
}

const Home = () => {
    const stats = [
        { icon: <FaUsers />, number: 85, suffix: "+", label: "Global Clients" },
        { icon: <FaProjectDiagram />, number: 320, suffix: "+", label: "Deployments" },
        { icon: <FaAward />, number: 15, suffix: "+", label: "Years Experience" },
        { icon: <FaGlobe />, number: 99.9, suffix: "%", label: "Uptime Rate" },
    ];

    const portfolioCards = [
        {
            id: 'erp-manufacturing',
            icon: <FaCogs />,
            title: 'ERP System',
            themeColor: "#FE6244",
            description: 'Scale-ready Enterprise Resource Planning designed for manufacturing workflows, integrating planning and supply chain.',
            image: '/images/erp.png',
            link: '/products/erp-manufacturing'
        },
        {
            id: 'mes-system',
            icon: <FaIndustry />,
            title: 'MES System',
            themeColor: "#62109F",
            description: 'Advanced shop floor control systems for real-time production tracking, quality management, and operational transparency.',
            image: '/images/MES.png',
            link: '/products/mes-system'
        },
        {
            id: 'qms-system',
            icon: <FaCheckCircle />,
            title: 'Quality Inspection',
            themeColor: "#FE6244",
            description: 'Comprehensive digital inspection platform to automate quality gates and eliminate defective throughput.',
            image: '/images/qualityinspection.png',
            link: '/products/qms-system'
        },
        {
            id: 'wms-system',
            icon: <FaBoxes />,
            title: 'Inventory',
            themeColor: "#DC0E0E",
            description: 'Real-time inventory management and warehouse tracking system to optimize stock levels and ensure material availability.',
            image: '/images/inventory.png',
            link: '/products/wms-system'
        },
        {
            id: 'pdi-system',
            icon: <FaShieldAlt />,
            title: 'PDI System',
            themeColor: "#DC0E0E",
            description: 'Digital Pre-Delivery Inspection platform to ensure 100% compliance and flawless product handover at the last mile.',
            image: '/images/pdi-system.png',
            link: '/products/pdi-system'
        },
        {
            id: 'tool-management',
            icon: <FaTools />,
            title: 'Tool Management',
            themeColor: "#FE6244",
            description: 'System for tracking and calibrating industrial tools to minimize downtime and extend tool life.',
            image: '/images/tool-management.png',
            link: '/products/tool-management'
        },
        {
            id: 'cmms-system',
            icon: <FaWrench />,
            title: 'Maintenance',
            themeColor: "#FE6244",
            description: 'Comprehensive CMMS for preventive maintenance scheduling and equipment lifecycle tracking.',
            image: '/images/maintenance.png',
            link: '/products/cmms-system'
        }
    ]

    return (
        <div className="relative overflow-hidden">
            {/* Hero Section */}
            <section className="relative min-h-[75vh] md:min-h-screen py-2 flex items-center pt-5 bg-transparent overflow-hidden">
                <div className="absolute inset-0 z-0 opacity-20">
                    <div className="absolute inset-0 bg-brand-navy/10"></div>
                </div>

                <div className="container relative z-10 px-6 sm:px-12 md:px-16">
                    <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
                        <motion.div
                            initial={{ opacity: 0, x: -50 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.8 }}
                            className="w-full lg:w-3/5 text-center lg:text-left"
                        >
                            <motion.span
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                className="inline-block px-5 py-2 bg-white/5 text-brand-cyan border border-brand-blue/20 rounded-full text-[10px] font-bold uppercase tracking-[0.3em] mb-8 backdrop-blur-md"
                            >
                                Industry 4.0 Transformation
                            </motion.span>
                            <h1 className="text-white text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-heading font-bold mb-6 leading-[1.15] tracking-tight">
                                Building the <span className="text-gradient lg:block">Software-Defined</span> Factory
                            </h1>
                            <p className="text-white/80 font-medium text-base sm:text-lg md:text-xl mb-12 max-w-2xl mx-auto lg:mx-0 leading-relaxed">
                                Accelerate your digital journey with cloud-native MES, AI-powered analytics, and modular IoT architectures engineered for scale.
                            </p>

                            <div className="flex flex-col sm:flex-row gap-5 justify-center lg:justify-start">
                                <Link to="/products" className="w-full sm:w-auto bg-brand-blue text-white px-10 py-6 rounded-[2rem] font-heading font-bold uppercase tracking-widest text-xs hover:translate-y-[-4px] transition-all flex items-center justify-center gap-3 shadow-lg shadow-brand-blue/20">
                                    Our Platforms <FaArrowRight className="text-xs" />
                                </Link>
                                <Link to="/contact" className="w-full sm:w-auto bg-white/5 backdrop-blur-md border border-white/10 text-white px-10 py-6 rounded-[2rem] font-heading font-bold uppercase tracking-widest text-xs hover:bg-white/10 transition-all flex items-center justify-center">
                                    Consult an Expert
                                </Link>
                            </div>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 1 }}
                            className="hidden lg:block lg:w-2/5 relative"
                        >
                            <div className="relative z-10 rounded-[3rem] overflow-hidden border border-white/5 bg-brand-navy/30 backdrop-blur-sm p-4 animate-float">
                                <img
                                    src="https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=900&q=80"
                                    alt="Industrial Interface"
                                    className="rounded-[2.5rem] w-full object-cover aspect-[4/5]"
                                />
                                <div className="absolute top-10 -right-8 bg-brand-blue p-6 rounded-3xl">
                                    <FaMicrochip className="text-4xl text-white" />
                                </div>
                            </div>
                            <div className="absolute inset-0 bg-brand-blue/20 blur-[120px] rounded-full -z-10"></div>
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* Stats Block - New Floating Design */}
            <section className="relative z-20 pt-10 pb-10 bg-transparent">
                <div className="container">
                    <div className="bg-white/5 backdrop-blur-xl rounded-[3rem] p-8 md:p-12 border border-white/5">
                        <div className="grid grid-cols-2 lg:grid-cols-4 gap-y-12 gap-x-4 lg:gap-8">
                            {stats.map((stat, index) => (
                                <div key={index} className="flex flex-col items-center text-center px-2 md:px-4">
                                    <div className="text-brand-blue text-xl md:text-2xl mb-3 md:mb-4 opacity-50">{stat.icon}</div>
                                    <div className="text-3xl md:text-5xl font-heading font-bold text-white mb-1 md:mb-2">
                                        <CountUp end={stat.number} duration={2.5} decimals={stat.number % 1 !== 0 ? 1 : 0} suffix={stat.suffix} enableScrollSpy />
                                    </div>
                                    <div className="text-slate-400 font-bold uppercase text-[9px] md:text-[10px] tracking-[0.2em]">{stat.label}</div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* Why Us Section */}
            <section className="section-padding bg-transparent relative overflow-hidden py-10 pt-1">
                <div className="container">
                    <div className="text-center max-w-3xl mx-auto mt-10">
                        <span className="text-brand-blue font-bold uppercase tracking-widest text-xs">Innovation Focused</span>
                        <h2 className="text-4xl md:text-5xl font-heading font-bold mt-2 mb-6 text-white">Why Partner with Eptiq?</h2>
                        <p className="text-slate-500">We don't just provide software; we engineer digital ecosystems that empower manufacturers to achieve hyper-efficiency.</p>
                    </div>

                    <div className="grid md:grid-cols-3 gap-10">
                        {[
                            { icon: <FaShieldAlt />, title: "Secure by Design", desc: "Our architectures follow rigorous security standards ensuring your mission-critical data remains protected." },
                            { icon: <FaLightbulb />, title: "Agile Innovation", desc: "Rapid deployment cycles and modular designs allow you to evolve as fast as the market demands." },
                            { icon: <FaTools />, title: "End-to-End Delivery", desc: "From hardware integration to cloud-native analytics, we cover the entire digital thread." }
                        ].map((item, i) => (
                            <motion.div
                                key={i}
                                initial="hidden"
                                whileInView="visible"
                                viewport={{ once: true }}
                                variants={itemVariants}
                                className="glass-morphism p-10 rounded-[2.5rem] transition-all group"
                            >
                                <div className="w-16 h-16 bg-white/5 rounded-2xl flex items-center justify-center text-3xl text-brand-blue mb-8 group-hover:scale-110 group-hover:bg-brand-blue group-hover:text-white transition-all">
                                    {item.icon}
                                </div>
                                <h3 className="text-xl font-heading font-bold mb-4 text-white">{item.title}</h3>
                                <p className="text-slate-400 leading-relaxed text-sm">{item.desc}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Platform Ecosystem - Unified Grid Layout */}
            <section className="section-padding bg-transparent relative overflow-hidden pt-10 pb-20">
                <div className="container">
                    <div className="text-center max-w-3xl mx-auto mb-20">
                        <span className="text-brand-blue font-bold uppercase tracking-[0.4em] text-[10px] mb-4 block">Unified Infrastructure</span>
                        <h2 className="text-4xl md:text-6xl font-heading font-bold text-white leading-tight">
                            Platform <span className="text-gradient">Portfolio</span>
                        </h2>
                        <p className="text-slate-400 mt-6 text-lg">Experience our full suite of Industry 4.0 software solutions designed for global scale.</p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {portfolioCards.map((card, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.6, delay: index * 0.05 }}
                            >
                                <FlipCard {...card} />
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            <ReviewsSection />

            {/* Pre-footer CTA */}
            <section className="section-padding bg-transparent relative overflow-hidden pb-10 pt-5">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-brand-blue/20 via-transparent to-transparent opacity-50"></div>
                <div className="container relative z-10 text-center">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="max-w-4xl mx-auto"
                    >
                        <h2 className="text-4xl md:text-6xl font-heading font-bold text-white mb-6">
                            Engineered for <span className="text-gradient">Digital Scale</span>
                        </h2>
                        <p className="text-slate-400 text-lg mb-12 max-w-2xl mx-auto leading-relaxed">
                            Is your infrastructure ready for the software-defined factory? Connect with our engineers to begin your transformation.
                        </p>
                        <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
                            <Link to="/contact" className="w-full sm:w-auto bg-brand-blue text-white px-10 py-6 rounded-2xl font-heading font-bold uppercase tracking-widest text-sm hover:translate-y-[-5px] transition-all">
                                Schedule a Strategy Session
                            </Link>
                            <Link to="/about" className="text-white font-heading font-bold uppercase tracking-widest text-sm flex items-center gap-3 group">
                                Learn More About Us <FaArrowRight className="text-xs group-hover:translate-x-2 transition-transform" />
                            </Link>
                        </div>
                    </motion.div>
                </div>
            </section>
        </div>
    )
}

export default Home
