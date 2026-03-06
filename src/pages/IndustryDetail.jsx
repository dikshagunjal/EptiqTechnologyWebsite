import React from 'react'
import { useParams, Link, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { getIndustryById } from '../data/megaMenuData'
import * as FaIcons from 'react-icons/fa'
import Counter from '../components/Counter'

const IndustryDetail = () => {
    const { industryId } = useParams()
    const navigate = useNavigate()
    const industry = getIndustryById(industryId)

    if (!industry) {
        return (
            <div className="pt-24 pb-20 text-center">
                <div className="container mx-auto px-6">
                    <h1 className="text-4xl font-heading font-bold mb-4">Industry Not Found</h1>
                    <p className="text-slate-500 mb-8">The industry you're looking for doesn't exist.</p>
                    <Link to="/industries" className="bg-brand-blue text-white px-8 py-4 rounded-xl font-heading font-bold">
                        View All Industries
                    </Link>
                </div>
            </div>
        )
    }

    const IconComponent = FaIcons[industry.icon]

    return (
        <div className="pt-24 pb-20 bg-white">
            {/* Hero Section */}
            <section className="bg-brand-navy py-40 text-white relative overflow-hidden">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-brand-blue/10 via-transparent to-transparent opacity-50"></div>
                <div className="container mx-auto px-6 relative z-10 flex flex-col items-center text-center">
                    <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.8 }}>
                        <div className="w-24 h-24 bg-brand-blue/10 backdrop-blur-md rounded-3xl flex items-center justify-center text-5xl text-brand-cyan mb-10 border border-brand-blue/20 mx-auto">
                            {IconComponent && <IconComponent />}
                        </div>
                        <h1 className="text-5xl md:text-8xl font-heading font-bold mb-10 tracking-tighter leading-tight">{industry.name}</h1>
                        <span className="inline-block px-5 py-2 bg-brand-blue/10 text-brand-cyan rounded-full text-[10px] font-bold uppercase tracking-[0.4em] mb-12 border border-brand-blue/20">
                            {industry.tagline}
                        </span>
                        <p className="text-slate-400 text-lg md:text-2xl max-w-4xl mb-16 leading-relaxed mx-auto">{industry.fullDescription}</p>
                        <div className="flex flex-col sm:flex-row gap-6 justify-center">
                            <button className="bg-brand-blue text-white px-12 py-5 rounded-2xl font-heading font-bold uppercase tracking-[0.2em] text-xs hover:bg-brand-navy transition-all" onClick={() => navigate('/contact')}>
                                Partner with Architects
                            </button>
                            <button className="bg-white/5 backdrop-blur-md border border-white/10 text-white px-12 py-5 rounded-2xl font-heading font-bold uppercase tracking-[0.2em] text-xs hover:bg-white/10 transition-all font-primary" onClick={() => navigate('/products')}>
                                View Platforms
                            </button>
                        </div>
                    </motion.div>
                </div>
                <div className="absolute bottom-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-brand-cyan/20 to-transparent"></div>
            </section>

            {/* Stats Section */}
            <section className="py-20 -mt-20 relative z-20">
                <div className="container mx-auto px-6">
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                        {industry.stats.map((stat, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.1 }}
                                className="bg-white p-12 rounded-[40px] border border-slate-50 text-center hover:border-brand-blue/10 transition-all group"
                            >
                                <div className="text-5xl font-heading font-extrabold text-brand-navy mb-4 group-hover:text-brand-blue transition-colors"><Counter value={stat.value} /></div>
                                <div className="text-[10px] font-bold uppercase tracking-[0.3em] text-slate-400">{stat.label}</div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Challenges Section */}
            <section className="py-20 mb-20 overflow-hidden">
                <div className="container mx-auto px-6">
                    <div className="text-center mb-24">
                        <span className="inline-block px-5 py-2 bg-brand-blue/10 text-brand-blue rounded-full text-[10px] font-bold uppercase tracking-[0.3em] mb-10">Strategic Challenges</span>
                        <h2 className="text-4xl md:text-6xl font-heading font-bold mb-6 tracking-tighter text-slate-900">Solving <span className="text-gradient">Critical Complexities</span></h2>
                        <p className="text-slate-500 max-w-3xl mx-auto text-lg">We architect solutions that neutralize legacy constraints and accelerate digital throughput in the {industry.name} sector.</p>
                    </div>

                    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-10">
                        {industry.challenges.map((challenge, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                className="bg-slate-50 p-10 rounded-[40px] border border-slate-100/50 hover:bg-white hover:border-brand-blue/20 transition-all group"
                            >
                                <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center mb-8 border border-slate-100 group-hover:bg-brand-blue group-hover:text-white transition-all duration-500">
                                    <span className="font-heading font-bold text-xl text-brand-blue group-hover:text-white">0{index + 1}</span>
                                </div>
                                <p className="text-slate-600 text-sm leading-relaxed font-medium">{challenge}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Solutions Section */}
            <section className="py-32 bg-brand-navy relative overflow-hidden">
                <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-brand-cyan/5 rounded-full blur-[120px] -mr-64 -mt-64"></div>
                <div className="container mx-auto px-6 relative z-10">
                    <div className="text-center mb-20">
                        <h2 className="text-4xl md:text-6xl font-heading font-bold mb-8 text-white tracking-tighter">Architectural <span className="text-brand-cyan">Solutions</span></h2>
                        <div className="w-24 h-1 bg-brand-blue mx-auto rounded-full mb-10"></div>
                    </div>

                    <div className="grid md:grid-cols-2 gap-12 max-w-6xl mx-auto">
                        {industry.solutions.map((solution, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                className="bg-white/5 backdrop-blur-md border border-white/10 p-12 rounded-[50px] group hover:bg-white/10 transition-all duration-500"
                            >
                                <div className="flex items-start gap-8">
                                    <div className="w-12 h-12 rounded-2xl bg-brand-blue/20 flex items-center justify-center shrink-0 text-brand-cyan group-hover:bg-brand-blue group-hover:text-white transition-all">
                                        <FaIcons.FaCheck className="text-sm" />
                                    </div>
                                    <div>
                                        <p className="text-xl text-slate-300 font-medium leading-relaxed group-hover:text-white transition-colors">
                                            {typeof solution === 'string' ? solution : solution.name}
                                        </p>
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Call to Action */}
            <section className="py-32">
                <div className="container mx-auto px-6 text-center">
                    <div className="max-w-4xl mx-auto bg-slate-50 p-16 md:p-24 rounded-[60px] border border-slate-100 relative overflow-hidden">
                        <div className="absolute top-0 right-0 w-64 h-64 bg-brand-blue/5 rounded-full blur-3xl -mr-32 -mt-32"></div>
                        <h2 className="text-4xl md:text-5xl font-heading font-bold mb-10 text-slate-900 tracking-tighter">Ready to <span className="text-brand-blue">Scale</span>?</h2>
                        <p className="text-slate-500 text-xl mb-12 max-w-2xl mx-auto leading-relaxed">Let's discuss how our platform can integrate with your ecosystem to deliver enterprise-grade performance.</p>
                        <button className="bg-brand-navy text-white px-16 py-6 rounded-2xl font-heading font-bold uppercase tracking-[0.2em] text-xs hover:bg-brand-blue transition-all" onClick={() => navigate('/contact')}>
                            Initiate Inquiry
                        </button>
                    </div>
                </div>
            </section>
        </div>
    )
}

export default IndustryDetail;
