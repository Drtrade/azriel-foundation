/**
 * HomePage.jsx
 *
 * Landing page of the Azriel Lifecare Foundation website.
 *
 * Sections:
 * 1. Hero — full-viewport branded hero with tagline and CTAs
 * 2. Mission Snapshot — concise mission/vision cards
 * 3. Core Values strip — five values with icons
 * 4. Strategic Pillars preview — numbered pillar cards
 * 5. Programme Areas — four programme highlights
 * 6. CTA Banner — donation/engagement call to action
 *
 * @component
 * @returns {JSX.Element}
 */

import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowRight, Heart, Shield, Users, Star, Building2,
         HeartPulse, GraduationCap, LifeBuoy, TreePine } from 'lucide-react'
import { missionVision, coreValues, strategicPillars, programmeAreas, orgIdentity } from '../data/siteContent'
import { SectionWrapper, GoldBar, SectionLabel, RevealWrapper, PullQuote, CTABanner } from '../components/ui'
import { useScrollReveal } from '../hooks/useScrollReveal'
import { staggerContainer, staggerItem, fadeUp } from '../utils/animations'

// ─── Icon map ─────────────────────────────────────────────────────────────────
const iconMap = {
  Heart, Shield, Users, Star, Building: Building2,
  HeartPulse, GraduationCap, LifeBuoy, TreePine,
}

// ─── Hero Section ─────────────────────────────────────────────────────────────

/**
 * Full-viewport hero section with animated text reveal and dual CTAs.
 * Uses a layered background: deep forest colour + subtle grid texture overlay.
 *
 * @returns {JSX.Element}
 */
function HeroSection() {
  return (
    <section
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
      aria-label="Hero"
    >
      {/* Background: deep forest green with layered texture */}
      <div className="absolute inset-0 bg-forest-900" aria-hidden="true" />

      {/* Subtle decorative grid overlay */}
      <div
        className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage: 'linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)',
          backgroundSize: '60px 60px',
        }}
        aria-hidden="true"
      />

      {/* Gold accent orb — top right */}
      <div
        className="absolute top-0 right-0 w-96 h-96 rounded-full opacity-[0.06]"
        style={{ background: 'radial-gradient(circle, #d4a017 0%, transparent 70%)', transform: 'translate(30%, -30%)' }}
        aria-hidden="true"
      />

      {/* Content */}
      <div className="relative container-site text-center pt-24 md:pt-0">
        {/* Established line */}
        <motion.p
          className="section-label text-gold-400 mb-6"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          Established {orgIdentity.established} · Abuja, Nigeria
        </motion.p>

        {/* Main headline */}
        <motion.h1
          className="font-display font-medium text-5xl sm:text-6xl md:text-7xl lg:text-8xl text-white leading-[1.05] tracking-tight max-w-5xl mx-auto"
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
        >
          Azriel{' '}
          <span className="font-light italic text-white/80">Lifecare</span>{' '}
          <br className="hidden sm:block" />
          Foundation
        </motion.h1>

        {/* Gold divider */}
        <motion.div
          className="gold-bar mx-auto my-8"
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 0.5, delay: 0.7, ease: 'easeOut' }}
          style={{ transformOrigin: 'left center' }}
        />

        {/* Tagline */}
        <motion.p
          className="font-display italic text-white/70 text-xl sm:text-2xl md:text-3xl mb-12 max-w-xl mx-auto"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.85 }}
        >
          {orgIdentity.tagline}
        </motion.p>

        {/* CTAs */}
        <motion.div
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 1 }}
        >
          <Link to="/get-involved" className="btn-primary">
            Get Involved
            <ArrowRight size={16} aria-hidden="true" />
          </Link>
          <Link to="/about" className="btn-outline-gold">
            Learn About Us
          </Link>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          className="absolute bottom-10 left-1/2 -translate-x-1/2"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.6, duration: 0.5 }}
          aria-hidden="true"
        >
          <motion.div
            className="w-px h-12 bg-gradient-to-b from-white/0 to-white/30 mx-auto"
            animate={{ scaleY: [0.5, 1, 0.5] }}
            transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
          />
        </motion.div>
      </div>
    </section>
  )
}

// ─── Mission Snapshot ─────────────────────────────────────────────────────────

/**
 * Two-column mission/vision card section.
 *
 * @returns {JSX.Element}
 */
