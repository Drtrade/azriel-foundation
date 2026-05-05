/**
 * PageLayout.jsx
 *
 * Root layout wrapper applied to every page in the application.
 * Composes Navbar, page content (via Outlet), and Footer.
 *
 * Using react-router-dom's <Outlet /> pattern means this layout
 * is defined once in the router and shared automatically — no
 * need to manually wrap each page.
 *
 * @component
 * @returns {JSX.Element}
 */

import { Outlet, useLocation } from 'react-router-dom'
import { useEffect } from 'react'
import Navbar from './Navbar'
import Footer from './Footer'

export default function PageLayout() {
  const { pathname } = useLocation()

  // Scroll to top on every route change
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' })
  }, [pathname])

  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />

      {/* Main content area — grows to fill available space */}
      <main id="main-content" className="flex-1">
        <Outlet />
      </main>

      <Footer />
    </div>
  )
}
