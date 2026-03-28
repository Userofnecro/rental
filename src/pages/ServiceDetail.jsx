import React from 'react'
import { useParams, Link } from 'react-router-dom'
import { services, pros } from '../data'
import './ServiceDetail.css'

export default function ServiceDetail() {
  const { id } = useParams()
  const service = services.find(s => s.id === id) || services[0]
  const relatedPros = pros.filter(p => p.service === id).concat(pros).slice(0, 4)

  const related = services.filter(s => s.cat === service.cat && s.id !== id).slice(0, 4)

  return (
    <main className="sd-page">
      <div className="sd-hero">
        <div className="container">
          <nav className="breadcrumb">
            <Link to="/">Home</Link> › <Link to="/services">Services</Link> › {service.name}
          </nav>
          <div className="sd-hero-inner">
            <div className="sd-icon">{service.icon}</div>
            <div>
              <span className="sd-cat">{service.cat}</span>
              <h1 className="section-title" style={{marginBottom:'10px'}}>{service.name}</h1>
              <p className="section-sub">{service.desc}</p>
              <div className="sd-meta">
                <span>⚡ Same-day available</span>
                <span>✅ Verified pros only</span>
                <span>💰 Fixed pricing</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="container sd-body">
        <div className="sd-main">
          <div className="sd-pricing-card">
            <h3>Pricing</h3>
            <div className="sd-price-row">
              <span>Basic</span><span className="sdp-val">From ₹{service.price}</span>
            </div>
            <div className="sd-price-row">
              <span>Standard</span><span className="sdp-val">₹{service.price + 2500}</span>
            </div>
            <div className="sd-price-row">
              <span>Premium</span><span className="sdp-val">₹{service.price + 5999}</span>
            </div>
            <Link to={`/book/${service.id}`} className="btn btn-primary" style={{width:'100%',justifyContent:'center',marginTop:'20px'}}>
              Book Now →
            </Link>
            <p className="sd-note">★ Free cancellation up to 24 hrs before</p>
          </div>

          <div className="sd-what">
            <h3>What's Included</h3>
            <ul className="sd-includes">
              <li>✓ Fully vetted & certified professional</li>
              <li>✓ All necessary tools & equipment</li>
              <li>✓ Real-time tracking & notifications</li>
              <li>✓ Post-service cleanup</li>
              <li>✓ 30-day service guarantee</li>
            </ul>
          </div>
        </div>

        <div className="sd-side">
          <h3>Available Professionals</h3>
          <div className="sd-pros">
            {relatedPros.map(p => (
              <div key={p.id} className="sdp-card">
                <div className="sdp-avatar">{p.avatar}</div>
                <div className="sdp-info">
                  <div className="sdp-name">{p.name}</div>
                  <div className="sdp-role">{p.role}</div>
                  <div className="sdp-rating">{'★'.repeat(Math.floor(p.rating))} {p.rating} · {p.jobs} jobs</div>
                </div>
                <Link to={`/book/${service.id}`} className="btn btn-primary sdp-btn">Book</Link>
              </div>
            ))}
          </div>

          {related.length > 0 && (
            <>
              <h3 style={{marginTop:'40px',marginBottom:'16px'}}>Related Services</h3>
              <div className="sd-related">
                {related.map(r => (
                  <Link key={r.id} to={`/services/${r.id}`} className="sd-rel-card">
                    <span>{r.icon}</span>
                    <div>
                      <div className="sdr-name">{r.name}</div>
                      <div className="sdr-price">From ₹{r.price}</div>
                    </div>
                  </Link>
                ))}
              </div>
            </>
          )}
        </div>
      </div>
    </main>
  )
}
