'use client';

import { motion } from "framer-motion";

export default function FinalCTA() {
  return (
    <section id="final-cta" className="py-32 bg-zinc-950 text-white relative overflow-hidden text-center">
      <div className="absolute inset-0 bg-gradient-to-t from-blue-900/20 to-transparent pointer-events-none" />
      
      <div className="max-w-4xl mx-auto px-4 relative z-10">
        <motion.h2 
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="text-4xl md:text-6xl font-bold mb-8"
        >
          Ready to transform?
        </motion.h2>
        <p className="text-xl text-zinc-400 mb-12 max-w-2xl mx-auto">
          Join thousands of developers building the future today. Start your journey with us.
        </p>
        
        <motion.button 
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="px-10 py-4 bg-white text-black text-lg font-bold rounded-full hover:bg-zinc-200 transition-colors shadow-[0_0_20px_rgba(255,255,255,0.3)]"
        >
          Get Started Now
        </motion.button>
      </div>
    </section>
  );
}
