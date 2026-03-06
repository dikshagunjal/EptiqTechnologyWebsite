import React, { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { FaBriefcase, FaMapMarkerAlt, FaClock, FaUsers, FaChevronDown, FaChevronUp, FaLightbulb, FaRocket, FaShieldAlt, FaArrowRight } from 'react-icons/fa'
import { jobOpenings } from '../data/careers'

const Careers = () => {
    const [selectedJob, setSelectedJob] = useState(null)
    const [showApplication, setShowApplication] = useState(false)
    const [formData, setFormData] = useState({
        fullName: '',
        email: '',
        phone: '',
        linkedin: '',
        experience: '',
        currentCompany: '',
        noticePeriod: '',
        expectedSalary: '',
        resume: null,
        coverLetter: ''
    })
    const navigate = useNavigate()

    const handleJobClick = (job) => {
        setSelectedJob(selectedJob?.id === job.id ? null : job)
        setShowApplication(false)
    }

    const handleApplyClick = (job) => {
        setSelectedJob(job)
        setShowApplication(true)
        setTimeout(() => {
            document.getElementById('application-form')?.scrollIntoView({ behavior: 'smooth' })
        }, 100)
    }

    const handleInputChange = (e) => {
        const { name, value } = e.target
        setFormData(prev => ({
            ...prev,
            [name]: value
        }))
    }

    const handleSubmit = (e) => {
        e.preventDefault()
        console.log('Application submitted:', {
            job: selectedJob.title,
            ...formData
        })
        alert(`Thank you for applying for the ${selectedJob.title} position! We'll review your application and get back to you soon.`)
        setFormData({
            fullName: '',
            email: '',
            phone: '',
            linkedin: '',
            experience: '',
            currentCompany: '',
            noticePeriod: '',
            expectedSalary: '',
            resume: null,
            coverLetter: ''
        })
        setShowApplication(false)
        setSelectedJob(null)
    }

    return (
        <div className="bg-transparent">
            {/* Hero Section */}
            <section className="relative pt-24 pb-12 overflow-hidden bg-transparent">
                <div className="container relative z-10 text-center text-white">
                    <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.8 }}>
                        <span className="inline-block px-4 py-1.5 bg-brand-blue/10 text-brand-cyan border border-brand-blue/20 rounded-full text-[10px] font-bold uppercase tracking-[0.3em] mb-6">
                            Join the Digital Core
                        </span>
                        <h1 className="text-4xl md:text-7xl font-heading font-bold mb-8 leading-tight">
                            Build the <span className="text-gradient">Future</span> of Industry
                        </h1>
                        <p className="text-slate-400 max-w-3xl mx-auto text-lg md:text-xl leading-relaxed">
                            Join a global team of engineers and innovators redefining industrial excellence through digital intelligence.
                        </p>
                    </motion.div>
                </div>
            </section>

            {/* Why Join Us */}
            <section className="py-12">
                <div className="container">
                    <div className="text-center max-w-3xl mx-auto mb-20">
                        <span className="text-brand-pink font-bold uppercase tracking-widest text-xs">Our Culture</span>
                        <h2 className="text-4xl md:text-5xl font-heading font-bold mt-4 mb-6 text-white">Why Partner with Eptiq?</h2>
                        <p className="text-slate-500">We work at the intersection of complex physical systems and digital logic on a global scale.</p>
                    </div>

                    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                        {[
                            { icon: <FaLightbulb />, title: "Innovation First", desc: "Work on cutting-edge Industry 4.0 technologies and shape the future of manufacturing." },
                            { icon: <FaRocket />, title: "Career Growth", desc: "Continuous learning opportunities, certifications, and clear career progression paths." },
                            { icon: <FaUsers />, title: "Global Impact", desc: "Work with Fortune 500 clients and make a real difference in manufacturing worldwide." },
                            { icon: <FaShieldAlt />, title: "Engineering First", desc: "A deep focus on robust architectures, secure systems, and highly scalable codebases." }
                        ].map((benefit, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: i * 0.1 }}
                                className="bg-white/5 backdrop-blur-md p-10 rounded-[2.5rem] border border-white/10 transition-all group"
                            >
                                <div className="w-14 h-14 bg-white/5 text-brand-blue rounded-2xl flex items-center justify-center text-2xl mb-8 group-hover:bg-brand-blue group-hover:text-white transition-all">
                                    {benefit.icon}
                                </div>
                                <h3 className="text-xl font-heading font-bold mb-4 text-white">{benefit.title}</h3>
                                <p className="text-slate-400 text-sm leading-relaxed">{benefit.desc}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Job Openings */}
            <section className="section-padding bg-brand-navy/30 backdrop-blur-md border-y border-white/5">
                <div className="container">
                    <div className="text-center max-w-2xl mx-auto mb-16">
                        <span className="text-brand-cyan font-bold uppercase tracking-widest text-xs">Current Openings</span>
                        <h2 className="text-4xl md:text-5xl font-heading font-bold mt-4 text-white">Explore Our <span className="text-gradient">Opportunities</span></h2>
                    </div>

                    <div className="max-w-4xl mx-auto space-y-6">
                        {jobOpenings.map((job) => (
                            <motion.div
                                key={job.id}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                className="bg-white/5 backdrop-blur-md rounded-[2.5rem] border border-white/10 transition-all duration-300 overflow-hidden"
                            >
                                <div
                                    className="p-8 cursor-pointer flex flex-col md:flex-row md:items-center justify-between gap-6"
                                    onClick={() => handleJobClick(job)}
                                >
                                    <div className="flex items-center gap-6">
                                        <div className="w-14 h-14 bg-brand-blue/10 rounded-2xl flex items-center justify-center text-2xl text-brand-blue">
                                            <FaBriefcase />
                                        </div>
                                        <div>
                                            <h3 className="text-xl font-heading font-bold text-white mb-2">{job.title}</h3>
                                            <div className="flex flex-wrap gap-4 text-xs text-slate-400 font-bold uppercase tracking-widest">
                                                <span className="flex items-center gap-2"><FaMapMarkerAlt className="text-brand-blue" /> {job.location}</span>
                                                <span className="flex items-center gap-2"><FaClock className="text-brand-cyan" /> {job.type}</span>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="flex items-center gap-6">
                                        <button
                                            onClick={(e) => {
                                                e.stopPropagation()
                                                handleApplyClick(job)
                                            }}
                                            className="bg-brand-blue text-white px-8 py-3.5 rounded-2xl font-heading font-bold uppercase tracking-widest text-xs hover:translate-y-[-3px] transition-all"
                                        >
                                            Apply Now
                                        </button>
                                        <div className="text-slate-500 text-xl hidden md:block">
                                            {selectedJob?.id === job.id ? <FaChevronUp /> : <FaChevronDown />}
                                        </div>
                                    </div>
                                </div>

                                {selectedJob?.id === job.id && !showApplication && (
                                    <motion.div
                                        initial={{ height: 0, opacity: 0 }}
                                        animate={{ height: "auto", opacity: 1 }}
                                        className="px-8 pb-10 border-t border-white/10"
                                    >
                                        <div className="pt-8 grid md:grid-cols-2 gap-12 font-sans">
                                            <div>
                                                <h4 className="font-heading font-bold text-lg mb-4 text-white">Description</h4>
                                                <p className="text-slate-400 leading-relaxed text-sm">{job.description}</p>
                                            </div>
                                            <div>
                                                <h4 className="font-heading font-bold text-lg mb-4 text-white">Requirements</h4>
                                                <ul className="space-y-3">
                                                    {job.requirements.map((req, i) => (
                                                        <li key={i} className="flex items-start gap-3 text-sm text-slate-400">
                                                            <FaArrowRight className="text-brand-pink mt-1 text-[10px]" />
                                                            {req}
                                                        </li>
                                                    ))}
                                                </ul>
                                            </div>
                                        </div>
                                    </motion.div>
                                )}
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Application Section */}
            {showApplication && selectedJob && (
                <section id="application-form" className="section-padding scroll-mt-24">
                    <div className="container">
                        <div className="max-w-3xl mx-auto bg-brand-navy/80 backdrop-blur-xl rounded-[2.5rem] md:rounded-[3rem] p-6 sm:p-10 md:p-16 border border-white/10 relative overflow-hidden">
                            <div className="absolute top-0 right-0 w-64 h-64 bg-brand-blue blur-[100px] opacity-10 -mr-32 -mt-32"></div>
                            <div className="relative z-10">
                                <div className="text-center mb-12">
                                    <h2 className="text-3xl font-heading font-bold mb-4 text-white">Apply for {selectedJob.title}</h2>
                                    <p className="text-slate-400">Submit your professional profile for architectural review.</p>
                                </div>

                                <form onSubmit={handleSubmit} className="space-y-8 font-sans">
                                    <div className="grid md:grid-cols-2 gap-8">
                                        <div className="space-y-3">
                                            <label className="text-[10px] font-bold uppercase tracking-widest text-slate-500 ml-2">Full Name</label>
                                            <input
                                                type="text"
                                                name="fullName"
                                                required
                                                className="w-full px-6 py-4 bg-white/5 border border-white/10 rounded-2xl focus:outline-none focus:ring-2 focus:ring-brand-blue/20 focus:bg-white/10 transition-all text-sm text-white"
                                                placeholder="John Doe"
                                            />
                                        </div>
                                        <div className="space-y-3">
                                            <label className="text-[10px] font-bold uppercase tracking-widest text-slate-500 ml-2">Email Address</label>
                                            <input
                                                type="email"
                                                name="email"
                                                required
                                                className="w-full px-6 py-4 bg-white/5 border border-white/10 rounded-2xl focus:outline-none focus:ring-2 focus:ring-brand-blue/20 focus:bg-white/10 transition-all text-sm text-white"
                                                placeholder="name@company.com"
                                            />
                                        </div>
                                    </div>
                                    <div className="flex flex-col sm:flex-row gap-6">
                                        <button type="submit" className="flex-1 bg-brand-blue text-white py-5 rounded-2xl font-heading font-bold uppercase tracking-widest hover:translate-y-[-3px] transition-all">Submit Application</button>
                                        <button type="button" onClick={() => setShowApplication(false)} className="px-10 py-5 border border-white/10 rounded-2xl font-heading font-bold text-slate-400 uppercase tracking-widest hover:bg-white/5 transition-colors">Cancel</button>
                                    </div>
                                </form>
                            </div>
                        </div>
                    </div>
                </section>
            )}

            {/* CTA Section */}
            <section className="section-padding">
                <div className="container">
                    <div className="bg-brand-navy/50 backdrop-blur-xl p-16 md:p-24 rounded-[4rem] border border-white/10 relative overflow-hidden group">
                        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-brand-blue/10 rounded-full blur-[100px] -mr-48 -mt-48 transition-transform duration-1000 group-hover:scale-110"></div>
                        <div className="relative z-10 text-center max-w-4xl mx-auto">
                            <h2 className="text-4xl md:text-6xl font-heading font-bold text-white mb-8 leading-tight">Don't see the <span className="text-gradient">Right Role</span>?</h2>
                            <p className="text-slate-400 text-lg md:text-xl mb-12 leading-relaxed">We're always looking for talented engineers. Our technical leadership team reviews every architectural profile sent our way.</p>
                            <button
                                className="bg-brand-blue text-white px-12 py-6 rounded-2xl font-heading font-bold uppercase tracking-widest hover:translate-y-[-5px] transition-all"
                                onClick={() => navigate('/contact')}
                            >
                                Contact Recruitment Team
                            </button>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    )
}

export default Careers;
