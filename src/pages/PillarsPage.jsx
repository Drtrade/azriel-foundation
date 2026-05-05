/**
 * PillarsPage.jsx
 *
 * Presents Azriel Lifecare Foundation's five strategic pillars in full.
 * Each pillar is displayed as a numbered, icon-enhanced content section
 * with alternating layout for visual rhythm.
 *
 * @component
 * @returns {JSX.Element}
 */

import { motion } from 'framer-motion'
import { Heart, HeartPulse, GraduationCap, LifeBuoy, CircleDot, Sprout } from 'lucide-react'
import { strategicPillars } from '../data/siteContent'
import { PageHero, SectionWrapper, GoldBar, SectionLabel, CTABanner } from '../components/ui'
import { useScrollReveal } from '../hooks/useScrollReveal'
import { staggerContainer, staggerItem, fadeUp } from '../utils/animations'

const iconMap = {
  HeartPulse, GraduationCap, LifeBuoy, CircleEqual: CircleDot, Sprout,
}

/**
 * Individual pillar card — full-width, vertically stacked.
 *
 * @param {Object} props
 * @param {Object} props.pillar - Pillar data object
 * @param {number} props.index - Zero-based index (determines accent color)
 * @returns {JSX.Element}
 */
function PillarCard({ pillar, index }) {
  const { ref, isVisible } = useScrollReveal()
  const Icon = iconMap[pillar.icon] || HeartPulse
  const isEven = index % 2 === 0

  return (
    <motion.article
      ref={ref}
      variants={fadeUp}
      initial="hidden"
      animate={isVisible ? 'visible' : 'hidden'}
      className={`grid grid-cols-1 lg:grid-cols-12 gap-8 items-start py-16 border-b border-stone-100 last:border-0 ${
        !isEven ? 'lg:flex-row-reverse' : ''
      }`}
      aria-labelledby={`pillar-title-${pillar.id}`}
    >
      {/* Numeral column */}
      <div className={`lg:col-span-2 ${!isEven ? 'lg:order-last' : ''}`}>
        <div className="flex lg:flex-col items-center lg:items-start gap-4">
          <span className="font-display text-7xl md:text-8xl font-light text-gold-200 leading-none select-none">
            {pillar.numeral}
          </span>
          <div className="w-12 h-12 bg-forest-900 rounded-sm flex items-center justify-center">
            <Icon size={22} className="text-gold-400" aria-hidden="true" />
          </div>
        </div>
      </div>

      {/* Content column */}
      <div className={`lg:col-span-10 ${!isEven ? 'lg:order-first' : ''}`}>
        <div className="gold-bar mb-6" aria-hidden="true" />
        <h2
          id={`pillar-title-${pillar.id}`}
          className="font-display font-medium text-2xl sm:text-3xl md:text-4xl text-forest-900 mb-6 leading-snug max-w-2xl"
        >
          {pillar.title}
        </h2>
        <p className="font-body text-stone-600 text-base leading-relaxed max-w-2xl">
          {pillar.description}
        </p>
      </div>
    </motion.article>
  )
}

export default function PillarsPage() {
  const { ref, isVisible } = useScrollReveal()

  return (
    <>
      <PageHero
        label="Strategic Framework"
        title="Our Five Strategic Pillars"
        subtitle="Five irreducible commitments — constitutional principles that define the scope, philosophy, and ambition of everything we do."
      />

      <SectionWrapper>
        {/* Intro */}
        <motion.div
          ref={ref}
          variants={fadeUp}
          initial="hidden"
          animate={isVisible ? 'visible' : 'hidden'}
          className="max-w-3xl mb-8"
        >
          <SectionLabel className="mb-3">Our Framework</SectionLabel>
          <GoldBar className="mb-6" />
          <p className="font-body text-stone-600 text-base leading-relaxed">
            Azriel Lifecare Foundation organises its work around five irreducible commitments. These pillars are not programme categories — they are constitutional principles that define the scope, philosophy, and ambition of everything we do.
          </p>
        </motion.div>

        {/* Pillar cards */}
        <div>
          {strategicPillars.map((pillar, index) => (
            <PillarCard key={pillar.id} pillar={pillar} index={index} />
          ))}
        </div>
      </SectionWrapper>

      <CTABanner
        heading="Five Pillars. One Foundation."
        body="These commitments guide every programme we design, every partnership we build, and every resource we deploy."
        primaryLabel="Explore Our Programmes"
        primaryPath="/programmes"
        secondaryLabel="Get Involved"
        secondaryPath="/get-involved"
      />
    </>
  )
}
