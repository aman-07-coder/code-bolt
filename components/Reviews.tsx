'use client'

import { useInView } from 'react-intersection-observer'
import { motion } from 'framer-motion'

const reviews = [
  {
    name: 'Amelia Rivera',
    handle: '@ameliarivera00',
    text: 'Working with this team has been a game-changer for our business. They built a custom software solution tailored to our exact needs, and the integration of AI features has streamlined our operations. The project was delivered on time, within budget, and exceeded our expectations.',
  },
  {
    name: 'Casey Jordan',
    handle: '@caseyj',
    text: 'What impressed me the most was their communication and attention to detail.',
  },
  {
    name: 'Noah Charlotte',
    handle: '@noahcharl',
    text: 'We partnered with them for a custom mobile application powered by AI. The final product was sleek, scalable, and highly efficient.',
  },
  {
    name: 'Taylor Kim',
    handle: '@taylorkimm',
    text: 'The AI-driven solutions they developed for us have completely transformed how we analyze data and serve our clients. Their ability to understand complex requirements and turn them into practical, easy-to-use tools is outstanding. Highly recommend them for any business looking to stay ahead with technology.',
  },
  {
    name: 'Emma Smith',
    handle: '@emmasmith',
    text: 'Professional, reliable, and innovative - that\'s how I would describe this company. They go beyond coding and really act as technology partners. Their custom software solutions helped us modernize our business, and their ongoing support has been excellent.',
  },
]

export default function Reviews() {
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
            Real Stories. Real Results
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {reviews.map((review, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: index * 0.1, duration: 0.6 }}
              className="p-6 border border-white/10 rounded-lg bg-black/50 hover:border-white/30 transition-all"
            >
              <p className="text-white/80 mb-4 leading-relaxed">{review.text}</p>
              <div className="mt-4 pt-4 border-t border-white/10">
                <div className="font-semibold text-white">{review.name}</div>
                <div className="text-sm text-white/60">{review.handle}</div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

