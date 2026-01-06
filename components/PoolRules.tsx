'use client'

import { useInView } from 'react-intersection-observer'
import { motion, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'
import SectionIndicator from './SectionIndicator'

const rules = [
  { number: '001', text: 'BE PROLIFIC.' },
  { number: '002', text: 'HAVE A POINT OF VIEW.' },
  { number: '003', text: 'TAKE NO PRISONERS.' },
  { number: '004', text: 'BE ORIGINAL.' },
  { number: '005', text: 'IF YOU CAN\'T BE ORIGINAL, BE BETTER THAN ORIGINAL.' },
  { number: '006', text: 'DON\'T TAKE NO SHIT.' },
  { number: '007', text: 'GREATNESS IS GOOD COMPOUNDED OVER TIME.' },
  { number: '008', text: 'CHARGE A LOT BUT GIVE THEM MORE THAN THEY PAY FOR.' },
  { number: '009', text: 'IT\'S NOT CREATIVE UNLESS YOU DO SOMETHING THAT SCARES YOU.' },
  { number: '010', text: 'IF YOU AREN\'T PISSING SOMEONE OFF, YOU\'RE DOING SOMETHING WRONG.' },
  { number: '011', text: 'ALL CRITICISMS MUST BE ACCOMPANIED BY SUGGESTIONS.' },
  { number: '012', text: 'BE YOUR CLIENT\'S MOST LOYAL CUSTOMER.' },
  { number: '013', text: 'TAKE YOUR WORK SERIOUSLY, YOURSELF LESS SO.' },
  { number: '014', text: 'NEVER BUILD ANYTHING YOU WOULDN\'T WANT YOUR KID TO USE.' },
  { number: '015', text: 'THERE\'S POETRY IN EVERYTHING, FIND IT.' },
  { number: '016', text: 'IF YOU CAN\'T BE BETTER THAN YOUR COMPETITION, JUST DRESS BETTER.' },
  { number: '017', text: 'INTERESTING PEOPLE ARE INTERESTED.' },
]

export default function PoolRules() {
  const [ref, inView] = useInView({
    triggerOnce: false,
    threshold: 0.1,
  })

  const sectionRef = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  })

  const y = useTransform(scrollYProgress, [0, 1], [0, -50])

  return (
    <section ref={sectionRef} className="min-h-screen py-20 px-6 relative overflow-hidden bg-black">
      <SectionIndicator current={7} total={9} />
      
      <motion.div
        style={{ y }}
        className="absolute inset-0 bg-gradient-to-b from-transparent via-gray-900/20 to-transparent"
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
            POOL RULES
          </motion.h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {rules.map((rule, index) => (
            <motion.div
              key={rule.number}
              initial={{ opacity: 0, scale: 0.8, rotateX: -15 }}
              animate={inView ? { opacity: 1, scale: 1, rotateX: 0 } : {}}
              transition={{ delay: index * 0.05, duration: 0.5, ease: 'easeOut' }}
              whileHover={{ 
                scale: 1.05, 
                y: -10,
                rotateY: 5,
                boxShadow: '0 20px 40px rgba(255, 255, 255, 0.1)',
              }}
              className="p-6 border border-gray-800 hover:border-white transition-all bg-black/50 backdrop-blur-sm relative overflow-hidden group"
            >
              <motion.div
                className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"
                initial={{ x: '-100%' }}
                whileHover={{ x: '100%' }}
                transition={{ duration: 0.6 }}
              />
              <motion.div
                initial={{ scale: 0, rotate: -180 }}
                animate={inView ? { scale: 1, rotate: 0 } : {}}
                transition={{ delay: index * 0.05 + 0.2, type: 'spring' }}
                className="text-2xl font-bold text-gray-500 mb-2 relative z-10"
              >
                {rule.number}
              </motion.div>
              <div className="text-xl md:text-2xl font-bold relative z-10">{rule.text}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

