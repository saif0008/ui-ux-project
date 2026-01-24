"use client";

import { motion } from "framer-motion";
import Image from "next/image";

const ORIGINS = [
    {
        country: "Ethiopia",
        region: "Yirgacheffe",
        note: "Jasmine • Lemon • Bergamot",
        height: "h-64 md:h-96",
        color: "bg-[#1A4D2E]",
        image: "/images/origin_ethiopia_1768567444673.png",
        delay: 0
    },
    {
        country: "Colombia",
        region: "Huila",
        note: "Caramel • Apple • Nut",
        height: "h-64",
        color: "bg-[#4E342E]",
        image: "/images/origin_colombia_1768567480328.png",
        delay: 0.1
    },
    {
        country: "Kenya",
        region: "Nyeri",
        note: "Blackcurrant • Tomato • Wine",
        height: "h-64 md:h-80",
        color: "bg-[#3E2723]",
        image: "/images/origin_kenya_1768567502669.png",
        delay: 0.2
    }
];

export function OriginStory() {
    return (
        <section id="origins" className="relative z-10 bg-[#004d3d] py-32 text-white">
            <div className="container mx-auto px-4">
                <div className="mb-16">
                    <h3 className="text-sm font-sans tracking-[0.2em] uppercase opacity-60 mb-4">Sourcing</h3>
                    <h2 className="text-4xl md:text-6xl font-serif">Origins of Excellence.</h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-start">
                    {ORIGINS.map((origin, i) => (
                        <motion.div
                            key={origin.country}
                            initial={{ opacity: 0, y: 50 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.8, delay: origin.delay }}
                            className="flex flex-col group"
                        >
                            <div className={`w-full ${origin.height} ${origin.color} rounded-2xl mb-6 relative overflow-hidden`}>
                                <Image
                                    src={origin.image}
                                    alt={origin.country}
                                    fill
                                    className="object-cover transition-transform duration-700 group-hover:scale-110 opacity-80 group-hover:opacity-100"
                                />
                                <div className="absolute bottom-6 left-6 z-10">
                                    <div className="text-xs font-sans border border-white/30 rounded-full px-3 py-1 inline-block mb-2 backdrop-blur-sm">
                                        Altitude: 2000m
                                    </div>
                                </div>
                            </div>

                            <h3 className="text-2xl font-serif mb-1">{origin.country}</h3>
                            <p className="text-sm font-sans opacity-60 uppercase tracking-wider mb-2">{origin.region}</p>
                            <p className="text-white/80 italic font-serif">{origin.note}</p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
