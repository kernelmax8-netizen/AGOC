import { ArrowLeft, ShieldCheck } from 'lucide-react'
import { COMPANY } from '../data/siteContent.js'

export default function PrivacyPage({ onNavigate }) {
  const go = (e, path) => {
    e.preventDefault()
    onNavigate(path)
  }

  return (
    <div className="subpage">
      <section className="page-hero">
        <div className="container">
          <span className="eyebrow gold">PRIVACY &amp; DATA HANDLING</span>
          <h1>Privacy Policy</h1>
          <p className="page-hero-lead">
            How {COMPANY.name} handles information submitted through our website and contact
            channels.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container narrow-container">
          <div className="legal-card">
            <div className="legal-head">
              <ShieldCheck size={22} />
              <span>Effective November 2026 • {COMPANY.name}</span>
            </div>

            <h3>1. Information You Provide</h3>
            <p>
              When you submit an inquiry through our Contact Us form or email us directly, you may
              provide personal contact information such as your name, email address, organization or
              academic affiliation, and message contents.
            </p>

            <h3>2. How We Use Information</h3>
            <p>
              Information submitted to {COMPANY.name} is used solely to review, route, and respond
              to your inquiry, evaluate proposed research or business collaborations, and maintain
              appropriate records of correspondence.
            </p>

            <h3>3. Data Sharing &amp; Protection</h3>
            <p>
              The contact form opens a draft in your own email app, such as Gmail or Outlook,
              addressed to our office. Your email provider delivers the message when you send it.
              We do not sell or rent personal information to third parties. Access to inquiry
              correspondence is limited to authorized personnel handling your request. Please do
              not submit sensitive personal, medical, or confidential financial information through
              the general website contact form.
            </p>

            <h3>4. Contact &amp; Data Requests</h3>
            <p>
              If you have questions about this Privacy Policy or wish to request correction or
              deletion of information you submitted, please contact us at{' '}
              <a href={COMPANY.emailHref}>{COMPANY.email}</a> or write to {COMPANY.name},{' '}
              {COMPANY.fullAddress}.
            </p>

            <div className="action-row">
              <a href="#/contact" className="btn btn-navy" onClick={(e) => go(e, '/contact')}>
                <ArrowLeft size={15} /> Return to Contact Us
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
