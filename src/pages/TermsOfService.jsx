import React from 'react';
import { motion } from 'framer-motion';

const TermsOfService = () => {
    return (
        <div className="bg-white min-h-screen">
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
                        Terms of <span className="text-gradient">Service</span>
                    </motion.h1>
                    <p className="text-slate-400 max-w-2xl mx-auto text-lg leading-relaxed">
                        Last updated: October 2023. Please read these terms carefully before using our services.
                    </p>
                </div>
            </section>

            {/* Content Section */}
            <section className="py-20">
                <div className="container max-w-4xl">
                    <div className="prose prose-lg prose-slate max-w-none font-sans">
                        <p className="text-slate-600 leading-relaxed mb-8">
                            By accessing or using the Eptiq Technologies website and services, you agree to be bound by these Terms of Service. If you do not agree to all of these terms, do not use our website or services.
                        </p>

                        <h2 className="text-2xl font-heading font-bold text-slate-900 mt-12 mb-6">1. Use of Services</h2>
                        <p className="text-slate-600 leading-relaxed mb-6">
                            You agree to use our services only for lawful purposes and in accordance with these Terms. You are responsible for maintaining the confidentiality of any account credentials and for all activities that occur under your account.
                        </p>

                        <h2 className="text-2xl font-heading font-bold text-slate-900 mt-12 mb-6">2. Intellectual Property</h2>
                        <p className="text-slate-600 leading-relaxed mb-6">
                            All content on this website, including text, graphics, logos, and software, is the property of Eptiq Technologies or its content suppliers and is protected by international copyright and intellectual property laws.
                        </p>

                        <h2 className="text-2xl font-heading font-bold text-slate-900 mt-12 mb-6">3. User Conduct</h2>
                        <p className="text-slate-600 leading-relaxed mb-6">
                            You agree not to engage in any activity that interferes with or disrupts our services or servers. Prohibited conduct includes, but is not limited to, attempting to gain unauthorized access to our systems or transmitting malicious code.
                        </p>

                        <h2 className="text-2xl font-heading font-bold text-slate-900 mt-12 mb-6">4. Limitation of Liability</h2>
                        <p className="text-slate-600 leading-relaxed mb-6">
                            Eptiq Technologies shall not be liable for any direct, indirect, incidental, special, or consequential damages resulting from the use or inability to use our services, even if we have been advised of the possibility of such damages.
                        </p>

                        <h2 className="text-2xl font-heading font-bold text-slate-900 mt-12 mb-6">5. Disclaimers</h2>
                        <p className="text-slate-600 leading-relaxed mb-6">
                            Our services are provided "as is" and "as available" without any warranties of any kind, either express or implied. We do not warrant that our services will be uninterrupted or error-free.
                        </p>

                        <h2 className="text-2xl font-heading font-bold text-slate-900 mt-12 mb-6">6. Governing Law</h2>
                        <p className="text-slate-600 leading-relaxed mb-6">
                            These Terms shall be governed by and construed in accordance with the laws of India, without regard to its conflict of law provisions.
                        </p>

                        <h2 className="text-2xl font-heading font-bold text-slate-900 mt-12 mb-6">7. Changes to Terms</h2>
                        <p className="text-slate-600 leading-relaxed mb-6">
                            We reserve the right to modify these Terms at any time. Your continued use of our services after any changes constitutes your acceptance of the new Terms.
                        </p>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default TermsOfService;
