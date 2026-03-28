import React from 'react'
import { Link } from 'react-router-dom'
import './Footer.css'

const services = ['Plumbing','Electrical','Cleaning','Massage','Painting','Carpentry','AC Repair','Landscaping']
const company  = ['About Us','Careers','Blog','Press','Partnerships']
const support  = ['Help Center','Contact Us','Privacy Policy','Terms of Service','Refund Policy']

export default function Footer() {
  return (
    <footer className="footer" id="contact">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <Link to="/" className="footer-logo">✦ ServeNow</Link>
            <p>The easiest way to book trusted home service professionals near you. Available 24/7, same-day service guaranteed.</p>
            <div className="socials">
              <a href="#" className="social-btn" aria-label="Facebook">f</a>
              <a href="#" className="social-btn" aria-label="Twitter">𝕏</a>
              <a href="#" className="social-btn" aria-label="Instagram">◎</a>
              <a href="#" className="social-btn" aria-label="LinkedIn">in</a>
            </div>
          </div>

          <div className="footer-col">
            <h4>Services</h4>
            <ul>
              {services.map(s => <li key={s}><Link to="/services">{s}</Link></li>)}
            </ul>
          </div>

          <div className="footer-col">
            <h4>Company</h4>
            <ul>
              {company.map(c => <li key={c}><a href="#">{c}</a></li>)}
            </ul>
          </div>

          <div className="footer-col">
            <h4>Support</h4>
            <ul>
              {support.map(s => <li key={s}><a href="#">{s}</a></li>)}
            </ul>
          </div>
        </div>

        <div className="footer-newsletter">
          <div>
            <h4>Get service updates & offers</h4>
            <p>Join 10,000+ subscribers. No spam, ever.</p>
          </div>
          <div className="nl-form">
            <input type="email" placeholder="Enter your email" />
            <button className="btn btn-primary">Subscribe</button>
          </div>
        </div>

        <div className="footer-bottom">
          <span>© 2026 ServeNow. All rights reserved.</span>
          <span>Made with ♥ for homeowners everywhere</span>
        </div>
      </div>
    </footer>
  )
}
