'use client'

import { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [activeLink, setActiveLink] = useState('')
  const [openDropdown, setOpenDropdown] = useState<string | null>(null)
  const dropdownRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setOpenDropdown(null)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  const navLinks = [
    {
      name: 'Services',
      href: '#services',
      dropdown: [
        { title: 'Web Development', desc: 'Modern, responsive websites' },
        { title: 'Cybersecurity', desc: 'Protect your digital assets' },
        { title: 'App Development', desc: 'iOS & Android apps' },
        { title: 'Cloud Solutions', desc: 'Scalable infrastructure' },
      ],
    },
    {
      name: 'Process',
      href: '#process',
      dropdown: [
        { title: 'Discovery', desc: 'Understanding your needs' },
        { title: 'Design', desc: 'Creating the blueprint' },
        { title: 'Development', desc: 'Building with precision' },
        { title: 'Deployment', desc: 'Launch & maintain' },
      ],
    },
    {
      name: 'About',
      href: '#about',
      dropdown: [
        { title: 'Our Story', desc: 'How we started' },
        { title: 'Team', desc: 'Meet the experts' },
        { title: 'Careers', desc: 'Join us' },
        { title: 'Blog', desc: 'Latest insights' },
      ],
    },
    {
      name: 'Resources',
      href: '#resources',
      dropdown: [
        { title: 'Documentation', desc: 'Technical guides' },
        { title: 'Case Studies', desc: 'Success stories' },
        { title: 'Support', desc: 'Get help' },
        { title: 'Contact', desc: 'Reach out' },
      ],
    },
  ]

  return (
    <motion.nav
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? 'bg-[#1a1a1a]/95 backdrop-blur-md border-b border-gray-800/50' : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <motion.a
            href="#hero"
            whileHover={{ scale: 1.02 }}
            className="flex items-center gap-2 group cursor-pointer"
          >
            <motion.div
              className="relative"
              whileHover={{ rotate: [0, -10, 10, -10, 0] }}
              transition={{ duration: 0.5 }}
            >
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="text-orange-500"
              >
                <path
                  d="M13 2L3 14H12L11 22L21 10H12L13 2Z"
                  fill="currentColor"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </motion.div>
            <span className="text-xl font-semibold text-white group-hover:text-orange-500 transition-colors">
              CODEBOLT
            </span>
          </motion.a>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-0.5" ref={dropdownRef}>
            {navLinks.map((link) => (
              <div
                key={link.name}
                className="relative"
                onMouseEnter={() => {
                  setActiveLink(link.name)
                  if (link.dropdown) {
                    setOpenDropdown(link.name)
                  }
                }}
                onMouseLeave={() => {
                  setActiveLink('')
                  setOpenDropdown(null)
                }}
              >
                <motion.a
                  href={link.href}
                  className="relative px-4 py-2 text-sm font-medium text-gray-300 hover:text-white transition-colors duration-150 flex items-center gap-1.5 cursor-pointer group"
                >
                  {link.name}
                  {link.dropdown && (
                    <motion.svg
                      animate={{ rotate: openDropdown === link.name ? 180 : 0 }}
                      transition={{ duration: 0.2, ease: 'easeInOut' }}
                      width="12"
                      height="12"
                      viewBox="0 0 12 12"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                      className="text-gray-500 group-hover:text-gray-300 transition-colors duration-150"
                    >
                      <path
                        d="M3 4.5L6 7.5L9 4.5"
                        stroke="currentColor"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </motion.svg>
                  )}
                  {activeLink === link.name && (
                    <motion.div
                      layoutId={`activeNavLink-${link.name}`}
                      className="absolute bottom-0 left-0 right-0 h-0.5 bg-orange-500"
                      initial={false}
                      transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                    />
                  )}
                </motion.a>

                {/* Dropdown Menu - Brew Style (Clean & Minimal) */}
                {link.dropdown && (
                  <AnimatePresence>
                    {openDropdown === link.name && (
                      <motion.div
                        initial={{ opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 6 }}
                        transition={{ 
                          duration: 0.15, 
                          ease: [0.4, 0, 0.2, 1]
                        }}
                        onMouseEnter={() => setOpenDropdown(link.name)}
                        onMouseLeave={() => setOpenDropdown(null)}
                        className="absolute top-full left-0 mt-1 w-56 bg-[#1a1a1a] border border-gray-800/30 rounded-lg shadow-lg overflow-hidden z-50"
                        style={{
                          boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.3), 0 4px 6px -2px rgba(0, 0, 0, 0.2)',
                        }}
                      >
                        <div className="py-1">
                          {link.dropdown.map((item, index) => (
                            <motion.a
                              key={item.title}
                              href={link.href}
                              initial={{ opacity: 0 }}
                              animate={{ opacity: 1 }}
                              transition={{ delay: index * 0.02, duration: 0.1 }}
                              whileHover={{ 
                                backgroundColor: 'rgba(255, 255, 255, 0.05)',
                              }}
                              className="block px-4 py-2.5 text-sm text-gray-300 hover:text-white transition-colors duration-150 group"
                            >
                              <div className="font-medium group-hover:text-orange-500 transition-colors duration-150">
                                {item.title}
                              </div>
                              <div className="text-xs text-gray-500 mt-0.5 group-hover:text-gray-400 transition-colors">
                                {item.desc}
                              </div>
                            </motion.a>
                          ))}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                )}
              </div>
            ))}
          </div>

          {/* Right Side Buttons */}
          <div className="hidden md:flex items-center gap-3">
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="px-4 py-2 text-sm font-medium text-gray-300 hover:text-white transition-colors duration-200"
            >
              Sign In
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.02, boxShadow: '0 0 20px rgba(249, 115, 22, 0.4)' }}
              whileTap={{ scale: 0.98 }}
              className="px-5 py-2 text-sm font-medium text-white bg-orange-500 hover:bg-orange-600 rounded-lg transition-all duration-200"
            >
              Get Started
            </motion.button>
            <motion.button
              whileHover={{ rotate: 15, scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              className="p-2 text-gray-400 hover:text-white transition-colors duration-200"
              aria-label="Toggle dark mode"
            >
              <svg
                width="20"
                height="20"
                viewBox="0 0 20 20"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M17.5 10C17.5 14.1421 14.1421 17.5 10 17.5C5.85786 17.5 2.5 14.1421 2.5 10C2.5 5.85786 5.85786 2.5 10 2.5C14.1421 2.5 17.5 5.85786 17.5 10Z"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M10 2.5V5M10 15V17.5M17.5 10H15M5 10H2.5M15.3033 4.6967L13.4853 6.51472M6.51472 13.4853L4.6967 15.3033M15.3033 15.3033L13.4853 13.4853M6.51472 6.51472L4.6967 4.6967"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </motion.button>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2 text-gray-300 hover:text-white transition-colors"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label="Toggle menu"
          >
            <motion.div
              animate={isMenuOpen ? 'open' : 'closed'}
              className="w-6 h-6 flex flex-col justify-center gap-1.5"
            >
              <motion.span
                variants={{
                  closed: { rotate: 0, y: 0 },
                  open: { rotate: 45, y: 6 },
                }}
                className="block h-0.5 bg-white transition-all"
              />
              <motion.span
                variants={{
                  closed: { opacity: 1 },
                  open: { opacity: 0 },
                }}
                className="block h-0.5 bg-white transition-all"
              />
              <motion.span
                variants={{
                  closed: { rotate: 0, y: 0 },
                  open: { rotate: -45, y: -6 },
                }}
                className="block h-0.5 bg-white transition-all"
              />
            </motion.div>
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="md:hidden bg-[#1a1a1a] border-t border-gray-800"
          >
            <div className="px-6 py-4 flex flex-col gap-2">
              {navLinks.map((link, linkIndex) => (
                <div key={link.name}>
                  <motion.a
                    href={link.href}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    transition={{ delay: linkIndex * 0.1 }}
                    onClick={() => {
                      if (!link.dropdown) setIsMenuOpen(false)
                      else setOpenDropdown(openDropdown === link.name ? null : link.name)
                    }}
                    className="px-4 py-3 text-base font-medium text-gray-300 hover:text-white hover:bg-gray-800/50 rounded-lg transition-all flex items-center justify-between"
                  >
                    <span>{link.name}</span>
                    {link.dropdown && (
                      <motion.svg
                        animate={{ rotate: openDropdown === link.name ? 180 : 0 }}
                        width="16"
                        height="16"
                        viewBox="0 0 16 16"
                        fill="none"
                      >
                        <path
                          d="M4 6L8 10L12 6"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </motion.svg>
                    )}
                  </motion.a>
                  {link.dropdown && (
                    <AnimatePresence>
                      {openDropdown === link.name && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.2 }}
                          className="overflow-hidden"
                        >
                          <div className="pl-4 pr-2 py-2 space-y-1">
                            {link.dropdown.map((item, itemIndex) => (
                              <motion.a
                                key={item.title}
                                href={link.href}
                                initial={{ opacity: 0, x: -10 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: itemIndex * 0.05 }}
                                onClick={() => setIsMenuOpen(false)}
                                className="block px-3 py-2 text-sm text-gray-400 hover:text-white hover:bg-gray-800/50 rounded-lg transition-all"
                              >
                                <div className="font-medium">{item.title}</div>
                                <div className="text-xs text-gray-500 mt-0.5">{item.desc}</div>
                              </motion.a>
                            ))}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  )}
                </div>
              ))}
              <div className="flex flex-col gap-2 mt-4 pt-4 border-t border-gray-800">
                <motion.button
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="px-4 py-3 text-base font-medium text-gray-300 hover:text-white hover:bg-gray-800/50 rounded-lg transition-all text-left"
                >
                  Sign In
                </motion.button>
                <motion.button
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  whileTap={{ scale: 0.98 }}
                  className="px-4 py-3 text-base font-medium text-white bg-orange-500 hover:bg-orange-600 rounded-lg transition-all"
                >
                  Get Started
                </motion.button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  )
}

