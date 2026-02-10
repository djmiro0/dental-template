"use client";
import { motion } from "framer-motion";

export default function Hero({ dict }: { dict: any }) {
    return (
        <section className="h-[80vh] flex items-center justify-center bg-blue-50">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
                className="text-center"
            >
                <h1 className="text-5xl font-bold text-slate-900 mb-6">
                    {dict.hero.title}
                </h1>
                <button className="bg-blue-600 text-white px-8 py-3 rounded-full hover:bg-blue-700 transition">
                    {dict.hero.cta}
                </button>
            </motion.div>
        </section>
    );
}