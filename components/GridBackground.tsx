'use client'

import { useEffect, useRef } from 'react'

export default function GridBackground() {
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

    const drawGrid = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      // Subtle gray grid like second image
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.05)'
      ctx.lineWidth = 1

      const gridSize = 50
      const perspective = 1000
      const centerX = canvas.width / 2
      const centerY = canvas.height / 2

      // Draw subtle 3D perspective grid
      for (let i = -30; i <= 30; i++) {
        // Horizontal lines - subtle gray
        const y = centerY + i * gridSize
        const scale = perspective / (perspective + Math.abs(i * gridSize) * 0.5)
        const width = canvas.width * scale

        ctx.beginPath()
        ctx.moveTo((canvas.width - width) / 2, y)
        ctx.lineTo((canvas.width + width) / 2, y)
        ctx.stroke()

        // Vertical lines - subtle gray
        const x = centerX + i * gridSize
        const height = canvas.height * scale
        ctx.beginPath()
        ctx.moveTo(x, (canvas.height - height) / 2)
        ctx.lineTo(x, (canvas.height + height) / 2)
        ctx.stroke()
      }
    }

    drawGrid()
    const interval = setInterval(drawGrid, 100)

    return () => {
      window.removeEventListener('resize', setCanvasSize)
      clearInterval(interval)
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

