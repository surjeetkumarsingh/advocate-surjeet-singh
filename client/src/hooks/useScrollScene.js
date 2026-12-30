import { useEffect } from 'react'

export const clamp = (v) => Math.min(1, Math.max(0, v))
/** Progress of p between a and b, as 0..1. */
export const part = (p, a, b) => clamp((p - a) / (b - a))
export const ease = (t) => (t < 0.5 ? 2 * t * t : 1 - (2 - 2 * t) ** 2 / 2)
export const prefersReducedMotion = () => matchMedia('(prefers-reduced-motion: reduce)').matches

/**
 * Ties CSS variables on an element to the scroll position, without re-rendering.
 * measure(rect, viewportHeight) returns 0..1; paint(progress) returns the variables.
 * Define both outside the component so they stay the same between renders.
 */
export function useScrollScene(ref, measure, paint) {
  useEffect(() => {
    const el = ref.current
    const still = prefersReducedMotion()
    let now = null
    let frame = 0

    const draw = () => {
      frame = 0
      const target = still ? 1 : clamp(measure(el.getBoundingClientRect(), innerHeight))
      now = now === null ? target : now + (target - now) * 0.15
      if (Math.abs(target - now) < 0.0005) now = target
      for (const [key, value] of Object.entries(paint(now))) el.style.setProperty(key, value.toFixed(4))
      if (now !== target) request()
    }
    const request = () => {
      if (!frame) frame = requestAnimationFrame(draw)
    }

    draw()
    addEventListener('scroll', request, { passive: true })
    addEventListener('resize', request)
    return () => {
      cancelAnimationFrame(frame)
      removeEventListener('scroll', request)
      removeEventListener('resize', request)
    }
  }, [ref, measure, paint])
}
