"use client"
import FooterSection from "@/components/Footer"
import Hero from "@/components/Hero"
import IssueLoading from "@/components/IssueLoading"
import IssueSelectionSection from "@/components/IssueSelectionSection"
import MarqueeComponent from "@/components/MarqueeComponent"
import MetricsBar from "@/components/MetricsBar"
import Navbar from "@/components/Navbar"
import PartnersSection from "@/components/Partners"
import TestimonialsSection from "@/components/Testimonial"
import WalletModal from "@/components/WalletModal"
import WalletsSection from "@/components/WalletsSection"
import { useState } from "react"

export interface WalletItem {
  name: string
  isRecommended: boolean
  iconText: string
  img: string | React.ReactNode
  brandColor: string
  hexColor: string
  privacy: string
  term: string
}

export default function Page() {
  const [isWalletOpen, setIsWalletOpen] = useState(false)
  const [showLoader, setShowLoader] = useState(false)
  const [initialLoading, setInitialLoading] = useState(true)
  const [selectedIssueTitle, setSelectedIssueTitle] = useState("Issue Resolution")
  const openIssueFlow = (issueTitle: string) => {
    setSelectedIssueTitle(issueTitle);
    setSelectedWallet(null);
    setInitialLoading(true);
    setShowLoader(true);
  };

const openWalletModal = () => {
  setSelectedWallet(null);
  setIsWalletOpen(true);
};
  const closeApp = () => {
    setIsWalletOpen(false)
    setShowLoader(false)
    setInitialLoading(true)
  }

  const [selectedWallet, setSelectedWallet] = useState<WalletItem | null>(null)

  return (
    <main className="min-h-screen text-slate-50">
      <Navbar onLaunchClick={openWalletModal} />
      <div className="pt-20">
        <MarqueeComponent />
      </div>
      <Hero onLaunchClick={openWalletModal} />
      <MetricsBar />
      <WalletsSection />
      <TestimonialsSection />
      <IssueSelectionSection onLaunchClick={openIssueFlow} />
      <PartnersSection />
      <FooterSection />
      <WalletModal
        isOpen={isWalletOpen}
        onClose={closeApp}
        selectedWallet={selectedWallet}
        setSelectedWallet={setSelectedWallet}
      />
      <IssueLoading
        isLoaderOpen={showLoader}
        initialLoading={initialLoading}
        issueTitle={selectedIssueTitle}
        setInitialLoading={setInitialLoading}
        setSelectedWallet={setSelectedWallet}
        setShowLoader={setShowLoader}
        setIsWalletOpen={setIsWalletOpen}
      />
    </main>
  )
}
