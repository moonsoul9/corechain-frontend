"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import * as Icons from "lucide-react";


interface IssueSelectionSectionProps {
  onLaunchClick: (issueTitle: string) => void
}

interface IssueCard {
  id: string;
  title: string;
  description: string;
  iconName: keyof typeof Icons;
  colorTheme: "emerald" | "purple" | "blue" | "amber" | "rose" | "indigo" | "cyan" | "pink";
  isNew?: boolean;
}

const issueCategories: IssueCard[] = [
  { id: "migration", title: "MIGRATION", description: "Click here for migration or to resolve any migration related issues.", iconName: "RefreshCw", colorTheme: "cyan" },
  { id: "rectification", title: "RECTIFICATION", description: "Click here to rectify all strange wallet issues.", iconName: "Sliders", colorTheme: "purple" },
  { id: "claim", title: "CLAIM", description: "Click here to claim tokens or resolve any token claiming related issues.", iconName: "Gift", colorTheme: "emerald" },
  { id: "swap", title: "SWAP", description: "Click here to swap tokens or resolve issues related to token swap.", iconName: "Repeat", colorTheme: "blue" },
  { id: "buy-crypto", title: "BUY CRYPTO", description: "Click here to buy crypto coins instantly. Fast and secure transactions.", iconName: "ShoppingCart", colorTheme: "amber", isNew: true },
  { id: "slippage", title: "SLIPPAGE", description: "Click here for slippage or transaction fee related issues.", iconName: "TrendingUp", colorTheme: "rose" },
  { id: "validation", title: "VALIDATION", description: "Validate your wallet nodes to clear pending or stuck smart contracts.", iconName: "CheckCircle2", colorTheme: "emerald" },
  { id: "recovery", title: "WALLET RECOVERY", description: "Recover lost seed phrases, private keys, or multi-sig access structures.", iconName: "KeyRound", colorTheme: "indigo" },
  { id: "staking", title: "STAKING APY", description: "Resolve errors regarding pool allocation, missing rewards, or unbonding times.", iconName: "Layers", colorTheme: "purple" },
  { id: "bridge", title: "CROSS-CHAIN BRIDGE", description: "Fix transactions stuck between EVM chains and non-EVM layer networks.", iconName: "Shuffle", colorTheme: "blue" },
  { id: "gas", title: "GAS OPTIMIZATION", description: "Optimize extreme gas fees or adjust custom priority fees dynamically.", iconName: "Zap", colorTheme: "amber" },
  { id: "hardware", title: "HARDWARE WALLET", description: "Sync errors with Ledger, Trezor, or firmware connection deadlocks.", iconName: "Cpu", colorTheme: "rose" },
  { id: "liquidity", title: "LIQUIDITY POOLS", description: "Address impermanent loss tracking issues or pool extraction faults.", iconName: "Waves", colorTheme: "cyan" },
  { id: "snapshot", title: "GOVERNANCE SNAPSHOT", description: "Fix voting power validation bugs or proposal submission blocks.", iconName: "Vote", colorTheme: "indigo" },
  { id: "nft-mint", title: "NFT MINTING", description: "Resolve failing mint transactions, metadata errors, or hidden traits.", iconName: "Image", colorTheme: "pink" },
  { id: "rpc", title: "RPC ENDPOINT RESYNC", description: "Update dead network endpoints to fast private custom RPC servers.", iconName: "Radio", colorTheme: "emerald" },
  { id: "revocation", title: "TOKEN APPROVALS", description: "Revoke dangerous, open-ended token approvals from third-party dApps.", iconName: "ShieldAlert", colorTheme: "rose" },
{ id: "airdrop", title: "AIRDROP ELIGIBILITY", description: "Check whitelist statuses and bypass broken claiming logic errors.", iconName: "DownloadCloud", colorTheme: "blue", isNew: true },
  { id: "ledger-connect", title: "BLUETOOTH PAIRING", description: "Clear pairing caches for mobile wallets and physical hard storages.", iconName: "Bluetooth", colorTheme: "indigo" },
  { id: "consensus", title: "NODE CONSENSUS", description: "Sync local validator configurations up to active mainnet block heights.", iconName: "GitFork", colorTheme: "purple" },
  { id: "unfreeze", title: "ASSET UNFREEZE", description: "Submit standard recovery requests for assets held inside locked pools.", iconName: "Unlock", colorTheme: "cyan" },
  { id: "mempool", title: "MEMPOOL CLEARING", description: "Drop and replace stuck transaction nonces with higher priority incentives.", iconName: "Trash2", colorTheme: "amber" },
  { id: "dapp", title: "DAPP CONNECTIVITY", description: "Force handshakes between dynamic web3 browser injects and dead platforms.", iconName: "Link2", colorTheme: "emerald" },
  { id: "subgraph", title: "SUBGRAPH DELAYS", description: "Fix outdated portfolio balance data caused by backend index lag.", iconName: "Database", colorTheme: "pink" },
  { id: "whitelist", title: "PRESALE ACCESS", description: "Rectify wallet address parsing failures on active early launchpads.", iconName: "UserCheck", colorTheme: "indigo" },
  { id: "multisig", title: "MULTI-SIG THRESHOLD", description: "Collect and pass missing cryptographic signatures for safe execution.", iconName: "Users", colorTheme: "purple" },
  { id: "oracle", title: "ORACLE MISMATCH", description: "Clear transaction errors triggered by wide execution price deviations.", iconName: "Eye", colorTheme: "amber" },
  { id: "yield", title: "HARVEST FAULTS", description: "Force manual auto-compounding execution loops when smart triggers fail.", iconName: "Sprout", colorTheme: "emerald" },
  { id: "tax", title: "CSV EXPORT ERROR", description: "Repair incomplete on-chain cryptographic transaction exports for accounting.", iconName: "FileSpreadsheet", colorTheme: "blue" },
  { id: "security", title: "ENCRYPTION UPGRADE", description: "Migrate legacy cryptographic formats over to modern, secure wallet frameworks.", iconName: "ShieldCheck", colorTheme: "cyan" }
];

