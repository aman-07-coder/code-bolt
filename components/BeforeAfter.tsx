'use client'

import { useInView } from 'react-intersection-observer'
import { motion, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'
import StarryBackground from './StarryBackground'
import WarpSpeed from './WarpSpeed'
import SectionIndicator from './SectionIndicator'

export default function BeforeAfter() {
  const [ref, inView] = useInView({
    triggerOnce: false,
    threshold: 0.1,
  })

  const sectionRef = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  })

  const opacity = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0, 1, 1, 0])

  const problems = [
    {
      title: 'LOVE BOMBING.',
      number: '[01]',
      description: 'Agencies romance you like a rising Hollywood starlet. Rolling out the red carpet with grand promises of global adoration, endless award nominations and 22-minute standing ovations.',
    },
    {
      title: 'GAS LIGHTING.',
      number: '[02]',
      description: 'As the ink on the contract dries, effort evaporates into thin air. Meetings and updates never come. You spend weeks treading through "R&D" hell, burning cash like firewood. They promised the world. You\'re left with a ghost town.',
    },
    {
      title: 'GHOSTING.',
      number: '[03]',
      description: 'Shackled by long-term contracts, founders watch budgets die on the vine. CTOs quietly change their LinkedIn status to "open to work" in preparation for project failure. All the while, your agency is nowhere to be found.',
    },
  ]

  const solutions = [
    {
      title: 'PRODUCE MORE.',
      number: '[01]',
      description: 'Great brands, like artists, are prolific. Picasso produced 50,000 works of art over the course of his lifetime. You should be no different. In less than 90 days, you\'ll experience a prolificness that will make your competitors call emergency board meetings.',
    },
    {
      title: 'BUILD BEAUTIFULLY.',
      number: '[02]',
      description: 'It\'s not creative unless it works. That\'s the law around here. It\'s the gospel. Every piece of code we write for you is built like a Ferrari. It\'s designed with the sole intention of making your customers fall in love and your competitors fall apart.',
    },
    {
      title: 'SECURE RELENTLESSLY.',
      number: '[03]',
      description: 'Security isn\'t an afterthought. It\'s the foundation. We build with security-first principles, ensuring your digital fortress is impenetrable. Your data, your users, your reputation—all protected like the crown jewels.',
    },
  ]

  return (
    <section ref={sectionRef} className="min-h-screen py-20 px-6 relative overflow-hidden bg-black">
      <motion.div style={{ opacity }} className="absolute inset-0">
        <StarryBackground />
      </motion.div>
      
      <SectionIndicator current={5} total={9} />

      <div ref={ref} className="max-w-7xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={inView ? { scale: 1, opacity: 1 } : {}}
            transition={{ delay: 0.2, duration: 0.8 }}
            className="text-6xl md:text-8xl font-bold mb-4 text-white/90"
            style={{
              textShadow: '0 0 40px rgba(255, 255, 255, 0.3)',
            }}
          >
            BEFORE
          </motion.div>
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={inView ? { scale: 1, opacity: 1 } : {}}
            transition={{ delay: 0.4, duration: 0.8 }}
            className="text-4xl md:text-6xl font-bold text-gray-500 mb-2"
          >
            // CODEBOLT
          </motion.div>
        </motion.div>

        <div className="space-y-20 mb-32">
          {problems.map((problem, index) => (
            <motion.div
              key={problem.title}
              initial={{ opacity: 0, x: -200, rotateY: -15 }}
              animate={inView ? { opacity: 1, x: 0, rotateY: 0 } : {}}
              transition={{ delay: index * 0.3, duration: 0.8, ease: 'easeOut' }}
              whileHover={{ scale: 1.02, x: 20 }}
              className="relative"
            >
              <motion.div
                className="absolute -left-4 top-0 bottom-0 w-1 bg-red-500"
                initial={{ scaleY: 0 }}
                animate={inView ? { scaleY: 1 } : {}}
                transition={{ delay: index * 0.3 + 0.5, duration: 0.6 }}
              />
              <div className="bg-black/40 backdrop-blur-sm border border-gray-800 rounded-lg p-8 hover:border-red-500/50 transition-all shadow-2xl">
                <div className="flex items-center gap-4 mb-4">
                  <motion.span
                    initial={{ scale: 0 }}
                    animate={inView ? { scale: 1 } : {}}
                    transition={{ delay: index * 0.3 + 0.3, type: 'spring' }}
                    className="text-2xl font-bold text-red-500"
                  >
                    {problem.number}
                  </motion.span>
                  <h3 className="text-3xl md:text-4xl font-bold">{problem.title}</h3>
                </div>
                <p className="text-xl text-gray-300 leading-relaxed">{problem.description}</p>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 1.2, duration: 0.8 }}
          className="text-center mb-20 relative"
        >
          <motion.div
            animate={{
              backgroundPosition: ['0% 0%', '100% 100%'],
            }}
            transition={{
              duration: 3,
              repeat: Infinity,
              repeatType: 'reverse',
            }}
            className="absolute inset-0 bg-gradient-to-r from-orange-500/20 via-transparent to-orange-500/20 blur-3xl"
            style={{
              backgroundSize: '200% 200%',
            }}
          />
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={inView ? { scale: 1, opacity: 1 } : {}}
            transition={{ delay: 1.4, duration: 0.8 }}
            className="relative z-10"
          >
            <div className="text-6xl md:text-8xl font-bold mb-4">
              <span className="text-white">AFTER </span>
              <span className="text-orange-500">CODEBOLT</span>
            </div>
          </motion.div>
        </motion.div>

        <motion.div style={{ opacity }} className="absolute inset-0 pointer-events-none">
          <WarpSpeed />
        </motion.div>

        <div className="space-y-20 relative z-10">
          {solutions.map((solution, index) => (
            <motion.div
              key={solution.title}
              initial={{ opacity: 0, x: 200, rotateY: 15 }}
              animate={inView ? { opacity: 1, x: 0, rotateY: 0 } : {}}
              transition={{ delay: 1.6 + index * 0.3, duration: 0.8, ease: 'easeOut' }}
              whileHover={{ scale: 1.02, x: -20 }}
              className="relative"
            >
              <motion.div
                className="absolute -left-4 top-0 bottom-0 w-1 bg-green-500"
                initial={{ scaleY: 0 }}
                animate={inView ? { scaleY: 1 } : {}}
                transition={{ delay: 1.6 + index * 0.3 + 0.5, duration: 0.6 }}
              />
              <div className="bg-black/60 backdrop-blur-md border border-gray-800 rounded-lg p-8 hover:border-green-500/50 transition-all shadow-2xl hover:shadow-green-500/20">
                <div className="flex items-center gap-4 mb-4">
                  <motion.span
                    initial={{ scale: 0, rotate: -180 }}
                    animate={inView ? { scale: 1, rotate: 0 } : {}}
                    transition={{ delay: 1.6 + index * 0.3 + 0.3, type: 'spring' }}
                    className="text-2xl font-bold text-orange-500"
                  >
                    {solution.number}
                  </motion.span>
                  <h3 className="text-3xl md:text-4xl font-bold">{solution.title}</h3>
                </div>
                <p className="text-xl text-gray-300 leading-relaxed">{solution.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

