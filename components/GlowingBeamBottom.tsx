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

export default function GlowingBeamBottom() {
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

  useEffect(() => {
    // Hide Unicorn Studio attribution after it loads
    const hideAttribution = () => {
      const attribution = document.querySelector('a[href*="unicorn.studio"]') || 
                         document.querySelector('div:has(> a[href*="unicorn.studio"])') ||
                         Array.from(document.querySelectorAll('*')).find(el => 
                           el.textContent?.includes('unicorn.studio') || 
                           el.textContent?.includes('Made with unicorn')
                         )
      if (attribution) {
        ;(attribution as HTMLElement).style.display = 'none'
        ;(attribution as HTMLElement).style.visibility = 'hidden'
        ;(attribution as HTMLElement).style.opacity = '0'
        ;(attribution as HTMLElement).style.pointerEvents = 'none'
      }
    }

    // Check periodically for attribution
    const interval = setInterval(hideAttribution, 500)
    
    // Also check after a delay
    setTimeout(hideAttribution, 2000)

    return () => clearInterval(interval)
  }, [])

  return (
    <div 
      data-us-project="ngBdPS5pXOqLKOFqcppk" 
      className="relative w-full pointer-events-none z-0"
      style={{ width: '100%', height: '1117px', minHeight: '1117px' }}
    />
  )
}

