import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { FaArrowRight } from 'react-icons/fa';

const ServiceNotchCard = ({ id, index, icon, title, description, image, link, themeColor = "#fe6244" }) => {
    const [isFlipped, setIsFlipped] = React.useState(false);
    const cardNumber = (index + 1).toString().padStart(2, '0');

    // Flip logic using spring-based motion
    const handleMouseEnter = () => setIsFlipped(true);
    const handleMouseLeave = () => setIsFlipped(false);
    const handleClick = () => setIsFlipped(prev => !prev);

    return (
        <div
            className="group relative h-[450px] w-full max-w-[400px] cursor-pointer"
            style={{ perspective: "2000px" }}
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
            onClick={handleClick}
        >
            <motion.div
                className="w-full h-full relative"
                initial={false}
                animate={{ rotateY: isFlipped ? 180 : 0 }}
                transition={{ duration: 0.6, ease: "easeInOut" }}
                style={{ transformStyle: "preserve-3d" }}
            >
                {/* Front Side */}
                <div
                    className="absolute inset-0 w-full h-full rounded-[2.5rem] overflow-hidden border border-white/10"
                    style={{
                        backfaceVisibility: "hidden",
                        WebkitBackfaceVisibility: "hidden",
                        clipPath: "polygon(0% 0%, 100% 0%, 100% 70%, 55% 70%, 55% 100%, 0% 100%)"
                    }}
                >
                    {/* Background Image Layer */}
                    <div className="absolute inset-0 z-0">
                        <img
                            src={image}
                            alt={title}
                            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                        />
                        <div
                            className="absolute inset-0 bg-gradient-to-tr from-black/60 via-transparent to-transparent opacity-90"
                            style={{ backgroundColor: `${themeColor}99`, mixBlendMode: 'multiply' }}
                        ></div>
                    </div>

                    {/* Content Layer */}
                    <div className="relative z-10 h-full flex flex-col items-center justify-center p-8">
                        <div className="absolute top-8 left-8 text-white/40 font-bold text-6xl opacity-30">
                            {cardNumber}
                        </div>
                        <div className="w-24 h-24 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center text-4xl text-white mb-6 border border-white/30">
                            {icon}
                        </div>
                        <h3 className="text-xl font-bold text-white uppercase tracking-[0.2em] text-center">
                            {title}
                        </h3>
                    </div>
                </div>

                {/* Back Side */}
                <div
                    className="absolute inset-0 w-full h-full rounded-[3rem] bg-brand-navy border border-white/10 p-8 flex flex-col text-left overflow-hidden"
                    style={{
                        backfaceVisibility: "hidden",
                        WebkitBackfaceVisibility: "hidden",
                        transform: "rotateY(180deg)",
                        clipPath: "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)" // Clean back for the big button
                    }}
                >
                    <div className="flex-1">
                        <div className="flex items-center gap-4 mb-6">
                            <div className="p-3 rounded-2xl bg-white/5 border border-white/10 text-white text-xl" style={{ color: themeColor }}>
                                {icon}
                            </div>
                            <h4 className="font-heading font-bold uppercase tracking-widest text-[12px] text-white">
                                {title}
                            </h4>
                        </div>
                        <p className="text-slate-400 text-[14px] leading-relaxed line-clamp-[6] mb-8">
                            {description}
                        </p>
                    </div>

                    {/* Premium Full-Width Pill Button */}
                    <div className="mt-auto">
                        <Link
                            to={link}
                            className="w-full py-4 px-6 rounded-full text-white font-heading font-bold uppercase tracking-[0.2em] text-[10px] flex items-center justify-center gap-3 transition-all duration-300 hover:scale-[1.02] active:scale-[0.98]"
                            style={{
                                backgroundColor: themeColor
                            }}
                            onClick={(e) => e.stopPropagation()}
                        >
                            VIEW MORE <FaArrowRight className="text-[10px] animate-pulse" />
                        </Link>
                    </div>
                </div>
            </motion.div>
        </div>
    );
};

export default ServiceNotchCard;
