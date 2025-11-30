import { LiquidGlassCard } from '@/components/LiquidGlassCard';
import { MagneticButton } from '@/components/MagneticButton';
import { Navigation } from '@/components/Navigation';
import { SectionHeader } from '@/components/SectionHeader';
import { ParallaxPanel } from '@/components/ParallaxPanel';
import { PulsingConnector } from '@/components/PulsingConnector';
import { Footer } from '@/components/Footer';
import { Layers, Zap, Shield, Globe } from 'lucide-react';

export default function Home() {
  return (
    <div className="min-h-screen bg-glass-black selection:bg-glass-blue/30 selection:text-white">
      <Navigation />
      
      <main className="relative pt-32">
        {/* Hero Section */}
        <section className="relative flex min-h-[90vh] flex-col items-center justify-center px-6 text-center">
           <div className="liquid-gradient-bg absolute inset-0 z-0 opacity-40 pointer-events-none" />
           
           <ParallaxPanel offset={30} className="relative z-10 max-w-4xl">
             <div className="mb-6 inline-flex items-center rounded-full border border-white/10 bg-white/5 px-3 py-1 text-sm text-glass-blue backdrop-blur-sm">
               <span className="mr-2 flex h-2 w-2 items-center justify-center">
                 <span className="absolute h-2 w-2 animate-ping rounded-full bg-glass-blue opacity-75"></span>
                 <span className="relative h-1.5 w-1.5 rounded-full bg-glass-blue"></span>
               </span>
               Next.js 16 System Initialized
             </div>
             
             <h1 className="text-5xl font-bold tracking-tight text-white sm:text-7xl">
               <span className="text-chrome">Liquid Glass</span> Design System
             </h1>
             
             <p className="mt-8 text-xl text-glass-text-secondary max-w-2xl mx-auto">
               A high-performance interface crafted with deep blacks, cold whites, and fluid motion. 
               Built for the next generation of web applications.
             </p>
             
             <div className="mt-10 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
               <MagneticButton className="bg-glass-white text-glass-black hover:bg-white">
                 Start Building
               </MagneticButton>
               <MagneticButton className="border border-white/10 hover:border-white/20">
                 Documentation
               </MagneticButton>
             </div>
           </ParallaxPanel>
        </section>

        <PulsingConnector />

        {/* Features Section */}
        <section id="features" className="relative py-24 sm:py-32">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <SectionHeader 
              title="Core Capabilities" 
              subtitle="Engineered for speed, accessibility, and visual impact."
            />
            
            <div className="mx-auto mt-16 grid max-w-2xl grid-cols-1 gap-6 sm:mt-20 lg:max-w-none lg:grid-cols-3">
              <LiquidGlassCard>
                <div className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-lg bg-glass-blue/10 text-glass-blue">
                  <Layers className="h-6 w-6" />
                </div>
                <h3 className="text-xl font-semibold text-white">Modular Architecture</h3>
                <p className="mt-4 text-glass-text-secondary">
                  Composable primitives built with React Server Components. Easily extensible and maintainable.
                </p>
              </LiquidGlassCard>
              
              <LiquidGlassCard className="lg:mt-8">
                <div className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-lg bg-glass-blue/10 text-glass-blue">
                  <Zap className="h-6 w-6" />
                </div>
                <h3 className="text-xl font-semibold text-white">Fluid Performance</h3>
                <p className="mt-4 text-glass-text-secondary">
                  Optimized animations using Framer Motion with zero layout thrashing. 60fps guaranteed.
                </p>
              </LiquidGlassCard>
              
              <LiquidGlassCard className="lg:mt-16">
                <div className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-lg bg-glass-blue/10 text-glass-blue">
                  <Shield className="h-6 w-6" />
                </div>
                <h3 className="text-xl font-semibold text-white">Type Safety</h3>
                <p className="mt-4 text-glass-text-secondary">
                  Full TypeScript coverage with strict mode enabled. Catch errors before they hit production.
                </p>
              </LiquidGlassCard>
            </div>
          </div>
        </section>

        {/* Parallax Demo */}
        <section className="relative overflow-hidden py-24">
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-glass-blue/5 to-transparent opacity-20" />
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="grid grid-cols-1 gap-12 lg:grid-cols-2 lg:gap-8 items-center">
              <div>
                <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
                  Guided Scroll Experience
                </h2>
                <p className="mt-6 text-lg text-glass-text-secondary">
                  The interface responds to user intent with smooth, confident motions. 
                  Parallax effects add depth without overwhelming the content.
                </p>
                <div className="mt-8">
                  <ul className="space-y-4 text-glass-text-muted">
                    <li className="flex items-center gap-3">
                      <Globe className="h-5 w-5 text-glass-blue" />
                      <span>Global layout control</span>
                    </li>
                    <li className="flex items-center gap-3">
                      <Layers className="h-5 w-5 text-glass-blue" />
                      <span>Context-aware navigation</span>
                    </li>
                  </ul>
                </div>
              </div>
              <div className="relative h-[400px] w-full">
                 <ParallaxPanel offset={-40} className="absolute left-0 top-0 w-3/4 z-10">
                   <div className="aspect-[4/3] rounded-2xl border border-white/10 bg-glass-panel shadow-2xl backdrop-blur-xl" />
                 </ParallaxPanel>
                 <ParallaxPanel offset={40} className="absolute right-0 bottom-0 w-3/4 z-20">
                   <div className="aspect-[4/3] rounded-2xl border border-white/10 bg-glass-slate/50 shadow-2xl backdrop-blur-xl p-8">
                     <div className="space-y-4">
                       <div className="h-4 w-1/3 rounded bg-white/10" />
                       <div className="h-4 w-full rounded bg-white/5" />
                       <div className="h-4 w-full rounded bg-white/5" />
                       <div className="h-4 w-2/3 rounded bg-white/5" />
                     </div>
                   </div>
                 </ParallaxPanel>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
