/**
 * useNavScroll.js
 *
 * Tracks window scroll position to determine whether
 * the user has scrolled past the initial viewport edge.
 * Used by Navbar to apply a solid background on scroll.
 *
 * @returns {boolean} scrolled - True when window.scrollY > 20
 */

import { useEffect, useState } from 'react'

export function useNavScroll(threshold = 20) {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > threshold)

    // Check initial position (e.g., on page refresh mid-scroll)
    handleScroll()

    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [threshold])

  return scrolled
}
