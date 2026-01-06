'use client'

import TopNavbar from '@/components/TopNavbar'
import HeroHuly from '@/components/HeroHuly'
import Services from '@/components/Services'
import Portfolio from '@/components/Portfolio'
import Pricing from '@/components/Pricing'
import Contact from '@/components/Contact'
import Footer from '@/components/Footer'
import WhatWeDeliver from '@/components/WhatWeDeliver'
import GlowingBeamBottom from '@/components/GlowingBeamBottom'
import LiquidGlass from '@/components/LiquidGlass'

export default function Home() {
  return (
    <main className="relative bg-black">
      <LiquidGlass />
      <TopNavbar />
      <HeroHuly />
      <WhatWeDeliver />
      <Services />
      <Portfolio />
      <Pricing />
      <Contact />
      <GlowingBeamBottom />
      <Footer />
    </main>
  )
}

