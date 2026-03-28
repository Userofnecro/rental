import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { services } from '../data'
import './Services.css'

const categories = ['All', ...new Set(services.map(s => s.cat))]

export default function Services() {
  const [search, setSearch] = useState('')
  const [cat, setCat] = useState('All')

  const filtered = services.filter(s => {
    const matchCat = cat === 'All' || s.cat === cat
    const matchSearch = s.name.toLowerCase().includes(search.toLowerCase()) || s.desc.toLowerCase().includes(search.toLowerCase())
    return matchCat && matchSearch
  })

  return (
    <main className="services-page">
      <div className="sp-hero">
        <div className="container">
          <div className="section-tag" style={{justifyContent:'center'}}>All Services</div>
          <h1 className="section-title" style={{textAlign:'center'}}>What can we help with?</h1>
          <div className="sp-search">
            <span>🔍</span>
            <input type="text" placeholder="Search services…" value={search} onChange={e=>setSearch(e.target.value)} />
          </div>
          <div className="cat-pills">
            {categories.map(c => (
              <button key={c} className={`cat-pill${cat===c?' active':''}`} onClick={()=>setCat(c)}>{c}</button>
            ))}
          </div>
        </div>
      </div>

      <div className="container" style={{padding:'60px 28px'}}>
        {filtered.length === 0 ? (
          <div className="no-results">
            <span>😕</span>
            <p>No services match "<strong>{search}</strong>"</p>
            <button className="btn btn-primary" onClick={()=>{setSearch('');setCat('All')}}>Clear filters</button>
          </div>
        ) : (
          <div className="sp-grid">
            {filtered.map(s => (
              <Link key={s.id} to={`/services/${s.id}`} className="sp-card">
                <div className="spc-top">
                  <div className="spc-icon">{s.icon}</div>
                  <span className="spc-cat">{s.cat}</span>
                </div>
                <h3 className="spc-name">{s.name}</h3>
                <p className="spc-desc">{s.desc}</p>
                <div className="spc-foot">
                  <span className="spc-price">From ₹{s.price}</span>
                  <span className="spc-book">Book Now →</span>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </main>
  )
}
