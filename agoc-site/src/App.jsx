import { useEffect, useState } from 'react'
import { DIVISIONS } from './data/siteContent.js'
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

const SITE_NAME = 'American Group of Companies, Inc.'

const PAGE_META = {
  '/': {
    title: `${SITE_NAME} | Building Today. Investing Tomorrow.`,
    description:
      'American Group of Companies, Inc. — Advancing Research, Innovation, Technology, and Sustainable Business Growth. Based in Chicago, Illinois, USA.',
  },
  '/about': {
    title: `About Us | ${SITE_NAME}`,
    description:
      'American Group of Companies, Inc. is a Chicago-based multidisciplinary organization advancing innovation, scientific research, technology, and sustainable economic growth.',
  },
  '/divisions': {
    title: `Our Divisions | ${SITE_NAME}`,
    description:
      'Seven proposed divisions spanning research, construction, finance, healthcare, e-commerce, economics, and software technology.',
  },
  '/research': {
    title: `Research & Innovation | ${SITE_NAME}`,
    description:
      'Proposed research in AI, cybersecurity, data science, cloud computing, healthcare informatics, fintech, and applied engineering.',
  },
  '/leadership': {
    title: `Leadership | ${SITE_NAME}`,
    description:
      'Meet the founder and leadership of American Group of Companies, Inc., guided by scientific rigor, innovation, and responsible stewardship.',
  },
  '/news': {
    title: `News & Insights | ${SITE_NAME}`,
    description:
      'Company updates, research perspectives, and events from American Group of Companies, Inc. in Chicago.',
  },
  '/careers': {
    title: `Careers & Collaborations | ${SITE_NAME}`,
    description:
      'Employment, internships, and research partnership inquiries with American Group of Companies, Inc.',
  },
  '/contact': {
    title: `Contact Us | ${SITE_NAME}`,
    description:
      'Reach American Group of Companies, Inc. at 3525 W Peterson Ave, Suite T-19, Chicago, IL 60659. Phone +1 (773) 858-2279.',
  },
  '/privacy': {
    title: `Privacy Policy | ${SITE_NAME}`,
    description:
      'How American Group of Companies, Inc. handles information submitted through the website and contact channels.',
  },
}

function pageMetaFor(path) {
  if (path === '/home') return PAGE_META['/']
  if (PAGE_META[path]) return PAGE_META[path]
  if (path.startsWith('/divisions/')) {
    const slug = path.replace('/divisions/', '').replace(/\/$/, '')
    const division = DIVISIONS.find((item) => item.slug === slug)
    if (!division) {
      return {
        title: `Division Not Found | ${SITE_NAME}`,
        description:
          'The requested division page could not be found. Browse the seven proposed core divisions of American Group of Companies, Inc.',
      }
    }
    const status =
      division.status === 'Proposed Flagship Focus' ? 'Proposed flagship focus' : 'Future initiative'
    const summary = division.summary.charAt(0).toLowerCase() + division.summary.slice(1)
    return {
      title: `${division.title} | ${SITE_NAME}`,
      description: `${status}: ${summary} American Group of Companies, Inc., Chicago.`,
    }
  }
  return PAGE_META['/']
}

function applyPageMeta(path) {
  const meta = pageMetaFor(path)
  document.title = meta.title
  const description = document.querySelector('meta[name="description"]')
  if (description) description.setAttribute('content', meta.description)
}

function getPathFromHash() {
  const raw = window.location.hash.replace(/^#/, '').split('?')[0]
  if (!raw || raw === '/') return '/'
  return raw.startsWith('/') ? raw : `/${raw}`
}

export default function App() {
  const [currentPath, setCurrentPath] = useState(getPathFromHash)

  useEffect(() => {
    const sent = new URLSearchParams(window.location.search).get('inquiry') === 'sent'
    const hashQuery = window.location.hash.split('?')[1] || ''
    const sentInHash = new URLSearchParams(hashQuery).get('inquiry') === 'sent'
    if ((sent || sentInHash) && getPathFromHash() !== '/contact') {
      window.location.hash = '#/contact'
    }
  }, [])

  useEffect(() => {
    const onHashChange = () => {
      setCurrentPath(getPathFromHash())
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }
    window.addEventListener('hashchange', onHashChange)
    return () => window.removeEventListener('hashchange', onHashChange)
  }, [])

  useEffect(() => {
    applyPageMeta(currentPath)
  }, [currentPath])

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
