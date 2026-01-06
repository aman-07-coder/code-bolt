'use client'

import { useInView } from 'react-intersection-observer'
import { motion, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'
import SectionIndicator from './SectionIndicator'

export default function Clients() {
  const [ref, inView] = useInView({
    triggerOnce: false,
    threshold: 0.1,
  })

  const sectionRef = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  })

  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [1, 1.1, 1])
  const opacity = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0, 1, 1, 0])

  return (
    <section ref={sectionRef} className="min-h-screen py-20 px-6 flex items-center justify-center relative overflow-hidden bg-black">
      <SectionIndicator current={6} total={9} />
      
      <motion.div
        style={{ scale, opacity }}
        className="absolute inset-0 bg-gradient-radial from-gray-900/50 via-transparent to-transparent"
      />

      <div ref={ref} className="max-w-7xl mx-auto text-center relative z-10">
        <motion.h2
          initial={{ opacity: 0, y: 50, scale: 0.8 }}
          animate={inView ? { opacity: 1, y: 0, scale: 1 } : {}}
          transition={{ duration: 0.8, type: 'spring' }}
          className="text-5xl md:text-7xl font-bold mb-8"
          style={{
            textShadow: '0 0 40px rgba(255, 255, 255, 0.2)',
          }}
        >
          CLIENTS
        </motion.h2>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.3, duration: 0.8 }}
          className="mb-12"
        >
          <motion.h3
            initial={{ x: -100, opacity: 0 }}
            animate={inView ? { x: 0, opacity: 1 } : {}}
            transition={{ delay: 0.5, duration: 0.8 }}
            className="text-4xl md:text-6xl font-bold mb-4"
          >
            Goliath meet David.
          </motion.h3>
          <motion.h3
            initial={{ x: 100, opacity: 0 }}
            animate={inView ? { x: 0, opacity: 1 } : {}}
            transition={{ delay: 0.7, duration: 0.8 }}
            className="text-4xl md:text-6xl font-bold mb-8"
          >
            David meet Goliath.
          </motion.h3>
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.6, duration: 0.8 }}
          className="text-xl md:text-2xl text-gray-300 max-w-4xl mx-auto leading-relaxed mb-12"
        >
          We've always wondered what would happen if David and Goliath set aside their differences 
          and got into business together. Our hunch is they'd make a hell of a lot of money.
        </motion.p>

        <motion.p
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.9, duration: 0.8 }}
          className="text-lg md:text-xl text-gray-400 max-w-3xl mx-auto leading-relaxed"
        >
          Something is lost when startups make the transition to enterprise. What they gain in capital, 
          headcount and clout, they lose in creativity, agility and chutzpah.
        </motion.p>

        <motion.p
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 1.2, duration: 0.8 }}
          className="text-lg md:text-xl text-gray-400 max-w-3xl mx-auto leading-relaxed mt-6"
        >
          Codebolt is a propulsion agency inside the planet's biggest and most notorious enterprises, 
          allowing them to build, secure and innovate like startups.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={inView ? { opacity: 1, scale: 1 } : {}}
          transition={{ delay: 1.5, duration: 0.8, type: 'spring' }}
          className="mt-16"
        >
          <motion.span
            animate={{
              textShadow: [
                '0 0 20px rgba(255, 255, 255, 0.3)',
                '0 0 40px rgba(255, 255, 255, 0.5)',
                '0 0 20px rgba(255, 255, 255, 0.3)',
              ],
            }}
            transition={{
              duration: 3,
              repeat: Infinity,
            }}
            className="text-4xl md:text-6xl font-bold"
          >
            HUG IT OUT
          </motion.span>
        </motion.div>
      </div>
    </section>
  )
}

