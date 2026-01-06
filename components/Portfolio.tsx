'use client'

import { useInView } from 'react-intersection-observer'
import { motion } from 'framer-motion'

const projects = [
  {
    title: 'AI-Powered Chatbot',
    category: 'Conversational AI',
    image: '/pic/ai-mobile.png',
  },
  {
    title: 'Sales Forecast Dashboard',
    category: 'Predictive Analytics',
    image: '/pic/ai-mobile.png',
  },
  {
    title: 'Real-Time Object Detection',
    category: 'Computer Vision',
    image: '/pic/ai-mobile.png',
  },
  {
    title: 'Resume ZenG pro',
    category: 'Resume Pro',
    image: '/pic/ai-mobile.png',
  },
]

export default function Portfolio() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  })

  return (
    <section id="portfolio" ref={ref} className="py-20 px-6 lg:px-8 bg-black">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="space-y-12"
        >
          {/* Section Header */}
          <div className="text-center max-w-3xl mx-auto space-y-4">
            <h2 className="text-4xl md:text-5xl font-bold text-white">
              Featured Projects
            </h2>
            <p className="text-lg text-white/70">
              Showcasing our best work in development, security, and innovation.
            </p>
          </div>

          {/* Projects Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {projects.map((project, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: index * 0.1, duration: 0.6 }}
                whileHover={{ y: -5, scale: 1.02 }}
                className="group relative overflow-hidden rounded-xl border border-white/10 hover:border-white/20 hover:bg-white/5 transition-all bg-white/5 backdrop-blur-sm"
              >
                <div className="aspect-video bg-gradient-to-br from-white/10 to-black/50 flex items-center justify-center">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover opacity-40 group-hover:opacity-60 transition-opacity"
                  />
                </div>
                <div className="p-6">
                  <div className="text-sm text-white/60 mb-2">{project.category}</div>
                  <h3 className="text-xl font-bold text-white">{project.title}</h3>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}

