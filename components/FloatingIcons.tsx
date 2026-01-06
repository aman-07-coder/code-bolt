'use client'

import { motion } from 'framer-motion'

export default function FloatingIcons() {
  return (
    <div className="fixed right-6 top-1/2 -translate-y-1/2 z-30 flex flex-col gap-4">
      {/* Sun Icon - Theme Toggle */}
      <motion.button
        whileHover={{ scale: 1.1, rotate: 15 }}
        whileTap={{ scale: 0.9 }}
        className="w-12 h-12 rounded-full border border-[#00ff88]/30 bg-black/50 backdrop-blur-sm flex items-center justify-center hover:bg-[#00ff88]/10 transition-colors"
      >
        <svg width="20" height="20" viewBox="0 0 20 20" fill="none" className="text-[#00ff88]">
          <circle cx="10" cy="10" r="4" stroke="currentColor" strokeWidth="1.5"/>
          <path d="M10 2V4M10 16V18M18 10H16M4 10H2M15.657 4.343L14.243 5.757M5.757 14.243L4.343 15.657M15.657 15.657L14.243 14.243M5.757 5.757L4.343 4.343" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
        </svg>
      </motion.button>

      {/* Gear Icon - Settings */}
      <motion.button
        whileHover={{ scale: 1.1, rotate: 90 }}
        whileTap={{ scale: 0.9 }}
        className="w-12 h-12 rounded-full border border-[#00ff88]/30 bg-black/50 backdrop-blur-sm flex items-center justify-center hover:bg-[#00ff88]/10 transition-colors"
      >
        <svg width="20" height="20" viewBox="0 0 20 20" fill="none" className="text-[#00ff88]">
          <path d="M10 12.5C11.3807 12.5 12.5 11.3807 12.5 10C12.5 8.61929 11.3807 7.5 10 7.5C8.61929 7.5 7.5 8.61929 7.5 10C7.5 11.3807 8.61929 12.5 10 12.5Z" stroke="currentColor" strokeWidth="1.5"/>
          <path d="M15.8333 10C15.8333 9.65833 15.875 9.325 15.95 9L17.6083 8.09167C17.75 8.00833 17.8083 7.83333 17.7417 7.68333L16.2417 4.325C16.175 4.175 16.0083 4.09167 15.85 4.13333L13.9917 4.60833C13.7083 4.29167 13.3917 4.00833 13.05 3.76667L12.8083 1.85C12.7833 1.68333 12.65 1.56667 12.4833 1.56667H7.51667C7.35 1.56667 7.21667 1.68333 7.19167 1.85L6.95 3.76667C6.60833 4.00833 6.29167 4.29167 6.00833 4.60833L4.15 4.13333C3.99167 4.09167 3.825 4.175 3.75833 4.325L2.25833 7.68333C2.19167 7.83333 2.25 8.00833 2.39167 8.09167L4.05 9C4.125 9.325 4.16667 9.65833 4.16667 10C4.16667 10.3417 4.125 10.675 4.05 11L2.39167 11.9083C2.25 11.9917 2.19167 12.1667 2.25833 12.3167L3.75833 15.675C3.825 15.825 3.99167 15.9083 4.15 15.8667L6.00833 15.3917C6.29167 15.7083 6.60833 15.9917 6.95 16.2333L7.19167 18.15C7.21667 18.3167 7.35 18.4333 7.51667 18.4333H12.4833C12.65 18.4333 12.7833 18.3167 12.8083 18.15L13.05 16.2333C13.3917 15.9917 13.7083 15.7083 13.9917 15.3917L15.85 15.8667C16.0083 15.9083 16.175 15.825 16.2417 15.675L17.7417 12.3167C17.8083 12.1667 17.75 11.9917 17.6083 11.9083L15.95 11C15.875 10.675 15.8333 10.3417 15.8333 10Z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      </motion.button>

      {/* Brain Icon */}
      <motion.div
        animate={{ y: [0, -10, 0] }}
        transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
        className="w-12 h-12 rounded-full border border-[#00ff88]/30 bg-black/50 backdrop-blur-sm flex items-center justify-center"
        style={{
          boxShadow: '0 0 20px rgba(0, 255, 136, 0.3)',
        }}
      >
        <svg width="20" height="20" viewBox="0 0 20 20" fill="none" className="text-[#00ff88]">
          <path d="M10 2C8.5 2 7.5 3 7.5 4.5C6.5 4.5 5.5 5.5 5.5 6.5C4.5 6.5 3.5 7.5 3.5 8.5C3.5 10.5 5 12 7 12.5C7.5 13.5 8.5 14.5 10 14.5C11.5 14.5 12.5 13.5 13 12.5C15 12 16.5 10.5 16.5 8.5C16.5 7.5 15.5 6.5 14.5 6.5C14.5 5.5 13.5 4.5 12.5 4.5C12.5 3 11.5 2 10 2Z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
          <path d="M7 12.5C6.5 13 6 13.5 5.5 14C5 14.5 4.5 15 4.5 15.5C4.5 16.5 5.5 17.5 6.5 17.5C7 17.5 7.5 17 8 16.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
          <path d="M13 12.5C13.5 13 14 13.5 14.5 14C15 14.5 15.5 15 15.5 15.5C15.5 16.5 14.5 17.5 13.5 17.5C13 17.5 12.5 17 12 16.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      </motion.div>
    </div>
  )
}

