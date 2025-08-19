"use client";

import { motion } from "framer-motion";
import Link from "next/link";

export default function AboutPage() {
    return (
        <div className="min-h-screen bg-white text-gray-800">
            <section className="bg-[4BBC88] text-white py-20 px-6 text-center">
                <motion.h1
                  className="text-4xl md:text-5xl font-bold mb-4"
                  initial={{opacity:0,y: -30}}
                  animate={{opacity: 1,y: 0}}
                  transition={{duration: 0.6}} >About</motion.h1>                   
            </section>
        </div>
    )
}