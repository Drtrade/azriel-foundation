/**
 * Footer.jsx
 *
 * Site-wide footer component.
 *
 * Renders:
 * - Brand identity (name, tagline, institutional descriptor)
 * - Quick navigation links organised by category
 * - Contact information (emails, address)
 * - Legal footer bar with copyright
 *
 * @component
 * @returns {JSX.Element}
 */

import { Link } from 'react-router-dom'
import { Mail, MapPin } from 'lucide-react'
import { orgIdentity, contactInfo, navLinks } from '../../data/siteContent'

// ─── Footer link groups ───────────────────────────────────────────────────────
const footerNav = [
  {
    heading: 'Foundation',
    links: [
      { label: 'About Us', path: '/about' },
      { label: 'Strategic Pillars', path: '/pillars' },
      { label: 'Governance', path: '/governance' },
    ],
  },
  {
    heading: 'Our Work',
    links: [
      { label: 'Programmes', path: '/programmes' },
      { label: 'Flagship Initiatives', path: '/initiatives' },
      { label: 'Partnerships', path: '/partnerships' },
    ],
  },
  {
    heading: 'Engage',
    links: [
      { label: 'Get Involved', path: '/get-involved' },
      { label: 'Contact', path: '/contact' },
    ],
  },
]

export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-forest-950 text-white" role="contentinfo">
      {/* ── Gold top accent bar ──────────────────────────────────────────── */}
      <div className="h-1 bg-gold-400" />

      {/* ── Main footer content ──────────────────────────────────────────── */}
      <div className="container-site py-16 md:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 lg:gap-8">

          {/* ── Brand column (spans 2 of 5 on lg) ─────────────────────── */}
          <div className="lg:col-span-2">
            <Link to="/" className="inline-flex flex-col leading-none mb-6 min-h-0" aria-label="Home">
              <span className="font-display font-semibold text-white text-2xl tracking-wide">
                Azriel
              </span>
              <span className="font-body text-gold-400 text-[10px] tracking-[0.22em] uppercase mt-1">
                Lifecare Foundation
              </span>
            </Link>

            <p className="font-display italic text-white/60 text-lg mb-6 leading-relaxed max-w-xs">
              {orgIdentity.tagline}
            </p>

            <p className="font-body text-white/40 text-xs leading-relaxed max-w-xs">
              A humanitarian and development institution built to endure.
              Established {orgIdentity.established}, {orgIdentity.location}.
            </p>
          </div>

          {/* ── Navigation columns ─────────────────────────────────────── */}
          {footerNav.map(group => (
            <div key={group.heading}>
              <h3 className="font-body text-[10px] font-semibold tracking-[0.2em] uppercase text-gold-400 mb-5">
                {group.heading}
              </h3>
              <ul className="space-y-3" role="list">
                {group.links.map(link => (
                  <li key={link.path}>
                    <Link
                      to={link.path}
                      className="font-body text-sm text-white/60 hover:text-white transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {/* ── Contact column ─────────────────────────────────────────── */}
          <div className="md:col-span-2 lg:col-span-1">
            <h3 className="font-body text-[10px] font-semibold tracking-[0.2em] uppercase text-gold-400 mb-5">
              Contact
            </h3>
            <ul className="space-y-4" role="list">
              <li className="flex items-start gap-3">
                <MapPin size={14} className="text-gold-400 mt-0.5 shrink-0" aria-hidden="true" />
                <address className="font-body text-sm text-white/60 not-italic leading-relaxed">
                  {contactInfo.office.address},<br />
                  {contactInfo.office.country}
                </address>
              </li>
              <li className="flex items-center gap-3">
                <Mail size={14} className="text-gold-400 shrink-0" aria-hidden="true" />
                <a
                  href={`mailto:${contactInfo.emails.general}`}
                  className="font-body text-sm text-white/60 hover:text-white transition-colors break-all"
                >
                  {contactInfo.emails.general}
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail size={14} className="text-gold-400 shrink-0" aria-hidden="true" />
                <a
                  href={`mailto:${contactInfo.emails.partnerships}`}
                  className="font-body text-sm text-white/60 hover:text-white transition-colors break-all"
                >
                  {contactInfo.emails.partnerships}
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* ── Legal bar ────────────────────────────────────────────────────── */}
      <div className="border-t border-white/10">
        <div className="container-site py-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="font-body text-xs text-white/30">
            © {currentYear} Azriel Lifecare Foundation. All rights reserved.
          </p>
          <p className="font-body text-xs text-white/30 text-center sm:text-right">
            Incorporated under CAMA 2020 · Federal Republic of Nigeria
          </p>
        </div>
      </div>
    </footer>
  )
}
