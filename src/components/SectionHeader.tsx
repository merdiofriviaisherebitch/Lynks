'use client';

import { motion } from 'framer-motion';
import { twMerge } from 'tailwind-merge';

interface SectionHeaderProps {
  title: string;
  subtitle?: string;
  className?: string;
}

export function SectionHeader({ title, subtitle, className }: SectionHeaderProps) {
  return (
    <div className={twMerge('mb-12 flex flex-col items-center text-center', className)}>
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7, ease: [0.2, 0.8, 0.2, 1] }}
        className="text-4xl font-bold tracking-tight text-white sm:text-5xl"
      >
        <span className="text-chrome">{title}</span>
      </motion.h2>
      {subtitle && (
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.1, ease: [0.2, 0.8, 0.2, 1] }}
          className="mt-4 max-w-2xl text-lg text-glass-text-secondary"
        >
          {subtitle}
        </motion.p>
      )}
    </div>
  );
}
