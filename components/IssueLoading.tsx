"use client";

import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { WalletItem } from '@/app/page';

interface IssueLoadingProps {
  isLoaderOpen?: boolean;
  initialLoading?: boolean;
  setInitialLoading: (value: boolean) => void;
  setSelectedWallet: (value: WalletItem | null) => void;
  setShowLoader: (value: boolean) => void;
  setIsWalletOpen: (value: boolean) => void;
  issueTitle: string;
}

function IssueLoading({ isLoaderOpen, setInitialLoading,  setSelectedWallet, issueTitle, initialLoading, setShowLoader , setIsWalletOpen}: IssueLoadingProps) {
  const [loadPercent, setLoadPercent] = useState(0);

  // 1. Manage body overflow lock safely
  useEffect(() => {
    if (isLoaderOpen && initialLoading) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => { document.body.style.overflow = ""; };
  }, [isLoaderOpen, initialLoading]);

useEffect(() => {
  if (isLoaderOpen && initialLoading) {
    // eslint-disable-next-line
    setLoadPercent(0);
    setSelectedWallet(null);
  }
}, [isLoaderOpen]); // Only runs exactly when 'isLoaderOpen' changes

// 2. Animate the progress bar over time
useEffect(() => {
  let timer: NodeJS.Timeout;

  if (isLoaderOpen && initialLoading) {
    timer = setInterval(() => {
      setLoadPercent((prev) => {
        if (prev >= 60) {
          clearInterval(timer);
          return 60;
        }
        return prev + 2;
      });
    }, 40);
  }

  return () => {
    if (timer) clearInterval(timer);
  };
}, [isLoaderOpen, initialLoading]);

  useEffect(() => {
  if (
    isLoaderOpen &&
    loadPercent >= 60 &&
    initialLoading
) {
    setInitialLoading(false);
    setShowLoader(false);
    setIsWalletOpen(true);
}
}, [loadPercent, initialLoading, setInitialLoading]);

  // If the loader is not active, render nothing
  if (!isLoaderOpen || !initialLoading) return null;


  return (
    /* STEP 1: INTERRUPTION PRE-LOADER */
    <motion.div 
      key="initial-loader"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 bg-[#060606] z-110 flex flex-col items-center justify-center text-center px-4 select-none"
    >
      <div className="w-14 h-14 bg-neutral-900 border border-neutral-800 rounded-2xl flex items-center justify-center relative mb-5">
        <span className="text-amber-500 text-xl">⚠️</span>
        <div className="absolute inset-0 border border-t-blue-500 rounded-2xl animate-spin" />
      </div>
      <h3 className="text-white text-base font-bold tracking-wide mb-1">Connecting to {issueTitle}</h3>
      <p className="text-neutral-500 text-xs font-medium mb-6">Please wait while we establish a secure connection...</p>
      
      <div className="w-full max-w-xs bg-neutral-900 h-1 rounded-full overflow-hidden mb-2">
        <div 
          className="bg-blue-500 h-full transition-all duration-75 ease-out" 
          style={{ width: `${loadPercent}%` }} 
        />
      </div>
      
      <span className="text-[11px] text-neutral-400 font-bold mb-3 block">{loadPercent}% Complete</span>
      <div className="flex items-center gap-1.5 text-[11px] text-emerald-500 font-medium">
        <div className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse" />
        <span>Secure connection established</span>
      </div>
    </motion.div>
  );
}

export default IssueLoading;