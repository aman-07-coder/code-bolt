'use client'

import { useInView } from 'react-intersection-observer'
import { motion } from 'framer-motion'

const services = [
  { 
    title: 'Web Development',
    description: 'Custom web applications built with modern technologies and best practices.',
  },
  { 
    title: 'Cybersecurity',
    description: 'Comprehensive security solutions to protect your digital assets and data.',
  },
  { 
    title: 'App Development',
    description: 'Native and cross-platform mobile applications for iOS and Android.',
  },
  { 
    title: 'Cloud Architecture',
    description: 'Scalable cloud infrastructure design and implementation.',
  },
  { 
    title: 'DevOps',
    description: 'Streamlined development workflows and automated deployment pipelines.',
  },
  { 
    title: 'UI/UX Design',
    description: 'Beautiful, intuitive user interfaces that enhance user experience.',
  },
]

export default function Services() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  })

  return (
    <section id="services" ref={ref} className="py-20 px-6 lg:px-8 bg-black">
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
              Everything you need for productive team work
            </h2>
            <p className="text-lg text-white/70">
              Comprehensive solutions to help your team build, secure, and innovate.
            </p>
          </div>

          {/* Services Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mt-12">
            {services.map((service, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: index * 0.1, duration: 0.6 }}
                whileHover={{ y: -5, scale: 1.02 }}
                className="p-8 bg-white/5 backdrop-blur-sm rounded-xl border border-white/10 hover:border-white/20 hover:bg-white/10 transition-all cursor-pointer"
              >
                <h3 className="text-xl font-semibold text-white mb-3">
                  {service.title}
                </h3>
                <p className="text-white/70">
                  {service.description}
                </p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}

