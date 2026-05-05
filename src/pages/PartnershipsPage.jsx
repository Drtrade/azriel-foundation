/**
 * PartnershipsPage.jsx
 *
 * Presents the Foundation's six partnership categories and explains
 * its platform model for collective action.
 *
 * @component
 * @returns {JSX.Element}
 */

import { motion } from 'framer-motion'
import { partnershipCategories, engagementPathways } from '../data/siteContent'
import { PageHero, SectionWrapper, GoldBar, SectionLabel, CTABanner } from '../components/ui'
import { useScrollReveal } from '../hooks/useScrollReveal'
import { staggerContainer, staggerItem, fadeUp } from '../utils/animations'

/**
 * Partnership category card.
 *
 * @param {Object} props
 * @param {Object} props.category - Partnership category data
 * @returns {JSX.Element}
 */
function PartnerCard({ category }) {
  return (
    <div className="card-base p-7">
      <div className="gold-bar mb-5" aria-hidden="true" />
      <h3 className="font-display font-medium text-xl text-forest-900 mb-3 leading-snug">
        {category.title}
      </h3>
      <p className="font-body text-stone-600 text-sm leading-relaxed">
        {category.description}
      </p>
    </div>
  )
}

export default function PartnershipsPage() {
  const { ref: introRef, isVisible: introVisible } = useScrollReveal()
  const { ref: gridRef, isVisible: gridVisible } = useScrollReveal()

  return (
    <>
      <PageHero
        label="Partnership & Collaboration"
        title="Building Collective Action"
        subtitle="The scale of human need in Nigeria and across Africa requires the coordinated resources, expertise, and authority of multiple actors."
      />

      <SectionWrapper>
        <motion.div
          ref={introRef}
          variants={fadeUp}
          initial="hidden"
          animate={introVisible ? 'visible' : 'hidden'}
          className="max-w-3xl mb-16"
        >
          <SectionLabel className="mb-3">Our Partners</SectionLabel>
          <GoldBar className="mb-6" />
          <p className="font-body text-stone-600 text-base leading-relaxed">
            Azriel Lifecare Foundation is constituted as a platform for collective action. We believe the scale of human need in Nigeria and across Africa requires the coordinated resources, expertise, and authority of multiple actors — and we actively build the partnerships that make that coordination possible.
          </p>
        </motion.div>

        <motion.div
          ref={gridRef}
          variants={staggerContainer(0.1)}
          initial="hidden"
          animate={gridVisible ? 'visible' : 'hidden'}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {partnershipCategories.map(category => (
            <motion.div key={category.id} variants={staggerItem}>
              <PartnerCard category={category} />
            </motion.div>
          ))}
        </motion.div>
      </SectionWrapper>

      <CTABanner
        heading="Become a Partner"
        body="We welcome engagement from institutions, governments, and development partners who share our commitment to human dignity."
        primaryLabel="Explore Engagement Pathways"
        primaryPath="/get-involved"
        secondaryLabel="Contact Partnerships"
        secondaryPath="/contact"
      />
    </>
  )
}