function MissionSnapshot() {
  const { ref, isVisible } = useScrollReveal()

  return (
    <SectionWrapper bg="bg-stone-50">
      <motion.div
        ref={ref}
        variants={staggerContainer(0.15)}
        initial="hidden"
        animate={isVisible ? 'visible' : 'hidden'}
      >
        <motion.div variants={staggerItem} className="text-center mb-14">
          <SectionLabel className="mb-3">Who We Are</SectionLabel>
          <GoldBar className="mx-auto mb-6" />
          <h2 className="section-heading max-w-2xl mx-auto">
            Built on the conviction that human dignity is not earned — it is foundational.
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Mission */}
          <motion.div
            variants={staggerItem}
            className="bg-forest-900 rounded-sm p-8 md:p-10"
          >
            <p className="section-label text-gold-400 mb-4">Our Mission</p>
            <p className="font-body text-white/80 text-base leading-relaxed">
              {missionVision.mission}
            </p>
          </motion.div>

          {/* Vision */}
          <motion.div
            variants={staggerItem}
            className="border border-forest-200 rounded-sm p-8 md:p-10 bg-white"
          >
            <p className="section-label text-gold-500 mb-4">Our Vision</p>
            <p className="font-body text-forest-700 text-base leading-relaxed">
              {missionVision.vision}
            </p>
          </motion.div>
        </div>
      </motion.div>
    </SectionWrapper>
  )
}

// ─── Core Values Strip ────────────────────────────────────────────────────────

/**
 * Horizontal scrollable strip of five core values on mobile,
 * CSS grid of five columns on desktop.
 *
 * @returns {JSX.Element}
 */
function CoreValuesStrip() {
  const { ref, isVisible } = useScrollReveal()

  return (
    <section className="bg-gold-400 py-14">
      <div className="container-site">
        <motion.div
          ref={ref}
          variants={staggerContainer(0.1)}
          initial="hidden"
          animate={isVisible ? 'visible' : 'hidden'}
          className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-6 lg:gap-8"
        >
          {coreValues.map(value => {
            const Icon = iconMap[value.icon] || Heart
            return (
              <motion.div
                key={value.id}
                variants={staggerItem}
                className="text-center"
              >
                <div className="flex justify-center mb-3">
                  <Icon size={22} className="text-forest-900" aria-hidden="true" />
                </div>
                <h3 className="font-display font-semibold text-forest-900 text-xl mb-2">
                  {value.title}
                </h3>
                <p className="font-body text-forest-800 text-xs leading-relaxed">
                  {value.description}
                </p>
              </motion.div>
            )
          })}
        </motion.div>
      </div>
    </section>
  )
}

// ─── Pillars Preview ──────────────────────────────────────────────────────────

/**
 * Preview of the five strategic pillars with roman numerals.
 *
 * @returns {JSX.Element}
 */
function PillarsPreview() {
  const { ref, isVisible } = useScrollReveal()

  return (
    <SectionWrapper>
      <motion.div
        ref={ref}
        variants={staggerContainer(0.08)}
        initial="hidden"
        animate={isVisible ? 'visible' : 'hidden'}
      >
        <motion.div variants={staggerItem} className="mb-14">
          <SectionLabel className="mb-3">Strategic Framework</SectionLabel>
          <GoldBar className="mb-6" />
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
            <h2 className="section-heading max-w-lg">Our Five Strategic Pillars</h2>
            <Link to="/pillars" className="btn-outline-forest text-sm shrink-0">
              View All Pillars <ArrowRight size={14} aria-hidden="true" />
            </Link>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {strategicPillars.map((pillar, index) => {
            const Icon = iconMap[pillar.icon] || Heart
            return (
              <motion.article
                key={pillar.id}
                variants={staggerItem}
                className="card-base p-7 group"
              >
                <div className="flex items-start gap-4 mb-4">
                  <span className="font-display text-4xl font-light text-gold-300 leading-none select-none">
                    {pillar.numeral}
                  </span>
                  <div className="w-10 h-10 bg-forest-50 rounded-sm flex items-center justify-center shrink-0 group-hover:bg-forest-100 transition-colors">
                    <Icon size={18} className="text-forest-700" aria-hidden="true" />
                  </div>
                </div>
                <h3 className="font-display font-medium text-xl text-forest-900 mb-3 leading-snug">
                  {pillar.title}
                </h3>
                <p className="font-body text-stone-600 text-sm leading-relaxed line-clamp-3">
                  {pillar.description}
                </p>
              </motion.article>
            )
          })}

          {/* View more card */}
          <motion.div variants={staggerItem}>
            <Link
              to="/pillars"
              className="h-full min-h-[180px] border border-dashed border-forest-200 rounded-sm p-7 flex flex-col items-center justify-center text-center gap-3 hover:border-forest-400 hover:bg-forest-50 transition-all group"
            >
              <ArrowRight size={20} className="text-forest-400 group-hover:text-forest-700 transition-colors" aria-hidden="true" />
              <p className="font-body text-sm text-forest-500 group-hover:text-forest-800 transition-colors">
                Explore all five pillars
              </p>
            </Link>
          </motion.div>
        </div>
      </motion.div>
    </SectionWrapper>
  )
}

