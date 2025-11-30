'use client';

import { motion } from "framer-motion";
import { Zap, Shield, Globe, Cpu } from "lucide-react";

const values = [
  { icon: Zap, title: "Lightning Fast", desc: "Optimized for speed at every layer of the stack." },
  { icon: Shield, title: "Enterprise Security", desc: "Bank-grade encryption and compliance standards." },
  { icon: Globe, title: "Global Scale", desc: "Deploy to the edge in seconds, reach users everywhere." },
  { icon: Cpu, title: "AI Native", desc: "Built from the ground up to integrate with modern AI models." },
];

export default function ValueProps() {
  return (
    <section id="values" className="py-24 bg-zinc-950 text-white">
      <div className="max-w-6xl mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-12">
          <div className="flex flex-col justify-center">
            <h2 className="text-3xl md:text-5xl font-bold mb-6">Why Choose Us?</h2>
            <p className="text-xl text-zinc-400 mb-8">
              We provide the tools you need to build faster, scale safer, and innovate continuously.
            </p>
            <button className="self-start px-6 py-3 bg-white text-black rounded-full font-medium hover:bg-gray-200 transition-colors">
              Read the Case Studies
            </button>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {values.map((val, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="p-6 bg-zinc-900 rounded-2xl border border-zinc-800"
              >
                <val.icon className="w-8 h-8 text-blue-400 mb-4" />
                <h3 className="text-lg font-bold mb-2">{val.title}</h3>
                <p className="text-zinc-400 text-sm">{val.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
