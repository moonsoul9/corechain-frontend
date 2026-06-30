"use client";

import React from "react";
import { motion, Variants } from "framer-motion";
import { Quote } from "lucide-react";
import Image from "next/image";

interface TestimonialCard {
  quote: string;
  name: string;
  role: string;
  imageUrl: string;
  yearsCollaborating: string;
  assetsInvested: string;
}

interface FooterMetric {
  value: string;
  label: string;
}

const testimonials: TestimonialCard[] = [
  {
    quote: "We've found a great partner in ChainCore. Their commitment to strong governance and exceptional customer support allows us to operate more efficiently.",
    name: "Didier Lavallée",
    role: "CEO AT TETRA TRUST",
    imageUrl: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80", // Replace with local project assets
    yearsCollaborating: "4+",
    assetsInvested: "$12.5M",
  },
  {
    quote: "ChainCore has been instrumental in helping us navigate the complex DeFi landscape. Their platform's reliability gives our investors the confidence they need.",
    name: "Marcus Chen",
    role: "MANAGING DIRECTOR, NEXUS CAPITAL",
    imageUrl: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80",
    yearsCollaborating: "3+",
    assetsInvested: "$8.2M",
  },
  {
    quote: "The level of professionalism and technical expertise at ChainCore is unmatched. Their support team is always responsive and knowledgeable.",
    name: "Elena Rodriguez",
    role: "HEAD OF DIGITAL ASSETS, VERTEX FUND",
    imageUrl: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150&auto=format&fit=crop&q=80",
    yearsCollaborating: "2+",
    assetsInvested: "$15.8M",
  },
];

const bottomMetrics: FooterMetric[] = [
  { value: "$371M+", label: "Total Assets Managed" },
  { value: "150+", label: "Institutional Partners" },
  { value: "5+", label: "Years of Operation" },
  { value: "99.9%", label: "Uptime Guarantee" },
];

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.15 },
  },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { type: "spring", stiffness: 60, damping: 12 },
  },
};

export default function TestimonialsSection() {
  return (
    <section className="w-full bg-[#020905] text-white py-24 px-6 md:px-16 flex flex-col items-center justify-center border-t border-emerald-950/20">
      <div className="max-w-7xl w-full space-y-16">
        
        {/* Section Heading Header */}
        <div className="text-center space-y-3">
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white">
            Trusted by Industry Leaders
          </h2>
          <p className="text-gray-400 text-sm md:text-base max-w-xl mx-auto leading-relaxed">
            See why top investors and institutions choose ChainCore for their DeFi solutions
          </p>
        </div>

        {/* Dynamic Card Grid Container */}
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          className="grid grid-cols-1 md:grid-cols-3 gap-6"
        >
          {testimonials.map((item, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              className="bg-[#050e09]/40 border border-neutral-900 rounded-2xl p-6 flex flex-col justify-between space-y-8 hover:border-emerald-500/20 transition-all duration-300 backdrop-blur-sm"
            >
              <div className="space-y-4">
                {/* Emerald Quotation Marks Icon */}
                <Quote className="w-8 h-8 text-emerald-500 transform scale-x-[-1] opacity-80" />
                <p className="text-gray-300 text-sm leading-relaxed font-normal">
                  {item.quote}
                </p>
              </div>

              {/* Author & Numeric Metrics Footer Stack */}
              <div className="space-y-6 pt-4 border-t border-neutral-900/60">
                <div className="flex items-center gap-3">
                  <div className="w-11 h-11 rounded-lg overflow-hidden border border-emerald-500/20 bg-neutral-950">
                    <img 
                      src={item.imageUrl} 
                      alt={item.name} 
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-white tracking-wide">{item.name}</h4>
                    <p className="text-[10px] text-gray-500 font-mono tracking-wider mt-0.5">{item.role}</p>
                  </div>
                </div>

                {/* Local Specific Stats inside the box */}
                <div className="grid grid-cols-2 gap-4 pt-1">
                  <div>
                    <p className="text-xs font-bold font-mono text-emerald-400">{item.yearsCollaborating}</p>
                    <p className="text-[10px] text-gray-600 mt-0.5">Years Collaborating</p>
                  </div>
                  <div>
                    <p className="text-xs font-bold font-mono text-emerald-400">{item.assetsInvested}</p>
                    <p className="text-[10px] text-gray-600 mt-0.5">Assets Invested</p>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* LOWER ROW: Large Grid Matrix Metrics Row */}
        <div className="pt-12 grid grid-cols-2 lg:grid-cols-4 gap-8 items-center justify-center border-t border-emerald-950/20">
          {bottomMetrics.map((metric, i) => (
            <div key={i} className="text-center space-y-1">
              <p className="text-3xl sm:text-4xl font-bold font-mono text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-teal-300 tracking-tight">
                {metric.value}
              </p>
              <p className="text-xs font-medium text-gray-500 tracking-wide">
                {metric.label}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}