// ─── Pull Quote ───────────────────────────────────────────────────────────────

function QuoteSection() {
  const { ref, isVisible } = useScrollReveal()
  return (
    <SectionWrapper bg="bg-forest-50">
      <div className="max-w-3xl mx-auto text-center" ref={ref}>
        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate={isVisible ? 'visible' : 'hidden'}
        >
          <GoldBar className="mx-auto mb-8" />
          <blockquote>
            <p className="font-display italic text-2xl sm:text-3xl md:text-4xl text-forest-800 leading-relaxed">
              "We measure our work not by the volume of what we distribute, but by the depth of what we change."
            </p>
          </blockquote>
          <p className="font-body text-stone-500 text-sm mt-6 tracking-wide uppercase">
            — Azriel Lifecare Foundation
          </p>
        </motion.div>
      </div>
    </SectionWrapper>
  )
}

// ─── Programme Highlights ─────────────────────────────────────────────────────

/**
 * Grid of four programme areas with numbered labels.
 *
 * @returns {JSX.Element}
 */
function ProgrammeHighlights() {
  const { ref, isVisible } = useScrollReveal()
  const programmeIcons = { healthcare: HeartPulse, education: GraduationCap, humanitarian: LifeBuoy, 'social-welfare': TreePine }

  return (
    <SectionWrapper bg="bg-white">
      <motion.div
        ref={ref}
        variants={staggerContainer(0.1)}
        initial="hidden"
        animate={isVisible ? 'visible' : 'hidden'}
      >
        <motion.div variants={staggerItem} className="mb-14">
          <SectionLabel className="mb-3">Programme Areas</SectionLabel>
          <GoldBar className="mb-6" />
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <h2 className="section-heading max-w-lg">Four Integrated Programme Areas</h2>
            <Link to="/programmes" className="btn-outline-forest text-sm shrink-0">
              View Programmes <ArrowRight size={14} aria-hidden="true" />
            </Link>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {programmeAreas.map(prog => {
            const Icon = programmeIcons[prog.id] || Heart
            return (
              <motion.article
                key={prog.id}
                variants={staggerItem}
                className="flex gap-6"
              >
                <div className="shrink-0">
                  <div className="w-12 h-12 bg-forest-900 rounded-sm flex items-center justify-center">
                    <Icon size={20} className="text-gold-400" aria-hidden="true" />
                  </div>
                </div>
                <div>
                  <span className="font-body text-[10px] text-gold-500 font-semibold tracking-[0.18em]">{prog.number}</span>
                  <h3 className="font-display font-medium text-xl text-forest-900 mt-1 mb-3 leading-snug">
                    {prog.title}
                  </h3>
                  <p className="font-body text-stone-600 text-sm leading-relaxed line-clamp-3">
                    {prog.description}
                  </p>
                </div>
              </motion.article>
            )
          })}
        </div>
      </motion.div>
    </SectionWrapper>
  )
}

// ─── HomePage (composed) ──────────────────────────────────────────────────────

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <MissionSnapshot />
      <CoreValuesStrip />
      <PillarsPreview />
      <QuoteSection />
      <ProgrammeHighlights />
      <CTABanner
        heading="Built to Endure. Ready to Act."
        body="Join us in building the institutions, systems, and conditions that make a full life possible for every person, in every community."
        primaryLabel="Get Involved"
        primaryPath="/get-involved"
        secondaryLabel="Contact Us"
        secondaryPath="/contact"
      />
    </>
  )
}
