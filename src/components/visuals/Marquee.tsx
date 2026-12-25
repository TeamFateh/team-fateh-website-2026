"use client";

import { motion } from "framer-motion";

export default function Marquee({ text, duration = 75 }: { text: string; duration?: number }) {
    return (
        <div className="relative flex overflow-hidden py-4 bg-primary text-black">
            <motion.div
                className="flex w-max whitespace-nowrap shrink-0"
                initial={{ x: "0%" }}
                animate={{ x: "-50%" }}
                transition={{ repeat: Infinity, ease: "linear", duration }}
            >
                <span className="text-4xl font-bold font-display uppercase pr-8">{text}</span>
                <span className="text-4xl font-bold font-display uppercase pr-8">{text}</span>
                <span className="text-4xl font-bold font-display uppercase pr-8">{text}</span>
                <span className="text-4xl font-bold font-display uppercase pr-8">{text}</span>
                <span className="text-4xl font-bold font-display uppercase pr-8">{text}</span>
                <span className="text-4xl font-bold font-display uppercase pr-8">{text}</span>
                <span className="text-4xl font-bold font-display uppercase pr-8">{text}</span>
                <span className="text-4xl font-bold font-display uppercase pr-8">{text}</span>
            </motion.div>
        </div>
    );
}
