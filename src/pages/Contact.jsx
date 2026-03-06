import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FaPhone, FaEnvelope, FaMapMarkerAlt, FaPaperPlane, FaLinkedin, FaBuilding, FaGlobe, FaWhatsapp, FaInstagram } from 'react-icons/fa';
import Swal from 'sweetalert2';
import emailjs from '@emailjs/browser';
import FaqFlipCard from '../components/FaqFlipCard';

const Contact = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        company: '',
        subject: '',
        message: ''
    });

    const [phoneError, setPhoneError] = useState('');

    const validatePhone = (phone) => {
        const regex = /^[0-9]{10}$/;
        return regex.test(phone);
    };

    const faqs = [
        { q: "What is your typical project timeline?", a: "Timelines vary depending on complexity. A standard MES implementation usually takes 3-6 months from discovery to go-live." },
        { q: "Do you offer post-deployment support?", a: "Yes, we provide 24/7 global support and designated account managers for all our enterprise clients." },
        { q: "Can your solutions integrate with existing ERPs?", a: "Absolutely. Our modular platforms are designed with open APIs to integrate seamlessly with SAP, Oracle, and other major ERP systems." },
        { q: "Where are your engineering centers located?", a: "Our primary hub is in Pune, India, with satellite offices and partners across Europe and North America." }
    ];

    const handleSubmit = (e) => {
        e.preventDefault();

        if (!validatePhone(formData.phone)) {
            setPhoneError('Please enter a valid 10-digit mobile number.');
            return;
        }
        setPhoneError('');

        const loadingSwal = Swal.fire({
            title: 'Sending...',
            text: 'Please wait while we surface your inquiry.',
            allowOutsideClick: false,
            didOpen: () => {
                Swal.showLoading();
            }
        });

        emailjs.send(
            'service_xiwmmbu',
            'template_fs9lseq',
            {
                from_name: formData.name,
                from_email: formData.email,
                phone_number: formData.phone,
                company_name: formData.company,
                subject: formData.subject,
                message: formData.message,
            },
            'g5dmPQGQcojBdOayJ'
        )
            .then(() => {
                Swal.close();
                Swal.fire({
                    title: 'Message Received',
                    text: 'A solution architect will reach out to you within 24 hours.',
                    icon: 'success',
                    confirmButtonColor: '#0066FF'
                });

                setFormData({
                    name: '',
                    email: '',
                    phone: '',
                    company: '',
                    subject: '',
                    message: ''
                });
            })
            .catch((error) => {
                Swal.close();
                console.error('EmailJS Error:', error);
                Swal.fire({
                    title: 'Transmission Failed',
                    text: 'Our server encountered an error. Please try again or email us directly.',
                    icon: 'error'
                });
            });
    };

    return (
        <div className="bg-transparent selection:bg-brand-blue selection:text-white">
            {/* Split Hero Section */}
            <section className="relative pt-32 pb-20 overflow-hidden bg-transparent">
                <div className="absolute inset-0 opacity-10 pointer-events-none">
                    <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-brand-blue rounded-full blur-[150px]"></div>
                    <div className="absolute bottom-0 left-0 w-[300px] h-[300px] bg-brand-cyan rounded-full blur-[100px]"></div>
                </div>

                <div className="container relative z-10 text-center">
                    <motion.span
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="inline-block px-4 py-1.5 bg-brand-blue/10 text-brand-cyan border border-brand-blue/20 rounded-full text-[10px] font-bold uppercase tracking-[0.3em] mb-6"
                    >
                        Connect with Experts
                    </motion.span>
                    <h1 className="text-3xl sm:text-4xl md:text-6xl font-heading font-bold text-white mb-6 leading-tight">
                        Partner for <span className="text-gradient">Digital Scale</span>
                    </h1>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                        className="text-slate-400 max-w-2xl mx-auto text-base md:text-lg leading-relaxed"
                    >
                        Whether you are looking to modernize your shop floor or scale your IoT architecture, our solution designers are ready to help.
                    </motion.p>
                </div>
            </section>

            {/* Contact Grid */}
            <section className="relative z-20 bg-transparent pt-10 pb-16">
                <div className="container">
                    <div className="grid lg:grid-cols-12 gap-10">
                        {/* Info Column */}
                        <div className="lg:col-span-4 space-y-8">
                            <motion.div
                                initial={{ opacity: 0, x: -20 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                className="bg-brand-navy border border-white/5 p-8 rounded-2xl space-y-8"
                            >
                                <h3 className="text-2xl font-heading font-bold text-white border-b border-white/10 pb-2">Inquiry Channels</h3>

                                <div className="space-y-6">
                                    <div className="flex items-center gap-6 group">
                                        <div className="w-14 h-14 bg-brand-blue/10 flex items-center justify-center rounded-2xl text-brand-blue group-hover:bg-brand-blue group-hover:text-white transition-all duration-300 shrink-0">
                                            <FaMapMarkerAlt className="text-xl" />
                                        </div>
                                        <div>
                                            <h4 className="text-slate-400 font-bold uppercase text-[10px] tracking-widest mb-1.5 opacity-70">HQ Location</h4>
                                            <p className="text-white text-sm leading-relaxed font-medium">137, Gera's Imperium Rise Hinjawadi Phase II, Hinjawadi, Pune, Maharashtra 411057.</p>
                                        </div>
                                    </div>

                                    <div className="flex items-center gap-6 group">
                                        <div className="w-14 h-14 bg-brand-blue/10 flex items-center justify-center rounded-2xl text-brand-blue group-hover:bg-brand-blue group-hover:text-white transition-all duration-300 shrink-0">
                                            <FaPhone className="text-xl" />
                                        </div>
                                        <div>
                                            <h4 className="text-slate-400 font-bold uppercase text-[10px] tracking-widest mb-1.5 opacity-70">Service Line</h4>
                                            <p className="text-white text-sm font-medium transition-colors group-hover:text-brand-blue">+91 95458 87885</p>
                                        </div>
                                    </div>

                                    <div className="flex items-center gap-6 group">
                                        <div className="w-14 h-14 bg-brand-blue/10 flex items-center justify-center rounded-2xl text-brand-blue group-hover:bg-brand-blue group-hover:text-white transition-all duration-300 shrink-0">
                                            <FaEnvelope className="text-xl" />
                                        </div>
                                        <div>
                                            <h4 className="text-slate-400 font-bold uppercase text-[10px] tracking-widest mb-1.5 opacity-70">Architectural Desk</h4>
                                            <p className="text-white text-sm font-medium transition-colors group-hover:text-brand-blue">info@eptiq.com</p>
                                        </div>
                                    </div>
                                </div>

                                <div className="pt-4 border-t border-white/10">
                                    <h4 className="text-slate-500 font-bold uppercase text-[10px] tracking-widest mb-2">Social Presence</h4>
                                    <div className="flex gap-4">
                                        <a href="#" className="w-10 h-10 border border-white/10 rounded-lg flex items-center justify-center text-slate-400 hover:text-brand-blue hover:border-brand-blue transition-all"><FaLinkedin /></a>
                                        <a href="#" className="w-10 h-10 border border-white/10 rounded-lg flex items-center justify-center text-slate-400 hover:text-brand-blue hover:border-brand-blue transition-all"><FaGlobe /></a>
                                        <a href="#" className="w-10 h-10 border border-white/10 rounded-lg flex items-center justify-center text-slate-400 hover:text-brand-blue hover:border-brand-blue transition-all"><FaWhatsapp /></a>
                                        <a href="#" className="w-10 h-10 border border-white/10 rounded-lg flex items-center justify-center text-slate-400 hover:text-brand-blue hover:border-brand-blue transition-all"><FaInstagram /></a>
                                    </div>
                                </div>
                            </motion.div>

                        </div>

                        {/* Form Column */}
                        <div className="lg:col-span-8">
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                className="bg-white/5 backdrop-blur-xl border border-white/10 p-8 md:p-12 rounded-[2.5rem]"
                            >
                                <div className="mb-10">
                                    <h2 className="text-3xl font-heading font-bold text-white mb-2 underline decoration-brand-cyan decoration-4 underline-offset-8">Surface your Requirements</h2>
                                    <p className="text-slate-400 text-sm">Tell us about your digital journey and let's build something exceptional.</p>
                                </div>

                                <form onSubmit={handleSubmit} className="space-y-6">
                                    <div className="grid md:grid-cols-2 gap-6">
                                        <div className="space-y-2">
                                            <label className="text-[11px] font-bold uppercase tracking-wider text-slate-400 ml-1">Full Name</label>
                                            <div className="relative">
                                                <input
                                                    type="text"
                                                    required
                                                    className="w-full px-5 py-4 bg-white/5 border border-white/10 text-white rounded-2xl focus:ring-4 focus:ring-brand-blue/5 focus:border-brand-blue focus:outline-none transition-all placeholder:text-slate-300"
                                                    placeholder="John Doe"
                                                    value={formData.name}
                                                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                                />
                                            </div>
                                        </div>
                                        <div className="space-y-2">
                                            <label className="text-[11px] font-bold uppercase tracking-wider text-slate-400 ml-1">Work Email</label>
                                            <input
                                                type="email"
                                                required
                                                className="w-full px-5 py-4 bg-white/5 border border-white/10 text-white rounded-2xl focus:ring-4 focus:ring-brand-blue/5 focus:border-brand-blue focus:outline-none transition-all placeholder:text-slate-300"
                                                placeholder="john@company.com"
                                                value={formData.email}
                                                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                            />
                                        </div>
                                    </div>

                                    <div className="grid md:grid-cols-2 gap-6">
                                        <div className="space-y-2">
                                            <label className="text-[11px] font-bold uppercase tracking-wider text-slate-400 ml-1">Mobile Number</label>
                                            <input
                                                type="tel"
                                                required
                                                className={`w-full px-5 py-4 bg-transparent border border-white/10 text-white rounded-2xl focus:ring-4 focus:ring-brand-blue/5 focus:border-brand-blue focus:outline-none transition-all placeholder:text-slate-250 ${phoneError ? 'border-red-500' : 'border-slate-200'}`}
                                                placeholder="9876543210"
                                                value={formData.phone}
                                                onChange={(e) => {
                                                    setFormData({ ...formData, phone: e.target.value });
                                                    if (phoneError) setPhoneError('');
                                                }}
                                            />
                                            {phoneError && <p className="text-red-500 text-[10px] ml-1 mt-1 font-semibold">{phoneError}</p>}
                                        </div>
                                        <div className="space-y-2">
                                            <label className="text-[11px] font-bold uppercase tracking-wider text-slate-400 ml-1">Organization</label>
                                            <div className="relative flex items-center">
                                                <FaBuilding className="absolute left-5 text-slate-300" />
                                                <input
                                                    type="text"
                                                    className="w-full pl-12 pr-5 py-4 bg-white/5 border border-white/10 text-white rounded-2xl focus:ring-4 focus:ring-brand-blue/5 focus:border-brand-blue focus:outline-none transition-all placeholder:text-slate-250"
                                                    placeholder="Eptiq Tech"
                                                    value={formData.company}
                                                    onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                                                />
                                            </div>
                                        </div>
                                    </div>

                                    <div className="grid md:grid-cols-1 gap-6">
                                        <div className="space-y-2">
                                            <label className="text-[11px] font-bold uppercase tracking-wider text-slate-400 ml-1">Inquiry Type</label>
                                            <select
                                                className="w-full px-5 py-4 bg-transparent border border-white/10 text-white/40 rounded-2xl focus:ring-4 focus:ring-brand-blue/5 focus:border-brand-blue focus:outline-none transition-all appearance-none cursor-pointer"
                                                value={formData.subject}
                                                onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                                                required
                                            >
                                                <option value="" className="text-black">Select Category</option>
                                                <option value="MES Implementation" className="text-black">MES Implementation</option>
                                                <option value="IoT Integration" className="text-black">IoT Integration</option>
                                                <option value="Digital Transformation" className="text-black">Digital Transformation</option>
                                                <option value="Partnership" className="text-black">Partnership</option>
                                                <option value="Other" className="text-black">Other</option>
                                            </select>
                                        </div>
                                    </div>

                                    <div className="space-y-2">
                                        <label className="text-[11px] font-bold uppercase tracking-wider text-slate-400 ml-1">Project Brief</label>
                                        <textarea
                                            rows="5"
                                            required
                                            className="w-full px-5 py-4 bg-white/5 border border-white/10 text-white rounded-2xl focus:ring-4 focus:ring-brand-blue/5 focus:border-brand-blue focus:outline-none transition-all resize-none placeholder:text-slate-250"
                                            placeholder="Describe your operational challenges and objectives..."
                                            value={formData.message}
                                            onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                                        />
                                    </div>

                                    <button
                                        type="submit"
                                        className="w-full bg-brand-blue text-white font-heading font-bold uppercase tracking-widest py-5 rounded-2xl hover:bg-brand-blue/90 transition-all flex items-center justify-center gap-3 relative overflow-hidden group"
                                    >
                                        <span className="relative z-10 flex items-center gap-3">
                                            Initialize Protocol <FaPaperPlane className="text-sm group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                                        </span>
                                        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:translate-x-full bounce duration-1000"></div>
                                    </button>
                                </form>
                            </motion.div>
                        </div>
                    </div>
                </div>
            </section>

            {/* FAQ Section */}
            <section className="py-24 bg-transparent">
                <div className="container">
                    <div className="text-center max-w-3xl mx-auto mb-16">
                        <span className="text-brand-blue font-bold uppercase tracking-widest text-[10px]">Knowledge Base</span>
                        <h2 className="text-4xl font-heading font-bold text-white mt-4 mb-6">Common <span className="text-gradient">Questions</span></h2>
                        <p className="text-slate-400">Find quick answers to common architectural and deployment inquiries.</p>
                    </div>

                    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                        {faqs.map((faq, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: i * 0.1 }}
                            >
                                <FaqFlipCard question={faq.q} answer={faq.a} />
                            </motion.div>
                        ))}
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

export default Contact;
