'use client';

import { motion } from "framer-motion";
import { Check } from "lucide-react";

const offers = [
  { 
    name: "Starter", 
    price: "Free", 
    features: ["Single User", "Basic Analytics", "Community Support"],
    highlight: false 
  },
  { 
    name: "Pro", 
    price: "$29/mo", 
    features: ["Up to 5 Users", "Advanced Analytics", "Priority Support", "Custom Domain"],
    highlight: true 
  },
  { 
    name: "Enterprise", 
    price: "Custom", 
    features: ["Unlimited Users", "Dedicated Account Manager", "SLA", "On-premise Deployment"],
    highlight: false 
  },
];

export default function Offers() {
  return (
    <section id="offers" className="py-24 bg-black text-white">
      <div className="max-w-6xl mx-auto px-4 text-center">
        <h2 className="text-3xl md:text-5xl font-bold mb-16">Choose Your Path</h2>
        
        <div className="grid md:grid-cols-3 gap-8 items-center">
          {offers.map((offer, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className={`p-8 rounded-2xl border ${offer.highlight ? 'bg-zinc-900 border-blue-500 scale-105 z-10' : 'bg-black border-zinc-800'}`}
            >
              <h3 className="text-xl font-bold mb-2">{offer.name}</h3>
              <div className="text-4xl font-bold mb-6">{offer.price}</div>
              <ul className="space-y-3 mb-8 text-left">
                {offer.features.map((feat, j) => (
                  <li key={j} className="flex items-center gap-2 text-zinc-400">
                    <Check className="w-4 h-4 text-blue-500" />
                    {feat}
                  </li>
                ))}
              </ul>
              <button className={`w-full py-3 rounded-lg font-medium transition-colors ${offer.highlight ? 'bg-blue-600 hover:bg-blue-500 text-white' : 'bg-zinc-800 hover:bg-zinc-700 text-white'}`}>
                Select Plan
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
