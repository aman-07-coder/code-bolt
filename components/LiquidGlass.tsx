'use client'

import { useEffect, useState } from 'react'

export default function LiquidGlass() {
  const [position, setPosition] = useState({ x: 0, y: 0 })
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    let animationFrame: number
    let targetX = 0
    let targetY = 0
    let currentX = 0
    let currentY = 0

    const handleMouseMove = (e: MouseEvent) => {
      targetX = e.clientX
      targetY = e.clientY
      setIsVisible(true)
    }

    const handleMouseLeave = () => {
      setIsVisible(false)
    }

    const animate = () => {
      // Smooth interpolation for cursor following
      currentX += (targetX - currentX) * 0.15
      currentY += (targetY - currentY) * 0.15
      
      setPosition({
        x: currentX,
        y: currentY,
      })

      animationFrame = requestAnimationFrame(animate)
    }

    animate()

    window.addEventListener('mousemove', handleMouseMove)
    document.addEventListener('mouseleave', handleMouseLeave)

    return () => {
      window.removeEventListener('mousemove', handleMouseMove)
      document.removeEventListener('mouseleave', handleMouseLeave)
      cancelAnimationFrame(animationFrame)
    }
  }, [])

  return (
    <div
      className="fixed pointer-events-none z-50"
      style={{
        left: `${position.x}px`,
        top: `${position.y}px`,
        transform: 'translate(-50%, -50%)',
        opacity: isVisible ? 1 : 0,
        transition: 'opacity 0.15s ease-out',
        width: '80px',
        height: '80px',
      }}
    >
      {/* Main glass bubble */}
      <div
        className="absolute inset-0 rounded-full"
        style={{
          background: `
            radial-gradient(circle at 30% 30%, rgba(255, 255, 255, 0.5) 0%, transparent 50%),
            radial-gradient(circle at 70% 70%, rgba(147, 51, 234, 0.15) 0%, transparent 50%),
            radial-gradient(circle, rgba(255, 255, 255, 0.15) 0%, rgba(255, 255, 255, 0.08) 40%, transparent 75%)
          `,
          backdropFilter: 'blur(15px) saturate(180%)',
          WebkitBackdropFilter: 'blur(15px) saturate(180%)',
          border: '1px solid rgba(255, 255, 255, 0.25)',
          boxShadow: `
            0 0 20px rgba(255, 255, 255, 0.15),
            inset 0 0 15px rgba(255, 255, 255, 0.1),
            0 0 30px rgba(147, 51, 234, 0.2),
            inset -10px -10px 20px rgba(0, 0, 0, 0.15)
          `,
        }}
      />
      
      {/* Chromatic aberration / Iridescent edge */}
      <div
        className="absolute inset-0 rounded-full"
        style={{
          background: `
            conic-gradient(
              from 0deg,
              rgba(255, 0, 150, 0.2) 0deg,
              rgba(0, 150, 255, 0.2) 90deg,
              rgba(150, 255, 0, 0.2) 180deg,
              rgba(255, 150, 0, 0.2) 270deg,
              rgba(255, 0, 150, 0.2) 360deg
            )
          `,
          mask: 'radial-gradient(circle, transparent 75%, black 88%, black 100%)',
          WebkitMask: 'radial-gradient(circle, transparent 75%, black 88%, black 100%)',
          mixBlendMode: 'overlay',
        }}
      />
      
      {/* Highlight reflection */}
      <div
        className="absolute rounded-full"
        style={{
          width: '35px',
          height: '35px',
          top: '20%',
          left: '25%',
          background: 'radial-gradient(circle, rgba(255, 255, 255, 0.7) 0%, transparent 70%)',
          filter: 'blur(6px)',
        }}
      />
      
      {/* Inner glow */}
      <div
        className="absolute inset-0 rounded-full"
        style={{
          background: 'radial-gradient(circle at 50% 50%, rgba(147, 51, 234, 0.12) 0%, transparent 65%)',
          transform: 'scale(0.85)',
        }}
      />
      
      {/* Distortion effect overlay */}
      <div
        className="absolute inset-0 rounded-full"
        style={{
          background: `
            radial-gradient(circle at 30% 30%, rgba(255, 255, 255, 0.08) 0%, transparent 45%),
            radial-gradient(circle at 70% 70%, rgba(147, 51, 234, 0.08) 0%, transparent 45%)
          `,
          mixBlendMode: 'screen',
        }}
      />
    </div>
  )
}
