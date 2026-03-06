import React from 'react';
import { motion } from 'framer-motion';
import { FaQuoteLeft, FaStar } from 'react-icons/fa';

const ReviewsSection = () => {
    const reviews = [
        {
            name: "Rajesh Kumar",
            role: "Operations Manager",
            company: "AutoParts India",
            text: "The MES implementation by Eptiq has completely transformed our floor visibility. We've seen a 30% increase in efficiency.",
            rating: 5
        },
        {
            name: "Sanjay Mehta",
            role: "Digital Lead",
            company: "Precision Engineering",
            text: "Their Industrial IoT solutions are top-notch. Predictive maintenance is now a reality for our critical machinery.",
            rating: 5
        },
        {
            name: "Anita Singh",
            role: "Plant Head",
            company: "SmartFab Solutions",
            text: "Professional team with deep domain expertise in Manufacturing 4.0. Highly recommended for digital transformation.",
            rating: 5
        }
    ];

    return (
        <section className="py-10 md:py-16 bg-transparent relative">
            <div className="container mx-auto px-4 sm:px-6">
                <div className="text-center mb-10 md:mb-14">
                    <span className="inline-block px-10 py-2 bg-brand-navy/70 text-white rounded-full text-[12px] font-bold uppercase tracking-[0.3em] mb-4 border border-brand-navy/20">
                        Client Success
                    </span>
                    <h2 className="text-2xl md:text-3xl lg:text-4xl font-heading font-bold mb-3 tracking-tight text-slate-300">
                        Hear from Our <span className="text-gradient">Partners</span>
                    </h2>
                    <p className="text-slate-300 max-w-xl mx-auto text-sm leading-relaxed px-4">
                        Industry leaders share their experience with our next-gen digital transformation frameworks.
                    </p>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-7">
                    {reviews.map((review, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            className="backdrop-blur-xl p-6 md:p-8 rounded-[24px] md:rounded-[32px] border border-slate-100 transition-all flex flex-col h-full group"
                        >
                            <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center text-brand-blue mb-5 border border-slate-100 group-hover:bg-brand-blue group-hover:text-white transition-all duration-500">
                                <FaQuoteLeft className="text-sm" />
                            </div>
                            <div className="flex gap-1 mb-3 text-brand-cyan text-xs">
                                {[...Array(review.rating)].map((_, i) => <FaStar key={i} />)}
                            </div>
                            <p className="text-slate-400 italic mb-6 text-sm leading-relaxed flex-grow font-medium line-clamp-4">"{review.text}"</p>
                            <div className="w-full pt-5 border-t border-slate-200 flex items-center gap-3">
                                <div className="w-9 h-9 bg-brand-blue rounded-full flex-shrink-0"></div>
                                <div>
                                    <h4 className="font-heading font-bold text-slate-400 text-sm">{review.name}</h4>
                                    <p className="text-brand-blue font-bold text-[9px] uppercase tracking-widest">{review.role}, {review.company}</p>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default ReviewsSection;
