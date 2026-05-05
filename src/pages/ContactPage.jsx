/**
 * ContactPage.jsx
 *
 * Contact information page with office address, email contacts,
 * and a structured contact form (accessible, client-side).
 *
 * @component
 * @returns {JSX.Element}
 */

import { useState } from 'react'
import { motion } from 'framer-motion'
import { MapPin, Mail, Globe, CheckCircle } from 'lucide-react'
import { contactInfo } from '../data/siteContent'
import { PageHero, SectionWrapper, GoldBar, SectionLabel } from '../components/ui'
import { useScrollReveal } from '../hooks/useScrollReveal'
import { staggerContainer, staggerItem, fadeUp } from '../utils/animations'

/**
 * Contact info card — renders an icon, label, and value.
 *
 * @param {Object} props
 * @param {React.ReactNode} props.icon - Lucide icon element
 * @param {string} props.label - Field label
 * @param {string|React.ReactNode} props.value - Field value or JSX
 * @returns {JSX.Element}
 */
function ContactInfoRow({ icon, label, value }) {
  return (
    <div className="flex items-start gap-4 py-5 border-b border-stone-100 last:border-0">
      <div className="w-10 h-10 bg-forest-50 rounded-sm flex items-center justify-center shrink-0">
        {icon}
      </div>
      <div>
        <p className="font-body text-[10px] font-semibold tracking-[0.18em] text-stone-400 uppercase mb-1">{label}</p>
        <div className="font-body text-forest-800 text-sm leading-relaxed">{value}</div>
      </div>
    </div>
  )
}

/**
 * Client-side contact form with accessible field labels and validation feedback.
 * In production, the onSubmit handler would POST to a backend or form service.
 *
 * @returns {JSX.Element}
 */
function ContactForm() {
  const [formData, setFormData] = useState({ name: '', organisation: '', email: '', subject: '', message: '' })
  const [submitted, setSubmitted] = useState(false)

  /**
   * Handle controlled input change.
   * @param {React.ChangeEvent<HTMLInputElement|HTMLTextAreaElement|HTMLSelectElement>} e
   */
  const handleChange = e => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
  }

  /**
   * Handle form submission.
   * Currently a client-side simulation — replace with API call in production.
   * @param {React.FormEvent} e
   */
  const handleSubmit = e => {
    e.preventDefault()
    // TODO: POST formData to backend endpoint or form service (e.g., Formspree, EmailJS)
    setSubmitted(true)
  }

  if (submitted) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        className="flex flex-col items-center justify-center text-center py-16 gap-4"
      >
        <CheckCircle size={48} className="text-forest-600" aria-hidden="true" />
        <h3 className="font-display font-medium text-2xl text-forest-900">Message Received</h3>
        <p className="font-body text-stone-600 text-sm max-w-xs leading-relaxed">
          Thank you for reaching out. A member of our team will respond to your enquiry shortly.
        </p>
      </motion.div>
    )
  }

  const inputClass = "w-full font-body text-sm text-forest-900 bg-stone-50 border border-stone-200 rounded-sm px-4 py-3 placeholder:text-stone-400 focus:outline-none focus:border-forest-400 focus:ring-1 focus:ring-forest-400 transition-colors"

  return (
    <form onSubmit={handleSubmit} noValidate aria-label="Contact form">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-5">
        <div>
          <label htmlFor="name" className="block font-body text-xs font-semibold text-stone-500 uppercase tracking-wider mb-2">
            Full Name <span aria-label="required">*</span>
          </label>
          <input
            id="name" name="name" type="text" required
            value={formData.name} onChange={handleChange}
            placeholder="Your full name"
            className={inputClass}
          />
        </div>
        <div>
          <label htmlFor="organisation" className="block font-body text-xs font-semibold text-stone-500 uppercase tracking-wider mb-2">
            Organisation
          </label>
          <input
            id="organisation" name="organisation" type="text"
            value={formData.organisation} onChange={handleChange}
            placeholder="Organisation (optional)"
            className={inputClass}
          />
        </div>
      </div>

      <div className="mb-5">
        <label htmlFor="email" className="block font-body text-xs font-semibold text-stone-500 uppercase tracking-wider mb-2">
          Email Address <span aria-label="required">*</span>
        </label>
        <input
          id="email" name="email" type="email" required
          value={formData.email} onChange={handleChange}
          placeholder="your@email.com"
          className={inputClass}
        />
      </div>

      <div className="mb-5">
        <label htmlFor="subject" className="block font-body text-xs font-semibold text-stone-500 uppercase tracking-wider mb-2">
          Subject <span aria-label="required">*</span>
        </label>
        <select
          id="subject" name="subject" required
          value={formData.subject} onChange={handleChange}
          className={inputClass}
        >
          <option value="">Select subject</option>
          <option value="general">General Enquiry</option>
          <option value="partnership">Partnership & Collaboration</option>
          <option value="donation">Philanthropic Giving</option>
          <option value="named-fund">Named Fund Establishment</option>
          <option value="programme">Programme Collaboration</option>
          <option value="media">Media & Communications</option>
        </select>
      </div>

      <div className="mb-8">
        <label htmlFor="message" className="block font-body text-xs font-semibold text-stone-500 uppercase tracking-wider mb-2">
          Message <span aria-label="required">*</span>
        </label>
        <textarea
          id="message" name="message" required rows={5}
          value={formData.message} onChange={handleChange}
          placeholder="Tell us how we can help or collaborate..."
          className={`${inputClass} resize-none`}
        />
      </div>

      <button type="submit" className="btn-primary w-full justify-center sm:w-auto">
        Send Message
      </button>
    </form>
  )
}

