/**
 * NotFoundPage.jsx
 *
 * 404 fallback page rendered when no route matches.
 * Provides navigation back to the home page.
 *
 * @component
 * @returns {JSX.Element}
 */

import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowLeft } from 'lucide-react'
import { fadeUp } from '../utils/animations'

export default function NotFoundPage() {
  return (
    <div className="min-h-screen bg-forest-900 flex items-center justify-center px-4">
      <motion.div
        variants={fadeUp}
        initial="hidden"
        animate="visible"
        className="text-center max-w-lg"
      >
        {/* Large numeral */}
        <p className="font-display font-light text-[120px] sm:text-[160px] leading-none text-white/10 select-none">
          404
        </p>

        {/* Gold bar */}
        <div className="w-12 h-0.5 bg-gold-400 mx-auto mb-8 -mt-6" aria-hidden="true" />

        <h1 className="font-display font-medium text-3xl sm:text-4xl text-white mb-4">
          Page Not Found
        </h1>
        <p className="font-body text-white/55 text-base leading-relaxed mb-10">
          The page you are looking for does not exist or has been moved.
        </p>

        <Link to="/" className="btn-primary">
          <ArrowLeft size={16} aria-hidden="true" />
          Return Home
        </Link>
      </motion.div>
    </div>
  )
}
