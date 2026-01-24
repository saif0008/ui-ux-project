"use client";

import { motion, useScroll, useMotionValueEvent } from "framer-motion";
import { useState, useEffect } from "react";
import Link from "next/link";
import { createClient } from "@/app/lib/supabase";

export function Navbar() {
    const [hidden, setHidden] = useState(false);
    const [user, setUser] = useState<any>(null);
    const { scrollY } = useScroll();
    const supabase = createClient();

    useEffect(() => {
        const checkUser = async () => {
            const { data: { session } } = await supabase.auth.getSession();
            setUser(session?.user ?? null);
        };
        checkUser();

        const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
            setUser(session?.user ?? null);
        });

        return () => subscription.unsubscribe();
    }, [supabase]);

    useMotionValueEvent(scrollY, "change", (latest) => {
        const previous = scrollY.getPrevious() ?? 0;
        if (latest > previous && latest > 150) {
            setHidden(true);
        } else {
            setHidden(false);
        }
    });

    return (
        <motion.nav
            variants={{
                visible: { y: 0 },
                hidden: { y: "-100%" },
            }}
            animate={hidden ? "hidden" : "visible"}
            transition={{ duration: 0.35, ease: "easeInOut" }}
            className="fixed top-0 left-0 right-0 z-40 flex items-center justify-between px-6 py-4 md:px-12 md:py-6 backdrop-blur-md bg-[#00735C]/20 border-b border-white/5"
        >
            <div className="text-xl md:text-2xl font-serif font-bold text-white tracking-wider cursor-pointer">
                HOMIE
            </div>

            <div className="hidden md:flex items-center space-x-8 text-sm font-sans tracking-widest text-white/80 uppercase">
                <a href="#origins" className="hover:text-white transition-colors">Origins</a>
                <a href="#philosophy" className="hover:text-white transition-colors">Philosophy</a>
                <a href="#shop" className="hover:text-white transition-colors">Shop</a>
            </div>

            <div className="flex items-center space-x-4">
                <CartButton />
                {user ? (
                    <Link href="/profile" className="text-sm font-sans font-bold text-[#00735C] bg-white px-5 py-2 rounded-full hover:bg-white/90 transition-colors uppercase tracking-wide">
                        Account
                    </Link>
                ) : (
                    <Link href="/login" className="text-sm font-sans font-bold text-[#00735C] bg-white px-5 py-2 rounded-full hover:bg-white/90 transition-colors uppercase tracking-wide">
                        Sign In
                    </Link>
                )}
            </div>
        </motion.nav>
    );
}

import { ShoppingBag } from "lucide-react";
import { useCartStore } from "../lib/store";

function CartButton() {
    const { toggleCart, items } = useCartStore();
    const count = items.reduce((acc, item) => acc + item.quantity, 0);

    return (
        <button
            onClick={toggleCart}
            className="relative p-2 text-white hover:text-white/80 transition-colors"
        >
            <ShoppingBag size={24} />
            {count > 0 && (
                <motion.span
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    key={count}
                    className="absolute -top-1 -right-1 bg-[#FF4D4D] text-white text-[10px] font-bold w-5 h-5 flex items-center justify-center rounded-full"
                >
                    {count}
                </motion.span>
            )}
        </button>
    )
}

