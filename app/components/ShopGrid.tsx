"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { useCartStore } from "../lib/store";
import { Plus } from "lucide-react";

const ALL_PRODUCTS = [
    {
        id: "p1",
        name: "Morning Fog",
        type: "Light Roast",
        price: 22.00,
        image: "/images/product_morning_fog_1768567523783.png",
        desc: "Notes of jasmine and citrus."
    },
    {
        id: "p2",
        name: "Neon Roast",
        type: "Medium Roast",
        price: 24.00,
        image: "/images/product_neon_roast_1768567547372.png",
        desc: "Bright acidity with a smooth finish."
    },
    {
        id: "p3",
        name: "Velvet Night",
        type: "Dark Roast",
        price: 22.00,
        image: "/images/product_velvet_night_1768567567737.png",
        desc: "Deep chocolate and caramel tones."
    },
    {
        id: "p4",
        name: "Ethiopian Yirgacheffe",
        type: "Single Origin",
        price: 28.00,
        image: "/images/product_ethiopian.png",
        desc: "Floral and tea-like body."
    },
    {
        id: "p5",
        name: "Colombian Huila",
        type: "Single Origin",
        price: 26.00,
        image: "/images/product_colombian.png",
        desc: "Sweet nuts and red apple."
    },
    {
        id: "p6",
        name: "Espresso Blend #9",
        type: "Espresso",
        price: 25.00,
        image: "/images/product_espresso.png",
        desc: "Perfect for crema lovers."
    },
];

import { useRouter } from "next/navigation";
import { createClient } from "@/app/lib/supabase";

export function ShopGrid() {
    const addItem = useCartStore((state) => state.addItem);
    const router = useRouter();
    const supabase = createClient();

    const handleAddToCart = async (product: any) => {
        const { data: { session } } = await supabase.auth.getSession();
        if (!session) {
            router.push("/login");
            return;
        }

        addItem({
            id: product.id,
            name: product.name,
            price: product.price,
            image: product.image,
            roastType: product.type
        });
    };

    return (
        <section id="shop" className="relative z-10 bg-[#002b22] py-32">
            <div className="container mx-auto px-4">
                <div className="mb-16 text-center">
                    <h2 className="text-4xl md:text-6xl font-serif text-white mb-4">The Collection</h2>
                    <p className="text-white/60 font-sans max-w-2xl mx-auto">
                        Explore our full range of ethically sourced, precision roasted beans.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {ALL_PRODUCTS.map((product, i) => (
                        <motion.div
                            key={product.id}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ delay: i * 0.1 }}
                            className="bg-white/5 border border-white/5 rounded-2xl p-6 group hover:bg-white/10 transition-colors"
                        >
                            <div className="relative h-64 w-full mb-6 flex items-center justify-center">
                                <div className="absolute inset-0 bg-[#00735C]/20 rounded-full blur-3xl scale-75 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                                <Image
                                    src={product.image}
                                    alt={product.name}
                                    fill
                                    className="object-contain drop-shadow-xl group-hover:scale-110 transition-transform duration-500"
                                />
                            </div>

                            <div className="flex justify-between items-start mb-2">
                                <div>
                                    <h3 className="text-xl font-serif text-white">{product.name}</h3>
                                    <p className="text-white/40 text-xs font-bold uppercase tracking-widest">{product.type}</p>
                                </div>
                                <span className="text-white font-mono font-bold">${product.price.toFixed(2)}</span>
                            </div>

                            <p className="text-white/60 text-sm mb-6">{product.desc}</p>

                            <button
                                onClick={() => handleAddToCart(product)}
                                className="w-full py-3 bg-white/10 hover:bg-[#00735C] text-white rounded-lg flex items-center justify-center space-x-2 font-bold uppercase tracking-wider text-xs transition-colors"
                            >
                                <Plus size={16} />
                                <span>Add to Cart</span>
                            </button>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}

// ... rest of file (import/export logic structure assumed safe)
