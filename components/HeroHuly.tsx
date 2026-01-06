'use client'

import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import GlowingBeam from './GlowingBeam'

export default function HeroHuly() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  })

  const features = [
    'Web Development',
    'Cybersecurity',
    'App Development',
    'Cloud Architecture',
    'DevOps',
    'UI/UX Design',
  ]

  return (
    <section id="about" ref={ref} className="min-h-screen flex items-center justify-center relative overflow-hidden bg-black pt-20">
      <GlowingBeam />
      
      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 py-20">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="space-y-8"
        >
          {/* Main Heading */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.2, duration: 0.8 }}
            className="text-5xl md:text-6xl lg:text-7xl font-bold text-white leading-tight"
          >
            Everything App<br />for your teams
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.3, duration: 0.8 }}
            className="text-xl md:text-2xl text-white/80 max-w-3xl"
          >
            Codebolt, a hyper-nimble, fully-embedded development and security wing that challenges enterprises to build, secure and innovate at the speed and tenacity of a startup.
          </motion.p>

          {/* CTA Button with Gradient Glow */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.4, duration: 0.8 }}
            className="pt-4"
          >
            <motion.a
              href="#contact"
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.95 }}
              className="relative inline-flex items-center gap-2 px-8 py-4 text-lg font-medium rounded-lg overflow-hidden group"
            >
              {/* Gradient background */}
              <span className="absolute inset-0 bg-gradient-to-r from-gray-900 via-orange-500 to-yellow-400 opacity-90 group-hover:opacity-100 transition-opacity"></span>
              {/* Glow effect */}
              <span className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000"></span>
              <span className="relative z-10 text-white">
                SEE IN ACTION →
              </span>
            </motion.a>
          </motion.div>

          {/* Features Grid */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.5, duration: 0.8 }}
            className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 pt-12 max-w-5xl"
          >
            {features.map((feature, index) => (
              <motion.div
                key={feature}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={inView ? { opacity: 1, scale: 1 } : {}}
                transition={{ delay: 0.6 + index * 0.1, duration: 0.5 }}
                whileHover={{ y: -5, scale: 1.05 }}
                className="p-6 bg-white/5 backdrop-blur-sm rounded-xl border border-white/10 hover:border-white/20 hover:bg-white/10 transition-all cursor-pointer"
              >
                <div className="text-sm font-medium text-white text-center">
                  {feature}
                </div>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}

