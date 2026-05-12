'use client'

import { useRef, useEffect } from 'react'

export default function ReadingProgress() {
  const barRef = useRef<HTMLDivElement>(null)
  const rafRef = useRef<number | null>(null)

  useEffect(() => {
    const updateProgress = () => {
      const scrollTop = window.scrollY
      const docHeight = document.documentElement.scrollHeight - window.innerHeight
      const scrollPercent = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0
      const width = Math.min(100, Math.max(0, scrollPercent))
      if (barRef.current) {
        barRef.current.style.width = `${width}%`
      }
      rafRef.current = null
    }

    const handleScroll = () => {
      // Use requestAnimationFrame for smooth 60fps updates
      if (rafRef.current === null) {
        rafRef.current = requestAnimationFrame(updateProgress)
      }
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    // Initial update
    updateProgress()

    return () => {
      window.removeEventListener('scroll', handleScroll)
      if (rafRef.current !== null) {
        cancelAnimationFrame(rafRef.current)
      }
    }
  }, [])

  return (
    <div className="fixed top-0 left-0 w-full h-[3px] z-[60]">
      {/* Background track */}
      <div className="absolute inset-0 bg-ink-100/50" />
      {/* Progress bar with gradient and glow */}
      <div
        ref={barRef}
        className="relative h-full bg-gradient-to-r from-clay-400 via-clay-500 to-clay-600 transition-[width] duration-75 ease-linear shadow-[0_0_8px_rgba(162,163,176,0.4)]"
        style={{ width: '0%' }}
      />
    </div>
  )
}
