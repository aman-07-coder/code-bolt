'use client'

import { useInView } from 'react-intersection-observer'
import { motion } from 'framer-motion'

export default function Contact() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  })

  return (
    <section id="contact" ref={ref} className="py-20 px-6 lg:px-8 bg-black">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="space-y-12"
        >
          {/* Section Header */}
          <div className="text-center max-w-3xl mx-auto space-y-4">
            <h2 className="text-4xl md:text-5xl font-bold text-white leading-tight">
              Let's Design, Create & Craft<br />
              <span className="text-white/80">Incredible Work Together</span>
            </h2>
            <p className="text-lg text-white/70">
              Ready to build something amazing? Get in touch with us.
            </p>
          </div>

          {/* Contact Info */}
          <div className="space-y-8">
            <div className="text-center">
              <h4 className="text-xl font-semibold text-white mb-2">hello@codebolt.com</h4>
              <p className="text-white/70">Based in San Francisco, CA</p>
            </div>

            {/* Budget Selector */}
            <div className="space-y-4">
              <p className="text-white font-semibold text-center">Budget Range:</p>
              <div className="flex flex-wrap justify-center gap-3">
                {['< $1,000', '$1,000 - $5,000', '$5,000 - $10,000', '$10,000 - $20,000', '> $20,000'].map((range, index) => (
                  <motion.button
                    key={index}
                    whileHover={{ scale: 1.05, y: -2 }}
                    whileTap={{ scale: 0.95 }}
                    className="px-4 py-2 border border-white/20 rounded-lg text-white/80 hover:text-white hover:border-white/40 hover:bg-white/10 transition-colors"
                  >
                    {range}
                  </motion.button>
                ))}
              </div>
            </div>

            {/* CTA Button */}
            <div className="flex justify-center">
              <motion.a
                href="mailto:hello@codebolt.com"
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.3 }}
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-4 bg-white text-black font-semibold rounded-lg hover:bg-white/90 transition-colors text-lg"
              >
                Get Started
              </motion.a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

