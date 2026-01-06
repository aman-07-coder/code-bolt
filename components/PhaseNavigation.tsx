'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'

const phases = [
  { id: 'hero', label: 'Phase 01: The Rendezvous', color: 'orange', active: false },
  { id: 'about', label: 'Phase 02: The Silence', color: 'yellow', active: false },
  { id: 'services', label: 'Phase 03: The Exhibition', color: 'green', active: false },
  { id: 'process', label: 'Phase 04: The Alterations', color: 'teal', active: false },
]

export default function PhaseNavigation() {
  const [activePhase, setActivePhase] = useState(0)

  useEffect(() => {
    const handleScroll = () => {
      const sections = phases.map((p) => document.getElementById(p.id))
      const scrollPosition = window.scrollY + window.innerHeight / 2

      for (let i = sections.length - 1; i >= 0; i--) {
        const section = sections[i]
        if (section && section.offsetTop <= scrollPosition) {
          setActivePhase(i)
          break
        }
      }
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const getColorClass = (color: string) => {
    const colors: Record<string, string> = {
      orange: 'bg-orange-500',
      yellow: 'bg-yellow-500',
      green: 'bg-green-500',
      teal: 'bg-teal-500',
    }
    return colors[color] || 'bg-white'
  }

  return (
    <motion.div
      initial={{ x: -100, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      transition={{ delay: 1, duration: 0.8 }}
      className="fixed left-6 top-1/2 transform -translate-y-1/2 z-40 hidden lg:block"
    >
      <div className="space-y-6">
        {phases.map((phase, index) => (
          <motion.div
            key={phase.id}
            className="flex items-center gap-4 cursor-pointer group"
            onClick={() => {
              const element = document.getElementById(phase.id)
              element?.scrollIntoView({ behavior: 'smooth' })
            }}
          >
            <motion.div
              className={`w-3 h-3 rounded-full ${getColorClass(phase.color)} ${
                activePhase === index ? 'scale-150' : ''
              }`}
              animate={{
                scale: activePhase === index ? 1.5 : 1,
                opacity: activePhase === index ? 1 : 0.5,
              }}
              transition={{ duration: 0.3 }}
            />
            <motion.span
              className={`text-sm font-medium transition-colors ${
                activePhase === index
                  ? 'text-white bg-white/10 px-4 py-2 rounded'
                  : 'text-gray-500 group-hover:text-white'
              }`}
              animate={{
                x: activePhase === index ? 0 : -20,
                opacity: activePhase === index ? 1 : 0.6,
              }}
            >
              {phase.label}
            </motion.span>
          </motion.div>
        ))}
      </div>
    </motion.div>
  )
}

