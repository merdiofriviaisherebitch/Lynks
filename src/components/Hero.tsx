'use client';

import { motion } from "framer-motion";

import MagneticButton from "./ui/MagneticButton";

export default function Hero() {
  return (
    <section id="hero" className="min-h-screen flex flex-col items-center justify-center relative overflow-hidden bg-zinc-900 text-white">
      <div className="z-10 flex flex-col items-center gap-8 text-center px-4">
        {/* 3D-feel Logo Placeholder */}
        <motion.div 
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 1 }}
          className="w-32 h-32 md:w-48 md:h-48 relative"
        >
          {/* This will be the 3D chrome logo */}
          <div className="absolute inset-0 bg-gradient-to-br from-white via-gray-300 to-gray-500 rounded-full shadow-[0_0_50px_rgba(255,255,255,0.3)] border-4 border-white/50 backdrop-blur-sm" />
          <div className="absolute inset-4 bg-zinc-900 rounded-full flex items-center justify-center">
             <span className="text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-br from-white to-gray-400">LOGO</span>
          </div>
        </motion.div>
        
        <motion.h1 
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="text-5xl md:text-7xl font-bold tracking-tight bg-clip-text text-transparent bg-gradient-to-b from-white to-white/60"
        >
          Build Your Future
        </motion.h1>
        
        <motion.p 
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="text-xl md:text-2xl text-zinc-400 max-w-2xl"
        >
          Experience the next generation of digital transformation.
        </motion.p>
        
        <motion.div 
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="flex flex-col sm:flex-row gap-4"
        >
          <MagneticButton className="px-8 py-3 bg-white text-black rounded-full font-medium hover:bg-gray-200 transition-colors">
            Get Started
          </MagneticButton>
          <MagneticButton className="px-8 py-3 bg-white/10 text-white border border-white/20 rounded-full font-medium hover:bg-white/20 transition-colors backdrop-blur-md">
            Learn More
          </MagneticButton>
        </motion.div>
      </div>
      
      {/* Background elements */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-zinc-800 via-zinc-900 to-black -z-10" />
    </section>
  );
}
