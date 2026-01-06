'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { usePathname } from 'next/navigation'

const navLinks = [
  { name: 'About', href: '#about' },
  { name: 'Resume', href: '#resume' },
  { name: 'Services', href: '#services' },
  { name: 'Portfolio', href: '#portfolio' },
  { name: 'Pricing', href: '#pricing' },
  { name: 'Contact', href: '#contact' },
]

export default function SidebarNav() {
  const [activeLink, setActiveLink] = useState('About')
  const [isOpen, setIsOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      const sections = navLinks.map(link => link.href.substring(1))
      const current = sections.find(section => {
        const element = document.getElementById(section)
        if (element) {
          const rect = element.getBoundingClientRect()
          return rect.top <= 100 && rect.bottom >= 100
        }
        return false
      })
      if (current) {
        setActiveLink(navLinks.find(link => link.href === `#${current}`)?.name || 'About')
      }
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <>
      {/* Mobile Menu Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="fixed top-4 left-4 z-50 md:hidden p-2 bg-black/80 border border-[#00ff88]/30 rounded-lg"
      >
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" className="text-[#00ff88]">
          <path d="M3 12H21M3 6H21M3 18H21" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
        </svg>
      </button>

      {/* Sidebar */}
      <motion.aside
        initial={{ x: -300 }}
        animate={{ x: 0 }}
        className="fixed left-0 top-0 h-full w-80 bg-black/95 backdrop-blur-xl border-r border-[#00ff88]/20 z-40 hidden md:block"
      >
        <div className="p-6 h-full flex flex-col">
          {/* Profile Card */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="mb-8"
          >
            <div className="mb-6">
              <img
                src="/pic/ai-mobile.png"
                alt="Codebolt"
                className="w-20 h-20 rounded-full border-2 border-[#00ff88]/50 object-cover mb-4"
              />
              <h6 className="text-2xl font-bold text-white mb-2">CODEBOLT</h6>
              <div className="text-sm text-[#00ff88] uppercase tracking-wider font-semibold">
                AI Developer
              </div>
            </div>
            <div className="space-y-2 text-sm text-white/70">
              <a href="mailto:hello@codebolt.com" className="block hover:text-[#00ff88] transition-colors">
                hello@codebolt.com
              </a>
              <div className="text-white/50">Based in San Francisco, CA</div>
            </div>
            {/* Social Links */}
            <div className="flex gap-4 mt-6">
              {[
                { icon: '🔗', href: '#' },
                { icon: '🐙', href: '#' },
                { icon: '🐦', href: '#' },
                { icon: '🌐', href: '#' },
              ].map((social, i) => (
                <motion.a
                  key={i}
                  href={social.href}
                  whileHover={{ scale: 1.2, y: -2 }}
                  className="w-10 h-10 rounded-full border border-[#00ff88]/30 flex items-center justify-center text-lg hover:bg-[#00ff88]/10 transition-colors"
                >
                  {social.icon}
                </motion.a>
              ))}
            </div>
          </motion.div>

          {/* Navigation */}
          <nav className="flex-1">
            <ul className="space-y-2">
              {navLinks.map((link, index) => (
                <li key={link.name}>
                  <motion.a
                    href={link.href}
                    onClick={() => setActiveLink(link.name)}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.3 + index * 0.1 }}
                    className={`block px-4 py-3 rounded-lg transition-all relative ${
                      activeLink === link.name
                        ? 'text-[#00ff88] bg-[#00ff88]/10 border-l-2 border-[#00ff88]'
                        : 'text-white/70 hover:text-white hover:bg-white/5'
                    }`}
                  >
                    {link.name}
                  </motion.a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Hire Me Button */}
          <motion.button
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8 }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="mt-8 w-full py-3 bg-[#00ff88] text-black font-bold rounded-lg hover:bg-[#00ff88]/90 transition-colors"
          >
            Hire Me
          </motion.button>
        </div>
      </motion.aside>

      {/* Mobile Sidebar */}
      <AnimatePresence>
        {isOpen && (
          <motion.aside
            initial={{ x: -300 }}
            animate={{ x: 0 }}
            exit={{ x: -300 }}
            className="fixed left-0 top-0 h-full w-80 bg-black/95 backdrop-blur-xl border-r border-[#00ff88]/20 z-40 md:hidden"
          >
            <div className="p-6 h-full flex flex-col">
              <button
                onClick={() => setIsOpen(false)}
                className="mb-4 self-end text-white/70 hover:text-white"
              >
                ✕
              </button>
              {/* Same content as desktop sidebar */}
              <div className="mb-8">
                <div className="mb-6">
                  <img
                    src="/pic/ai-mobile.png"
                    alt="Codebolt"
                    className="w-20 h-20 rounded-full border-2 border-[#00ff88]/50 object-cover mb-4"
                  />
                  <h6 className="text-2xl font-bold text-white mb-2">CODEBOLT</h6>
                  <div className="text-sm text-[#00ff88] uppercase tracking-wider font-semibold">
                    AI Developer
                  </div>
                </div>
                <div className="space-y-2 text-sm text-white/70">
                  <a href="mailto:hello@codebolt.com" className="block hover:text-[#00ff88] transition-colors">
                    hello@codebolt.com
                  </a>
                  <div className="text-white/50">Based in San Francisco, CA</div>
                </div>
                <div className="flex gap-4 mt-6">
                  {[
                    { icon: '🔗', href: '#' },
                    { icon: '🐙', href: '#' },
                    { icon: '🐦', href: '#' },
                    { icon: '🌐', href: '#' },
                  ].map((social, i) => (
                    <a
                      key={i}
                      href={social.href}
                      className="w-10 h-10 rounded-full border border-[#00ff88]/30 flex items-center justify-center text-lg hover:bg-[#00ff88]/10 transition-colors"
                    >
                      {social.icon}
                    </a>
                  ))}
                </div>
              </div>
              <nav className="flex-1">
                <ul className="space-y-2">
                  {navLinks.map((link) => (
                    <li key={link.name}>
                      <a
                        href={link.href}
                        onClick={() => {
                          setActiveLink(link.name)
                          setIsOpen(false)
                        }}
                        className={`block px-4 py-3 rounded-lg transition-all ${
                          activeLink === link.name
                            ? 'text-[#00ff88] bg-[#00ff88]/10 border-l-2 border-[#00ff88]'
                            : 'text-white/70 hover:text-white hover:bg-white/5'
                        }`}
                      >
                        {link.name}
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>
              <button className="mt-8 w-full py-3 bg-[#00ff88] text-black font-bold rounded-lg hover:bg-[#00ff88]/90 transition-colors">
                Hire Me
              </button>
            </div>
          </motion.aside>
        )}
      </AnimatePresence>
    </>
  )
}

