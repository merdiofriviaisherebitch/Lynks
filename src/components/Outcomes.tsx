'use client';

import { motion } from "framer-motion";

const outcomes = [
  { value: "3x", label: "Faster Development" },
  { value: "50%", label: "Cost Reduction" },
  { value: "99.9%", label: "Uptime Guaranteed" },
  { value: "24/7", label: "Global Support" },
];

export default function Outcomes() {
  return (
    <section id="outcomes" className="py-24 bg-black text-white">
      <div className="max-w-6xl mx-auto px-4">
        <h2 className="text-3xl md:text-5xl font-bold mb-16 text-center">Tangible Outcomes</h2>
        
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {outcomes.map((outcome, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="text-center p-6"
            >
              <div className="text-5xl md:text-6xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-purple-400 mb-2">
                {outcome.value}
              </div>
              <div className="text-zinc-400 text-lg">{outcome.label}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
