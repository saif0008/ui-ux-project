"use client";

import { useRef, useEffect, useState, useMemo } from "react";
import { useScroll, useTransform, motion, useMotionValueEvent } from "framer-motion";

const FRAME_COUNT = 142;

export default function CoffeeScroll() {
    const containerRef = useRef<HTMLDivElement>(null);
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const [images, setImages] = useState<HTMLImageElement[]>([]);
    const [isLoaded, setIsLoaded] = useState(false);

    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start start", "end end"],
    });

    const frameIndex = useTransform(scrollYProgress, [0, 1], [1, FRAME_COUNT]);

    // Load images
    useEffect(() => {
        const loadedImages: HTMLImageElement[] = [];
        let loadedCount = 0;

        for (let i = 1; i <= FRAME_COUNT; i++) {
            const img = new Image();
            // Construct path: sequence/ezgif-frame-001.jpg
            const paddedIndex = i.toString().padStart(3, "0");
            img.src = `/sequence/ezgif-frame-${paddedIndex}.jpg`;
            img.onload = () => {
                loadedCount++;
                if (loadedCount === FRAME_COUNT) {
                    setIsLoaded(true);
                }
            };
            loadedImages.push(img);
        }
        setImages(loadedImages);
    }, []);

    // Draw Logic
    useMotionValueEvent(frameIndex, "change", (latest) => {
        const canvas = canvasRef.current;
        if (!canvas || images.length === 0) return;

        const ctx = canvas.getContext("2d");
        if (!ctx) return;

        const index = Math.min(Math.max(Math.floor(latest) - 1, 0), FRAME_COUNT - 1);
        const img = images[index];

        if (!img) return;

        // Resizing logic for "object-contain" equivalent
        const canvasWidth = canvas.width;
        const canvasHeight = canvas.height;
        const imgRatio = img.width / img.height;
        const canvasRatio = canvasWidth / canvasHeight;

        let drawWidth, drawHeight, offsetX, offsetY;

        if (imgRatio > canvasRatio) {
            drawWidth = canvasWidth;
            drawHeight = canvasWidth / imgRatio;
            offsetX = 0;
            offsetY = (canvasHeight - drawHeight) / 2;
        } else {
            drawHeight = canvasHeight;
            drawWidth = canvasHeight * imgRatio;
            offsetY = 0;
            offsetX = (canvasWidth - drawWidth) / 2;
        }

        ctx.clearRect(0, 0, canvasWidth, canvasHeight);
        ctx.drawImage(img, offsetX, offsetY, drawWidth, drawHeight);
    });

    // Handle Canvas Resize
    useEffect(() => {
        const handleResize = () => {
            if (canvasRef.current) {
                canvasRef.current.width = window.innerWidth;
                canvasRef.current.height = window.innerHeight;

                // Trigger initial draw
                // We manually trigger a draw for the first frame if needed, 
                // but the motion value change usually handles it if we scroll or initialize.
                // A simple force update of scroll might be needed if at 0.
            }
        };

        window.addEventListener('resize', handleResize);
        handleResize(); // Initial size

        return () => window.removeEventListener('resize', handleResize);
    }, []);

    return (
        <div ref={containerRef} className="relative h-[600vh] bg-[#00735C]">
            <canvas
                ref={canvasRef}
                className="sticky top-0 h-screen w-full object-contain"
            />

            {/* Text Overlays - Sticky Wrapper to allow them to fade in/out during scroll */}
            <div className="fixed top-0 left-0 w-full h-full pointer-events-none">

                <ScrollOverlay start={0} end={0.15} progress={scrollYProgress}>
                    <div className="text-center">
                        <h1 className="text-6xl md:text-8xl font-serif text-white/90 mb-4">Farmstead Coffee</h1>
                        <p className="text-xl md:text-2xl text-white/70 font-sans tracking-widest uppercase">Highland Harvest</p>
                    </div>
                </ScrollOverlay>

                <ScrollOverlay start={0.25} end={0.4} progress={scrollYProgress} align="left">
                    <div className="max-w-xl pl-10 md:pl-20">
                        <h2 className="text-4xl md:text-6xl font-serif text-white/90 mb-6">The Journey Begins.<br /><span className="italic text-white/60">With Our Farmers.</span></h2>
                        <p className="text-lg md:text-xl text-white/80 font-sans leading-relaxed">
                            Grown with care in high-altitude communities.
Every meaningful cup starts with the hands that nurture it.
                        </p>
                    </div>
                </ScrollOverlay>

                <ScrollOverlay start={0.50} end={0.65} progress={scrollYProgress} align="right">
                    <div className="max-w-xl pr-10 md:pr-20 ml-auto text-right">
                        <h2 className="text-4xl md:text-6xl font-serif text-white/90 mb-6">Grown with Care.<br /><span className="italic text-white/60">Shared with Purpose.</span></h2>
                        <p className="text-lg md:text-xl text-white/80 font-sans leading-relaxed">
                            Every bean represents the dedication of farming families.
Through fair practices and collective support, we ensure their work is valued and their future is secure.
                        </p>
                    </div>
                </ScrollOverlay>

                <ScrollOverlay start={0.80} end={0.98} progress={scrollYProgress}>
                    <div className="text-center">
                        <h2 className="text-5xl md:text-7xl font-serif text-white/90 mb-8">Made for the Farmers.</h2>
                        {/* <button className="pointer-events-auto px-8 py-4 bg-white text-[#00735C] font-sans font-bold tracking-widest uppercase hover:bg-white/90 transition-colors rounded-full">
                            Order Now
                        </button> */}
                    </div>
                </ScrollOverlay>

            </div>
        </div>
    );
}

// Helper for scroll opacity using ranges
function ScrollOverlay({ start, end, progress, children, align = "center" }: any) {
    const opacity = useTransform(progress,
        [start, start + 0.05, end - 0.05, end],
        [0, 1, 1, 0]
    );

    // Slight Y movement for parallax feel
    const y = useTransform(progress,
        [start, end],
        [50, -50]
    );

    return (
        <motion.div
            style={{ opacity, y }}
            className={`absolute inset-0 flex items-center ${align === 'center' ? 'justify-center' :
                    align === 'left' ? 'justify-start' : 'justify-end'
                }`}
        >
            {children}
        </motion.div>
    );
}
