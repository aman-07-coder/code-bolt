'use client'

interface SectionIndicatorProps {
  current: number
  total: number
}

export default function SectionIndicator({ current, total }: SectionIndicatorProps) {
  return (
    <div className="fixed top-1/2 left-6 transform -translate-y-1/2 z-40 hidden lg:block">
      <div className="text-white/60 text-sm font-mono">
        <span className="text-white/40">[</span>
        {String(current).padStart(2, '0')} / {String(total).padStart(2, '0')}
        <span className="text-white/40">]</span>
      </div>
    </div>
  )
}

