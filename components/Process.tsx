'use client'

import { useInView } from 'react-intersection-observer'
import { motion, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'
import SectionIndicator from './SectionIndicator'

const steps = [
  {
    number: '01',
    title: 'One Problem',
    description: 'We don\'t solve problems. We overwhelm them. We focus on the biggest baddest wolf plaguing your enterprise and we throw all of our resources, expertise and creative powers at taking it down.',
  },
  {
    number: '02',
    title: 'Two Weeks',
    description: 'Like your dev teams, we work in two-week sprints. Once we\'ve honed in on a problem, we spend two weeks solving it. Then, we move on to the next.',
  },
  {
    number: '03',
    title: 'Three Months',
    description: 'Rather than locking you into an iron-clad year-long contract, we ask our clients to commit to just 3-months at a time. We\'re confident you\'ll be so overwhelmed with the value we provide, you\'ll want to re-up quarter after quarter after quarter.',
  },
]

export default function Process() {
  const [ref, inView] = useInView({
    triggerOnce: false,
    threshold: 0.1,
  })

  const sectionRef = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  })

  const rotate = useTransform(scrollYProgress, [0, 1], [0, 360])

  return (
    <section id="process" ref={sectionRef} className="min-h-screen py-20 px-6 relative overflow-hidden bg-black">
      <SectionIndicator current={4} total={9} />
      
      <motion.div
        style={{ rotate }}
        className="absolute top-20 right-20 w-96 h-96 bg-gradient-to-br from-gray-900/20 to-transparent rounded-full blur-3xl"
      />

      <div ref={ref} className="max-w-7xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <motion.h2
            initial={{ scale: 0.8 }}
            animate={inView ? { scale: 1 } : {}}
            transition={{ delay: 0.2, type: 'spring' }}
            className="text-5xl md:text-7xl font-bold mb-4"
          >
            HOW WE WORK
          </motion.h2>
          <motion.p
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ delay: 0.4, duration: 0.8 }}
            className="text-2xl md:text-3xl text-gray-400"
          >
            It's not a deal with the devil
          </motion.p>
          <motion.p
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ delay: 0.6, duration: 0.8 }}
            className="text-xl mt-4 text-gray-500"
          >
            (Our process is as easy as 1… 2… 3…)
          </motion.p>
        </motion.div>

        <div className="space-y-32">
          {steps.map((step, index) => (
            <motion.div
              key={step.number}
              initial={{ opacity: 0, x: index % 2 === 0 ? -200 : 200, rotateY: index % 2 === 0 ? -15 : 15 }}
              animate={inView ? { opacity: 1, x: 0, rotateY: 0 } : {}}
              transition={{ delay: index * 0.3, duration: 0.8, ease: 'easeOut' }}
              whileInView={{ opacity: 1, x: 0, rotateY: 0 }}
              viewport={{ once: false, margin: '-100px' }}
              className={`flex flex-col ${index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'} items-center gap-12`}
            >
              <motion.div
                className="flex-1"
                whileHover={{ scale: 1.02 }}
              >
                <motion.div
                  initial={{ scale: 0, rotate: -180 }}
                  animate={inView ? { scale: 1, rotate: 0 } : {}}
                  transition={{ delay: index * 0.3 + 0.2, type: 'spring', stiffness: 200 }}
                  className="text-6xl md:text-8xl font-bold text-gray-800 mb-4"
                >
                  {step.number}
                </motion.div>
                <h3 className="text-4xl md:text-5xl font-bold mb-6">{step.title}</h3>
                <p className="text-xl text-gray-300 leading-relaxed">{step.description}</p>
              </motion.div>
              <motion.div
                className="flex-1"
                whileHover={{ scale: 1.05, rotate: 5 }}
                transition={{ type: 'spring', stiffness: 300 }}
              >
                <motion.div
                  animate={{
                    backgroundPosition: ['0% 0%', '100% 100%'],
                  }}
                  transition={{
                    duration: 5,
                    repeat: Infinity,
                    repeatType: 'reverse',
                  }}
                  className="aspect-square bg-gradient-to-br from-gray-900 via-black to-gray-900 border border-gray-800 flex items-center justify-center relative overflow-hidden"
                  style={{
                    backgroundSize: '200% 200%',
                  }}
                >
                  <motion.span
                    initial={{ scale: 0, opacity: 0 }}
                    animate={inView ? { scale: 1, opacity: 1 } : {}}
                    transition={{ delay: index * 0.3 + 0.5, duration: 0.6 }}
                    className="text-9xl font-bold text-gray-800 relative z-10"
                  >
                    {step.number}
                  </motion.span>
                  <motion.div
                    className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent"
                    animate={{
                      rotate: [0, 360],
                    }}
                    transition={{
                      duration: 20,
                      repeat: Infinity,
                      ease: 'linear',
                    }}
                  />
                </motion.div>
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

