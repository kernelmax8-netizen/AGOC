import { useEffect, useState } from 'react'
import Navbar from './components/Navbar.jsx'
import Footer from './sections/Footer.jsx'
import HomePage from './pages/HomePage.jsx'
import AboutPage from './pages/AboutPage.jsx'
import DivisionsPage from './pages/DivisionsPage.jsx'
import ResearchPage from './pages/ResearchPage.jsx'
import LeadershipPage from './pages/LeadershipPage.jsx'
import NewsPage from './pages/NewsPage.jsx'
import CareersPage from './pages/CareersPage.jsx'
import ContactPage from './pages/ContactPage.jsx'
import PrivacyPage from './pages/PrivacyPage.jsx'
import './App.css'

function getPathFromHash() {
  const raw = window.location.hash.replace(/^#/, '')
  if (!raw || raw === '/') return '/'
  return raw.startsWith('/') ? raw : `/${raw}`
}

export default function App() {
  const [currentPath, setCurrentPath] = useState(getPathFromHash)

  useEffect(() => {
    const onHashChange = () => {
      setCurrentPath(getPathFromHash())
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }
    window.addEventListener('hashchange', onHashChange)
    return () => window.removeEventListener('hashchange', onHashChange)
  }, [])

  const navigate = (path) => {
    const normalized = path.startsWith('/') ? path : `/${path}`
    if (window.location.hash !== `#${normalized}`) {
      window.location.hash = `#${normalized}`
    } else {
      setCurrentPath(normalized)
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }
  }

  const renderPage = () => {
    if (currentPath === '/' || currentPath === '/home') {
      return <HomePage onNavigate={navigate} />
    }
    if (currentPath === '/about') {
      return <AboutPage onNavigate={navigate} />
    }
    if (currentPath === '/divisions') {
      return <DivisionsPage onNavigate={navigate} />
    }
    if (currentPath.startsWith('/divisions/')) {
      const slug = currentPath.replace('/divisions/', '').replace(/\/$/, '')
      return <DivisionsPage slug={slug} onNavigate={navigate} />
    }
    if (currentPath === '/research') {
      return <ResearchPage onNavigate={navigate} />
    }
    if (currentPath === '/leadership') {
      return <LeadershipPage onNavigate={navigate} />
    }
    if (currentPath === '/news') {
      return <NewsPage onNavigate={navigate} />
    }
    if (currentPath === '/careers') {
      return <CareersPage onNavigate={navigate} />
    }
    if (currentPath === '/contact') {
      return <ContactPage onNavigate={navigate} />
    }
    if (currentPath === '/privacy') {
      return <PrivacyPage onNavigate={navigate} />
    }
    return <HomePage onNavigate={navigate} />
  }

  return (
    <div className="page">
      <Navbar currentPath={currentPath} onNavigate={navigate} />
      <main>{renderPage()}</main>
      <Footer onNavigate={navigate} />
    </div>
  )
}
