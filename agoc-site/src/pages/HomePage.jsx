import {
  ArrowRight,
  Award,
  BookOpen,
  Briefcase,
  Compass,
  Eye,
  Globe,
  Lightbulb,
  Sparkles,
  Target,
  TrendingUp,
  UserCheck,
} from 'lucide-react'
import heroImg from '../assets/img/hero.jpg'
import missionImg from '../assets/img/mission.jpg'
import {
  ABOUT,
  CAREERS,
  COMPANY,
  DIVISIONS,
  DIVISIONS_NOTE,
  GUIDING_PRINCIPLES,
  HERO,
  LEADERSHIP,
  MISSION_VISION_VALUES,
  NEWS_INSIGHTS,
  RESEARCH,
} from '../data/siteContent.js'
import { DivisionIcon, ResearchIcon } from '../components/DivisionIcon.jsx'

const PRINCIPLE_ICONS = [
  <Lightbulb key="i" size={20} strokeWidth={1.8} />,
  <TrendingUp key="g" size={20} strokeWidth={1.8} />,
  <Globe key="gl" size={20} strokeWidth={1.8} />,
  <Award key="e" size={20} strokeWidth={1.8} />,
]

export default function HomePage({ onNavigate }) {
  const go = (e, path) => {
    e.preventDefault()
    onNavigate(path)
  }

  return (
    <div className="home-view">
      {/* 1. Hero Section */}
      <section className="hero-section">
        <div className="hero-inner">
          <div className="hero-copy">
            <span className="pill">{HERO.eyebrow}</span>
            <h1>
              Building Today.
              <br />
              <span className="accent-red">Investing Tomorrow.</span>
            </h1>
            <p className="hero-subheadline">{HERO.subheadline}</p>
            <p className="hero-desc">{HERO.description}</p>
            <div className="hero-actions">
              <a
                href="#/divisions"
                className="btn btn-navy"
                onClick={(e) => go(e, '/divisions')}
              >
                Explore Our Divisions <ArrowRight size={15} />
              </a>
              <a
                href="#/research"
                className="btn btn-red"
                onClick={(e) => go(e, '/research')}
              >
                Discover Our Research <ArrowRight size={15} />
              </a>
              <a
                href="#/contact"
                className="btn btn-outline"
                onClick={(e) => go(e, '/contact')}
              >
                Contact Us
              </a>
            </div>
          </div>

          <div className="hero-media">
            <div className="hero-image-frame">
              <img src={heroImg} alt="Chicago skyline representing American Group of Companies, Inc." />
              <div className="hero-image-overlay" />
            </div>
            <div className="hero-float-grid">
              {HERO.floatingHighlights.map((item) => (
                <a
                  key={item.title}
                  href={`#${item.path}`}
                  className="hero-float-card"
                  onClick={(e) => go(e, item.path)}
                >
                  <h4>{item.title}</h4>
                  <p>{item.text}</p>
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Guiding Principles Strip */}
      <section className="principles-strip" aria-label="Guiding Principles">
        <div className="container">
          <div className="principles-grid">
            {GUIDING_PRINCIPLES.map((p, idx) => (
              <div key={p.title} className="principle-item">
                <span className="principle-icon">{PRINCIPLE_ICONS[idx]}</span>
                <div>
                  <strong>{p.title}</strong>
                  <span>{p.description}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 2. About Us Preview */}
      <section className="section about-home">
        <div className="container split-grid">
          <div className="split-copy">
            <span className="eyebrow">{ABOUT.eyebrow}</span>
            <h2 className="section-title">{ABOUT.title}</h2>
            <p className="lead-text">{ABOUT.paragraphs[0]}</p>
            <p className="body-text">{ABOUT.paragraphs[1]}</p>
            <p className="body-text">{ABOUT.paragraphs[2]}</p>
            <div className="action-row">
              <a href="#/about" className="btn btn-navy" onClick={(e) => go(e, '/about')}>
                Learn More About Us <ArrowRight size={15} />
              </a>
            </div>
          </div>

          <div className="mv-card">
            <div className="mv-card-media">
              <img src={missionImg} alt="Interdisciplinary vision" />
            </div>
            <div className="mv-card-body">
              <div className="mv-block">
                <span className="mv-icon navy">
                  <Target size={18} />
                </span>
                <div>
                  <h3>{MISSION_VISION_VALUES.mission.title}</h3>
                  <p>{MISSION_VISION_VALUES.mission.text}</p>
                </div>
              </div>
              <div className="mv-divider" />
              <div className="mv-block">
                <span className="mv-icon red">
                  <Eye size={18} />
                </span>
                <div>
                  <h3>{MISSION_VISION_VALUES.vision.title}</h3>
                  <p>{MISSION_VISION_VALUES.vision.text}</p>
                </div>
              </div>
              <div className="mv-divider" />
              <div className="mv-block">
                <span className="mv-icon gold">
                  <Sparkles size={18} />
                </span>
                <div>
                  <h3>{MISSION_VISION_VALUES.valuesTitle}</h3>
                  <p>{MISSION_VISION_VALUES.valuesSummary}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Flagship Research & Innovation Highlight */}
      <section className="section research-flagship">
        <div className="container">
          <div className="section-head-row">
            <div>
              <span className="eyebrow gold">{RESEARCH.eyebrow}</span>
              <h2 className="section-title light">{RESEARCH.headline}</h2>
              <p className="section-sub light">{RESEARCH.intro}</p>
            </div>
            <a href="#/research" className="btn btn-gold" onClick={(e) => go(e, '/research')}>
              Discover Our Research <ArrowRight size={15} />
            </a>
          </div>

          <div className="research-preview-grid">
            {RESEARCH.focusAreas.map((area, idx) => (
              <div key={area.title} className="research-dark-card">
                <span className="research-dark-icon">
                  <ResearchIcon index={idx} size={19} />
                </span>
                <h3>{area.title}</h3>
                <p>{area.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Our Seven Core Divisions */}
      <section className="section divisions-home">
        <div className="container">
          <div className="section-head-row">
            <div>
              <span className="eyebrow">OUR SEVEN CORE DIVISIONS</span>
              <h2 className="section-title">Multidisciplinary Focus Areas</h2>
              <p className="section-sub">{DIVISIONS_NOTE}</p>
            </div>
            <a href="#/divisions" className="btn btn-outline" onClick={(e) => go(e, '/divisions')}>
              View All Divisions <ArrowRight size={15} />
            </a>
          </div>

          <div className="divisions-grid">
            {DIVISIONS.map((div) => (
              <article key={div.slug} className="division-card">
                <div className="division-card-top">
                  <span className="division-icon">
                    <DivisionIcon slug={div.slug} size={20} />
                  </span>
                  <span
                    className={`status-badge ${
                      div.slug === 'research-development' ? 'flagship' : 'future'
                    }`}
                  >
                    {div.status}
                  </span>
                </div>
                <h3>{div.title}</h3>
                <p>{div.summary}</p>
                <a
                  href={`#/divisions/${div.slug}`}
                  className="text-link"
                  onClick={(e) => go(e, `/divisions/${div.slug}`)}
                >
                  Explore Division <ArrowRight size={14} />
                </a>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Leadership Spotlight */}
      <section className="section leadership-home">
        <div className="container">
          <div className="leader-banner">
            <div className="leader-banner-left">
              <span className="eyebrow">{LEADERSHIP.eyebrow}</span>
              <h2 className="section-title">{LEADERSHIP.founder.name}</h2>
              <p className="leader-role">{LEADERSHIP.founder.role}</p>
              <p className="body-text">{LEADERSHIP.founder.bio[0]}</p>
              <p className="body-text">{LEADERSHIP.founder.bio[2]}</p>
              <div className="action-row">
                <a
                  href="#/leadership"
                  className="btn btn-navy"
                  onClick={(e) => go(e, '/leadership')}
                >
                  Full Leadership Profile <ArrowRight size={15} />
                </a>
              </div>
            </div>
            <div className="leader-banner-right">
              <div className="leader-highlight-box">
                <div className="leader-avatar" aria-hidden="true">
                  <UserCheck size={32} />
                </div>
                <h4>Areas of Focus</h4>
                <div className="chip-list">
                  {LEADERSHIP.founder.interests.map((tag) => (
                    <span key={tag} className="chip">
                      {tag}
                    </span>
                  ))}
                </div>
                <p className="small-note">{LEADERSHIP.founder.attributionNote}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. News & Insights + Careers & Collaborations Preview */}
      <section className="section updates-home">
        <div className="container two-col-cards">
          <div className="panel-card">
            <div className="panel-head">
              <span className="eyebrow">
                <BookOpen size={14} /> {NEWS_INSIGHTS.eyebrow}
              </span>
              <a href="#/news" className="text-link" onClick={(e) => go(e, '/news')}>
                View All <ArrowRight size={14} />
              </a>
            </div>
            <h3 className="panel-title">{NEWS_INSIGHTS.title}</h3>
            <div className="mini-list">
              {NEWS_INSIGHTS.items.map((item) => (
                <article key={item.title} className="mini-item">
                  <div className="mini-meta">
                    <span className="tag-pill">{item.category}</span>
                    <small>{item.date}</small>
                  </div>
                  <h4>{item.title}</h4>
                  <p>{item.excerpt}</p>
                </article>
              ))}
            </div>
          </div>

          <div className="panel-card">
            <div className="panel-head">
              <span className="eyebrow">
                <Briefcase size={14} /> {CAREERS.eyebrow}
              </span>
              <a href="#/careers" className="text-link" onClick={(e) => go(e, '/careers')}>
                Learn More <ArrowRight size={14} />
              </a>
            </div>
            <h3 className="panel-title">{CAREERS.title}</h3>
            <p className="body-text">{CAREERS.intro}</p>
            <div className="mini-list">
              {CAREERS.pathways.map((p) => (
                <div key={p.title} className="pathway-mini">
                  <div className="pathway-mini-head">
                    <h4>{p.title}</h4>
                    <span className="status-badge future">{p.badge}</span>
                  </div>
                  <p>{p.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 7. Contact Callout */}
      <section className="section cta-strip">
        <div className="container">
          <div className="cta-box">
            <div>
              <span className="eyebrow gold">
                <Compass size={14} /> CONNECT WITH {COMPANY.name.toUpperCase()}
              </span>
              <h2>Ready to Collaborate or Learn More?</h2>
              <p>
                Reach our Chicago headquarters for general inquiries, research partnerships, or
                future division collaborations.
              </p>
            </div>
            <div className="cta-actions">
              <a href="#/contact" className="btn btn-red" onClick={(e) => go(e, '/contact')}>
                Contact Us <ArrowRight size={15} />
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
