/**
 * Navbar.jsx
 *
 * Site-wide navigation bar component.
 *
 * Features:
 * - Fixed position with transparent → solid background on scroll
 * - Desktop: horizontal nav links with animated underline on hover/active
 * - Mobile (< lg): hamburger button toggling a full-screen slide-in menu
 * - Active page highlighting via react-router-dom's useLocation
 * - Accessibility: aria-expanded, aria-label, focus management
 *
 * @component
 * @returns {JSX.Element}
 */

import { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import { navLinks, orgIdentity } from '../../data/siteContent'
import { useNavScroll } from '../../hooks/useNavScroll'

/**
 * Desktop nav link with animated gold underline.
 *
 * @param {Object} props
 * @param {string} props.to - Route path
 * @param {string} props.label - Display text
 * @param {boolean} props.isActive - Whether this link is the current page
 * @returns {JSX.Element}
 */
function DesktopNavLink({ to, label, isActive }) {
  return (
    <Link
      to={to}
      className="relative font-body text-sm font-medium tracking-wide text-white/90 hover:text-white transition-colors group"
      aria-current={isActive ? 'page' : undefined}
    >
      {label}
      {/* Animated underline: gold bar slides in from left on hover/active */}
      <motion.span
        className="absolute -bottom-1 left-0 h-px bg-gold-400"
        initial={false}
        animate={{ width: isActive ? '100%' : '0%' }}
        transition={{ duration: 0.25, ease: 'easeOut' }}
      />
      <span className="absolute -bottom-1 left-0 h-px bg-gold-400 w-0 group-hover:w-full transition-all duration-250 ease-out" />
    </Link>
  )
}

/**
 * Mobile nav link — full width, larger tap target.
 *
 * @param {Object} props
 * @param {string} props.to - Route path
 * @param {string} props.label - Display text
 * @param {boolean} props.isActive - Current page indicator
 * @param {Function} props.onClose - Closes the mobile menu
 * @returns {JSX.Element}
 */
function MobileNavLink({ to, label, isActive, onClose }) {
  return (
    <Link
      to={to}
      onClick={onClose}
      className={`block font-body text-lg font-medium py-4 border-b border-white/10 transition-colors ${
        isActive ? 'text-gold-300' : 'text-white/90 hover:text-white'
      }`}
      aria-current={isActive ? 'page' : undefined}
    >
      {label}
    </Link>
  )
}

// ─── Main Navbar ─────────────────────────────────────────────────────────────

export default function Navbar() {
  const location = useLocation()
  const scrolled = useNavScroll(30)
  const [menuOpen, setMenuOpen] = useState(false)

  // Close mobile menu on route change
  useEffect(() => {
    setMenuOpen(false)
  }, [location.pathname])

  // Prevent body scroll when mobile menu is open
  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [menuOpen])

  const toggleMenu = () => setMenuOpen(prev => !prev)
  const closeMenu = () => setMenuOpen(false)

  return (
    <>
      {/* ── Fixed navbar bar ─────────────────────────────────────────────── */}
      <header
        role="banner"
        className={`fixed top-0 inset-x-0 z-50 transition-all duration-400 ${
          scrolled
            ? 'bg-forest-900/97 backdrop-blur-md shadow-lg'
            : 'bg-transparent'
        }`}
      >
        <nav
          className="container-site flex items-center justify-between h-16 md:h-20"
          aria-label="Main navigation"
        >
          {/* ── Brand ─────────────────────────────────────────────────── */}
          <Link
            to="/"
            className="flex flex-col leading-none group min-h-0"
            aria-label="Azriel Lifecare Foundation — Home"
          >
            <span className="font-display font-semibold text-white text-xl md:text-2xl tracking-wide group-hover:text-gold-300 transition-colors">
              Azriel
            </span>
            <span className="font-body text-gold-400 text-[10px] tracking-[0.22em] uppercase mt-0.5">
              Lifecare Foundation
            </span>
          </Link>

          {/* ── Desktop navigation links ───────────────────────────────── */}
          <ul
            className="hidden lg:flex items-center gap-6 xl:gap-8 list-none"
            role="list"
          >
            {navLinks.map(link => (
              <li key={link.path}>
                <DesktopNavLink
                  to={link.path}
                  label={link.label}
                  isActive={location.pathname === link.path}
                />
              </li>
            ))}
          </ul>

          {/* ── Desktop CTA ────────────────────────────────────────────── */}
          <div className="hidden lg:block">
            <Link to="/get-involved" className="btn-primary text-xs py-2.5 px-5">
              Get Involved
            </Link>
          </div>

          {/* ── Mobile hamburger ──────────────────────────────────────── */}
          <button
            onClick={toggleMenu}
            className="lg:hidden flex items-center justify-center w-10 h-10 text-white hover:text-gold-300 transition-colors"
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </nav>
      </header>

      {/* ── Mobile full-screen menu overlay ─────────────────────────────────── */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Navigation menu"
            className="fixed inset-0 z-40 bg-forest-900 lg:hidden"
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="flex flex-col h-full container-site pt-24 pb-10 overflow-y-auto">
              {/* Nav links */}
              <nav className="flex-1">
                {navLinks.map(link => (
                  <MobileNavLink
                    key={link.path}
                    to={link.path}
                    label={link.label}
                    isActive={location.pathname === link.path}
                    onClose={closeMenu}
                  />
                ))}
              </nav>

              {/* Bottom CTA + tagline */}
              <div className="mt-8 pt-8 border-t border-white/10">
                <Link
                  to="/get-involved"
                  onClick={closeMenu}
                  className="btn-primary w-full justify-center"
                >
                  Get Involved
                </Link>
                <p className="font-display italic text-white/40 text-sm text-center mt-6">
                  {orgIdentity.tagline}
                </p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
