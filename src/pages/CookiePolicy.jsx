import React from 'react';
import { motion } from 'framer-motion';

const CookiePolicy = () => {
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
                        Cookie <span className="text-gradient">Policy</span>
                    </motion.h1>
                    <p className="text-slate-400 max-w-2xl mx-auto text-lg leading-relaxed">
                        Last updated: October 2023. This policy explains how we use cookies and similar technologies.
                    </p>
                </div>
            </section>

            {/* Content Section */}
            <section className="py-20">
                <div className="container max-w-4xl">
                    <div className="prose prose-lg prose-slate max-w-none font-sans">
                        <p className="text-slate-600 leading-relaxed mb-8">
                            This Cookie Policy explains what cookies are, how we use them, the types of cookies we use, and how you can control your cookie preferences.
                        </p>

                        <h2 className="text-2xl font-heading font-bold text-slate-900 mt-12 mb-6">1. What are Cookies?</h2>
                        <p className="text-slate-600 leading-relaxed mb-6">
                            Cookies are small text files that are stored on your device when you visit a website. They are widely used to make websites work more efficiently and to provide information to the owners of the site.
                        </p>

                        <h2 className="text-2xl font-heading font-bold text-slate-900 mt-12 mb-6">2. How We Use Cookies</h2>
                        <p className="text-slate-600 leading-relaxed mb-6">
                            We use cookies for various reasons, including:
                        </p>
                        <ul className="list-disc pl-6 space-y-4 text-slate-600 mb-8">
                            <li><strong>Essential Cookies:</strong> Necessary for the website to function properly.</li>
                            <li><strong>Analytical Cookies:</strong> To help us understand how visitors interact with our website.</li>
                            <li><strong>Functional Cookies:</strong> To remember your preferences and provide enhanced features.</li>
                            <li><strong>Targeting Cookies:</strong> To deliver relevant advertisements and measure campaign effectiveness.</li>
                        </ul>

                        <h2 className="text-2xl font-heading font-bold text-slate-900 mt-12 mb-6">3. Types of Cookies We Use</h2>
                        <div className="overflow-x-auto">
                            <table className="w-full text-left border-collapse mb-8">
                                <thead>
                                    <tr className="border-b-2 border-slate-100">
                                        <th className="py-4 font-bold text-slate-900">Type</th>
                                        <th className="py-4 font-bold text-slate-900">Purpose</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    <tr className="border-b border-slate-50">
                                        <td className="py-4 pr-6 font-medium text-slate-900 font-sans">Session</td>
                                        <td className="py-4 text-slate-600 font-sans">Temporary cookies that expire when you close your browser.</td>
                                    </tr>
                                    <tr className="border-b border-slate-50">
                                        <td className="py-4 pr-6 font-medium text-slate-900 font-sans">Persistent</td>
                                        <td className="py-4 text-slate-600 font-sans">Cookies that remain on your device for a set period or until deleted.</td>
                                    </tr>
                                    <tr className="border-b border-slate-50">
                                        <td className="py-4 pr-6 font-medium text-slate-900 font-sans">Third-Party</td>
                                        <td className="py-4 text-slate-600 font-sans">Cookies set by services other than our own, such as Google Analytics.</td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>

                        <h2 className="text-2xl font-heading font-bold text-slate-900 mt-12 mb-6">4. Controlling Cookies</h2>
                        <p className="text-slate-600 leading-relaxed mb-6">
                            Most web browsers allow you to control cookies through their settings. You can choose to block or delete cookies, but this may affect your experience on our website. To find out more about how to manage cookies, visit <a href="https://www.allaboutcookies.org" target="_blank" rel="noopener noreferrer" className="text-brand-blue hover:underline">allaboutcookies.org</a>.
                        </p>

                        <h2 className="text-2xl font-heading font-bold text-slate-900 mt-12 mb-6">5. Updates to This Policy</h2>
                        <p className="text-slate-600 leading-relaxed mb-6">
                            We may update this Cookie Policy from time to time to reflect changes in our practices or for other operational, legal, or regulatory reasons.
                        </p>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default CookiePolicy;
