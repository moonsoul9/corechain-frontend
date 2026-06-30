"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence, Variants } from "framer-motion";
import { ArrowUpRight, Rocket, Globe, Layers, Flag, ChevronRight, LucideIcon } from "lucide-react";

interface HeroProps {
  onLaunchClick: () => void;
}

interface TimelineStep {
  id: number;
  year: string;
  title: string;
  desc: string;
  icon: LucideIcon;
}

interface CarouselItem {
  id: number;
  logo: string;
  title: string;
  tag: string;
}

// Mock Data with strong typings
const timelineSteps: TimelineStep[] = [
  { id: 1, year: "2023", title: "Platform Launch", desc: "ChainCore Founded", icon: Rocket },
  { id: 2, year: "2024", title: "Global Expansion", desc: "100K+ Users Milestone", icon: Globe },
  { id: 3, year: "Q1 2025", title: "DeFi Integration", desc: "Multi-chain Support", icon: Layers },
  { id: 4, year: "Q2 2025", title: "Ecosystem Growth", desc: "Enterprise Solutions", icon: Flag },
];

const carouselItems: CarouselItem[] = [
  { id: 1, logo: "HTX", title: "ChainCore", tag: "Centralized" },
  { id: 2, logo: "BINANCE", title: "Binance Connect", tag: "Ecosystem" },
  { id: 3, logo: "OKX", title: "OKX Layer", tag: "Integration" },
];

// Framer Motion Variants for staggered timeline introduction
const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2, // Time delay between each card entry
    },
  },
};

const cardVariants: Variants = {
  hidden: { 
    opacity: 0, 
    x: 100, // Starts 100px off the right side of the screen
  },
  visible: { 
    opacity: 1, 
    x: 0, 
    transition: { 
      type: "spring", 
      stiffness: 70, 
      damping: 14 
    },
  },
};

