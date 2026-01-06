'use client'

import { useRef } from 'react'
import { motion } from 'framer-motion'
import GridBackground from './GridBackground'

export default function About() {
  const containerRef = useRef<HTMLDivElement>(null)

  return (
    <section id="about" ref={containerRef} className="min-h-screen flex items-center relative overflow-hidden bg-black md:pl-80">
      <GridBackground />
      
      <div className="relative z-10 w-full max-w-6xl mx-auto px-6 lg:px-8 py-20">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="space-y-8"
        >
          {/* Section Label */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="flex items-center gap-3"
          >
            <div className="w-2 h-2 rounded-full bg-[#00ff88]"></div>
            <span className="text-sm text-[#00ff88] uppercase tracking-wider font-semibold">About</span>
          </motion.div>

          {/* Main Heading */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight"
          >
            <span className="block text-white">Hello! I'm </span>
            <span className="block">
              <span className="text-[#00ff88]">AI Developer</span>
              <span className="text-white"> | </span>
              <span className="text-[#00ff88]">Data Scientist</span>
              <span className="text-white"> | </span>
              <span className="text-[#00ff88]">UI/UX Developer</span>
            </span>
          </motion.h1>

          {/* Large Title */}
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="text-6xl md:text-7xl lg:text-8xl font-bold text-white leading-none"
          >
            Empower Code Intelligence
          </motion.h2>

          {/* Description */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="text-lg md:text-xl text-white/70 leading-relaxed max-w-3xl"
          >
            Hello! I'm Codebolt, an AI Developer with 10 years of experience in designing and developing intelligent systems. My expertise spans machine learning, natural language processing, computer vision, and data analysis. Driven by curiosity, I transform complex data into smart solutions.
          </motion.p>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="grid grid-cols-3 gap-6 mt-12"
          >
            {[
              { number: '10+', label: 'Years in AI Development' },
              { number: '100+', label: 'Satisfied Clients' },
              { number: '1k+', label: 'Projects Completed' },
            ].map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.7 + index * 0.1 }}
                className="p-6 border border-[#00ff88]/20 rounded-lg bg-black/50"
              >
                <div className="text-4xl font-bold text-[#00ff88] mb-2">{stat.number}</div>
                <div className="text-sm text-white/60">{stat.label}</div>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}

