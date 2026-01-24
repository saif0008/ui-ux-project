"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export function Preloader({
    images,
    onComplete,
}: {
    images: string[];
    onComplete: () => void;
}) {
    const [loadedCount, setLoadedCount] = useState(0);
    const [progress, setProgress] = useState(0);

    useEffect(() => {
        let isMounted = true;

        // If no images, complete immediately
        if (images.length === 0) {
            onComplete();
            return;
        }

        const loadImages = async () => {
            const promises = images.map((src) => {
                return new Promise<void>((resolve) => {
                    const img = new Image();
                    img.src = src;
                    img.onload = () => {
                        if (isMounted) {
                            setLoadedCount((prev) => prev + 1);
                            resolve();
                        }
                    };
                    img.onerror = () => {
                        // Even if error, resolve to continue
                        if (isMounted) {
                            setLoadedCount((prev) => prev + 1);
                            resolve();
                        }
                    };
                });
            });

            await Promise.all(promises);
            if (isMounted) onComplete();
        };

        loadImages();

        return () => {
            isMounted = false;
        };
    }, [images, onComplete]);

    useEffect(() => {
        const targetProgress = Math.round((loadedCount / images.length) * 100);
        setProgress(targetProgress);
    }, [loadedCount, images.length]);

    return (
        <motion.div
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8, ease: "easeInOut" }}
            className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#00735C] text-white"
        >
            <div className="w-64 space-y-4">
                <h2 className="text-center font-serif text-2xl tracking-widest">
                    HOMIE
                </h2>
                <div className="h-1 w-full overflow-hidden bg-white/10">
                    <motion.div
                        className="h-full bg-white"
                        initial={{ width: 0 }}
                        animate={{ width: `${progress}%` }}
                        transition={{ ease: "linear", duration: 0.1 }}
                    />
                </div>
                <p className="text-center text-xs opacity-60 font-sans tracking-widest">{progress}%</p>
            </div>
        </motion.div>
    );
}
