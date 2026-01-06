'use client'

import { useInView } from 'react-intersection-observer'
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion'
import { useEffect, useState } from 'react'

const stats = [
  { year: '2016', label: 'Year of establishment', description: 'More than 10 years in the field', title: 'Custom App Development in USA' },
  { number: 1000, label: 'Projects are launched', description: 'A lot of projects are done', title: 'Best AI Development Service' },
  { number: 500, label: 'Clients are satisfied', description: 'These people love us', title: 'AI Services Company' },
  { number: 50, label: 'Projects in work', description: 'What we do right now', title: 'TechRev Portfolio' },
]

function AnimatedNumber({ value, delay }: { value: number; delay: number }) {
  const [displayValue, setDisplayValue] = useState(0)
  const motionValue = useMotionValue(0)
  const springValue = useSpring(motionValue, {
    damping: 60,
    stiffness: 100,
  })
  const rounded = useTransform(springValue, (latest) => Math.round(latest))

  useEffect(() => {
    const unsubscribe = rounded.on('change', (latest) => {
      setDisplayValue(latest)
    })
    return unsubscribe
  }, [rounded])

  useEffect(() => {
    const timer = setTimeout(() => {
      motionValue.set(value)
    }, delay)
    return () => clearTimeout(timer)
  }, [value, delay, motionValue])

  return <span>{displayValue.toLocaleString()}+</span>
}

export default function Stats() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  })

  return (
    <section ref={ref} className="py-20 px-6 bg-black">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Start with Learning,<br />
            Expand with Integration
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: index * 0.2, duration: 0.6 }}
              className="text-center p-6 border border-white/10 rounded-lg bg-black/50 hover:border-white/30 transition-all"
            >
              <div className="text-5xl md:text-6xl font-bold text-white mb-2">
                {stat.year || (
                  <AnimatedNumber value={stat.number || 0} delay={index * 200} />
                )}
              </div>
              <div className="text-sm text-orange-500 mb-2">{stat.label}</div>
              <div className="text-white/60 text-sm mb-4">{stat.description}</div>
              <div className="text-white/80 font-medium">{stat.title}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

