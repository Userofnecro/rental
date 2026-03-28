import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import WebGLHero from '../components/WebGLHero'
import { services, pros, testimonials } from '../data'
import './Home.css'

const steps = [
  { n:'01', title:'Choose a Service', desc:'Browse 50+ categories — from urgent plumbing to weekly cleaning.' },
  { n:'02', title:'Pick Your Pro',    desc:'Filter by rating, price, and availability. Read real customer reviews.' },
  { n:'03', title:'Confirm & Relax',  desc:'Book in one tap, track arrival, and pay safely after the job.' },
]

const features = [
  { icon:'✅', title:'Verified Pros',     desc:'Every professional is background-checked, insured & certified.' },
  { icon:'⏱️', title:'Same-Day Service', desc:'Emergency? We have pros available within 60 minutes.' },
  { icon:'💰', title:'Transparent Pricing',desc:'Fixed upfront quotes. No hidden fees. Ever.' },
  { icon:'⭐', title:'Satisfaction Guarantee',desc:'Not happy? We\'ll send another pro at no extra cost.' },
]

export default function Home() {
  const [activeCategory, setActiveCategory] = useState('All')
  const categories = ['All', ...new Set(services.map(s => s.cat))]
  const filtered = activeCategory === 'All' ? services : services.filter(s => s.cat === activeCategory)

  return (
    <main>
      <WebGLHero />

      {/* SERVICES */}
      <section className="bg2">
        <div className="container">
          <div className="section-hd" style={{display:'flex',justifyContent:'space-between',alignItems:'flex-end',flexWrap:'wrap',gap:'16px'}}>
            <div>
              <div className="section-tag">Our Services</div>
              <h2 className="section-title">Everything Your Home Needs</h2>
              <p className="section-sub">Book in minutes, same-day availability across all categories.</p>
            </div>
            <Link to="/services" className="btn btn-secondary">View All →</Link>
          </div>

          <div className="cat-tabs">
            {categories.map(c => (
              <button key={c} className={`cat-tab${activeCategory===c?' active':''}`} onClick={()=>setActiveCategory(c)}>{c}</button>
            ))}
          </div>

          <div className="services-grid">
            {filtered.slice(0,12).map(s => (
              <Link key={s.id} to={`/services/${s.id}`} className="service-card">
                <div className="sc-icon">{s.icon}</div>
                <h3 className="sc-name">{s.name}</h3>
                <p className="sc-desc">{s.desc}</p>
                <div className="sc-price">From ₹{s.price}</div>
                <div className="sc-arrow">→</div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section id="hiw">
        <div className="container">
          <div className="section-hd" style={{textAlign:'center'}}>
            <div className="section-tag" style={{justifyContent:'center'}}>How It Works</div>
            <h2 className="section-title">Book in 3 Simple Steps</h2>
          </div>
          <div className="steps-grid">
            {steps.map((s,i) => (
              <div key={i} className="step-card">
                <div className="step-n">{s.n}</div>
                <div className="step-connector" />
                <h3>{s.title}</h3>
                <p>{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FEATURES */}
      <section className="bg2">
        <div className="container">
          <div className="section-hd" style={{textAlign:'center'}}>
            <div className="section-tag" style={{justifyContent:'center'}}>Why ServeNow</div>
            <h2 className="section-title">Built Around Your Trust</h2>
          </div>
          <div className="features-grid">
            {features.map((f,i) => (
              <div key={i} className="feature-card">
                <div className="feat-icon">{f.icon}</div>
                <h3>{f.title}</h3>
                <p>{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TOP PROS */}
      <section>
        <div className="container">
          <div className="section-hd" style={{display:'flex',justifyContent:'space-between',alignItems:'flex-end',flexWrap:'wrap',gap:'16px'}}>
            <div>
              <div className="section-tag">Top Rated</div>
              <h2 className="section-title">Meet Our Professionals</h2>
              <p className="section-sub">All pros are background-verified, insured & rated by real customers.</p>
            </div>
          </div>
          <div className="pros-grid">
            {pros.map(p => (
              <Link key={p.id} to={`/services/${p.service}`} className="pro-card">
                <div className="pro-avatar">{p.avatar}</div>
                <div>
                  <div className="pro-name">{p.name}</div>
                  <div className="pro-role">{p.role}</div>
                  <div className="pro-rating">
                    {'★'.repeat(Math.floor(p.rating))}
                    <span className="pr-num"> {p.rating}</span>
                    <span className="pr-jobs"> · {p.jobs} jobs</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="bg3">
        <div className="container">
          <div className="section-hd" style={{textAlign:'center'}}>
            <div className="section-tag" style={{justifyContent:'center'}}>Reviews</div>
            <h2 className="section-title">What Customers Say</h2>
          </div>
          <div className="test-grid">
            {testimonials.map((t,i) => (
              <div key={i} className="test-card">
                <div className="test-stars">{'★'.repeat(t.rating)}</div>
                <p className="test-text">{t.text}</p>
                <div className="test-author">
                  <div className="ta-avatar">{t.name[0]}</div>
                  <div>
                    <div className="ta-name">{t.name}</div>
                    <div className="ta-loc">{t.loc}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA BANNER */}
      <section className="cta-section">
        <div className="container">
          <div className="cta-inner">
            <div>
              <h2>Ready to Book Your Service?</h2>
              <p>Join 50,000+ happy homeowners. Quick booking, trusted pros.</p>
            </div>
            <div className="cta-btns">
              <Link to="/services" className="btn btn-primary">Book a Service</Link>
              <a href="#hiw" className="btn btn-secondary" style={{borderColor:'rgba(255,255,255,0.5)',color:'#fff'}}>Learn More</a>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}
