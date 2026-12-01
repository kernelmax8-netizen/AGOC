import { useState } from 'react'
import { CheckCircle2, Globe, Mail, MapPin, Phone, Printer, Send, ShieldCheck } from 'lucide-react'
import { COMPANY } from '../data/siteContent.js'

const INQUIRY_TYPES = [
  'General Inquiry',
  'Our Divisions',
  'Research & Innovation / Academic Collaboration',
  'Careers & Internships',
  'Leadership / Media',
]

export default function ContactPage({ onNavigate }) {
  const [form, setForm] = useState({
    name: '',
    email: '',
    organization: '',
    inquiryType: INQUIRY_TYPES[0],
    message: '',
    consent: false,
  })
  const [submitted, setSubmitted] = useState(false)

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target
    setForm((prev) => ({ ...prev, [name]: type === 'checkbox' ? checked : value }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!form.name.trim() || !form.email.trim() || !form.message.trim() || !form.consent) {
      return
    }
    setSubmitted(true)
  }

  const go = (e, path) => {
    e.preventDefault()
    onNavigate(path)
  }

  return (
    <div className="subpage">
      <section className="page-hero">
        <div className="container">
          <span className="eyebrow gold">CONTACT US</span>
          <h1>Connect With {COMPANY.name}</h1>
          <p className="page-hero-lead">
            Reach our Chicago office for corporate inquiries, research partnerships, academic
            collaborations, or career opportunities.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container contact-grid">
          <div className="contact-info-card">
            <span className="eyebrow">HEADQUARTERS &amp; DIRECT CONTACT</span>
            <h2>{COMPANY.name}</h2>
            <p className="contact-slogan">{COMPANY.slogan}</p>

            <div className="contact-list">
              <div className="contact-item">
                <span className="contact-icon">
                  <MapPin size={18} />
                </span>
                <div>
                  <strong>Office Address</strong>
                  <p>
                    {COMPANY.addressLine1}
                    <br />
                    {COMPANY.addressLine2}
                  </p>
                </div>
              </div>

              <div className="contact-item">
                <span className="contact-icon">
                  <Phone size={18} />
                </span>
                <div>
                  <strong>Phone</strong>
                  <p>
                    <a href={COMPANY.phoneHref}>{COMPANY.phone}</a>
                  </p>
                </div>
              </div>

              <div className="contact-item">
                <span className="contact-icon">
                  <Printer size={18} />
                </span>
                <div>
                  <strong>Fax</strong>
                  <p>{COMPANY.fax}</p>
                </div>
              </div>

              <div className="contact-item">
                <span className="contact-icon">
                  <Mail size={18} />
                </span>
                <div>
                  <strong>Email</strong>
                  <p>
                    <a href={COMPANY.emailHref}>{COMPANY.email}</a>
                  </p>
                </div>
              </div>

              <div className="contact-item">
                <span className="contact-icon">
                  <Globe size={18} />
                </span>
                <div>
                  <strong>Website</strong>
                  <p>
                    <a href={COMPANY.websiteHref} target="_blank" rel="noreferrer">
                      {COMPANY.website}
                    </a>
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="contact-form-card">
            <span className="eyebrow">INQUIRY FORM</span>
            <h2>Send Us a Message</h2>

            {submitted ? (
              <div className="form-success" role="status">
                <CheckCircle2 size={36} />
                <h3>Inquiry Recorded</h3>
                <p>
                  Thank you, <strong>{form.name}</strong>. Your message regarding{' '}
                  <strong>{form.inquiryType}</strong> has been prepared. For immediate assistance,
                  you may also email us directly at{' '}
                  <a href={COMPANY.emailHref}>{COMPANY.email}</a>.
                </p>
                <button
                  type="button"
                  className="btn btn-outline"
                  onClick={() => {
                    setSubmitted(false)
                    setForm({
                      name: '',
                      email: '',
                      organization: '',
                      inquiryType: INQUIRY_TYPES[0],
                      message: '',
                      consent: false,
                    })
                  }}
                >
                  Send Another Inquiry
                </button>
              </div>
            ) : (
              <form className="inquiry-form" onSubmit={handleSubmit}>
                <div className="form-row">
                  <label>
                    <span>Full Name *</span>
                    <input
                      type="text"
                      name="name"
                      required
                      value={form.name}
                      onChange={handleChange}
                      placeholder="Your full name"
                    />
                  </label>
                  <label>
                    <span>Email Address *</span>
                    <input
                      type="email"
                      name="email"
                      required
                      value={form.email}
                      onChange={handleChange}
                      placeholder="you@example.com"
                    />
                  </label>
                </div>

                <div className="form-row">
                  <label>
                    <span>Organization / Institution</span>
                    <input
                      type="text"
                      name="organization"
                      value={form.organization}
                      onChange={handleChange}
                      placeholder="Optional"
                    />
                  </label>
                  <label>
                    <span>Inquiry Topic *</span>
                    <select name="inquiryType" value={form.inquiryType} onChange={handleChange}>
                      {INQUIRY_TYPES.map((t) => (
                        <option key={t} value={t}>
                          {t}
                        </option>
                      ))}
                    </select>
                  </label>
                </div>

                <label>
                  <span>Message *</span>
                  <textarea
                    name="message"
                    rows={5}
                    required
                    value={form.message}
                    onChange={handleChange}
                    placeholder="Tell us how we can assist or collaborate..."
                  />
                </label>

                <div className="data-notice">
                  <ShieldCheck size={18} />
                  <div>
                    <strong>Data Handling Notice:</strong> Information submitted through this form is
                    used solely to review and respond to your inquiry. We do not sell personal
                    information. Please review our{' '}
                    <a href="#/privacy" onClick={(e) => go(e, '/privacy')}>
                      Privacy Policy
                    </a>{' '}
                    before submitting.
                  </div>
                </div>

                <label className="consent-checkbox">
                  <input
                    type="checkbox"
                    name="consent"
                    required
                    checked={form.consent}
                    onChange={handleChange}
                  />
                  <span>
                    I acknowledge the data handling notice and consent to {COMPANY.name} using the
                    information provided to respond to my inquiry.
                  </span>
                </label>

                <button type="submit" className="btn btn-navy">
                  <Send size={15} /> Submit Inquiry
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  )
}
