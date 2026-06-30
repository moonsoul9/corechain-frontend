"use client";

import React from "react";
import { motion } from "framer-motion";
import { Sparkles, Layers, Send, X, MessageSquare, BookOpen, Shield, HelpCircle } from "lucide-react";

const investorBrands = [
  { name: "NOMAD CAPITAL", val: "▲" },
  { name: "COIN98", val: "98" },
  { name: "CETUS", val: "◗" },
  { name: "MAV", val: "▲" },
  { name: "ViaBTC", val: "₿" },
  { name: "ASSEMBLY", val: "✳" },
  { name: "Gate.io", val: "◎" },
  { name: "HAILSTONE", val: "❖" },
  { name: "MECHANISM CAPITAL", val: "M" },
  { name: "GEEKCARTEL", val: "◆" }
];

export default function FooterSection() {
  // Triple array for perfect infinite scrolling loop
  const duplicatedBrands = [...investorBrands, ...investorBrands, ...investorBrands];

  return (
    <footer className="w-full bg-[#020403] text-white pt-20 border-t border-neutral-900/60 relative overflow-hidden">
      
      {/* SECTION 1: INVESTORS CAROUSEL (From image_643213.png) */}
      <div className="max-w-7xl mx-auto px-6 md:px-16 space-y-8 mb-24">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between border-b border-neutral-900/80 pb-5 gap-4">
          <h3 className="text-xl font-bold tracking-tight text-white flex items-center gap-2">
            Investors <Sparkles className="w-4 h-4 text-emerald-400" />
          </h3>
          <div className="flex flex-wrap items-center gap-6 text-xs font-bold text-neutral-500 tracking-wider">
            <span className="hover:text-neutral-300 transition-colors">OKX VENTURES</span>
            <span className="italic hover:text-neutral-300 transition-colors">dao5</span>
            <span className="hover:text-neutral-300 transition-colors">#HASHED</span>
          </div>
        </div>

        {/* Infinite Moving Carousel Ticker Container */}
        {/* <div className="relative w-full overflow-hidden py-2"> */}
        <div className="relative w-full py-2">
          {/* Edge Fading Gradient Blurs */}
          {/* <div className="absolute left-0 top-0 bottom-0 w-24 bg-gradient-to-r from-[#020403] via-[#020403]/40 to-transparent z-10 pointer-events-none" />
          <div className="absolute right-0 top-0 bottom-0 w-24 bg-gradient-to-l from-[#020403] via-[#020403]/40 to-transparent z-10 pointer-events-none" /> */}

          <motion.div 
            className="flex gap-3 w-max"
            animate={{ x: [0, "-33.33%"] }}
            transition={{
              ease: "linear",
              duration: 28,
              repeat: Infinity,
            }}
          >
            {duplicatedBrands.map((brand, i) => (
              <div 
                key={i} 
                className="w-36 h-20 p-4 bg-neutral-900/20 border border-neutral-800/40 rounded-xl flex flex-col items-center justify-center gap-2 text-center group hover:bg-neutral-900/50 hover:border-emerald-500/20 transition-all cursor-pointer shrink-0"
              >
                <div className="text-base font-bold text-emerald-400 opacity-60 group-hover:opacity-100 transition-all group-hover:scale-105">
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

      {/* SECTION 2: REDESIGNED PREMIUM FOOTER (Replacing base links in image_643213.png) */}
      <div className="max-w-7xl mx-auto px-6 md:px-16 grid grid-cols-1 md:grid-cols-12 gap-12 pb-16 border-b border-neutral-900/60">
        
        {/* Left Grid: Platform Identity & Newsletter */}
        <div className="md:col-span-5 space-y-6">
          <div className="flex items-center gap-2.5">
            <div className="p-2 bg-emerald-500/10 rounded-xl border border-emerald-500/20 text-emerald-400">
              <Layers className="w-5 h-5" />
            </div>
            <span className="text-lg font-bold tracking-tight text-white">ChainCore</span>
          </div>
          
          <p className="text-xs text-neutral-400 max-w-sm leading-relaxed">
            The next-generation standard for node auto-validation, decentralized systems diagnostics, and multi-layered wallet cryptographic corrections.
          </p>

          {/* Micro Newsletter Capture */}
          <div className="max-w-sm space-y-2">
            <label className="text-[10px] uppercase font-bold tracking-widest text-neutral-500">Stay Updated</label>
            <div className="relative flex items-center">
              <input 
                type="email" 
                placeholder="Enter email address" 
                className="w-full bg-neutral-900/40 border border-neutral-800 rounded-xl px-4 py-2.5 text-xs text-white placeholder-neutral-500 focus:outline-none focus:border-emerald-500/30 transition-all pr-10"
              />
              <button className="absolute right-1.5 p-1.5 bg-neutral-800 rounded-lg text-emerald-400 hover:bg-emerald-500 hover:text-black transition-all">
                <Send className="w-3 h-3" />
              </button>
            </div>
          </div>
        </div>

        {/* Right Grid: Semantic Navigation Columns */}
        <div className="md:col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-8">
          
          {/* Column 1: Ecosystem Links */}
          <div className="space-y-4">
            <h4 className="text-xs font-bold uppercase tracking-wider text-neutral-400">Community</h4>
            <ul className="space-y-2 text-xs text-neutral-500">
              <li><a href="#discord" className="hover:text-emerald-400 flex items-center gap-1.5 transition-colors"><MessageSquare className="w-3 h-3" /> Discord</a></li>
              <li><a href="#twitter" className="hover:text-emerald-400 flex items-center gap-1.5 transition-colors"><X className="w-3 h-3" /> Twitter / X</a></li>
              <li><a href="#telegram" className="hover:text-emerald-400 flex items-center gap-1.5 transition-colors"><Send className="w-3 h-3" /> Telegram</a></li>
              <li><a href="#medium" className="hover:text-emerald-400 flex items-center gap-1.5 transition-colors"><BookOpen className="w-3 h-3" /> Medium Blog</a></li>
            </ul>
          </div>

          {/* Column 2: Legal Infrastructure */}
          <div className="space-y-4">
            <h4 className="text-xs font-bold uppercase tracking-wider text-neutral-400">Governance</h4>
            <ul className="space-y-2 text-xs text-neutral-500">
              <li><a href="#terms" className="hover:text-white transition-colors">Terms of Service</a></li>
              <li><a href="#privacy" className="hover:text-white transition-colors">Privacy Framework</a></li>
              <li><a href="#security" className="hover:text-white flex items-center gap-1.5 transition-colors"><Shield className="w-3 h-3 text-emerald-500/70" /> Security Audits</a></li>
              <li><a href="#brand" className="hover:text-white transition-colors">Brand Assets Kit</a></li>
            </ul>
          </div>

          {/* Column 3: Diagnostic Nodes */}
          <div className="space-y-4 col-span-2 sm:col-span-1">
            <h4 className="text-xs font-bold uppercase tracking-wider text-neutral-400">Resources</h4>
            <ul className="space-y-2 text-xs text-neutral-500">
              <li><a href="#docs" className="hover:text-white transition-colors">Documentation</a></li>
              <li><a href="#devs" className="hover:text-white transition-colors">Developer SDKs</a></li>
              <li><a href="#status" className="flex items-center gap-1.5 hover:text-white transition-colors">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                System Status
              </a></li>
              <li><a href="#support" className="hover:text-white flex items-center gap-1.5 transition-colors"><HelpCircle className="w-3 h-3" /> Help Desk</a></li>
            </ul>
          </div>

        </div>
      </div>

      {/* SECTION 3: BOTTOM COPYRIGHT METADATA BAR */}
      <div className="max-w-7xl mx-auto px-6 md:px-16 py-6 flex flex-col sm:flex-row items-center justify-between text-[11px] text-neutral-600 gap-4">
        <div>
          &copy; {new Date().getFullYear()} ChainCore Diagnostics Inc. All global rights reserved.
        </div>
        <div className="flex items-center gap-4">
          <span className="cursor-pointer hover:text-neutral-400 transition-colors">Built securely on EVM Network Layer</span>
        </div>
      </div>

    </footer>
  );
}