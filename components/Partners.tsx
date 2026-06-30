"use client";

import React from "react";
import { motion } from "framer-motion";
import { Sparkles } from "lucide-react";

const partnerPills = [
  "Ondo", "Sui Foundation", "Wormhole", "PYTH", "OKX WALLET", "KriyaDEX", 
  "BlockVision", "MAVEN", "Turbos", "DEEPBOOK", "Aftermath", "Bucket", "TYPUS"
];

const investorBrands = [
  { name: "COIN98", val: "98" },
  { name: "CETUS", val: "◗" },
  { name: "MAV", val: "▲" },
  { name: "ViaBTC", val: "₿" },
  { name: "ASSEMBLY", val: "✳" },
  { name: "Gate.io", val: "◎" },
  { name: "HAILSTONE", val: "❖" },
  { name: "MECHANISM CAPITAL", val: "M" },
  { name: "GEEKCARTEL", val: "◆" },
  { name: "NOMAD CAPITAL", val: "▲" }
];

export default function PartnersSection() {
  // Duplicate the array to create a seamless infinite loop effect
  const duplicatedBrands = [...investorBrands, ...investorBrands];

  return (
    <section className="max-w-7xl mx-auto py-24 px-6 space-y-20">
      
      {/* Upper Section: Core Ecosystem Partners */}
      <div className="space-y-8 text-center">
        <h3 className="text-sm font-bold tracking-widest text-neutral-400 uppercase">Our Partners</h3>
        <div className="flex flex-wrap items-center justify-center gap-3 max-w-4xl mx-auto">
          {partnerPills.map((name, i) => (
            <div 
              key={i} 
              className="px-4 py-2 bg-neutral-900/50 border border-neutral-800 rounded-xl text-xs font-semibold text-neutral-300 hover:border-neutral-700 hover:text-white transition-all cursor-pointer shadow-sm"
            >
              <span className="opacity-40 mr-1.5 font-normal">⊙</span> {name}
            </div>
          ))}
        </div>
      </div>

      {/* Lower Section: Venture Capital Investors */}
      <div className="space-y-8">
        <div className="flex items-center justify-between border-b border-neutral-900 pb-4">
          <h3 className="text-xl font-bold tracking-tight text-white flex items-center gap-2">
            Investors <Sparkles className="w-4 h-4 text-emerald-400" />
          </h3>
          <div className="flex items-center gap-6 text-xs font-bold text-neutral-400 tracking-wider">
            <span>OKX VENTURES</span>
            <span className="italic">dao5</span>
            <span>#HASHED</span>
          </div>
        </div>

        {/* INFINITE MOVING CAROUSEL CONTAINER */}
        <div className="relative w-full overflow-hidden py-2">
          
          {/* Visual Luxury Polish: Smooth Fading Left and Right Edge Masks */}
          <div className="absolute left-0 top-0 bottom-0 w-20 bg-gradient-to-r from-black via-black/50 to-transparent z-10 pointer-events-none" />
          <div className="absolute right-0 top-0 bottom-0 w-20 bg-gradient-to-l from-black via-black/50 to-transparent z-10 pointer-events-none" />

          {/* Scrolling Ticker Track */}
          <motion.div 
            className="flex gap-3 w-max"
            animate={{ x: [0, "-50%"] }}
            transition={{
              ease: "linear",
              duration: 25, // Adjust this number to make it faster or slower
              repeat: Infinity,
            }}
          >
            {duplicatedBrands.map((brand, i) => (
              <div 
                key={i} 
                className="w-32 h-24 p-4 bg-neutral-900/30 border border-neutral-800/40 rounded-xl flex flex-col items-center justify-center gap-3 text-center group hover:bg-neutral-900 hover:border-neutral-700 transition-all cursor-pointer shrink-0"
              >
                <div className="text-lg font-bold text-emerald-400 opacity-70 group-hover:opacity-100 transition-opacity">
                  {brand.val}
                </div>
                <div className="text-[9px] font-bold tracking-wider text-neutral-500 uppercase group-hover:text-neutral-300 transition-colors">
                  {brand.name}
                </div>
              </div>
            ))}
          </motion.div>
        </div>

      </div>
    </section>
  );
}