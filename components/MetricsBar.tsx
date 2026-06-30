"use client";

import React, { useEffect, useRef } from "react";
import { motion, useMotionValue, useTransform, animate, useInView } from "framer-motion";

interface StatItemProps {
  value: number; // The target numeric value to count up to
  suffix: string; // e.g., "M" or "B+"
  label: string;
}

// Reusable Counter Sub-Component
function Counter({ value, suffix, label }: StatItemProps) {
  const count = useMotionValue(0);
  const rounded = useTransform(count, (latest) => {
    // Keeps two decimal places during counting to mimic real financial dashboards
    return latest.toFixed(2);
  });
  
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  useEffect(() => {
    if (isInView) {
      const controls = animate(count, value, {
        duration: 2, // Duration of the count-up animation in seconds
        ease: "easeOut",
      });
      return controls.stop;
    }
  }, [isInView, value, count]);

  return (
    <div ref={ref} className="text-center flex flex-col items-center justify-center">
      <h2 className="text-4xl sm:text-5xl font-bold tracking-tight text-emerald-400 font-mono">
        $<motion.span>{rounded}</motion.span>
        {suffix}
      </h2>
      <p className="text-gray-500 text-xs sm:text-sm font-medium mt-2 tracking-wide">
        {label}
      </p>
    </div>
  );
}

export default function MetricsBar() {
  return (
    <div className="w-full bg-[#030906] border-y border-emerald-950/20 py-16 px-6 md:px-16 flex items-center justify-center">
      <div className="max-w-4xl w-full grid grid-cols-1 sm:grid-cols-2 gap-12 sm:gap-6 justify-center items-center">
        
        {/* Total Market Size Counter */}
        <Counter 
          value={371.65} 
          suffix="M" 
          label="Total Market Size" 
        />

        {/* Total Borrowed Counter */}
        <Counter 
          value={128.37} 
          suffix="M" 
          label="Total Borrowed" 
        />

      </div>
    </div>
  );
}