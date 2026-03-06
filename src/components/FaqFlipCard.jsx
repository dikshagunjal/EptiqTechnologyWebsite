import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FaQuestionCircle, FaInfoCircle } from 'react-icons/fa';

const FaqFlipCard = ({ question, answer }) => {
    const [isFlipped, setIsFlipped] = useState(false);

    return (
        <div
            className="group relative h-[220px] sm:h-[260px] w-full cursor-pointer select-none"
            style={{ perspective: "1000px" }}
            onClick={() => setIsFlipped(!isFlipped)}
        >
            <motion.div
                className="w-full h-full relative"
                initial={false}
                animate={{ rotateY: isFlipped ? 180 : 0 }}
                transition={{ duration: 0.6, ease: "easeInOut" }}
                style={{ transformStyle: "preserve-3d" }}
            >
                {/* Front: Question */}
                <div
                    className="absolute inset-0 w-full h-full rounded-[2rem] bg-white border border-slate-200 p-8 flex flex-col items-center justify-center text-center"
                    style={{ backfaceVisibility: "hidden" }}
                >
                    <div className="w-12 h-12 bg-brand-blue/10 rounded-2xl flex items-center justify-center text-brand-blue mb-5 group-hover:scale-110 transition-transform duration-300">
                        <FaQuestionCircle className="text-xl" />
                    </div>
                    <h3 className="text-base md:text-lg font-heading font-bold text-slate-900 leading-tight">
                        {question}
                    </h3>
                    <div className="mt-6 flex items-center gap-2 text-brand-blue font-bold uppercase text-[9px] tracking-[0.2em] opacity-50 group-hover:opacity-100 transition-opacity">
                        <span className="w-1 h-1 bg-brand-blue rounded-full animate-ping"></span>
                        Tap to reveal
                    </div>
                </div>

                {/* Back: Answer */}
                <div
                    className="absolute inset-0 w-full h-full rounded-[2rem] bg-brand-navy border border-white/10 p-8 flex flex-col items-center justify-center text-center"
                    style={{
                        backfaceVisibility: "hidden",
                        transform: "rotateY(180deg)"
                    }}
                >
                    <div className="w-12 h-12 bg-white/10 rounded-2xl flex items-center justify-center text-brand-cyan mb-5">
                        <FaInfoCircle className="text-xl" />
                    </div>
                    <p className="text-sm text-slate-300 leading-relaxed">
                        {answer}
                    </p>
                    <div className="mt-6 text-[9px] font-bold text-brand-cyan uppercase tracking-[0.2em] opacity-50">
                        Tap to flip back
                    </div>
                </div>
            </motion.div>
        </div>
    );
};

export default FaqFlipCard;
