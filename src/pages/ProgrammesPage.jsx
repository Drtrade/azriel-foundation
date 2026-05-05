/**
 * ProgrammesPage.jsx
 *
 * Details all four integrated programme areas of the Foundation.
 * Renders each programme as a full-detail section with icon, number,
 * title, and full descriptive text.
 *
 * @component
 * @returns {JSX.Element}
 */

import { motion } from 'framer-motion'
import { HeartPulse, GraduationCap, LifeBuoy, TreePine } from 'lucide-react'
import { programmeAreas } from '../data/siteContent'
import { PageHero, SectionWrapper, GoldBar, SectionLabel, CTABanner } from '../components/ui'
import { useScrollReveal } from '../hooks/useScrollReveal'
import { staggerContainer, staggerItem } from '../utils/animations'

const iconMap = { healthcare: HeartPulse, education: GraduationCap, humanitarian: LifeBuoy, 'social-welfare': TreePine }

/**
 * Full programme detail card.
 *
 * @param {Object} props
 * @param {Object} props.programme - Programme data
 * @param {number} props.delay - Stagger delay for animation
 * @returns {JSX.Element}
 */
function ProgrammeCard({ programme, delay = 0 }) {
  const { ref, isVisible } = useScrollReveal()
  const Icon = iconMap[programme.id] || HeartPulse

  return (
    <motion.article
      ref={ref}
      initial={{ opacity: 0, y: 28 }}
      animate={isVisible ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.65, delay, ease: [0.22, 1, 0.36, 1] }}
      className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start py-16 border-b border-stone-100 last:border-0"
      aria-labelledby={`programme-title-${programme.id}`}
    >
      {/* Icon + number column */}
      <div className="lg:col-span-3">
        <div className="flex lg:flex-col gap-4">
          <div className="w-14 h-14 bg-forest-900 rounded-sm flex items-center justify-center">
            <Icon size={24} className="text-gold-400" aria-hidden="true" />
          </div>
          <div>
            <span className="font-display text-6xl font-light text-stone-100 leading-none block">
              {programme.number}
            </span>
          </div>
        </div>
      </div>

      {/* Content column */}
      <div className="lg:col-span-9">
        <div className="gold-bar mb-5" aria-hidden="true" />
        <h2
          id={`programme-title-${programme.id}`}
          className="font-display font-medium text-2xl sm:text-3xl text-forest-900 mb-5 leading-snug"
        >
          {programme.title}
        </h2>
        <p className="font-body text-stone-600 text-base leading-relaxed max-w-2xl">
          {programme.description}
        </p>
      </div>
    </motion.article>
  )
}

export default function ProgrammesPage() {
  const { ref, isVisible } = useScrollReveal()

  return (
    <>
      <PageHero
        label="Our Work"
        title="Programme Areas"
        subtitle="Four integrated programme areas — each addressing both immediate need and the structural conditions that create it."
      />

      <SectionWrapper>
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 20 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="max-w-3xl mb-4"
        >
          <SectionLabel className="mb-3">Integrated Programmes</SectionLabel>
          <GoldBar className="mb-6" />
          <p className="font-body text-stone-600 text-base leading-relaxed">
            Azriel Lifecare Foundation delivers its mandate through four integrated programme areas — ensuring that our interventions are neither superficial nor unsustainable.
          </p>
        </motion.div>

        {programmeAreas.map((programme, index) => (
          <ProgrammeCard key={programme.id} programme={programme} delay={index * 0.1} />
        ))}
      </SectionWrapper>

      <CTABanner
        heading="Support Our Programmes"
        body="Every resource deployed by the Foundation is governed with rigour and directed to where need is greatest."
        primaryLabel="Get Involved"
        primaryPath="/get-involved"
        secondaryLabel="View Flagship Initiatives"
        secondaryPath="/initiatives"
      />
    </>
  )
}
