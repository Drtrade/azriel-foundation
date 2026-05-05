/**
 * animations.js
 *
 * Shared Framer Motion animation variant definitions used
 * across all page components and UI elements.
 *
 * Centralising variants here ensures:
 * - Visual consistency across all animated sections
 * - Single point of change for timing/easing adjustments
 * - Reduced cognitive overhead in component files
 *
 * Design principle: animations are subtle and purposeful —
 * they guide attention rather than distract from content.
 */

// ─── Fade & Slide Up ─────────────────────────────────────────────────────────

/**
 * Standard fade-up reveal variant.
 * Used for section headings, body paragraphs, and standalone elements.
 */
export const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] },
  },
}

/**
 * Fade-in without vertical movement.
 * Used for decorative elements and backgrounds.
 */
export const fadeIn = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { duration: 0.5, ease: 'easeOut' },
  },
}

/**
 * Slide in from the left.
 * Used for accent bars, decorative lines.
 */
export const slideInLeft = {
  hidden: { opacity: 0, x: -32 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] },
  },
}

// ─── Container / Stagger Parent ───────────────────────────────────────────────

/**
 * Stagger container variant.
 * Apply to a parent element; children animate in sequence.
 *
 * @param {number} staggerChildren - Delay between each child (seconds)
 * @param {number} delayChildren - Initial delay before first child (seconds)
 */
export const staggerContainer = (staggerChildren = 0.1, delayChildren = 0) => ({
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren, delayChildren },
  },
})

/**
 * Individual item within a stagger container.
 * Inherits timing from the parent staggerContainer.
 */
export const staggerItem = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] },
  },
}

// ─── Scale ───────────────────────────────────────────────────────────────────

/**
 * Scale-in from slightly smaller.
 * Used for card entrances in grids.
 */
export const scaleIn = {
  hidden: { opacity: 0, scale: 0.94 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] },
  },
}

// ─── Hover / Interaction ──────────────────────────────────────────────────────

/**
 * Standard hover lift for interactive cards.
 */
export const hoverLift = {
  rest: { y: 0, boxShadow: '0 2px 8px rgba(0,0,0,0.06)' },
  hover: {
    y: -6,
    boxShadow: '0 16px 40px rgba(0,0,0,0.12)',
    transition: { duration: 0.25, ease: 'easeOut' },
  },
}

/**
 * Tap/press scale for buttons and interactive elements.
 */
export const tapScale = { scale: 0.97, transition: { duration: 0.1 } }
