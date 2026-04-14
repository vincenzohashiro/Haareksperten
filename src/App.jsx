import { HashRouter, Routes, Route } from 'react-router-dom'
import { SiteProvider } from './context/SiteContext'

import Navbar        from './components/Navbar'
import Footer        from './components/Footer'

// Public pages
import HomePage      from './pages/HomePage'
import TreatmentsPage from './pages/TreatmentsPage'
import ResultsPage   from './pages/ResultsPage'
import AboutPage     from './pages/AboutPage'
import ContactPage   from './pages/ContactPage'
import BlogPage      from './pages/BlogPage'
import PrivacyPage   from './pages/PrivacyPage'
import TermsPage     from './pages/TermsPage'
import PriserPage    from './pages/PriserPage'
import NotFoundPage  from './pages/NotFoundPage'

// Admin
import AdminLayout   from './pages/admin/AdminLayout'
import DashboardPage from './pages/admin/DashboardPage'
import SettingsPage  from './pages/admin/SettingsPage'

/** Pages that show Navbar + Footer */
function PublicLayout({ children }) {
  return (
    <>
      <Navbar />
      {children}
      <Footer />
    </>
  )
}

export default function App() {
  return (
    <SiteProvider>
      <HashRouter>
        <Routes>

          {/* ── Public website ── */}
          <Route path="/" element={
            <PublicLayout><HomePage /></PublicLayout>
          } />
          <Route path="/behandlinger" element={
            <PublicLayout><TreatmentsPage /></PublicLayout>
          } />
          <Route path="/priser" element={
            <PublicLayout><PriserPage /></PublicLayout>
          } />
          <Route path="/resultater" element={
            <PublicLayout><ResultsPage /></PublicLayout>
          } />
          <Route path="/om-os" element={
            <PublicLayout><AboutPage /></PublicLayout>
          } />
          <Route path="/kontakt" element={
            <PublicLayout><ContactPage /></PublicLayout>
          } />
          <Route path="/blog" element={
            <PublicLayout><BlogPage /></PublicLayout>
          } />
          <Route path="/privatlivspolitik" element={
            <PublicLayout><PrivacyPage /></PublicLayout>
          } />
          <Route path="/vilkar" element={
            <PublicLayout><TermsPage /></PublicLayout>
          } />

          {/* ── Admin (no public navbar/footer) ── */}
          <Route path="/admin" element={<AdminLayout />}>
            <Route index element={<DashboardPage />} />
            <Route path="settings" element={<SettingsPage />} />
          </Route>

          {/* 404 */}
          <Route path="*" element={
            <PublicLayout><NotFoundPage /></PublicLayout>
          } />

        </Routes>
      </HashRouter>
    </SiteProvider>
  )
}
