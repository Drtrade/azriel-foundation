/**
 * ui/index.jsx
 *
 * Barrel file exporting all reusable UI primitive components.
 *
 * Components exported:
 * - SectionWrapper     — consistent section padding + max-width container
 * - PageHero           — dark green hero banner for inner pages
 * - GoldBar            — decorative gold accent divider line
 * - SectionLabel       — small uppercase overline category label
 * - RevealWrapper      — Framer Motion scroll-reveal container
 * - PullQuote          — styled editorial pull quote block
 * - CTABanner          — full-width call-to-action section
 */

import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { useScrollReveal } from '../../hooks/useScrollReveal'
import { fadeUp, staggerContainer } from '../../utils/animations'

// ─── SectionWrapper ───────────────────────────────────────────────────────────

/**
 * Consistent vertical padding and max-width container for every section.
 *
 * @param {Object} props
 * @param {React.ReactNode} props.children - Section content
 * @param {string} [props.className] - Additional Tailwind classes
 * @param {string} [props.bg] - Background class (default: 'bg-white')
 * @param {string} [props.id] - HTML id for anchor links
 * @returns {JSX.Element}
 */
export function SectionWrapper({ children, className = '', bg = 'bg-white', id }) {
  return (
    <section id={id} className={`section-padding ${bg} ${className}`}>
      <div className="container-site">{children}</div>
    </section>
  )
}

// ─── PageHero ─────────────────────────────────────────────────────────────────

/**
 * Full-width dark green hero banner for inner pages.
 * Renders the page title and an optional subtitle/breadcrumb.
 *
 * @param {Object} props
 * @param {string} props.title - Main page heading (H1)
 * @param {string} [props.subtitle] - Supporting text beneath the title
 * @param {string} [props.label] - Overline label text (category)
 * @returns {JSX.Element}
 */
export function PageHero({ title, subtitle, label }) {
  return (
    <div className="page-hero-bg pt-32 pb-16 md:pt-40 md:pb-20">
      <div className="container-site">
        {label && (
          <motion.p
            className="section-label mb-4"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            {label}
          </motion.p>
        )}
        <motion.h1
          className="font-display font-medium text-4xl sm:text-5xl lg:text-6xl text-white leading-tight max-w-3xl"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
        >
          {title}
        </motion.h1>
        {subtitle && (
          <motion.p
            className="font-body text-white/60 text-lg mt-4 max-w-2xl leading-relaxed"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            {subtitle}
          </motion.p>
        )}
        {/* Gold accent line below heading */}
        <motion.div
          className="gold-bar mt-8"
          initial={{ scaleX: 0, originX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 0.5, delay: 0.35 }}
        />
      </div>
    </div>
  )
}

// ─── GoldBar ──────────────────────────────────────────────────────────────────

/**
 * Decorative horizontal gold accent bar.
 * Used beneath section labels to introduce content blocks.
 *
 * @param {Object} props
 * @param {string} [props.className] - Additional Tailwind classes
 * @returns {JSX.Element}
 */
export function GoldBar({ className = '' }) {
  return <div className={`gold-bar ${className}`} aria-hidden="true" />
}

// ─── SectionLabel ─────────────────────────────────────────────────────────────

/**
 * Small uppercase tracking label used as an overline above section headings.
 *
 * @param {Object} props
 * @param {string} props.children - Label text
 * @param {string} [props.className] - Additional Tailwind classes
 * @param {'dark'|'light'} [props.variant] - 'dark' for light backgrounds, 'light' for dark backgrounds
 * @returns {JSX.Element}
 */
export function SectionLabel({ children, className = '', variant = 'dark' }) {
  const colorClass = variant === 'light' ? 'text-gold-300' : 'text-gold-500'
  return (
    <p className={`section-label ${colorClass} ${className}`}>
      {children}
    </p>
  )
}

// ─── RevealWrapper ────────────────────────────────────────────────────────────

/**
 * Scroll-triggered reveal container using Framer Motion.
 * Wraps children in a motion.div that animates when the element
 * enters the viewport, using the useScrollReveal hook.
 *
 * @param {Object} props
 * @param {React.ReactNode} props.children - Content to reveal
 * @param {number} [props.delay] - Animation delay in seconds
 * @param {string} [props.className] - Additional Tailwind classes
 * @param {'fadeUp'|'stagger'} [props.type] - Animation type
 * @returns {JSX.Element}
 */
export function RevealWrapper({ children, delay = 0, className = '', type = 'fadeUp' }) {
  const { ref, isVisible } = useScrollReveal()

  const variants = type === 'stagger'
    ? staggerContainer(0.1, delay)
    : {
        hidden: fadeUp.hidden,
        visible: { ...fadeUp.visible, transition: { ...fadeUp.visible.transition, delay } },
      }

  return (
    <motion.div
      ref={ref}
      variants={variants}
      initial="hidden"
      animate={isVisible ? 'visible' : 'hidden'}
      className={className}
    >
      {children}
    </motion.div>
  )
}

// ─── PullQuote ────────────────────────────────────────────────────────────────

/**
 * Editorial pull quote block with gold left border accent.
 *
 * @param {Object} props
 * @param {string} props.children - Quote text content
 * @param {string} [props.className] - Additional Tailwind classes
 * @returns {JSX.Element}
 */
export function PullQuote({ children, className = '' }) {
  return (
    <blockquote className={`pullquote ${className}`}>
      <p className="font-display italic text-xl sm:text-2xl text-forest-700 leading-relaxed">
        {children}
      </p>
    </blockquote>
  )
}

// ─── CTABanner ────────────────────────────────────────────────────────────────

/**
 * Full-width call-to-action banner section.
 * Renders a dark green background with headline, body text, and action buttons.
 *
 * @param {Object} props
 * @param {string} props.heading - Banner headline
 * @param {string} props.body - Supporting paragraph text
 * @param {string} [props.primaryLabel] - Primary button label
 * @param {string} [props.primaryPath] - Primary button route
 * @param {string} [props.secondaryLabel] - Secondary button label
 * @param {string} [props.secondaryPath] - Secondary button route
 * @returns {JSX.Element}
 */
export function CTABanner({
  heading,
  body,
  primaryLabel = 'Get Involved',
  primaryPath = '/get-involved',
  secondaryLabel,
  secondaryPath,
}) {
  const { ref, isVisible } = useScrollReveal()

  return (
    <section className="bg-forest-900 section-padding" ref={ref}>
      <div className="container-site text-center max-w-3xl mx-auto">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate={isVisible ? 'visible' : 'hidden'}
        >
          <GoldBar className="mx-auto mb-6" />
          <h2 className="section-heading-light mb-5">{heading}</h2>
          <p className="font-body text-white/70 text-lg leading-relaxed mb-10">{body}</p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link to={primaryPath} className="btn-primary">
              {primaryLabel}
            </Link>
            {secondaryLabel && secondaryPath && (
              <Link to={secondaryPath} className="btn-outline-gold">
                {secondaryLabel}
              </Link>
            )}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
