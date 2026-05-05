/**
 * useScrollReveal.js
 *
 * Custom React hook that uses the Intersection Observer API
 * to detect when elements enter the viewport, enabling
 * scroll-triggered reveal animations via Framer Motion.
 *
 * @returns {Object} ref - Attach to the target element
 * @returns {boolean} isVisible - True when element is in viewport
 *
 * @example
 *   const { ref, isVisible } = useScrollReveal()
 *   <div ref={ref}>...</div>
 *   // pass isVisible to Framer Motion's `animate` prop
 */

import { useEffect, useRef, useState } from 'react'

/**
 * useScrollReveal
 *
 * Observes a DOM element and reports when it becomes visible
 * within the viewport. Uses a 15% visibility threshold so the
 * animation triggers before the element is fully in view.
 *
 * @param {number} [threshold=0.15] - Fraction of element visible before triggering
 * @param {string} [rootMargin='0px'] - Margin around the root viewport
 * @returns {{ ref: React.RefObject, isVisible: boolean }}
 */
export function useScrollReveal(threshold = 0.15, rootMargin = '0px') {
  const ref = useRef(null)
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const element = ref.current
    if (!element) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
          // Disconnect after first trigger — animate-once behaviour
          observer.disconnect()
        }
      },
      { threshold, rootMargin }
    )

    observer.observe(element)

    // Cleanup: disconnect observer on unmount
    return () => observer.disconnect()
  }, [threshold, rootMargin])

  return { ref, isVisible }
}
