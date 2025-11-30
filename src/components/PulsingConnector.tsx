'use client';

import { motion, useReducedMotion } from 'framer-motion';

export function PulsingConnector() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <div className="flex flex-col items-center justify-center py-8">
      <div className="relative h-24 w-[1px] bg-white/10">
        {!shouldReduceMotion && (
          <motion.div
            className="absolute left-0 right-0 top-0 h-1/2 w-full bg-gradient-to-b from-transparent to-glass-blue"
            animate={{
              top: ['0%', '100%'],
              opacity: [0, 1, 0],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: 'linear',
            }}
          />
        )}
      </div>
      <motion.div
        className="h-3 w-3 rounded-full bg-glass-blue shadow-[0_0_10px_rgba(56,189,248,0.5)]"
        animate={!shouldReduceMotion ? {
          scale: [1, 1.5, 1],
          opacity: [0.5, 1, 0.5],
        } : {}}
        transition={{
          duration: 2,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      />
      <div className="relative h-24 w-[1px] bg-white/10">
        {!shouldReduceMotion && (
          <motion.div
            className="absolute left-0 right-0 top-0 h-1/2 w-full bg-gradient-to-b from-transparent to-glass-blue"
            animate={{
              top: ['0%', '100%'],
              opacity: [0, 1, 0],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: 'linear',
              delay: 1,
            }}
          />
        )}
      </div>
    </div>
  );
}
