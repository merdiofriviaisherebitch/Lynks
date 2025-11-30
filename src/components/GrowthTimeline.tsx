'use client';

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

const steps = [
  { title: "Foundation", desc: "Setting up the core systems." },
  { title: "Integration", desc: "Connecting your data sources." },
  { title: "Automation", desc: "Removing manual tasks." },
  { title: "Optimization", desc: "Refining performance." },
  { title: "Scaling", desc: "Expanding to new markets." },
  { title: "Innovation", desc: "Creating new value." },
];

export default function GrowthTimeline() {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });
  
  const height = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  return (
    <section id="growth" className="py-24 bg-zinc-950 text-white overflow-hidden">
      <div className="max-w-4xl mx-auto px-4" ref={containerRef}>
        <h2 className="text-3xl md:text-5xl font-bold mb-20 text-center">Growth Timeline</h2>
        
        <div className="relative">
          {/* Central Line */}
          <div className="absolute left-1/2 top-0 bottom-0 w-1 bg-zinc-800 -translate-x-1/2" />
          <motion.div 
            style={{ height }}
            className="absolute left-1/2 top-0 w-1 bg-gradient-to-b from-blue-500 to-purple-500 -translate-x-1/2" 
          />
          
          <div className="flex flex-col gap-24">
            {steps.map((step, i) => (
              <TimelineCard key={i} step={step} index={i} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function TimelineCard({ step, index }: { step: { title: string, desc: string }, index: number }) {
  const isEven = index % 2 === 0;
  
  return (
    <motion.div 
      initial={{ opacity: 0, x: isEven ? -50 : 50 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      className={`flex items-center ${isEven ? "justify-start" : "justify-end"} relative`}
    >
      <div className={`w-1/2 ${isEven ? "pr-12 text-right" : "pl-12 text-left"}`}>
        <div className="p-6 rounded-xl bg-zinc-900 border border-zinc-800 hover:border-zinc-700 transition-colors">
           <h3 className="text-xl font-bold mb-2 text-white">{step.title}</h3>
           <p className="text-zinc-400">{step.desc}</p>
        </div>
      </div>
      
      {/* Node on the line */}
      <div className="absolute left-1/2 -translate-x-1/2 w-4 h-4 bg-zinc-950 border-2 border-white rounded-full z-10" />
    </motion.div>
  );
}
