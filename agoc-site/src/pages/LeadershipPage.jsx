import { ArrowRight, GraduationCap, Info, UserCheck, Users } from 'lucide-react'
import { LEADERSHIP } from '../data/siteContent.js'
import Reveal from '../components/Reveal.jsx'

export default function LeadershipPage({ onNavigate }) {
  const go = (e, path) => {
    e.preventDefault()
    onNavigate(path)
  }

  return (
    <div className="subpage">
      <section className="page-hero">
        <div className="container">
          <span className="eyebrow gold">{LEADERSHIP.eyebrow}</span>
          <h1>{LEADERSHIP.title}</h1>
          <p className="page-hero-lead">{LEADERSHIP.intro}</p>
        </div>
      </section>

      <Reveal as="section" className="section">
        <div className="container">
          <article className="leader-profile-card">
            <div className="leader-profile-aside">
              <div className="leader-avatar large" aria-hidden="true">
                <UserCheck size={42} />
              </div>
              <h2>{LEADERSHIP.founder.name}</h2>
              <p className="leader-role">{LEADERSHIP.founder.role}</p>

              <div className="leader-meta-block">
                <h4>
                  <GraduationCap size={16} /> Research &amp; Technology Interests
                </h4>
                <div className="chip-list">
                  {LEADERSHIP.founder.interests.map((tag) => (
                    <span key={tag} className="chip">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="leader-profile-body">
              <span className="eyebrow">FOUNDER PROFILE</span>
              <h3>
                {LEADERSHIP.founder.name} | {LEADERSHIP.founder.role}
              </h3>
              {LEADERSHIP.founder.bio.map((paragraph, idx) => (
                <p key={idx} className={idx === 0 ? 'lead-text' : 'body-text'}>
                  {paragraph}
                </p>
              ))}

              <div className="notice-banner subtle">
                <Info size={18} />
                <p>{LEADERSHIP.founder.attributionNote}</p>
              </div>

              <div className="action-row">
                <a href="#/research" className="btn btn-navy" onClick={(e) => go(e, '/research')}>
                  Explore Research &amp; Innovation <ArrowRight size={15} />
                </a>
                <a href="#/contact" className="btn btn-outline" onClick={(e) => go(e, '/contact')}>
                  Contact Leadership
                </a>
              </div>
            </div>
          </article>
        </div>
      </Reveal>

      <Reveal as="section" className="section section-tinted">
        <div className="container">
          <div className="advisers-card">
            <span className="mv-icon navy">
              <Users size={22} />
            </span>
            <div>
              <span className="eyebrow">EXECUTIVES &amp; ADVISERS</span>
              <h3>Growing Our Leadership &amp; Advisory Network</h3>
              <p className="body-text">{LEADERSHIP.advisersNote}</p>
            </div>
          </div>
        </div>
      </Reveal>
    </div>
  )
}
