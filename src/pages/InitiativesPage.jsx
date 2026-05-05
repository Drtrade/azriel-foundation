/**
 * InitiativesPage.jsx
 *
 * Showcases Azriel Lifecare Foundation's cornerstone flagship initiatives.
 * The Back-to-School Programme receives full detail treatment with
 * component breakdown cards.
 *
 * @component
 * @returns {JSX.Element}
 */

import { motion } from 'framer-motion'
import { flagshipInitiatives } from '../data/siteContent'
import { PageHero, SectionWrapper, GoldBar, SectionLabel, PullQuote, CTABanner } from '../components/ui'
import { useScrollReveal } from '../hooks/useScrollReveal'
import { staggerContainer, staggerItem, fadeUp } from '../utils/animations'

/**
 * Flagship initiative detail block.
 *
 * @param {Object} props
 * @param {Object} props.initiative - Initiative data object
 * @param {boolean} [props.featured] - Whether to render the full featured layout
 * @returns {JSX.Element}
 */
function InitiativeBlock({ initiative, featured = false }) {
  const { ref, isVisible } = useScrollReveal()

  return (
    <motion.article
      ref={ref}
      variants={fadeUp}
      initial="hidden"
      animate={isVisible ? 'visible' : 'hidden'}
      className={`${featured ? 'mb-20' : 'mb-14'} pb-14 border-b border-stone-100 last:border-0`}
      aria-labelledby={`initiative-title-${initiative.id}`}
    >
      {/* Tag */}
      <div className="inline-flex items-center gap-2 mb-5">
        <div className="w-6 h-px bg-gold-400" aria-hidden="true" />
        <span className="font-body text-[10px] font-semibold tracking-[0.2em] text-gold-500">
          {initiative.tag}
        </span>
      </div>

      <h2
        id={`initiative-title-${initiative.id}`}
        className="font-display font-medium text-3xl sm:text-4xl md:text-5xl text-forest-900 mb-2 leading-tight"
      >
        {initiative.title}
      </h2>
      <p className="font-display italic text-gold-500 text-lg mb-8">{initiative.subtitle}</p>

      <div className="gold-bar mb-8" aria-hidden="true" />

      {/* Main description */}
      <p className="font-body text-stone-700 text-base leading-relaxed max-w-3xl mb-6">
        {initiative.description}
      </p>

      {/* Detail paragraphs (featured initiatives only) */}
      {initiative.details.map((detail, i) => (
        <p key={i} className="font-body text-stone-600 text-base leading-relaxed max-w-3xl mb-5">
          {detail}
        </p>
      ))}

      {/* Component breakdown (Back-to-School) */}
      {initiative.components.length > 0 && (
        <motion.div
          variants={staggerContainer(0.12)}
          initial="hidden"
          animate={isVisible ? 'visible' : 'hidden'}
          className="grid grid-cols-1 sm:grid-cols-3 gap-6 mt-10"
        >
          {initiative.components.map(comp => (
            <motion.div
              key={comp.title}
              variants={staggerItem}
              className="bg-forest-900 rounded-sm p-6"
            >
              <h3 className="font-display font-semibold text-lg text-gold-300 mb-3 leading-snug">
                {comp.title}
              </h3>
              <p className="font-body text-white/65 text-sm leading-relaxed">
                {comp.description}
              </p>
            </motion.div>
          ))}
        </motion.div>
      )}
    </motion.article>
  )
}

export default function InitiativesPage() {
  const { ref, isVisible } = useScrollReveal()
  const [featured, ...rest] = flagshipInitiatives

  return (
    <>
      <PageHero
        label="Cornerstone Programmes"
        title="Flagship Initiatives"
        subtitle="Initiatives of sufficient scale, ambition, and institutional design to define the Foundation's public identity."
      />

      <SectionWrapper>
        <motion.div
          ref={ref}
          variants={fadeUp}
          initial="hidden"
          animate={isVisible ? 'visible' : 'hidden'}
          className="max-w-3xl mb-16"
        >
          <SectionLabel className="mb-3">Our Flagship Work</SectionLabel>
          <GoldBar className="mb-6" />
          <p className="font-body text-stone-600 text-base leading-relaxed">
            The following represent Azriel Lifecare Foundation's cornerstone programmes — initiatives serving as platforms for partnership, investment, and systemic change.
          </p>
        </motion.div>

        {/* Featured: Back-to-School with full detail */}
        <InitiativeBlock initiative={featured} featured />

        {/* Remaining initiatives */}
        {rest.map(initiative => (
          <InitiativeBlock key={initiative.id} initiative={initiative} />
        ))}
      </SectionWrapper>

      {/* Education Policy Advocacy */}
      <SectionWrapper bg="bg-stone-50">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          className="max-w-3xl"
        >
          <div className="inline-flex items-center gap-2 mb-5">
            <div className="w-6 h-px bg-gold-400" aria-hidden="true" />
            <span className="font-body text-[10px] font-semibold tracking-[0.2em] text-gold-500">FLAGSHIP INITIATIVE</span>
          </div>
          <h2 className="font-display font-medium text-3xl sm:text-4xl text-forest-900 mb-2 leading-tight">
            Education Policy Advocacy & Research
          </h2>
          <p className="font-display italic text-gold-500 text-lg mb-8">Research · Advocacy · Recognition</p>
          <div className="gold-bar mb-8" aria-hidden="true" />
          <p className="font-body text-stone-700 text-base leading-relaxed">
            Azriel Lifecare Foundation engages education policy as an institutional actor — conducting research, participating in advocacy platforms, and advancing evidence-based recommendations that improve access, quality, and outcomes at community, state, and national levels. Our awards and recognition schemes further incentivise excellence among educators, learners, and community contributors.
          </p>
        </motion.div>
      </SectionWrapper>

      <CTABanner
        heading="Invest in Our Flagship Programmes"
        body="Partner with us to fund, co-brand, and scale initiatives that create durable, measurable change for Nigerian children and communities."
        primaryLabel="Establish a Named Fund"
        primaryPath="/get-involved"
        secondaryLabel="Contact Partnerships"
        secondaryPath="/contact"
      />
    </>
  )
}
