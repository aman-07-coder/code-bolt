'use client'

import { motion } from 'framer-motion'

export default function Footer() {
  return (
    <footer className="py-12 px-6 lg:px-8 border-t border-white/10 bg-black">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center text-white/60"
        >
          <p>© 2025 Codebolt. All Rights Reserved.</p>
          <p className="mt-2 text-sm">Made with passion and Codebolt</p>
        </motion.div>
      </div>
    </footer>
  )
}

