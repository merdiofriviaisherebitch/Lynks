'use client';

import { motion, useScroll, useMotionValueEvent } from 'framer-motion';
import { useState } from 'react';
import { MagneticButton } from './MagneticButton';
import Link from 'next/link';

export function Navigation() {
  const [hidden, setHidden] = useState(false);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, 'change', (latest) => {
    const previous = scrollY.getPrevious() ?? 0;
    if (latest > previous && latest > 150) {
      setHidden(true);
    } else {
      setHidden(false);
    }
  });

  return (
    <motion.header
      variants={{
        visible: { y: 0 },
        hidden: { y: '-100%' },
      }}
      animate={hidden ? 'hidden' : 'visible'}
      transition={{ duration: 0.35, ease: 'easeInOut' }}
      className="fixed inset-x-0 top-0 z-50 flex h-20 items-center justify-center px-6"
    >
      <div className="glass-panel flex w-full max-w-5xl items-center justify-between rounded-full px-6 py-3 shadow-lg">
        <Link href="/" className="text-xl font-bold tracking-tight text-white">
          <span className="text-chrome">NEXUS</span>
        </Link>
        
        <nav className="hidden md:block">
          <ul className="flex items-center gap-8 text-sm font-medium text-glass-text-secondary">
            <li><Link href="#features" className="hover:text-white transition-colors">Features</Link></li>
            <li><Link href="#solutions" className="hover:text-white transition-colors">Solutions</Link></li>
            <li><Link href="#about" className="hover:text-white transition-colors">About</Link></li>
          </ul>
        </nav>

        <MagneticButton className="h-10 px-6 text-sm">Get Started</MagneticButton>
      </div>
    </motion.header>
  );
}
