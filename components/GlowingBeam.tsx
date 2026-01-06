'use client'

import { useEffect } from 'react'

// Extend Window interface for TypeScript
declare global {
  interface Window {
    UnicornStudio?: {
      isInitialized: boolean
    }
  }
  
  // UnicornStudio is a global variable created by the script
  var UnicornStudio: {
    init: () => void
  }
}

export default function GlowingBeam() {
  useEffect(() => {
    // Execute the exact code provided by user
    if (!(window as any).UnicornStudio) {
      ;(window as any).UnicornStudio = { isInitialized: false }
      const script = document.createElement('script')
      script.src = 'https://cdn.jsdelivr.net/gh/hiunicornstudio/unicornstudio.js@v2.0.0/dist/unicornStudio.umd.js'
      script.onload = function() {
        if (!(window as any).UnicornStudio.isInitialized) {
          // UnicornStudio is a global variable created by the script
          if (typeof (window as any).UnicornStudio !== 'undefined' && (window as any).UnicornStudio.init) {
            ;(window as any).UnicornStudio.init()
            ;(window as any).UnicornStudio.isInitialized = true
          } else if (typeof UnicornStudio !== 'undefined' && UnicornStudio.init) {
            UnicornStudio.init()
            ;(window as any).UnicornStudio.isInitialized = true
          }
        }
      }
      ;(document.head || document.body).appendChild(script)
    }
  }, [])

  return (
    <div 
      data-us-project="kGdQhC2p1zksrR8StUXC" 
      className="fixed inset-0 w-full h-full pointer-events-none z-0"
      style={{ width: '100%', height: '100%' }}
    />
  )
}

