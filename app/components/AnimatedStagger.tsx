'use client'

import { useRef, useEffect, cloneElement, ReactElement, useState, useCallback } from 'react'

interface Props {
  children: ReactElement
  delay?: number
  /** Animation class to apply when visible */
  animation?: string
  /** If true, uses IntersectionObserver to trigger on scroll */
  scrollTrigger?: boolean
  /** IntersectionObserver threshold */
  threshold?: number
  /** Additional CSS classes */
  className?: string
}

export default function AnimatedStagger({
  children,
  delay = 0,
  animation = 'animate-fade-in-up',
  scrollTrigger = false,
  threshold = 0.1,
  className = '',
}: Props) {
  const ref = useRef<HTMLElement>(null)
  const [isVisible, setIsVisible] = useState(!scrollTrigger)
  const [hasAnimated, setHasAnimated] = useState(false)

  // Intersection Observer for scroll-triggered animations
  useEffect(() => {
    if (!scrollTrigger) {
      setIsVisible(true)
      return
    }

    const element = ref.current
    if (!element) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
          setHasAnimated(true)
          observer.unobserve(element)
        }
      },
      { threshold, rootMargin: '0px 0px -50px 0px' }
    )

    observer.observe(element)

    return () => observer.disconnect()
  }, [scrollTrigger, threshold])

  // Apply animation delay
  useEffect(() => {
    if (ref.current && isVisible) {
      ref.current.style.animationDelay = `${delay}ms`
      ref.current.style.animationFillMode = 'both'
    }
  }, [delay, isVisible])

  const combinedClassName = [
    className,
    isVisible ? animation : 'opacity-0',
    hasAnimated ? '' : '',
  ]
    .filter(Boolean)
    .join(' ')

  // Clone the child element with our ref and classes
  const child = cloneElement(children, {
    ref,
    className: children.props.className
      ? `${children.props.className} ${combinedClassName}`
      : combinedClassName,
  })

  return child
}