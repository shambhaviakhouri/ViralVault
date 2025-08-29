"use client"

import { useEffect, useRef, useState } from "react"

/**
 * DynamicBackground
 * Renders a cursor-following radial glow. Place inside a relatively positioned parent.
 * Example:
 *  <div className="relative">
 *    <DynamicBackground />
 *    ...content...
 *  </div>
 */
export default function DynamicBackground({
  className = "",
  color = "37 99 235", // Tailwind blue-600 rgb
  radius = 600,
  baseOpacity = 0.25,
  hoverOpacity = 0.6,
}: {
  className?: string
  color?: string // R G B string
  radius?: number
  baseOpacity?: number
  hoverOpacity?: number
}) {
  const [pos, setPos] = useState({ x: 0, y: 0 })
  const [isMoving, setIsMoving] = useState(false)
  const timer = useRef<number | null>(null)

  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      setPos({ x: e.clientX, y: e.clientY })
      setIsMoving(true)
      if (timer.current) window.clearTimeout(timer.current)
      timer.current = window.setTimeout(() => setIsMoving(false), 1500)
    }
    window.addEventListener("mousemove", onMove)
    return () => window.removeEventListener("mousemove", onMove)
  }, [])

  const opacity = isMoving ? hoverOpacity : baseOpacity

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 -z-10 transition-opacity duration-500 ${className}`}
      style={{
        background: `radial-gradient(${radius}px circle at ${pos.x}px ${pos.y}px, rgba(${color}, ${opacity}), transparent 60%)`,
      }}
    />
  )
}
