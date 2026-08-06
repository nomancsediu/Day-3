import { useEffect, useRef, type ReactNode } from 'react'
import rough from 'roughjs'

type RoughCircleProps = {
  children?: ReactNode
  size?: number
  fill?: string
  stroke?: string
  className?: string
  seed?: number
}

export function RoughCircle({
  children,
  size = 44,
  fill = '#0f172a',
  stroke = '#0f172a',
  className = '',
  seed = 7,
}: RoughCircleProps) {
  const svgRef = useRef<SVGSVGElement>(null)

  useEffect(() => {
    const svg = svgRef.current
    if (!svg) return
    while (svg.firstChild) svg.removeChild(svg.firstChild)
    const rc = rough.svg(svg)
    const node = rc.circle(size / 2, size / 2, size - 6, {
      roughness: 1.5,
      bowing: 1.6,
      stroke,
      strokeWidth: 2,
      fill,
      fillStyle: 'solid',
      seed,
    })
    svg.appendChild(node)
  }, [size, fill, stroke, seed])

  return (
    <div
      className={`rough-circle ${className}`}
      style={{ width: size, height: size, position: 'relative', flexShrink: 0 }}
    >
      <svg
        ref={svgRef}
        width={size}
        height={size}
        aria-hidden
        style={{ position: 'absolute', inset: 0 }}
      />
      <div
        style={{
          position: 'relative',
          zIndex: 1,
          width: '100%',
          height: '100%',
          display: 'grid',
          placeItems: 'center',
        }}
      >
        {children}
      </div>
    </div>
  )
}