export default function Hero({ onLaunchClick }: HeroProps) {
  const [activeStep, setActiveStep] = useState<number>(0);
  const [currentSlide, setCurrentSlide] = useState<number>(0);

  // Auto-play Carousel effect
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % carouselItems.length);
    }, 4000);
    return () => clearInterval(timer);
  }, []);

  const nextSlide = (): void => {
    setCurrentSlide((prev) => (prev + 1) % carouselItems.length);
  };

  return (
    <div className="relative min-h-screen w-full overflow-hidden bg-gradient-to-br from-[#022314] via-[#051c12] to-[#010c07] text-white flex items-center justify-center px-6 md:px-16 pt-20 pb-12 ">
      {/* Background Decorative Glows */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(16,185,129,0.08),transparent_45%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_right,rgba(5,150,105,0.05),transparent_50%)]" />

      <div className="max-w-7xl w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10">
        
        {/* LEFT COLUMN: Main Hero Heading & Copy */}
        <div className="lg:col-span-6 space-y-8">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-xs font-medium text-emerald-400 backdrop-blur-sm">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
            Trusted by 50,000+ users worldwide
          </div>

          <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight leading-[1.1]">
            Your Gateway to <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 via-teal-300 to-emerald-500">
              Decentralized <br /> Finance
            </span>
          </h1>

          <p className="text-gray-400 text-base md:text-lg max-w-lg leading-relaxed">
            Buy, swap, and manage digital assets with institutional-grade security and lightning-fast execution — all in one platform.
          </p>

          <div className="flex flex-wrap items-center gap-5 pt-2">
            <button 
              className="px-6 py-3 bg-emerald-500 hover:bg-emerald-400 text-neutral-950 font-semibold rounded-lg shadow-lg shadow-emerald-500/20 transition-all duration-200 text-sm active:scale-95"
              onClick={onLaunchClick}
            >
              Launch APP
            </button>
            
            <button className="inline-flex items-center gap-1.5 px-4 py-3 text-sm font-medium text-gray-300 hover:text-white transition-colors">
              Read Docs <ArrowUpRight className="w-4 h-4" />
            </button>
          </div>

          {/* Metrics Section */}
          <div className="pt-8 border-t border-emerald-500/10 grid grid-cols-3 gap-4">
            <div>
              <p className="text-xl sm:text-2xl font-bold font-mono text-white">$2.4B+</p>
              <p className="text-xs text-gray-500 mt-1">Total Volume</p>
            </div>
            <div>
              <p className="text-xl sm:text-2xl font-bold font-mono text-white">150+</p>
              <p className="text-xs text-gray-500 mt-1">Supported Assets</p>
            </div>
            <div>
              <p className="text-xl sm:text-2xl font-bold font-mono text-white">99.9%</p>
              <p className="text-xs text-gray-500 mt-1">Uptime</p>
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN: Stepper Timeline & Card Carousel */}
        <div className="lg:col-span-6 flex flex-col justify-between h-full space-y-10 lg:pl-12">
          
          {/* Animated Vertical Stepper */}
          <motion.div 
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="relative pl-8 space-y-6 before:absolute before:left-[15px] before:top-2 before:bottom-2 before:w-[2px] before:bg-emerald-950"
          >
            {timelineSteps.map((step, idx) => {
              const StepIcon = step.icon;
              return (
                <motion.div 
                  key={step.id} 
                  variants={cardVariants}
                  className="relative group cursor-pointer"
                  onMouseEnter={() => setActiveStep(idx)}
                >
                  {/* Stepper Node Indicator */}
                  <div className={`absolute -left-[31px] top-1.5 w-7 h-7 rounded-full flex items-center justify-center transition-all duration-300 border backdrop-blur-md z-10 ${
                    activeStep >= idx 
                      ? "bg-emerald-500 border-emerald-400 text-neutral-900 shadow-md shadow-emerald-500/30" 
                      : "bg-neutral-900/80 border-emerald-900 text-emerald-600"
                  }`}>
                    <StepIcon className="w-3.5 h-3.5" />
                  </div>

                  {/* Stepper Content Card */}
                  <div className={`p-4 rounded-xl transition-all duration-300 border ${
                    activeStep === idx 
                      ? "bg-emerald-950/20 border-emerald-500/30 backdrop-blur-sm translate-x-1" 
                      : "border-transparent opacity-60 hover:opacity-90"
                  }`}>
                    <span className="text-xs font-mono font-semibold text-emerald-400 tracking-wider">
                      {step.year}
                    </span>
                    <h3 className="text-sm font-semibold text-white mt-0.5">{step.title}</h3>
                    <p className="text-xs text-gray-400 mt-0.5">{step.desc}</p>
                  </div>
                </motion.div>
              );
            })}
          </motion.div>

          {/* Dynamic Interactive Carousel Card */}
          <div className="space-y-4">
            <div className="relative h-44 bg-neutral-950/80 border border-emerald-900/40 rounded-2xl p-6 flex flex-col justify-between overflow-hidden shadow-2xl backdrop-blur-md">
              
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentSlide}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.3 }}
                  className="flex flex-col justify-between h-full"
                >
                  <div className="flex items-center gap-2 text-xs text-emerald-400 tracking-widest font-mono font-medium">
                    <span className="inline-block w-2 h-2 rounded-full bg-emerald-500" />
                    {carouselItems[currentSlide].logo}
                  </div>

                  <div>
                    <h4 className="text-2xl font-semibold flex items-center gap-1.5 group cursor-pointer text-white">
                      {carouselItems[currentSlide].title}
                      <ArrowUpRight className="w-5 h-5 text-gray-500 group-hover:text-emerald-400 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                    </h4>
                    <span className="inline-block mt-2 px-2.5 py-1 text-[10px] uppercase font-mono tracking-wider font-semibold rounded bg-neutral-900 border border-neutral-800 text-gray-400">
                      {carouselItems[currentSlide].tag}
                    </span>
                  </div>
                </motion.div>
              </AnimatePresence>

              {/* Manual Trigger Button */}
              <button 
                onClick={nextSlide}
                className="absolute right-6 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-neutral-900 border border-neutral-800 flex items-center justify-center hover:bg-neutral-800 hover:border-emerald-500/40 transition-all text-gray-400 hover:text-white z-10"
                aria-label="Next slide"
              >
                <ChevronRight className="w-4 h-4" />
              </button>

              {/* Decorative Geometric Target Ring */}
              <div className="absolute -right-12 -bottom-12 w-44 h-44 border border-emerald-500/5 rounded-full pointer-events-none flex items-center justify-center">
                <div className="w-32 h-32 border border-emerald-500/5 rounded-full flex items-center justify-center">
                  <div className="w-20 h-20 border border-emerald-500/5 rounded-full" />
                </div>
              </div>
            </div>

            {/* Pagination Indicators */}
            <div className="flex items-center justify-center gap-1.5">
              {carouselItems.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentSlide(index)}
                  className={`h-1.5 transition-all duration-300 rounded-full ${
                    currentSlide === index ? "w-6 bg-emerald-400" : "w-1.5 bg-neutral-800"
                  }`}
                  aria-label={`Go to slide ${index + 1}`}
                />
              ))}
            </div>
          </div>

        </div>

      </div>
    </div>
  );
}