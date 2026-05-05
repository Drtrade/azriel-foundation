/**
 * GovernancePage.jsx
 *
 * Presents the Foundation's governance structure, accountability
 * framework, guiding principles, and institutional facts.
 *
 * @component
 * @returns {JSX.Element}
 */

import { motion } from 'framer-motion'
import { governance } from '../data/siteContent'
import { PageHero, SectionWrapper, GoldBar, SectionLabel, PullQuote, CTABanner } from '../components/ui'
import { useScrollReveal } from '../hooks/useScrollReveal'
import { staggerContainer, staggerItem, fadeUp } from '../utils/animations'

export default function GovernancePage() {
  const { ref: overviewRef, isVisible: overviewVisible } = useScrollReveal()
  const { ref: principlesRef, isVisible: principlesVisible } = useScrollReveal()
  const { ref: factsRef, isVisible: factsVisible } = useScrollReveal()

  return (
    <>
      <PageHero
        label="Governance & Accountability"
        title="How We Govern"
        subtitle="Governed with rigour, funded with discipline, and measured with honesty."
      />

      {/* Overview */}
      <SectionWrapper>
        <motion.div
          ref={overviewRef}
          variants={fadeUp}
          initial="hidden"
          animate={overviewVisible ? 'visible' : 'hidden'}
          className="max-w-3xl"
        >
          <SectionLabel className="mb-3">Governance Framework</SectionLabel>
          <GoldBar className="mb-8" />
          <p className="font-body text-stone-700 text-base leading-relaxed mb-10">
            {governance.overview}
          </p>
          <p className="font-body text-stone-600 text-base leading-relaxed mb-10">
            The Foundation's governance framework is built on three non-negotiable principles: transparency in the management of all funds and resources; accountability to beneficiaries, partners, and the public; and rigour in the design, monitoring, and evaluation of all programmes.
          </p>
          <p className="font-body text-stone-600 text-base leading-relaxed mb-12">
            All named funds, endowments, and programme funds administered on behalf of donors or partners are managed under strict fiduciary protocols, with regular reporting to sponsors and independent verification of resource application. The Foundation does not use resources entrusted to it for any purpose other than those for which they were given.
          </p>
          <PullQuote>{governance.pullquote}</PullQuote>
        </motion.div>
      </SectionWrapper>

      {/* Three Principles */}
      <SectionWrapper bg="bg-stone-50">
        <motion.div
          ref={principlesRef}
          variants={staggerContainer(0.12)}
          initial="hidden"
          animate={principlesVisible ? 'visible' : 'hidden'}
        >
          <motion.div variants={staggerItem} className="text-center mb-14">
            <SectionLabel className="mb-3">Core Governance Principles</SectionLabel>
            <GoldBar className="mx-auto mb-6" />
            <h2 className="section-heading">Three Non-Negotiable Principles</h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {governance.principles.map((principle, i) => (
              <motion.div
                key={principle.title}
                variants={staggerItem}
                className="text-center"
              >
                <div className="w-14 h-14 border-2 border-gold-400 rounded-full flex items-center justify-center mx-auto mb-6">
                  <span className="font-display font-semibold text-gold-500 text-lg">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                </div>
                <h3 className="font-display font-semibold text-2xl text-forest-900 mb-4">{principle.title}</h3>
                <p className="font-body text-stone-600 text-sm leading-relaxed">{principle.description}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </SectionWrapper>

      {/* Institutional Facts */}
      <SectionWrapper>
        <motion.div
          ref={factsRef}
          variants={staggerContainer(0.08)}
          initial="hidden"
          animate={factsVisible ? 'visible' : 'hidden'}
        >
          <motion.div variants={staggerItem} className="mb-12">
            <SectionLabel className="mb-3">Institutional Information</SectionLabel>
            <GoldBar className="mb-6" />
            <h2 className="section-heading">Institutional Facts</h2>
          </motion.div>

          <div className="max-w-3xl divide-y divide-stone-100">
            {governance.institutionalFacts.map(fact => (
              <motion.div
                key={fact.label}
                variants={staggerItem}
                className="grid grid-cols-1 sm:grid-cols-5 gap-2 py-5"
              >
                <dt className="sm:col-span-2 font-body text-xs font-semibold text-stone-400 uppercase tracking-wider pt-0.5">
                  {fact.label}
                </dt>
                <dd className="sm:col-span-3 font-body text-forest-800 text-sm leading-relaxed">
                  {fact.value}
                </dd>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </SectionWrapper>

      <CTABanner
        heading="Trust Built on Transparency"
        body="Every resource entrusted to Azriel Lifecare Foundation is governed with the rigour of institutions that understand their mandate."
        primaryLabel="Get Involved"
        primaryPath="/get-involved"
        secondaryLabel="Contact Us"
        secondaryPath="/contact"
      />
    </>
  )
}
