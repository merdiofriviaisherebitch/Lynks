'use client';

import { motion } from "framer-motion";

const problems = [
  { title: "Fragmentation", description: "Systems that don't talk to each other." },
  { title: "Inefficiency", description: "Manual processes slowing you down." },
  { title: "Opacity", description: "Lack of clear data and insights." },
];

export default function Problem() {
  return (
    <section id="problem" className="py-24 px-4 bg-zinc-950 text-white relative">
      <div className="max-w-6xl mx-auto">
        <motion.h2 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-3xl md:text-5xl font-bold mb-16 text-center"
        >
          The Challenge
        </motion.h2>
        
        <div className="grid md:grid-cols-3 gap-8">
          {problems.map((prob, i) => (
            <motion.div
              key={i}
              initial={{ y: 50, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.2 }}
              className="p-8 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-lg hover:bg-white/10 transition-colors group"
            >
              <h3 className="text-xl font-semibold mb-4 group-hover:text-blue-400 transition-colors">{prob.title}</h3>
              <p className="text-zinc-400">{prob.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
