import { useEffect, useRef, type CSSProperties, type ReactNode } from 'react'
import rough from 'roughjs'

type FillStyle =
  | 'hachure'
  | 'solid'
  | 'zigzag'
  | 'cross-hatch'
  | 'dots'
  | 'dashed'
  | 'zigzag-line'

type RoughBoxProps = {
  children?: ReactNode
  className?: string
  style?: CSSProperties
  fill?: string
  stroke?: string
  strokeWidth?: number
  fillStyle?: FillStyle
  roughness?: number
  bowing?: number
  padding?: string
  seed?: number
}

export function RoughBox({
  children,
  className = '',
  style,
  fill = 'transparent',
  stroke = '#1e293b',
  strokeWidth = 2,
  fillStyle = 'solid',
  roughness = 1.4,
  bowing = 1.8,
  padding,
  seed,
}: RoughBoxProps) {
  const wrapRef = useRef<HTMLDivElement>(null)
  const svgRef = useRef<SVGSVGElement>(null)

  useEffect(() => {
    const el = wrapRef.current
    const svg = svgRef.current
    if (!el || !svg) return

    const draw = () => {
      const { width, height } = el.getBoundingClientRect()
      if (width < 4 || height < 4) return

      svg.setAttribute('width', String(width))
      svg.setAttribute('height', String(height))
      svg.setAttribute('viewBox', `0 0 ${width} ${height}`)
      while (svg.firstChild) svg.removeChild(svg.firstChild)

      const rc = rough.svg(svg)
      const node = rc.rectangle(3, 3, width - 6, height - 6, {
        roughness,
        bowing,
        stroke,
        strokeWidth,
        fill,
        fillStyle,
        fillWeight: 1.2,
        hachureGap: 8,
        seed: seed ?? Math.floor(width + height),
      })
      svg.appendChild(node)
    }

    draw()
    const ro = new ResizeObserver(draw)
    ro.observe(el)
    return () => ro.disconnect()
  }, [fill, stroke, strokeWidth, fillStyle, roughness, bowing, seed])

  return (
    <div
      ref={wrapRef}
      className={`rough-box ${className}`}
      style={{ position: 'relative', padding, ...style }}
    >
      <svg
        ref={svgRef}
        aria-hidden
        className="rough-box__stroke"
      />
      <div className="rough-box__content">{children}</div>
    </div>
  )
}
