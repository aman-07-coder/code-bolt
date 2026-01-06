'use client'

import { useState } from 'react'
import { useInView } from 'react-intersection-observer'
import { motion, AnimatePresence } from 'framer-motion'

const faqs = [
  {
    question: 'How much we talking?',
    answer: 'Price can vary between the cost of a trip to Tahiti and a Rolls Royce Ghost depending entirely on the scope.',
  },
  {
    question: 'When do I pay?',
    answer: 'You pay your tab in three installments: Day One, Day Thirty and Day Sixty. We do great work and we expect to be paid accordingly and on time.',
  },
  {
    question: 'Do you do one off projects?',
    answer: 'If they make us weak in the knees.',
  },
  {
    question: 'Why wouldn\'t this be a fit?',
    answer: 'We don\'t work well with enterprises with no backbones or anyone looking for A5 Wagyu for the price of a Baconator.',
  },
]

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null)
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  })

  return (
    <section ref={ref} className="min-h-screen py-20 px-6 bg-black">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-5xl md:text-7xl font-bold mb-4">FAQ</h2>
          <p className="text-2xl md:text-3xl text-gray-400">
            You've got questions.
          </p>
          <p className="text-2xl md:text-3xl text-gray-400 mt-2">
            We've got answers.
          </p>
        </motion.div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: index * 0.1, duration: 0.6 }}
              className="border border-gray-800 bg-black/50 backdrop-blur-sm"
            >
              <button
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="w-full px-8 py-6 flex items-center justify-between text-left hover:bg-gray-900 transition-colors"
              >
                <span className="text-xl md:text-2xl font-bold">{faq.question}</span>
                <motion.span
                  animate={{ rotate: openIndex === index ? 180 : 0 }}
                  className="text-2xl"
                >
                  ↓
                </motion.span>
              </button>
              <AnimatePresence>
                {openIndex === index && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    className="overflow-hidden"
                  >
                    <p className="px-8 py-6 text-lg text-gray-300">{faq.answer}</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.6, duration: 0.8 }}
          className="text-center mt-16"
        >
          <h3 className="text-4xl md:text-6xl font-bold mb-8">WHERE DO I SIGN?</h3>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-12 py-6 bg-white text-black font-bold text-xl hover:bg-gray-200 transition-colors"
          >
            HERE
          </motion.button>
        </motion.div>
      </div>
    </section>
  )
}

