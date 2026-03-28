import React, { useState } from 'react'
import { useParams, Link, useNavigate } from 'react-router-dom'
import { services } from '../data'
import './Booking.css'

const STEPS = ['Details', 'Schedule', 'Confirm']

export default function Booking() {
  const { id } = useParams()
  const navigate = useNavigate()
  const service = services.find(s => s.id === id) || services[0]
  const [step, setStep] = useState(0)
  const [done, setDone] = useState(false)
  const [form, setForm] = useState({ name:'', email:'', phone:'', address:'', date:'', time:'', notes:'', plan:'standard' })

  const set = (k, v) => setForm(f => ({ ...f, [k]: v }))

  const next = () => {
    if (step < 2) setStep(s => s + 1)
    else setDone(true)
  }

  if (done) return (
    <main className="booking-page">
      <div className="bk-success">
        <div className="bk-check">✓</div>
        <h2>Booking Confirmed!</h2>
        <p>Your <strong>{service.name}</strong> appointment has been scheduled. A confirmation has been sent to <strong>{form.email}</strong>.</p>
        <div className="bk-ref">Reference: <strong>SN-{Math.floor(Math.random()*900000+100000)}</strong></div>
        <div style={{display:'flex',gap:'12px',justifyContent:'center',flexWrap:'wrap'}}>
          <Link to="/" className="btn btn-primary">Back to Home</Link>
          <Link to="/services" className="btn btn-secondary">Book Another</Link>
        </div>
      </div>
    </main>
  )

  return (
    <main className="booking-page">
      <div className="container bk-container">
        <nav className="breadcrumb">
          <Link to="/">Home</Link> › <Link to="/services">Services</Link> › <Link to={`/services/${service.id}`}>{service.name}</Link> › Book
        </nav>

        <div className="bk-header">
          <h1 className="section-title">Book {service.icon} {service.name}</h1>
          <div className="bk-steps">
            {STEPS.map((s, i) => (
              <div key={s} className={`bk-step${i===step?' active':i<step?' done':''}`}>
                <div className="bks-num">{i < step ? '✓' : i+1}</div>
                <span>{s}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bk-body">
          <div className="bk-form-card">
            {step === 0 && (
              <div className="bk-form">
                <h3>Your Details</h3>
                <div className="form-row">
                  <div className="form-group">
                    <label>Full Name *</label>
                    <input value={form.name} onChange={e=>set('name',e.target.value)} placeholder="John Smith" />
                  </div>
                  <div className="form-group">
                    <label>Email *</label>
                    <input type="email" value={form.email} onChange={e=>set('email',e.target.value)} placeholder="you@email.com" />
                  </div>
                </div>
                <div className="form-row">
                  <div className="form-group">
                    <label>Phone Number *</label>
                    <input value={form.phone} onChange={e=>set('phone',e.target.value)} placeholder="+1 (555) 000-0000" />
                  </div>
                  <div className="form-group">
                    <label>Service Address *</label>
                    <input value={form.address} onChange={e=>set('address',e.target.value)} placeholder="123 Main St, City, State" />
                  </div>
                </div>
              </div>
            )}

            {step === 1 && (
              <div className="bk-form">
                <h3>Schedule & Plan</h3>
                <div className="plan-selector">
                  {[['basic','Basic',service.price],['standard','Standard',service.price+2500],['premium','Premium',service.price+5999]].map(([k,label,price])=>(
                    <div key={k} className={`plan-opt${form.plan===k?' active':''}`} onClick={()=>set('plan',k)}>
                      <strong>{label}</strong>
                      <span>₹{price}</span>
                    </div>
                  ))}
                </div>
                <div className="form-row" style={{marginTop:'24px'}}>
                  <div className="form-group">
                    <label>Preferred Date *</label>
                    <input type="date" value={form.date} onChange={e=>set('date',e.target.value)} min={new Date().toISOString().split('T')[0]} />
                  </div>
                  <div className="form-group">
                    <label>Preferred Time *</label>
                    <select value={form.time} onChange={e=>set('time',e.target.value)}>
                      <option value="">Select a time</option>
                      {['8:00 AM','9:00 AM','10:00 AM','11:00 AM','12:00 PM','1:00 PM','2:00 PM','3:00 PM','4:00 PM','5:00 PM'].map(t=><option key={t}>{t}</option>)}
                    </select>
                  </div>
                </div>
                <div className="form-group" style={{marginTop:'16px'}}>
                  <label>Additional Notes</label>
                  <textarea value={form.notes} onChange={e=>set('notes',e.target.value)} placeholder="Any specific details about the job…" rows={3} />
                </div>
              </div>
            )}

            {step === 2 && (
              <div className="bk-form">
                <h3>Review & Confirm</h3>
                <div className="bk-summary">
                  <div className="bks-row"><span>Service</span><strong>{service.icon} {service.name}</strong></div>
                  <div className="bks-row"><span>Plan</span><strong style={{textTransform:'capitalize'}}>{form.plan}</strong></div>
                  <div className="bks-row"><span>Name</span><strong>{form.name}</strong></div>
                  <div className="bks-row"><span>Address</span><strong>{form.address}</strong></div>
                  <div className="bks-row"><span>Date & Time</span><strong>{form.date} at {form.time}</strong></div>
                  <div className="bks-row total"><span>Total</span><strong>₹{form.plan==='basic'?service.price:form.plan==='standard'?service.price+2500:service.price+5999}</strong></div>
                </div>
                <p className="bk-terms">By confirming, you agree to our <a href="#">Terms of Service</a> and <a href="#">Cancellation Policy</a>.</p>
              </div>
            )}

            <div className="bk-actions">
              {step > 0 && <button className="btn btn-secondary" onClick={()=>setStep(s=>s-1)}>← Back</button>}
              <button className="btn btn-primary" onClick={next} style={{marginLeft:'auto'}}>
                {step === 2 ? 'Confirm Booking ✓' : 'Continue →'}
              </button>
            </div>
          </div>

          <div className="bk-sidebar">
            <div className="bks-service">
              <div className="bkss-icon">{service.icon}</div>
              <h4>{service.name}</h4>
              <p>{service.desc}</p>
            </div>
            <div className="bks-perks">
              <div className="bksp">✅ Verified pro assigned within 1 hr</div>
              <div className="bksp">🔒 Secure payment — pay after job</div>
              <div className="bksp">⭐ Ratings & review post-service</div>
              <div className="bksp">📞 24/7 support if needed</div>
            </div>
          </div>
        </div>
      </div>
    </main>
  )
}
