'use client';

import { motion } from "framer-motion";

export default function OriginStory() {
  return (
    <section id="origin" className="py-24 bg-zinc-900 text-white relative overflow-hidden flex items-center justify-center">
       {/* Background Triangle Motif */}
       <div className="absolute inset-0 flex items-center justify-center opacity-10 pointer-events-none">
         <svg viewBox="0 0 100 100" className="w-[150%] h-[150%] animate-spin-slow">
           <polygon points="50,10 90,90 10,90" stroke="white" strokeWidth="0.5" fill="none" />
           <polygon points="50,20 80,80 20,80" stroke="white" strokeWidth="0.5" fill="none" />
           <polygon points="50,30 70,70 30,70" stroke="white" strokeWidth="0.5" fill="none" />
         </svg>
       </div>
       
       <div className="max-w-4xl mx-auto px-4 relative z-10 text-center">
         <motion.h2 
           initial={{ opacity: 0, y: 20 }}
           whileInView={{ opacity: 1, y: 0 }}
           viewport={{ once: true }}
           className="text-3xl md:text-5xl font-bold mb-8"
         >
           Our Origin
         </motion.h2>
         
         <motion.div 
           initial={{ opacity: 0, scale: 0.9 }}
           whileInView={{ opacity: 1, scale: 1 }}
           viewport={{ once: true }}
           transition={{ delay: 0.2 }}
           className="bg-zinc-800/50 backdrop-blur-md p-8 md:p-12 rounded-2xl border border-zinc-700"
         >
           <p className="text-lg md:text-xl text-zinc-300 leading-relaxed">
             It started with a simple observation: the digital world was becoming too complex. 
             We saw businesses struggling to keep up with the pace of change, buried under layers of legacy code and disconnected systems.
           </p>
           <p className="text-lg md:text-xl text-zinc-300 leading-relaxed mt-6">
             So we went back to basics. We looked at the fundamental structures of growth—the triangle of stability, speed, and scale. 
             We built a platform that honors these principles, enabling you to build not just for today, but for a future we haven&apos;t even imagined yet.
           </p>
         </motion.div>
       </div>
    </section>
  );
}
