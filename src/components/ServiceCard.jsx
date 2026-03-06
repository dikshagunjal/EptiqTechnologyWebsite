import React from 'react';
import { motion } from 'framer-motion';
import { FaArrowRight } from 'react-icons/fa';
import { Link, useNavigate } from 'react-router-dom';

const ServiceCard = ({ icon, title, description, link }) => {
    const navigate = useNavigate();

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            whileHover={{ y: -10 }}
            onClick={() => navigate(link)}
            className="group relative bg-brand-navy rounded-[45px] p-5 pt-5 border border-white/5 transition-all duration-500 flex flex-col items-start text-left h-full overflow-hidden cursor-pointer"
        >
            <div className="w-14 h-14 bg-white/5 rounded-full flex items-center justify-center text-2xl text-brand-cyan mb-10 border border-white/10 group-hover:bg-brand-blue group-hover:text-white transition-all duration-500">
                {icon}
            </div>

            <h3 className="text-3xl font-heading font-bold mb-6 text-white tracking-tight group-hover:text-brand-cyan transition-colors">{title}</h3>
            <p className="text-slate-400 leading-relaxed text-base mb-12 flex-grow">{description}</p>

            <div
                className="inline-flex items-center gap-3 bg-brand-blue text-white px-8 py-4 rounded-full font-heading font-bold uppercase text-[10px] tracking-[0.2em] hover:bg-white hover:text-brand-blue transition-all duration-300"
            >
                Learn More <FaArrowRight className="text-[10px]" />
            </div>
        </motion.div>
    );
};

export default ServiceCard;
