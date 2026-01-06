'use client'

import { useEffect, useRef } from 'react'

export default function WarpSpeed() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const setCanvasSize = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
    }
    setCanvasSize()
    window.addEventListener('resize', setCanvasSize)

    const lines: Array<{ x: number; y: number; length: number; speed: number; opacity: number }> = []
    const lineCount = 100

    for (let i = 0; i < lineCount; i++) {
      lines.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        length: Math.random() * 200 + 50,
        speed: Math.random() * 3 + 1,
        opacity: Math.random() * 0.5 + 0.2,
      })
    }

    let animationFrameId: number
    const centerX = canvas.width / 2
    const centerY = canvas.height / 2

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.3)'
      ctx.lineWidth = 1

      lines.forEach((line) => {
        const dx = line.x - centerX
        const dy = line.y - centerY
        const distance = Math.sqrt(dx * dx + dy * dy)
        const angle = Math.atan2(dy, dx)

        line.x += Math.cos(angle) * line.speed
        line.y += Math.sin(angle) * line.speed

        if (
          line.x < -100 ||
          line.x > canvas.width + 100 ||
          line.y < -100 ||
          line.y > canvas.height + 100
        ) {
          line.x = centerX + (Math.random() - 0.5) * 200
          line.y = centerY + (Math.random() - 0.5) * 200
        }

        const endX = line.x + Math.cos(angle) * line.length
        const endY = line.y + Math.sin(angle) * line.length

        ctx.beginPath()
        ctx.moveTo(line.x, line.y)
        ctx.lineTo(endX, endY)
        ctx.stroke()
      })

      animationFrameId = requestAnimationFrame(animate)
    }

    animate()

    return () => {
      window.removeEventListener('resize', setCanvasSize)
      cancelAnimationFrame(animationFrameId)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 w-full h-full pointer-events-none z-0"
      style={{ background: 'transparent' }}
    />
  )
}

