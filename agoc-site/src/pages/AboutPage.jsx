import { ArrowRight, Award, Compass, Eye, Globe, Lightbulb, ShieldCheck, Target, TrendingUp } from 'lucide-react'
import missionImg from '../assets/img/mission.jpg'
import Reveal from '../components/Reveal.jsx'
import {
  ABOUT,
  COMPANY,
  GUIDING_PRINCIPLES,
  MISSION_VISION_VALUES,
} from '../data/siteContent.js'

const PRINCIPLE_ICONS = [
  <Lightbulb key="i" size={20} />,
  <TrendingUp key="g" size={20} />,
  <Globe key="gl" size={20} />,
  <Award key="e" size={20} />,
]

export default function AboutPage({ onNavigate }) {
  const go = (e, path) => {
    e.preventDefault()
    onNavigate(path)
  }

  return (
    <div className="subpage">
      <section className="page-hero">
        <div className="container">
          <span className="eyebrow gold">{ABOUT.eyebrow}</span>
          <h1>{COMPANY.name}</h1>
          <p className="page-hero-lead">{ABOUT.paragraphs[0]}</p>
        </div>
      </section>

      <Reveal as="section" className="section">
        <div className="container split-grid">
          <div className="split-copy">
            <span className="eyebrow">COMPANY BACKGROUND</span>
            <h2 className="section-title">{ABOUT.title}</h2>
            {ABOUT.paragraphs.map((para, i) => (
              <p key={i} className={i === 0 ? 'lead-text' : 'body-text'}>
                {para}
              </p>
            ))}
            <div className="action-row">
              <a href="#/divisions" className="btn btn-navy" onClick={(e) => go(e, '/divisions')}>
                Explore Our Divisions <ArrowRight size={15} />
              </a>
              <a href="#/research" className="btn btn-outline" onClick={(e) => go(e, '/research')}>
                Discover Our Research
              </a>
            </div>
          </div>

          <div className="about-visual-card">
            <img src={missionImg} alt="American Group of Companies multidisciplinary vision" />
            <div className="about-visual-caption">
              <Compass size={18} />
              <div>
                <strong>Headquartered in {COMPANY.location}</strong>
                <span>{COMPANY.slogan}</span>
              </div>
            </div>
          </div>
        </div>
      </Reveal>

      <Reveal as="section" className="section section-tinted">
        <div className="container">
          <span className="eyebrow">GUIDING PRINCIPLES</span>
          <h2 className="section-title">What Guides Our Organization</h2>
          <div className="principles-cards-grid reveal-stagger">
            {GUIDING_PRINCIPLES.map((p, idx) => (
              <div key={p.title} className="info-card">
                <span className="info-card-icon">{PRINCIPLE_ICONS[idx]}</span>
                <h3>{p.title}</h3>
                <p>{p.description}</p>
              </div>
            ))}
          </div>
        </div>
      </Reveal>

      <Reveal as="section" className="section">
        <div className="container">
          <span className="eyebrow">MISSION, VISION &amp; VALUES</span>
          <h2 className="section-title">Our Purpose &amp; Foundation</h2>

          <div className="mv-two-col">
            <article className="mv-feature-card navy-accent">
              <span className="mv-icon navy">
                <Target size={22} />
              </span>
              <h3>{MISSION_VISION_VALUES.mission.title}</h3>
              <p>{MISSION_VISION_VALUES.mission.text}</p>
            </article>

            <article className="mv-feature-card red-accent">
              <span className="mv-icon red">
                <Eye size={22} />
              </span>
              <h3>{MISSION_VISION_VALUES.vision.title}</h3>
              <p>{MISSION_VISION_VALUES.vision.text}</p>
            </article>
          </div>

          <div className="values-block">
            <div className="values-header">
              <span className="mv-icon gold">
                <ShieldCheck size={20} />
              </span>
              <div>
                <h3>{MISSION_VISION_VALUES.valuesTitle}</h3>
                <p>{MISSION_VISION_VALUES.valuesSummary}</p>
              </div>
            </div>

            <div className="values-grid reveal-stagger">
              {MISSION_VISION_VALUES.values.map((v) => (
                <div key={v.name} className="value-tile">
                  <h4>{v.name}</h4>
                  <p>{v.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Reveal>
    </div>
  )
}
