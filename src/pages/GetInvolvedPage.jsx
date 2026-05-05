/**
 * GetInvolvedPage.jsx
 *
 * Presents the six structured engagement pathways through which
 * partners, donors, and collaborators may engage with the Foundation.
 *
 * @component
 * @returns {JSX.Element}
 */

import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { engagementPathways } from '../data/siteContent'
import { PageHero, SectionWrapper, GoldBar, SectionLabel } from '../components/ui'
import { useScrollReveal } from '../hooks/useScrollReveal'
import { staggerContainer, staggerItem, fadeUp } from '../utils/animations'

/**
 * Engagement pathway card — numbered with title, description, and CTA link.
 *
 * @param {Object} props
 * @param {Object} props.pathway - Engagement pathway data object
 * @returns {JSX.Element}
 */
function PathwayCard({ pathway }) {
  return (
    <div className="card-base p-7 md:p-8 group">
      <div className="flex items-start gap-5 mb-5">
        <span className="font-display text-5xl font-light text-gold-200 leading-none select-none shrink-0">
          {pathway.number}
        </span>
        <div className="gold-bar mt-3" aria-hidden="true" />
      </div>
      <h3 className="font-display font-medium text-xl md:text-2xl text-forest-900 mb-4 leading-snug">
        {pathway.title}
      </h3>
      <p className="font-body text-stone-600 text-sm leading-relaxed mb-6">
        {pathway.description}
      </p>
      <Link
        to="/contact"
        className="inline-flex items-center gap-2 font-body text-xs font-semibold text-forest-600 tracking-wide uppercase hover:text-forest-900 transition-colors group-hover:gap-3"
        aria-label={`Enquire about ${pathway.title}`}
      >
        Enquire <ArrowRight size={14} aria-hidden="true" />
      </Link>
    </div>
  )
}

export default function GetInvolvedPage() {
  const { ref: introRef, isVisible: introVisible } = useScrollReveal()
  const { ref: gridRef, isVisible: gridVisible } = useScrollReveal()

  return (
    <>
      <PageHero
        label="Get Involved"
        title="How to Engage With the Foundation"
        subtitle="Structured pathways for individuals, institutions, governments, and development partners."
      />

      {/* Intro */}
      <SectionWrapper>
        <motion.div
          ref={introRef}
          variants={fadeUp}
          initial="hidden"
          animate={introVisible ? 'visible' : 'hidden'}
          className="max-w-3xl mb-16"
        >
          <SectionLabel className="mb-3">Engagement Pathways</SectionLabel>
          <GoldBar className="mb-6" />
          <p className="font-body text-stone-600 text-base leading-relaxed">
            Azriel Lifecare Foundation welcomes engagement from individuals, institutions, governments, and development partners who share our commitment to human dignity, educational access, and community transformation. There are several structured pathways through which partners, donors, and collaborators may engage.
          </p>
        </motion.div>

        {/* Pathway grid */}
        <motion.div
          ref={gridRef}
          variants={staggerContainer(0.1)}
          initial="hidden"
          animate={gridVisible ? 'visible' : 'hidden'}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {engagementPathways.map(pathway => (
            <motion.div key={pathway.id} variants={staggerItem}>
              <PathwayCard pathway={pathway} />
            </motion.div>
          ))}
        </motion.div>
      </SectionWrapper>

      {/* Bottom dark CTA */}
      <section className="bg-forest-900 section-padding">
        <div className="container-site text-center max-w-2xl mx-auto">
          <GoldBar className="mx-auto mb-6" />
          <h2 className="section-heading-light mb-5">
            Ready to Make a Difference?
          </h2>
          <p className="font-body text-white/65 text-lg mb-10 leading-relaxed">
            Contact our partnerships team to discuss the engagement pathway that best aligns with your objectives.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link to="/contact" className="btn-primary">
              Contact Us <ArrowRight size={16} aria-hidden="true" />
            </Link>
            <a
              href="mailto:partnerships@azriellifecarefoundation.org"
              className="btn-outline-gold"
            >
              Email Partnerships
            </a>
          </div>
        </div>
      </section>
    </>
  )
}
