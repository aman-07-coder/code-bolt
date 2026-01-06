'use client'

import { useInView } from 'react-intersection-observer'
import { motion } from 'framer-motion'
import GridBackground from './GridBackground'

const experiences = [
  { title: 'AI Developer', company: 'Google Inc.', period: '2020 - Present' },
  { title: 'Machine Learning Engineer', company: 'Microsoft Inc.', period: '2018 - 2020' },
  { title: 'Data Scientist', company: 'IBM Inc.', period: '2014 - 2018' },
  { title: 'M.Sc. in Computer Science', company: 'Stanford University', period: '2013 - 2014' },
  { title: 'B.Sc. in Information Technology', company: 'Massachusetts Institute of Technology', period: '2008 - 2013' },
]

export default function Resume() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  })

  return (
    <section id="resume" ref={ref} className="min-h-screen py-20 px-6 relative overflow-hidden bg-black md:pl-80">
      <GridBackground />
      
      <div className="relative z-10 max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="space-y-12"
        >
          {/* Section Label */}
          <div className="flex items-center gap-3">
            <div className="w-2 h-2 rounded-full bg-[#00ff88]"></div>
            <span className="text-sm text-[#00ff88] uppercase tracking-wider font-semibold">Resume</span>
          </div>

          {/* Title */}
          <h2 className="text-5xl md:text-6xl font-bold text-white">
            Education & Experience
          </h2>

          {/* Timeline */}
          <div className="relative pl-8">
            {/* Timeline Line */}
            <div className="absolute left-0 top-0 bottom-0 w-0.5 bg-[#00ff88]/30"></div>

            {/* Timeline Items */}
            <div className="space-y-8">
              {experiences.map((exp, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -30 }}
                  animate={inView ? { opacity: 1, x: 0 } : {}}
                  transition={{ delay: index * 0.1, duration: 0.6 }}
                  className="relative pl-12"
                >
                  {/* Timeline Dot */}
                  <div className="absolute left-[-4px] top-2 w-3 h-3 rounded-full bg-[#00ff88] border-4 border-black"></div>
                  
                  <div className="flex justify-between items-start gap-4">
                    <div>
                      <h3 className="text-xl font-bold text-white mb-1">{exp.title}</h3>
                      <p className="text-white/60">{exp.company}</p>
                    </div>
                    <div className="text-white/40 text-sm whitespace-nowrap">{exp.period}</div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

