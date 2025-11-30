'use client';

import { motion } from "framer-motion";

export default function SystemDiagram() {
  return (
    <section id="system" className="py-24 bg-black text-white overflow-hidden">
      <div className="max-w-6xl mx-auto px-4 text-center">
        <h2 className="text-3xl md:text-5xl font-bold mb-12">The Ecosystem</h2>
        
        <div className="relative w-full aspect-video max-w-4xl mx-auto bg-zinc-900/50 rounded-xl border border-zinc-800 p-8 flex items-center justify-center">
          {/* Animated SVG Diagram */}
          <svg viewBox="0 0 800 400" className="w-full h-full">
            {/* Nodes */}
            <circle cx="100" cy="200" r="40" fill="#333" stroke="#555" strokeWidth="2" />
            <circle cx="400" cy="100" r="40" fill="#333" stroke="#555" strokeWidth="2" />
            <circle cx="400" cy="300" r="40" fill="#333" stroke="#555" strokeWidth="2" />
            <circle cx="700" cy="200" r="40" fill="#333" stroke="#555" strokeWidth="2" />
            
            {/* Connections */}
            <path d="M140 200 L 360 100" stroke="#333" strokeWidth="2" />
            <path d="M140 200 L 360 300" stroke="#333" strokeWidth="2" />
            <path d="M440 100 L 660 200" stroke="#333" strokeWidth="2" />
            <path d="M440 300 L 660 200" stroke="#333" strokeWidth="2" />
            <line x1="400" y1="140" x2="400" y2="260" stroke="#333" strokeWidth="2" />
            
            {/* Animated Pulses */}
            <motion.circle 
              r="4" 
              fill="#fff"
              filter="url(#glow)"
            >
              <animateMotion 
                dur="2s" 
                repeatCount="indefinite"
                path="M140 200 L 360 100"
              />
            </motion.circle>
            
            <motion.circle 
              r="4" 
              fill="#fff"
              filter="url(#glow)"
            >
              <animateMotion 
                dur="2s" 
                begin="0.5s"
                repeatCount="indefinite"
                path="M140 200 L 360 300"
              />
            </motion.circle>
            
             <motion.circle 
              r="4" 
              fill="#fff"
              filter="url(#glow)"
            >
              <animateMotion 
                dur="2s" 
                begin="1s"
                repeatCount="indefinite"
                path="M440 100 L 660 200"
              />
            </motion.circle>
            
            <defs>
              <filter id="glow">
                <feGaussianBlur stdDeviation="2" result="coloredBlur"/>
                <feMerge>
                  <feMergeNode in="coloredBlur"/>
                  <feMergeNode in="SourceGraphic"/>
                </feMerge>
              </filter>
            </defs>
          </svg>
          
          <div className="absolute inset-0 flex flex-col justify-between p-4 pointer-events-none">
             <div className="text-zinc-500 text-sm">Source</div>
             <div className="text-zinc-500 text-sm self-end">Destination</div>
          </div>
        </div>
      </div>
    </section>
  );
}
