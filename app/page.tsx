"use client";

import { useState } from "react";
import CoffeeScroll from "./components/CoffeeScroll";
import { Preloader } from "./components/Preloader";
import { AnimatePresence } from "framer-motion";
import { Philosophy } from "./components/Philosophy";
import { OriginStory } from "./components/OriginStory";
import { ProductCarousel } from "./components/ProductCarousel";
import { ShopGrid } from "./components/ShopGrid";


// Generate the list of image URLs staticly
const FRAME_COUNT = 142;
const imageList = Array.from({ length: FRAME_COUNT }, (_, i) => {
  const paddedIndex = (i + 1).toString().padStart(3, "0");
  return `/sequence/ezgif-frame-${paddedIndex}.jpg`;
});

export default function Home() {
  const [isLoading, setIsLoading] = useState(true);

  return (
    <main className="min-h-screen bg-[#00735C]">
      <AnimatePresence mode="wait">
        {isLoading && (
          <Preloader
            images={imageList}
            onComplete={() => setIsLoading(false)}
          />
        )}
      </AnimatePresence>

      <CoffeeScroll />
      {/* <Philosophy />
      <OriginStory />
      <ProductCarousel />
      <ShopGrid /> */}

      {/* Footer / Contact Section (Below the scroll area) */}
      <section className="relative z-10 bg-[#002b22] py-24 text-center text-white/80">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl md:text-5xl font-serif mb-8">Join the Family.</h2>
          <div className="flex justify-center space-x-6 mb-12">
            <a href="#" className="hover:text-white transition-colors">Instagram</a>
            <a href="#" className="hover:text-white transition-colors">Twitter</a>
            <a href="#" className="hover:text-white transition-colors">Email</a>
          </div>
          <p className="font-serif italic text-2xl mb-4">"Life is too short for bad coffee."</p>
          <p className="font-sans text-sm tracking-widest uppercase opacity-60">© 2026 HOMIE Coffee Co.</p>
        </div>
      </section>
    </main>
  );
}
