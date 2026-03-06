import React from 'react';
import { motion } from 'framer-motion';

const PrivacyPolicy = () => {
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
                        Privacy <span className="text-gradient">Policy</span>
                    </motion.h1>
                    <p className="text-slate-400 max-w-2xl mx-auto text-lg leading-relaxed">
                        Last updated: October 2023. Your privacy is important to us at Eptiq Technologies.
                    </p>
                </div>
            </section>

            {/* Content Section */}
            <section className="py-20">
                <div className="container max-w-4xl">
                    <div className="prose prose-lg prose-slate max-w-none font-sans">
                        <p className="text-slate-600 leading-relaxed mb-8">
                            At Eptiq Technologies, we are committed to protecting your privacy and ensuring the security of your personal information. This Privacy Policy describes how we collect, use, and safeguard the data you provide to us through our website and services.
                        </p>

                        <h2 className="text-2xl font-heading font-bold text-slate-900 mt-12 mb-6">1. Information We Collect</h2>
                        <p className="text-slate-600 leading-relaxed mb-6">
                            We may collect personal information such as your name, email address, phone number, and company details when you contact us, request a demo, or subscribe to our newsletter. We also collect non-personal information through cookies and similar technologies to improve our website experience.
                        </p>

                        <h2 className="text-2xl font-heading font-bold text-slate-900 mt-12 mb-6">2. How We Use Your Information</h2>
                        <ul className="list-disc pl-6 space-y-4 text-slate-600 mb-8">
                            <li>To provide and maintain our services to you.</li>
                            <li>To process your requests for demos or information.</li>
                            <li>To communicate with you about our products, services, and updates.</li>
                            <li>To improve our website functionality and user experience.</li>
                            <li>To comply with legal obligations and protect our rights.</li>
                        </ul>

                        <h2 className="text-2xl font-heading font-bold text-slate-900 mt-12 mb-6">3. Data Security</h2>
                        <p className="text-slate-600 leading-relaxed mb-6">
                            We implement industry-standard security measures to protect your personal information from unauthorized access, alteration, disclosure, or destruction. However, no data transmission over the internet is 100% secure, and we cannot guarantee absolute security.
                        </p>

                        <h2 className="text-2xl font-heading font-bold text-slate-900 mt-12 mb-6">4. Third-Party Disclosure</h2>
                        <p className="text-slate-600 leading-relaxed mb-6">
                            We do not sell, trade, or otherwise transfer your personal information to outside parties except for trusted third parties who assist us in operating our website and conducting our business, so long as those parties agree to keep this information confidential.
                        </p>

                        <h2 className="text-2xl font-heading font-bold text-slate-900 mt-12 mb-6">5. Your Rights</h2>
                        <p className="text-slate-600 leading-relaxed mb-6">
                            You have the right to access, correct, or delete your personal information. If you wish to exercise these rights or have any questions about our privacy practices, please contact us at connect@eptiq.com.
                        </p>

                        <h2 className="text-2xl font-heading font-bold text-slate-900 mt-12 mb-6">6. Changes to This Policy</h2>
                        <p className="text-slate-600 leading-relaxed mb-6">
                            We may update our Privacy Policy from time to time. We will notify you of any changes by posting the new Privacy Policy on this page and updating the "Last updated" date.
                        </p>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default PrivacyPolicy;