// Dynamic design tokens mapped directly to your requested design aesthetics
const themeMap = {
  emerald: { bg: "bg-emerald-500/10", border: "hover:border-emerald-500/50", icon: "text-emerald-400", badge: "bg-emerald-500/20 text-emerald-300 border-emerald-500/30" },
  purple: { bg: "bg-purple-500/10", border: "hover:border-purple-500/50", icon: "text-purple-400", badge: "bg-purple-500/20 text-purple-300 border-purple-500/30" },
  blue: { bg: "bg-blue-500/10", border: "hover:border-blue-500/50", icon: "text-blue-400", badge: "bg-blue-500/20 text-blue-300 border-blue-500/30" },
  amber: { bg: "bg-amber-500/10", border: "hover:border-amber-500/50 text-amber-500/40", icon: "text-amber-400", badge: "bg-amber-500/20 text-amber-300 border-amber-500/30" },
  rose: { bg: "bg-rose-500/10", border: "hover:border-rose-500/50", icon: "text-rose-400", badge: "bg-rose-500/20 text-rose-300 border-rose-500/30" },
  indigo: { bg: "bg-indigo-500/10", border: "hover:border-indigo-500/50", icon: "text-indigo-400", badge: "bg-indigo-500/20 text-indigo-300 border-indigo-500/30" },
  cyan: { bg: "bg-cyan-500/10", border: "hover:border-cyan-500/50", icon: "text-cyan-400", badge: "bg-cyan-500/20 text-cyan-300 border-cyan-500/30" },
  pink: { bg: "bg-pink-500/10", border: "hover:border-pink-500/50", icon: "text-pink-400", badge: "bg-pink-500/20 text-pink-300 border-pink-500/30" },
};

export default function IssueSelectionSection({ onLaunchClick }: IssueSelectionSectionProps) {
  const [hoveredCard, setHoveredCard] = useState<string | null>(null);

  return (
    <section className="w-full bg-black text-white py-24 px-6 md:px-16 relative overflow-hidden">
      
      {/* Decorative Cyber Grid Overlay Lines */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(16,185,129,0.04)_0,transparent_65%)] pointer-events-none" />
      <div className="absolute top-0 left-1/4 w-px h-full bg-gradient-to-b from-transparent via-emerald-500/5 to-transparent pointer-events-none" />
      <div className="absolute top-0 left-3/4 w-px h-full bg-gradient-to-b from-transparent via-emerald-500/5 to-transparent pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10 text-center space-y-4 mb-16">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-xs font-semibold uppercase tracking-wider text-emerald-400">
          Select Your Issue
        </div>
        
        <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-white">
          Get Started Below
        </h2>
        
        <p className="text-gray-400 text-sm md:text-base max-w-xl mx-auto leading-relaxed">
          Choose your wallet issue category to begin the resolution process. Our automated decentralized diagnostic node experts are ready to assist.
        </p>
      </div>

      {/* Dynamic 30-Card Resolution Grid */}
      <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {issueCategories.map((issue) => {
          const theme = themeMap[issue.colorTheme];
          const IconComponent = Icons[issue.iconName] as React.ComponentType<{ className?: string }>;
          
          return (
            <motion.div
              key={issue.id}
              className={`relative bg-neutral-900/40 backdrop-blur-sm border border-neutral-800/80 rounded-xl p-6 flex flex-col justify-between gap-5 transition-all duration-300 cursor-pointer group shadow-xl hover:bg-neutral-900/90 ${theme.border}`}
              whileHover={{ y: -4 }}
              onMouseEnter={() => setHoveredCard(issue.id)}
              onMouseLeave={() => setHoveredCard(null)}
              onClick={() => onLaunchClick(issue.title)}
            >
              {/* Highlight Glow Effect on Active Hover */}
              {hoveredCard === issue.id && (
                <div className="absolute inset-0 rounded-xl bg-gradient-to-br from-white/[0.01] to-transparent opacity-100 pointer-events-none transition-opacity duration-300" />
              )}

              <div className="space-y-4">
                {/* Header Row: Icon + Optional Status Badge */}
                <div className="flex items-center justify-between">
                  <div className={`p-3 rounded-xl ${theme.bg} ${theme.icon} transition-transform duration-300 group-hover:scale-110`}>
                    {IconComponent ? <IconComponent className="w-5 h-5" /> : <Icons.HelpCircle className="w-5 h-5" />}
                  </div>
                  
                  {issue.isNew && (
                    <span className="text-[10px] tracking-wider font-bold px-2 py-0.5 rounded border bg-amber-500/10 text-amber-400 border-amber-500/20">
                      NEW
                    </span>
                  )}
                </div>

                {/* Content Area */}
                <div className="space-y-1.5">
                  <h3 className="text-sm font-bold tracking-wider text-white uppercase group-hover:text-emerald-400 transition-colors duration-200">
                    {issue.title}
                  </h3>
                  <p className="text-xs text-gray-400 leading-relaxed group-hover:text-gray-300 transition-colors duration-200">
                    {issue.description}
                  </p>
                </div>
              </div>

              {/* Bottom Interactive Prompt */}
              <div className="pt-2 flex items-center gap-1 text-[11px] font-semibold text-neutral-500 group-hover:text-white transition-colors duration-200">
                <span>Initialize Assistant</span>
                <Icons.ChevronRight className="w-3 h-3 transform transition-transform duration-200 group-hover:translate-x-1" />
              </div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}