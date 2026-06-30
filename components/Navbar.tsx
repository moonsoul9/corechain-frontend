"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, Plus, Sparkles, Hexagon, Share2, MessageSquare } from "lucide-react";

interface NavbarProps {
  onLaunchClick: () => void;
}

// Custom inline Twitter/X SVG Icon
const TwitterIcon = ({ className }: { className?: string }) => (
  <svg 
    viewBox="0 0 24 24" 
    aria-hidden="true" 
    className={className} 
    fill="currentColor"
  >
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
  </svg>
);

// Custom inline Discord SVG Icon
const DiscordIcon = ({ className }: { className?: string }) => (
  <svg 
    viewBox="0 0 127.14 96.36" 
    aria-hidden="true" 
    className={className} 
    fill="currentColor"
  >
    <path d="M107.7,8.07A105.15,105.15,0,0,0,77.26,0a77.19,77.19,0,0,0-3.3,6.83A96.67,96.67,0,0,0,53.22,6.83,77.19,77.19,0,0,0,49.88,0,105.15,105.15,0,0,0,19.44,8.07C3.66,31.58-1.86,54.65,1,77.53A105.73,105.73,0,0,0,32,96.36a74.37,74.37,0,0,0,6.71-10.93,68.6,68.6,0,0,1-10.64-5.12c.91-.67,1.81-1.37,2.67-2.1a75.22,75.22,0,0,0,72.76,0c.86.73,1.76,1.43,2.67,2.1a68.86,68.86,0,0,1-10.64,5.12,74.74,74.74,0,0,0,6.71,10.93,105.54,105.54,0,0,0,31.62-18.83C129.53,50.54,123.38,27.75,107.7,8.07ZM42.45,65.69C36.18,65.69,31,60,31,53S36.18,40.36,42.45,40.36,53.83,46,53.83,53,48.72,65.69,42.45,65.69Zm42.24,0C78.41,65.69,73.24,60,73.24,53S78.41,40.36,84.69,40.36,96.07,46,96.07,53,91,65.69,84.69,65.69Z"/>
  </svg>
);

interface NavLink {
  label: string;
  href: string;
  icon?: React.ComponentType<{ className?: string }>;
  dropdownItems?: { label: string; href: string; icon: React.ComponentType<{ className?: string }> }[];
}

const navLinks: NavLink[] = [
  { label: "Aggregator", href: "#aggregator", icon: Sparkles },
  { label: "Ecosystem", href: "#ecosystem" },
  { label: "Developers", href: "#developers" },
  {
    label: "Socials",
    href: "#",
    dropdownItems: [
      { label: "Twitter / X", href: "#twitter", icon: TwitterIcon },
      { label: "Discord", href: "#discord", icon: DiscordIcon },
      { label: "Community", href: "#community", icon: Share2 },
    ],
  },
];

export default function Navbar({ onLaunchClick }: NavbarProps) {
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-[#030d08]/80 backdrop-blur-md border-b border-emerald-950/40 px-6 md:px-16 h-20 flex items-center justify-between">
      {/* Brand Logo */}
      <div className="flex items-center gap-3 group cursor-pointer">
        <div className="w-9 h-9 rounded-lg bg-neutral-900/90 border border-emerald-950 flex items-center justify-center text-emerald-400 group-hover:border-emerald-500/30 transition-colors">
          <Hexagon className="w-5 h-5 fill-emerald-500/10" />
        </div>
        <span className="text-white font-bold tracking-tight text-lg">
          ChainCore
        </span>
      </div>

      {/* Navigation Middle Links */}
      <div className="hidden md:flex items-center gap-8">
        {navLinks.map((link) => {
          const Icon = link.icon;
          
          if (link.dropdownItems) {
            return (
              <div 
                key={link.label}
                className="relative"
                onMouseEnter={() => setIsDropdownOpen(true)}
                onMouseLeave={() => setIsDropdownOpen(false)}
              >
                <button className="flex items-center gap-1 text-sm font-medium text-gray-400 hover:text-white transition-colors py-2">
                  {link.label}
                  <ChevronDown className={`w-4 h-4 transition-transform duration-200 ${isDropdownOpen ? "rotate-180 text-emerald-400" : ""}`} />
                </button>

                {/* Dropdown Menu */}
                <AnimatePresence>
                  {isDropdownOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 10 }}
                      transition={{ duration: 0.15 }}
                      className="absolute left-0 mt-1 w-48 rounded-xl bg-neutral-950 border border-emerald-950 p-2 shadow-xl backdrop-blur-xl"
                    >
                      {link.dropdownItems.map((item) => {
                        const ItemIcon = item.icon;
                        return (
                          <a
                            key={item.label}
                            href={item.href}
                            className="flex items-center gap-2.5 px-3 py-2 rounded-lg text-xs font-medium text-gray-400 hover:text-white hover:bg-emerald-950/20 transition-colors"
                          >
                            <ItemIcon className="w-4 h-4 text-emerald-500/60 flex-shrink-0" />
                            {item.label}
                          </a>
                        );
                      })}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          }

          return (
            <a
              key={link.label}
              href={link.href}
              className="flex items-center gap-1.5 text-sm font-medium text-gray-400 hover:text-white transition-colors"
            >
              {Icon && <Icon className="w-4 h-4 text-emerald-400" />}
              {link.label}
            </a>
          );
        })}
      </div>

      {/* Right Actions: Launch App */}
      <div>
        <button 
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#030d08] border border-neutral-800 text-xs font-semibold text-white hover:border-emerald-500/40 hover:bg-neutral-900 transition-all active:scale-98"
          onClick={onLaunchClick}
        >
          <Plus className="w-3.5 h-3.5 text-emerald-400" />
          Launch APP
        </button>
      </div>
    </nav>
  );
}