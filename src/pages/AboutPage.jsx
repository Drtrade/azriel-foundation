/**
 * AboutPage.jsx
 *
 * The About page presents the Foundation's full identity story:
 * - Who We Are narrative
 * - Mission & Vision
 * - Core Values (detailed)
 * - Operating Model overview
 *
 * @component
 * @returns {JSX.Element}
 */

import { motion } from 'framer-motion'
import { Heart, Shield, Users, Star, Building2 } from 'lucide-react'
import { whoWeAre, missionVision, coreValues, operatingModel } from '../data/siteContent'
import { PageHero, SectionWrapper, GoldBar, SectionLabel, RevealWrapper, PullQuote, CTABanner } from '../components/ui'
import { useScrollReveal } from '../hooks/useScrollReveal'
import { staggerContainer, staggerItem, fadeUp } from '../utils/animations'

const iconMap = { Heart, Shield, Users, Star, Building: Building2 }

export default function AboutPage() {
  const { ref: narrativeRef, isVisible: narrativeVisible } = useScrollReveal()
  const { ref: valuesRef, isVisible: valuesVisible } = useScrollReveal()
  const { ref: modelRef, isVisible: modelVisible } = useScrollReveal()

  return (
    <>
      <PageHero
        label="About the Foundation"
        title="Who We Are"
        subtitle="A humanitarian and development institution established on the conviction that human dignity is not a condition to be earned."
      />

      {/* ── Narrative ─────────────────────────────────────────────────────── */}
      <SectionWrapper>
        <div className="max-w-3xl">
          <motion.div
            ref={narrativeRef}
            variants={staggerContainer(0.12)}
            initial="hidden"
            animate={narrativeVisible ? 'visible' : 'hidden'}
          >
            <motion.div variants={staggerItem}>
              <SectionLabel className="mb-3">Our Story</SectionLabel>
              <GoldBar className="mb-10" />
            </motion.div>

            {whoWeAre.paragraphs.map((para, i) => (
              <motion.p
                key={i}
                variants={staggerItem}
                className="font-body text-stone-700 text-base leading-relaxed mb-6"
              >
                {para}
              </motion.p>
            ))}

            <motion.div variants={staggerItem} className="my-12">
              <PullQuote>{whoWeAre.pullquote}</PullQuote>
            </motion.div>

            {whoWeAre.closingParagraphs.map((para, i) => (
              <motion.p
                key={i}
                variants={staggerItem}
                className="font-body text-stone-700 text-base leading-relaxed mb-6"
              >
                {para}
              </motion.p>
            ))}
          </motion.div>
        </div>
      </SectionWrapper>

      {/* ── Mission & Vision ───────────────────────────────────────────────── */}
      <SectionWrapper bg="bg-stone-50">
        <RevealWrapper>
          <div className="text-center mb-14">
            <SectionLabel className="mb-3">Mission & Vision</SectionLabel>
            <GoldBar className="mx-auto mb-6" />
            <h2 className="section-heading">What We Stand For</h2>
          </div>
        </RevealWrapper>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          <RevealWrapper delay={0.1}>
            <div className="bg-forest-900 rounded-sm p-8 md:p-10 h-full">
              <p className="section-label text-gold-400 mb-5">Our Mission</p>
              <p className="font-body text-white/80 leading-relaxed">{missionVision.mission}</p>
            </div>
          </RevealWrapper>
          <RevealWrapper delay={0.2}>
            <div className="border border-forest-200 bg-white rounded-sm p-8 md:p-10 h-full">
              <p className="section-label text-gold-500 mb-5">Our Vision</p>
              <p className="font-body text-forest-700 leading-relaxed">{missionVision.vision}</p>
            </div>
          </RevealWrapper>
        </div>
      </SectionWrapper>

      {/* ── Core Values ───────────────────────────────────────────────────── */}
      <SectionWrapper>
        <motion.div
          ref={valuesRef}
          variants={staggerContainer(0.1)}
          initial="hidden"
          animate={valuesVisible ? 'visible' : 'hidden'}
        >
          <motion.div variants={staggerItem} className="text-center mb-14">
            <SectionLabel className="mb-3">Core Values</SectionLabel>
            <GoldBar className="mx-auto mb-6" />
            <h2 className="section-heading">The Principles That Govern Us</h2>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
            {coreValues.map(value => {
              const Icon = iconMap[value.icon] || Heart
              return (
                <motion.div
                  key={value.id}
                  variants={staggerItem}
                  className="border-t-4 border-gold-400 pt-6 bg-white"
                >
                  <div className="w-10 h-10 bg-forest-50 rounded-sm flex items-center justify-center mb-4">
                    <Icon size={18} className="text-forest-700" aria-hidden="true" />
                  </div>
                  <h3 className="font-display font-semibold text-xl text-forest-900 mb-3">{value.title}</h3>
                  <p className="font-body text-stone-600 text-sm leading-relaxed">{value.description}</p>
                </motion.div>
              )
            })}
          </div>
        </motion.div>
      </SectionWrapper>

      {/* ── Operating Model ───────────────────────────────────────────────── */}
      <SectionWrapper bg="bg-forest-900">
        <motion.div
          ref={modelRef}
          variants={staggerContainer(0.1)}
          initial="hidden"
          animate={modelVisible ? 'visible' : 'hidden'}
        >
          <motion.div variants={staggerItem} className="text-center mb-14">
            <SectionLabel variant="light" className="mb-3">How We Operate</SectionLabel>
            <GoldBar className="mx-auto mb-6" />
            <h2 className="section-heading-light">Our Operating Model</h2>
            <p className="font-body text-white/60 mt-4 max-w-2xl mx-auto">
              An integrated model combining direct programme delivery, strategic partnerships, research and advocacy, and fiduciary fund management.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {operatingModel.map((item, i) => (
              <motion.div
                key={item.id}
                variants={staggerItem}
                className="border border-white/10 rounded-sm p-7 hover:border-gold-400/50 transition-colors"
              >
                <span className="font-display text-4xl text-gold-400/30 font-light leading-none block mb-4">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <h3 className="font-display font-medium text-xl text-white mb-3">{item.title}</h3>
                <p className="font-body text-white/55 text-sm leading-relaxed">{item.description}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </SectionWrapper>

      <CTABanner
        heading="Partner With Us"
        body="We welcome engagement from individuals, institutions, governments, and development partners who share our commitment to human dignity."
        primaryLabel="Get Involved"
        primaryPath="/get-involved"
        secondaryLabel="Contact Us"
        secondaryPath="/contact"
      />
    </>
  )
}
