'use client'

import { useInView } from 'react-intersection-observer'
import { motion, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'
import SectionIndicator from './SectionIndicator'

export default function About() {
  const [ref, inView] = useInView({
    triggerOnce: false,
    threshold: 0.2,
  })

  const sectionRef = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  })

  const y = useTransform(scrollYProgress, [0, 1], [100, -100])
  const opacity = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0, 1, 1, 0])

  return (
    <section id="about" ref={sectionRef} className="min-h-screen flex items-center justify-center px-6 py-20 relative overflow-hidden bg-black">
      <SectionIndicator current={2} total={9} />
      
      <motion.div
        style={{ y, opacity }}
        className="absolute inset-0 bg-gradient-to-br from-gray-900/50 via-transparent to-black/50"
      />

      <div ref={ref} className="max-w-6xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center"
        >
          <motion.h2
            initial={{ scale: 0.8, opacity: 0 }}
            animate={inView ? { scale: 1, opacity: 1 } : {}}
            transition={{ delay: 0.2, duration: 0.8 }}
            className="text-5xl md:text-7xl font-bold mb-8"
            style={{
              textShadow: '0 0 40px rgba(255, 255, 255, 0.2)',
            }}
          >
            PARTNERS IN CRIME
          </motion.h2>
          
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.3, duration: 0.8 }}
            className="text-xl md:text-2xl text-gray-300 leading-relaxed max-w-4xl mx-auto"
          >
            Codebolt is a hyper-nimble, fully-embedded development and security wing that challenges 
            enterprises to build, secure and innovate at the speed and tenacity of a startup. We write 
            code that makes your competitors weak in the knees. Security that's tighter than Fort Knox. 
            Apps that users can't put down. Web experiences that convert like magic. And a whole lot of 
            other shit we're not allowed to talk about here.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, scale: 0.8, rotate: -5 }}
            animate={inView ? { opacity: 1, scale: 1, rotate: 0 } : {}}
            transition={{ delay: 0.6, duration: 0.8, type: 'spring' }}
            className="mt-16 text-6xl md:text-8xl font-bold"
          >
            <motion.span
              animate={{
                backgroundPosition: ['0% 0%', '100% 100%'],
              }}
              transition={{
                duration: 5,
                repeat: Infinity,
                repeatType: 'reverse',
              }}
              className="bg-gradient-to-r from-white via-gray-400 to-white bg-clip-text text-transparent"
              style={{
                backgroundSize: '200% 200%',
              }}
            >
              escape velocity
            </motion.span>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}

