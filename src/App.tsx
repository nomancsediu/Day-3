import { useCallback, useEffect, useRef, useState, type TouchEvent } from 'react'
import { SLIDES_OOP as SLIDES } from './components/SlidesOOP'
import './App.css'

export default function App() {
  const [index, setIndex] = useState(0)
  const [dir, setDir] = useState<'next' | 'prev'>('next')
  const [animKey, setAnimKey] = useState(0)
  const total = SLIDES.length
  const Current = SLIDES[index]
  const indexRef = useRef(index)
  const touchStart = useRef<{ x: number; y: number } | null>(null)
  indexRef.current = index

  const go = useCallback(
    (next: number) => {
      const clamped = Math.max(0, Math.min(total - 1, next))
      if (clamped === indexRef.current) return
      setDir(clamped > indexRef.current ? 'next' : 'prev')
      setIndex(clamped)
      setAnimKey((k) => k + 1)
    },
    [total],
  )

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight' || e.key === ' ' || e.key === 'PageDown') {
        e.preventDefault()
        go(indexRef.current + 1)
      } else if (e.key === 'ArrowLeft' || e.key === 'PageUp') {
        e.preventDefault()
        go(indexRef.current - 1)
      } else if (e.key === 'Home') {
        go(0)
      } else if (e.key === 'End') {
        go(total - 1)
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [go, total])

  const onTouchStart = (e: TouchEvent) => {
    const t = e.changedTouches[0]
    touchStart.current = { x: t.clientX, y: t.clientY }
  }

  const onTouchEnd = (e: TouchEvent) => {
    if (!touchStart.current) return
    const target = e.target as HTMLElement | null
    if (target?.closest('.roadmap-track, .checklist-grid, .step-points, .card-row')) {
      touchStart.current = null
      return
    }

    const t = e.changedTouches[0]
    const dx = t.clientX - touchStart.current.x
    const dy = t.clientY - touchStart.current.y
    touchStart.current = null

    if (Math.abs(dx) < 64 || Math.abs(dx) < Math.abs(dy) * 1.35) return

    if (dx < 0) go(indexRef.current + 1)
    else go(indexRef.current - 1)
  }

  return (
    <div
      className="deck"
      onTouchStart={onTouchStart}
      onTouchEnd={onTouchEnd}
    >
      <div
        key={animKey}
        className={`slide-stage slide-stage--${dir}`}
      >
        <Current />
      </div>

      <nav className="deck-nav" aria-label="Slide navigation">
        <button
          type="button"
          className="nav-btn"
          onClick={() => go(index - 1)}
          disabled={index === 0}
          aria-label="Previous slide"
        >
          ←
        </button>

        <div className="dots">
          {SLIDES.map((_, i) => (
            <button
              key={i}
              type="button"
              className={`dot ${i === index ? 'is-active' : ''}`}
              onClick={() => go(i)}
              aria-label={`Go to slide ${i + 1}`}
              aria-current={i === index}
            />
          ))}
        </div>

        <button
          type="button"
          className="nav-btn"
          onClick={() => go(index + 1)}
          disabled={index === total - 1}
          aria-label="Next slide"
        >
          →
        </button>

        <span className="counter">
          {String(index + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
        </span>
      </nav>
    </div>
  )
}
