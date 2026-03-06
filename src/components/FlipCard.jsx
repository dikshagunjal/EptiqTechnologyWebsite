import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Link, useNavigate } from 'react-router-dom';
import { FaArrowRight } from 'react-icons/fa';

const FlipCard = ({ icon, title, description, image, link, themeColor = "#0066FF", clipPath = "none" }) => {
    const [isFlipped, setIsFlipped] = useState(false);
    const navigate = useNavigate();

    const handleMouseEnter = () => setIsFlipped(true);
    const handleMouseLeave = () => setIsFlipped(false);
    const handleClick = () => {
        if (link) {
            navigate(link);
        }
    };

    return (
        <div
            className="group relative h-[340px] sm:h-[370px] md:h-[400px] w-full cursor-pointer select-none"
            style={{ perspective: "2000px" }}
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
            onClick={handleClick}
        >
            <motion.div
                className="w-full h-full relative"
                initial={false}
                animate={{ rotateY: isFlipped ? 180 : 0 }}
                transition={{ duration: 0.55, ease: "easeInOut" }}
                style={{ transformStyle: "preserve-3d" }}
            >
                {/* Front */}
                <div
                    className="absolute inset-0 w-full h-full rounded-[24px] sm:rounded-[28px] overflow-hidden bg-brand-navy backdrop-blur-md border border-white/10 flex flex-col"
                    style={{
                        backfaceVisibility: "hidden",
                        WebkitBackfaceVisibility: "hidden",
                        zIndex: isFlipped ? 0 : 2,
                        clipPath: clipPath
                    }}
                >
                    <div className="h-[55%] w-full relative overflow-hidden">
                        <img
                            src={image}
                            alt={title}
                            className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                        />
                        {/* Shading Layers */}
                        <div className="absolute inset-0 bg-gradient-to-t from-brand-navy via-brand-navy/40 to-transparent"></div>
                        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_transparent_0%,_rgba(10,14,23,0.3)_100%)]"></div>
                        <div className="absolute inset-0 bg-gradient-to-tr from-white/0 via-white/10 to-white/0 -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>
                    </div>

                    <div className="relative z-10 flex-grow p-6 flex flex-col justify-between items-start text-left">
                        <div>
                            <div
                                className="w-10 h-10 rounded-xl flex items-center justify-center text-base text-white mb-4 border border-white/20"
                                style={{ backgroundColor: themeColor }}
                            >
                                {icon}
                            </div>
                            <h3
                                className="text-base md:text-lg font-heading font-bold mb-2 tracking-tight leading-tight"
                                style={{ color: themeColor }}
                            >
                                {title}
                            </h3>
                        </div>
                        <div className="flex items-center gap-2 opacity-80 font-bold uppercase text-[8px] tracking-[0.3em] text-white">
                            Explore <FaArrowRight className="animate-pulse text-[8px]" />
                        </div>
                    </div>
                </div>

                {/* Back */}
                <div
                    className="absolute inset-0 w-full h-full rounded-[24px] sm:rounded-[28px] overflow-hidden bg-brand-navy border border-white/10 p-6 md:p-8 flex flex-col items-start text-left"
                    style={{
                        backfaceVisibility: "hidden",
                        WebkitBackfaceVisibility: "hidden",
                        transform: "rotateY(180deg)",
                        zIndex: isFlipped ? 2 : 0,
                        clipPath: clipPath
                    }}
                >
                    <div
                        className="w-10 h-10 md:w-12 md:h-12 bg-white/5 rounded-full flex items-center justify-center text-base md:text-xl mb-5 border border-white/10"
                        style={{ color: themeColor }}
                    >
                        {icon}
                    </div>
                    <h3
                        className="text-lg md:text-xl font-heading font-bold mb-3 tracking-tight"
                        style={{ color: themeColor }}
                    >
                        {title}
                    </h3>
                    <p className="text-slate-400 leading-relaxed mb-auto text-xs md:text-sm line-clamp-5">
                        {description}
                    </p>

                    <Link
                        to={link}
                        className="mt-6 w-full py-3 md:py-3.5 text-white rounded-full font-heading font-bold uppercase tracking-[0.15em] text-[10px] transition-all duration-300 flex items-center justify-center gap-3 group/btn"
                        style={{ backgroundColor: themeColor }}
                        onClick={(e) => e.stopPropagation()}
                    >
                        View More
                        <FaArrowRight className="text-[9px] group-hover/btn:translate-x-1 transition-transform" />
                    </Link>
                </div>
            </motion.div>
        </div>
    );
};

export default FlipCard;
