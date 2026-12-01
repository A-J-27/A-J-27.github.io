import { useEffect, useRef, useState } from 'react'
import { Pause, Play } from 'lucide-react'

export function NeuralGlobe() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const [paused, setPaused] = useState(false)
  const rotationRef = useRef(0)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const context = canvas.getContext('2d')
    if (!context) return
    const ctx = context
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)')
    const parent = canvas.parentElement!
    let size = 500
    let frame = 0
    let previousTime = 0
    let visible = true
    let disposed = false
    const points = Array.from({ length: 270 }, (_, i) => {
      const y = 1 - (i / 269) * 2
      const radius = Math.sqrt(1 - y * y)
      const theta = Math.PI * (3 - Math.sqrt(5)) * i
      return { x: Math.cos(theta) * radius, y, z: Math.sin(theta) * radius }
    })
    const edges: [number, number][] = []
    for (let i = 0; i < points.length; i++) {
      for (let j = i + 1; j < points.length; j++) {
        const a = points[i],
          b = points[j]
        if (Math.hypot(a.x - b.x, a.y - b.y, a.z - b.z) < 0.278)
          edges.push([i, j])
      }
    }

    function render(time: number) {
      if (disposed) return
      const delta = previousTime ? Math.min(time - previousTime, 40) : 0
      previousTime = time
      if (!paused && !reducedMotion.matches && visible && !document.hidden)
        rotationRef.current += delta * 0.00007
      if (visible && !document.hidden) {
        ctx.clearRect(0, 0, size, size)
        const centerX = size * 0.5,
          centerY = size * 0.49,
          radius = size * 0.335
        const angle = rotationRef.current + 0.3
        const projected = points.map((point) => {
          const x = point.x * Math.cos(angle) - point.z * Math.sin(angle)
          const z = point.x * Math.sin(angle) + point.z * Math.cos(angle)
          const y = point.y * Math.cos(-0.22) - z * Math.sin(-0.22)
          const depth = point.y * Math.sin(-0.22) + z * Math.cos(-0.22)
          const scale = 3.5 / (3.5 - depth * 0.24)
          return {
            x: centerX + x * radius * scale,
            y: centerY + y * radius * scale,
            z: depth,
          }
        })
        ctx.lineWidth = 0.65
        edges.forEach(([i, j]) => {
          const a = projected[i],
            b = projected[j]
          const depth = (a.z + b.z + 2) / 4
          ctx.strokeStyle = `rgba(181, 223, 159, ${0.035 + depth * 0.24})`
          ctx.beginPath()
          ctx.moveTo(a.x, a.y)
          ctx.lineTo(b.x, b.y)
          ctx.stroke()
        })
        projected.forEach((point, i) => {
          const depth = (point.z + 1) / 2
          ctx.fillStyle = `rgba(195, 240, 169, ${0.12 + depth * 0.8})`
          ctx.beginPath()
          ctx.arc(
            point.x,
            point.y,
            (i % 13 === 0 ? 2.35 : 1.2) * (0.55 + depth * 0.6),
            0,
            Math.PI * 2,
          )
          ctx.fill()
          if (i % 37 === 0 && point.z > 0) {
            ctx.strokeStyle = 'rgba(195, 240, 169, 0.22)'
            ctx.beginPath()
            ctx.arc(point.x, point.y, 5.5, 0, Math.PI * 2)
            ctx.stroke()
          }
        })
      }
      if (!paused && !reducedMotion.matches && visible && !document.hidden)
        frame = requestAnimationFrame(render)
    }

    function resize() {
      size = parent.clientWidth
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      canvas!.width = Math.round(size * dpr)
      canvas!.height = Math.round(size * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      if (paused || reducedMotion.matches) render(0)
    }
    function restart() {
      cancelAnimationFrame(frame)
      previousTime = 0
      render(0)
    }
    const observer = new ResizeObserver(resize)
    observer.observe(parent)
    const visibilityObserver = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      restart()
    })
    visibilityObserver.observe(canvas)
    const onVisibilityChange = () => {
      restart()
    }
    document.addEventListener('visibilitychange', onVisibilityChange)
    reducedMotion.addEventListener('change', restart)
    resize()
    render(0)
    return () => {
      disposed = true
      cancelAnimationFrame(frame)
      observer.disconnect()
      visibilityObserver.disconnect()
      document.removeEventListener('visibilitychange', onVisibilityChange)
      reducedMotion.removeEventListener('change', restart)
    }
  }, [paused])

  return (
    <div className="neural-globe">
      <div className="globe-grid" aria-hidden="true" />
      <div className="orbit orbit-one" aria-hidden="true">
        <span />
      </div>
      <div className="orbit orbit-two" aria-hidden="true" />
      <div className="globe-cross cross-top" aria-hidden="true">
        +
      </div>
      <div className="globe-cross cross-bottom" aria-hidden="true">
        +
      </div>
      <canvas
        ref={canvasRef}
        className="globe-canvas"
        role="img"
        aria-label="A slowly rotating network of connected nodes, representing curiosity and machine learning"
      />
      <span className="globe-center-label mono" aria-hidden="true">
        AJ<span>EST. 2026</span>
      </span>
      <button
        type="button"
        className="globe-pause"
        aria-label={paused ? 'Play globe animation' : 'Pause globe animation'}
        aria-pressed={paused}
        onClick={() => setPaused(!paused)}
      >
        {paused ? <Play size={12} /> : <Pause size={12} />}
      </button>
    </div>
  )
}
