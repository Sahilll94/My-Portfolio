"use client"

import React, { useEffect, useRef } from "react"

import { cn } from "@/lib/utils"

interface FlickeringGridProps extends React.HTMLAttributes<HTMLDivElement> {
  squareSize?: number
  gridGap?: number
  flickerChance?: number
  color?: string
  width?: number
  height?: number
  className?: string
  maxOpacity?: number
}

export const FlickeringGrid: React.FC<FlickeringGridProps> = ({
  squareSize = 4,
  gridGap = 6,
  flickerChance = 0.3,
  color,
  width,
  height,
  className,
  maxOpacity = 0.3,
  ...props
}) => {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const container = containerRef.current
    const ctx = canvas?.getContext("2d")
    if (!canvas || !container || !ctx) return

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)")
    const interval = 80
    const step = squareSize + gridGap
    let columns = 0
    let cells = 0
    let visible = false
    let timer: number | undefined

    const paint = (index: number) => {
      const x = (index % columns) * step
      const y = Math.floor(index / columns) * step
      ctx.clearRect(x, y, squareSize, squareSize)
      ctx.globalAlpha = Math.random() * maxOpacity
      ctx.fillRect(x, y, squareSize, squareSize)
    }

    const redraw = () => {
      if (!visible || document.hidden) return
      const w = width ?? container.clientWidth
      const h = height ?? container.clientHeight
      const dpr = window.devicePixelRatio || 1
      canvas.width = Math.round(w * dpr)
      canvas.height = Math.round(h * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      ctx.fillStyle = getComputedStyle(canvas).color
      columns = Math.floor(w / step)
      cells = columns * Math.floor(h / step)
      for (let i = 0; i < cells; i++) paint(i)
    }

    const flicker = () => {
      const changes = Math.round(cells * flickerChance * interval / 1000)
      for (let i = 0; i < changes; i++) paint(Math.floor(Math.random() * cells))
    }

    const sync = () => {
      window.clearInterval(timer)
      if (!visible || document.hidden) return
      redraw()
      if (!reducedMotion.matches && flickerChance > 0) {
        timer = window.setInterval(flicker, interval)
      }
    }

    const intersection = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      sync()
    })
    const resize = new ResizeObserver(redraw)
    const theme = new MutationObserver(redraw)
    intersection.observe(container)
    resize.observe(container)
    theme.observe(document.documentElement, { attributeFilter: ["class"] })
    reducedMotion.addEventListener("change", sync)
    document.addEventListener("visibilitychange", sync)

    return () => {
      window.clearInterval(timer)
      intersection.disconnect()
      resize.disconnect()
      theme.disconnect()
      reducedMotion.removeEventListener("change", sync)
      document.removeEventListener("visibilitychange", sync)
    }
  }, [color, flickerChance, gridGap, height, maxOpacity, squareSize, width])

  return (
    <div ref={containerRef} className={cn("h-full w-full", className)} {...props}>
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="pointer-events-none block size-full"
        style={{ color: color ?? "var(--foreground)" }}
      />
    </div>
  )
}

