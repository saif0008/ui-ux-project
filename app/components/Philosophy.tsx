"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

export function Philosophy() {
    const containerRef = useRef<HTMLDivElement>(null);
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start end", "end start"],
    });

    const x1 = useTransform(scrollYProgress, [0, 1], [0, -100]);
    const x2 = useTransform(scrollYProgress, [0, 1], [0, 100]);

    return (
        <section id="philosophy" ref={containerRef} className="relative z-10 bg-[#005c49] py-32 overflow-hidden">
            <div className="container mx-auto px-4 mb-24">
                <h2 className="text-4xl md:text-6xl font-serif text-white/90 text-center leading-tight">
                    Our Philosophy is simple.<br />
                    <span className="text-white/60 italic">We don't rush perfection.</span>
                </h2>
            </div>

            {/* Kinetic Type */}
            <div className="flex flex-col space-y-4 opacity-10">
                <motion.div style={{ x: x1 }} className="whitespace-nowrap">
                    <span className="text-[10rem] md:text-[15rem] font-bold font-sans uppercase leading-none tracking-tighter text-white">
                        Patience • TIME • Focus •
                    </span>
                </motion.div>
                <motion.div style={{ x: x2 }} className="whitespace-nowrap">
                    <span className="text-[10rem] md:text-[15rem] font-bold font-serif italic uppercase leading-none tracking-tighter text-white">
                        Tradition • Craft • Soul •
                    </span>
                </motion.div>
            </div>

            <div className="container mx-auto px-4 mt-24 md:max-w-4xl text-center">
                <p className="text-lg md:text-xl text-white/80 font-sans leading-relaxed">
                    From the volcanic soils of Ethiopia to the high-tech roasters in our lab, every step is deliberate. We believe that great coffee isn't just made; it's cultivated, nurtured, and respected.
                </p>
            </div>
        </section>
    );
}
