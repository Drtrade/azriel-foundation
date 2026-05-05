/**
 * App.jsx
 *
 * Root application component.
 * Configures client-side routing with react-router-dom v6.
 * PageLayout wraps all routes — providing Navbar + Footer via <Outlet />.
 *
 * Routes:
 *  /              → HomePage
 *  /about         → AboutPage
 *  /pillars       → PillarsPage
 *  /programmes    → ProgrammesPage
 *  /initiatives   → InitiativesPage
 *  /partnerships  → PartnershipsPage
 *  /governance    → GovernancePage
 *  /get-involved  → GetInvolvedPage
 *  /contact       → ContactPage
 *  *              → NotFoundPage
 */

import { BrowserRouter, Routes, Route } from 'react-router-dom'
import PageLayout       from './components/layout/PageLayout'
import HomePage         from './pages/HomePage'
import AboutPage        from './pages/AboutPage'
import PillarsPage      from './pages/PillarsPage'
import ProgrammesPage   from './pages/ProgrammesPage'
import InitiativesPage  from './pages/InitiativesPage'
import PartnershipsPage from './pages/PartnershipsPage'
import GovernancePage   from './pages/GovernancePage'
import GetInvolvedPage  from './pages/GetInvolvedPage'
import ContactPage      from './pages/ContactPage'
import NotFoundPage     from './pages/NotFoundPage'

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<PageLayout />}>
          <Route path="/"             element={<HomePage />} />
          <Route path="/about"        element={<AboutPage />} />
          <Route path="/pillars"      element={<PillarsPage />} />
          <Route path="/programmes"   element={<ProgrammesPage />} />
          <Route path="/initiatives"  element={<InitiativesPage />} />
          <Route path="/partnerships" element={<PartnershipsPage />} />
          <Route path="/governance"   element={<GovernancePage />} />
          <Route path="/get-involved" element={<GetInvolvedPage />} />
          <Route path="/contact"      element={<ContactPage />} />
        </Route>
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </BrowserRouter>
  )
}
