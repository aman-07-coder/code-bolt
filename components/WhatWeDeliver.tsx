'use client'

import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'

const features = [
  {
    title: 'Unmatched productivity',
    description: 'Codebolt is a process, project, time, and knowledge management platform that provides amazing collaboration opportunities for developers and product teams alike.',
    items: [
      {
        title: 'Keyboard shortcuts',
        description: 'Work efficiently with instant access to common actions.',
      },
      {
        title: 'Team Planner',
        description: 'Keep track of the bigger picture by viewing all individual tasks in one centralized team calendar.',
      },
      {
        title: 'Notifications',
        description: 'Keep up to date with any changes by receiving instant notifications.',
      },
      {
        title: 'Time-blocking',
        description: 'Transform daily tasks into structured time blocks for focused productivity.',
      },
    ],
  },
  {
    title: 'Work together. Like in the office.',
    description: 'Create customized virtual office spaces for any department or event with high quality audio and video conferencing.',
    items: [
      {
        title: 'Customize workspace',
        description: 'Create your own offices and meeting rooms to suit your team\'s needs.',
      },
      {
        title: 'Audio and video calls',
        description: 'Collaborate efficiently and seamlessly with high quality virtual conferencing.',
      },
      {
        title: 'Invite guests',
        description: 'Meet with guests without ever needing to leave your workspace.',
      },
    ],
  },
  {
    title: 'Sync with GitHub. Both ways.',
    description: 'Manage your tasks efficiently with Codebolt\'s bidirectional GitHub synchronization. Use Codebolt as an advanced front-end for GitHub Issues and GitHub Projects.',
    items: [
      {
        title: 'Two-way synchronization',
        description: 'Integrate your task tracker with GitHub to sync changes instantly.',
      },
      {
        title: 'Private tasks',
        description: 'Integration and management of multiple data repositories effectively.',
      },
      {
        title: 'Multiple repositories',
        description: 'Organize multiple projects for more effective planning and collaboration.',
      },
      {
        title: 'Milestone migration',
        description: 'Seamless migration of key project milestones between repositories.',
      },
      {
        title: 'Track progress',
        description: 'Keep track of GitHub contributions and changes within your workspace.',
      },
      {
        title: 'Advanced filtering',
        description: 'Precise project data search with advanced filtering capabilities.',
      },
    ],
  },
]

export default function WhatWeDeliver() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  })

  return (
    <section ref={ref} className="py-20 px-6 lg:px-8 bg-black">
      <div className="max-w-7xl mx-auto space-y-32">
        {features.map((feature, sectionIndex) => (
          <motion.div
            key={sectionIndex}
            initial={{ opacity: 0, y: 50 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: sectionIndex * 0.2, duration: 0.8 }}
            className="space-y-8"
          >
            {/* Section Header */}
            <div className="text-center max-w-3xl mx-auto space-y-4">
              <h2 className="text-4xl md:text-5xl font-bold text-white">
                {feature.title}
              </h2>
              <p className="text-lg text-white/70">
                {feature.description}
              </p>
            </div>

            {/* Feature Items Grid */}
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mt-12">
              {feature.items.map((item, itemIndex) => (
                <motion.div
                  key={itemIndex}
                  initial={{ opacity: 0, y: 30 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: sectionIndex * 0.2 + itemIndex * 0.1, duration: 0.6 }}
                  whileHover={{ y: -5, scale: 1.02 }}
                  className="p-6 bg-white/5 backdrop-blur-sm rounded-xl border border-white/10 hover:border-white/20 hover:bg-white/10 transition-all"
                >
                  <h3 className="text-xl font-semibold text-white mb-2">
                    {item.title}
                  </h3>
                  <p className="text-white/70">
                    {item.description}
                  </p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  )
}