export default function ContactPage() {
  const { ref: infoRef, isVisible: infoVisible } = useScrollReveal()
  const { ref: formRef, isVisible: formVisible } = useScrollReveal()

  return (
    <>
      <PageHero
        label="Get in Touch"
        title="Contact & Institutional Information"
        subtitle="Reach our team for general enquiries, partnership discussions, or donor relations."
      />

      <SectionWrapper>
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 lg:gap-16">

          {/* ── Contact information ──────────────────────────────────────── */}
          <motion.div
            ref={infoRef}
            variants={staggerContainer(0.12)}
            initial="hidden"
            animate={infoVisible ? 'visible' : 'hidden'}
            className="lg:col-span-2"
          >
            <motion.div variants={staggerItem}>
              <SectionLabel className="mb-3">Contact Details</SectionLabel>
              <GoldBar className="mb-8" />
            </motion.div>

            <motion.div variants={staggerItem}>
              <ContactInfoRow
                icon={<MapPin size={16} className="text-forest-700" aria-hidden="true" />}
                label="Registered Office"
                value={
                  <address className="not-italic">
                    {contactInfo.office.name}<br />
                    {contactInfo.office.address}<br />
                    {contactInfo.office.country}
                  </address>
                }
              />
              <ContactInfoRow
                icon={<Mail size={16} className="text-forest-700" aria-hidden="true" />}
                label="General Enquiries"
                value={
                  <a href={`mailto:${contactInfo.emails.general}`} className="text-forest-600 hover:text-forest-900 transition-colors break-all">
                    {contactInfo.emails.general}
                  </a>
                }
              />
              <ContactInfoRow
                icon={<Mail size={16} className="text-forest-700" aria-hidden="true" />}
                label="Partnerships & Donor Relations"
                value={
                  <a href={`mailto:${contactInfo.emails.partnerships}`} className="text-forest-600 hover:text-forest-900 transition-colors break-all">
                    {contactInfo.emails.partnerships}
                  </a>
                }
              />
              <ContactInfoRow
                icon={<Globe size={16} className="text-forest-700" aria-hidden="true" />}
                label="Website"
                value={contactInfo.website}
              />
            </motion.div>

            {/* Institutional note */}
            <motion.div variants={staggerItem} className="mt-10 p-6 bg-forest-50 rounded-sm border-l-4 border-gold-400">
              <p className="font-display italic text-forest-700 text-base leading-relaxed">
                "The resources entrusted to Azriel Lifecare Foundation are a mandate — not a budget. We govern them accordingly."
              </p>
            </motion.div>
          </motion.div>

          {/* ── Contact form ─────────────────────────────────────────────── */}
          <motion.div
            ref={formRef}
            variants={fadeUp}
            initial="hidden"
            animate={formVisible ? 'visible' : 'hidden'}
            className="lg:col-span-3"
          >
            <SectionLabel className="mb-3">Send a Message</SectionLabel>
            <GoldBar className="mb-8" />
            <ContactForm />
          </motion.div>
        </div>
      </SectionWrapper>
    </>
  )
}
