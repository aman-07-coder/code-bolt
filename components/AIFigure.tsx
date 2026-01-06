'use client'

import { motion } from 'framer-motion'

export default function AIFigure() {
  return (
    <div className="relative w-full h-full flex items-center justify-center">
      {/* AI Neural Network Figure with Image */}
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1, delay: 0.5 }}
        className="relative w-full max-w-lg h-[600px] flex items-center justify-center"
      >
        {/* Background Glowing Particles */}
        <div className="absolute inset-0">
          {Array.from({ length: 30 }).map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-1 h-1 bg-white rounded-full"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
              }}
              animate={{
                opacity: [0, 1, 0],
                scale: [0.5, 1.5, 0.5],
              }}
              transition={{
                duration: 2 + Math.random() * 2,
                repeat: Infinity,
                delay: Math.random() * 2,
              }}
            />
          ))}
        </div>

        {/* Data Flow Lines */}
        <div className="absolute inset-0 overflow-hidden">
          {Array.from({ length: 5 }).map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-px h-32 bg-white/30"
              style={{
                left: `${70 + i * 5}%`,
                top: '30%',
                transform: `rotate(${i * 10}deg)`,
              }}
              animate={{
                opacity: [0, 0.6, 0],
                x: [0, 100],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                delay: i * 0.3,
              }}
            />
          ))}
        </div>

        {/* Main Image */}
        <motion.div
          className="relative z-10 w-full h-full"
          animate={{
            filter: [
              'drop-shadow(0 0 20px rgba(255, 255, 255, 0.3))',
              'drop-shadow(0 0 40px rgba(255, 255, 255, 0.5))',
              'drop-shadow(0 0 20px rgba(255, 255, 255, 0.3))',
            ],
          }}
          transition={{
            duration: 3,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        >
          <img
            src="/pic/ai-mobile.png"
            alt="AI Character"
            className="w-full h-full object-contain"
            style={{
              filter: 'drop-shadow(0 0 30px rgba(255, 255, 255, 0.4))',
            }}
          />
        </motion.div>

        {/* Orange/Amber Glow on Ear Area */}
        <motion.div
          className="absolute top-[25%] right-[15%] w-8 h-8 bg-[#ff6b35] rounded-full blur-xl z-20"
          animate={{
            opacity: [0.5, 0.8, 0.5],
            scale: [1, 1.3, 1],
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          style={{
            boxShadow: '0 0 30px rgba(255, 107, 53, 0.8)',
          }}
        />
      </motion.div>
    </div>
  )
}

