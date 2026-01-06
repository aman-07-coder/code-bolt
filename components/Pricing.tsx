'use client'

import { useInView } from 'react-intersection-observer'
import { motion } from 'framer-motion'

const plans = [
  {
    name: 'Standard Plan',
    price: '$29',
    period: '/per hour',
    features: [
      'Web Development Services',
      'Basic Security Consultation',
      'Email Support',
      'Monthly Progress Reports',
    ],
  },
  {
    name: 'Premium Plan',
    price: '$39',
    period: '/per hour',
    features: [
      'Full-Stack Development',
      'Advanced Security & Penetration Testing',
      'Priority Support',
      'Weekly Progress Updates',
      'Cloud Architecture Setup',
      'DevOps Implementation',
    ],
  },
]

export default function Pricing() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  })

  return (
    <section id="pricing" ref={ref} className="py-20 px-6 lg:px-8 bg-black">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="space-y-12"
        >
          {/* Section Header */}
          <div className="text-center max-w-3xl mx-auto space-y-4">
            <h2 className="text-4xl md:text-5xl font-bold text-white">
              Pricing Plans
            </h2>
            <p className="text-lg text-white/70">
              Choose the plan that fits your needs. All plans include our commitment to quality and innovation.
            </p>
          </div>

          {/* Plans */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {plans.map((plan, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: index * 0.1, duration: 0.6 }}
                whileHover={{ y: -5, scale: 1.02 }}
                className="p-8 border border-white/10 rounded-xl bg-white/5 backdrop-blur-sm hover:border-white/20 hover:bg-white/10 transition-all"
              >
                <h3 className="text-2xl font-bold text-white mb-6">{plan.name}</h3>
                <div className="mb-6">
                  <span className="text-4xl font-bold text-white">{plan.price}</span>
                  <span className="text-white/70 ml-2">{plan.period}</span>
                </div>
                <ul className="space-y-3 mb-8">
                  {plan.features.map((feature, i) => (
                    <li key={i} className="flex items-center gap-3 text-white/80">
                      <svg width="20" height="20" viewBox="0 0 20 20" fill="none" className="text-white flex-shrink-0">
                        <path d="M16.667 5L7.5 14.167 3.333 10" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                      </svg>
                      {feature}
                    </li>
                  ))}
                </ul>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="w-full py-3 bg-white text-black font-semibold rounded-lg hover:bg-white/90 transition-colors"
                >
                  Get Started
                </motion.button>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}

