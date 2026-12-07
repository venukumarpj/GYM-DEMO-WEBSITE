import React, { useState } from 'react'
import {
  Menu, X, ArrowUpRight, ArrowRight, Dumbbell, Flame, HeartPulse,
  Activity, Clock3, MapPin, Phone, Mail, Instagram, Facebook, Check,
  ChevronDown, Zap, Users, CalendarDays, Send, Play, Star
} from 'lucide-react'

const programs = [
  { icon: Dumbbell, name: 'Strength Training', tag: 'BUILD POWER', desc: 'Progressive strength sessions designed to build confidence, technique and lasting power.' },
  { icon: Flame, name: 'HIIT & Conditioning', tag: 'PUSH LIMITS', desc: 'High-energy intervals that challenge your stamina and keep every session engaging.' },
  { icon: HeartPulse, name: 'Functional Fitness', tag: 'MOVE BETTER', desc: 'Practical movement, mobility and core work for strength that carries into everyday life.' },
  { icon: Activity, name: 'Personal Training', tag: 'YOUR JOURNEY', desc: 'One-to-one coaching with a plan shaped around your goals, experience and schedule.' },
]
const trainers = [
  { name: 'Arjun Menon', role: 'Strength & Conditioning', exp: '8 YEARS EXPERIENCE', initials: 'AM', color: 'trainer-one' },
  { name: 'Priya Raman', role: 'Functional Fitness Coach', exp: '6 YEARS EXPERIENCE', initials: 'PR', color: 'trainer-two' },
  { name: 'Karthik S', role: 'Performance Coach', exp: '7 YEARS EXPERIENCE', initials: 'KS', color: 'trainer-three' },
]
const plans = [
  { name: 'FORGE STARTER', price: '1,499', period: '/ month', desc: 'A strong start to your fitness routine.', features: ['Gym floor access', 'Locker access', 'Fitness orientation', 'Group workout access'], featured: false },
  { name: 'FORGE PLUS', price: '3,499', period: '/ 3 months', desc: 'More consistency. More coaching.', features: ['Everything in Starter', 'Monthly progress review', '2 trainer-led sessions', 'Priority class booking'], featured: true },
  { name: 'FORGE ELITE', price: '9,999', period: '/ year', desc: 'Make training part of your lifestyle.', features: ['Everything in Plus', 'Quarterly fitness assessment', '4 personal training sessions', 'Guest pass each month'], featured: false },
]
const gallery = [
  { title: 'THE WEIGHT FLOOR', url: 'https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?auto=format&fit=crop&w=900&q=85' },
  { title: 'TRAIN WITH PURPOSE', url: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=900&q=85' },
  { title: 'BUILT BY CONSISTENCY', url: 'https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?auto=format&fit=crop&w=900&q=85' },
  { title: 'YOUR STRONGER SELF', url: 'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&w=900&q=85' },
]

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [modal, setModal] = useState(false)
  const [sent, setSent] = useState(false)
  const [form, setForm] = useState({ name: '', phone: '', email: '', interest: 'Free trial session', day: '', message: '' })
  const [faqOpen, setFaqOpen] = useState(0)
  const [selectedPlan, setSelectedPlan] = useState('FORGE PLUS')

  const openTrial = (plan = 'FORGE PLUS') => {
    setSelectedPlan(plan)
    setForm(f => ({ ...f, interest: plan === 'FREE TRIAL' ? 'Free trial session' : `Enquiry: ${plan}` }))
    setSent(false)
    setModal(true)
  }
  const update = e => setForm({ ...form, [e.target.name]: e.target.value })
  const submit = e => {
    e.preventDefault()
    setSent(true)
    const subject = encodeURIComponent('IRONFORGE FITNESS enquiry')
    const body = encodeURIComponent(`Name: ${form.name}\nPhone: ${form.phone}\nEmail: ${form.email}\nInterested in: ${form.interest}\nPreferred day: ${form.day}\nMessage: ${form.message}`)
    // Demo behaviour: opens the visitor's email app. Replace with a secure API endpoint for production.
    window.location.href = `mailto:hello@ironforge-demo.com?subject=${subject}&body=${body}`
  }
  const closeMenu = () => setMenuOpen(false)
  const faqs = [
    ['I am a beginner. Can I join?', 'Absolutely. Our coaches can help you get comfortable with the equipment, learn safe movement patterns and build a routine at your own pace.'],
    ['Can I try the gym before joining?', 'Yes. Use the free trial form and our front desk team will coordinate a suitable visit.'],
    ['Do you offer personal training?', 'Yes. Personal training is available with a coach-led plan based on your goals and schedule.'],
    ['What should I bring for my first visit?', 'Bring comfortable workout clothes, training shoes, a water bottle and a positive mindset.']
  ]

  return (
    <div className="min-h-screen bg-[#101010] text-white">
      <div className="top-strip"><span>YOUR CITY'S NEXT-GEN FITNESS EXPERIENCE</span><span className="top-right"><span className="live-dot"/> OPEN TODAY · [OPENING HOURS]</span></div>
      <header className="site-header">
        <a href="#home" className="brand" onClick={closeMenu}><span className="brand-mark"><Dumbbell size={23}/></span><span>IRONFORGE<span className="brand-sub">FITNESS</span></span></a>
        <nav className={menuOpen ? 'nav-links nav-open' : 'nav-links'}>
          {['Home', 'About', 'Programs', 'Trainers', 'Membership', 'Contact'].map(item => <a key={item} href={`#${item.toLowerCase()}`} onClick={closeMenu}>{item}</a>)}
          <button className="mobile-cta" onClick={() => { closeMenu(); openTrial('FREE TRIAL') }}>BOOK A FREE TRIAL <ArrowUpRight size={16}/></button>
        </nav>
        <button className="header-cta" onClick={() => openTrial('FREE TRIAL')}>BOOK A FREE TRIAL <ArrowUpRight size={16}/></button>
        <button className="menu-toggle" aria-label="Toggle menu" onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X/> : <Menu/>}</button>
      </header>

      <main>
        <section id="home" className="hero">
          <div className="hero-bg"/>
          <div className="hero-overlay"/>
          <div className="hero-content">
            <div className="eyebrow"><span/> NOT JUST A GYM. YOUR TRAINING GROUND.</div>
            <h1>FORGED<br/>BY <em>EFFORT.</em></h1>
            <p className="hero-copy">Show up with purpose. Train with intent. Become stronger than yesterday — one rep at a time.</p>
            <div className="hero-actions">
              <button className="btn-primary" onClick={() => openTrial('FREE TRIAL')}>START YOUR FREE TRIAL <ArrowUpRight size={18}/></button>
              <a className="text-link" href="#programs"><span className="play-icon"><Play size={13} fill="currentColor"/></span> EXPLORE PROGRAMS</a>
            </div>
            <div className="hero-stats">
              <div><strong>1,200<span>+</span></strong><small>ACTIVE MEMBERS</small></div>
              <div><strong>15<span>+</span></strong><small>EXPERT COACHES</small></div>
              <div><strong>4.9<span>/5</span></strong><small>MEMBER RATING</small></div>
            </div>
          </div>
          <div className="hero-side-note">STRENGTH · DISCIPLINE · COMMUNITY</div>
          <div className="hero-scroll"><span/> SCROLL TO EXPLORE</div>
        </section>

        <div className="ticker"><div className="ticker-track">{Array.from({length: 4}).map((_,i)=><span key={i}>TRAIN HARD <b>✳</b> STAY HUMBLE <b>✳</b> GET STRONGER <b>✳</b> REPEAT <b>✳</b></span>)}</div></div>

        <section id="about" className="section about-section">
          <div className="section-kicker">01 / THE IRONFORGE DIFFERENCE</div>
          <div className="about-grid">
            <div><h2>MORE THAN<br/>MUSCLE. <em>IT'S A MINDSET.</em></h2></div>
            <div className="about-copy"><p className="lead">We believe strength is built long before you lift the weight. It's built in the decision to show up.</p><p>IRONFORGE FITNESS is a welcoming training space for every level — from first-timers finding their rhythm to experienced athletes chasing their next milestone. Great coaching, purposeful programming and a community that keeps you moving forward.</p><a href="#programs" className="arrow-link">FIND YOUR PROGRAM <ArrowUpRight size={17}/></a></div>
          </div>
          <div className="about-image-wrap"><img src="https://images.unsplash.com/photo-1534258936925-c58bed479fcb?auto=format&fit=crop&w=1600&q=85" alt="Athlete training in a gym"/><div className="image-stamp"><span>EST.</span><strong>2020</strong><small>BUILT ON<br/>DISCIPLINE</small></div></div>
          <div className="values-row"><div><span>01</span><strong>COACH-LED</strong><small>Guidance that moves you forward.</small></div><div><span>02</span><strong>ALL LEVELS</strong><small>A place for every starting point.</small></div><div><span>03</span><strong>REAL COMMUNITY</strong><small>Better together, every session.</small></div></div>
        </section>

        <section id="programs" className="section programs-section">
          <div className="section-head"><div><div className="section-kicker">02 / TRAIN WITH INTENT</div><h2>FIND YOUR <em>FIRE.</em></h2></div><p>Different goals. Different paths.<br/>One place to get stronger.</p></div>
          <div className="program-grid">{programs.map((p,i)=>{const Icon=p.icon;return <article className="program-card" key={p.name}><div className="program-top"><span>0{i+1}</span><Icon size={27}/></div><div className="program-tag">{p.tag}</div><h3>{p.name}</h3><p>{p.desc}</p><button aria-label={`Enquire about ${p.name}`} onClick={() => openTrial(p.name)} className="circle-arrow"><ArrowUpRight size={19}/></button></article>})}</div>
        </section>

        <section className="quote-band"><div className="quote-mark">“</div><p>THE ONLY BAD<br/>WORKOUT IS THE ONE<br/><em>THAT DIDN'T HAPPEN.</em></p><span>THE IRONFORGE MINDSET</span></section>

        <section id="trainers" className="section trainers-section">
          <div className="section-head"><div><div className="section-kicker">03 / MEET YOUR CREW</div><h2>COACHED TO<br/><em>GO FURTHER.</em></h2></div><p>Good coaching changes everything.<br/>Meet the people in your corner.</p></div>
          <div className="trainer-grid">{trainers.map(t=><article className="trainer-card" key={t.name}><div className={`trainer-photo ${t.color}`}><span className="trainer-initials">{t.initials}</span><span className="trainer-exp">{t.exp}</span></div><div className="trainer-info"><div><h3>{t.name}</h3><p>{t.role}</p></div><button className="circle-arrow" onClick={() => openTrial(`Session with ${t.name}`)} aria-label={`Book with ${t.name}`}><ArrowUpRight size={18}/></button></div></article>)}</div>
        </section>

        <section id="membership" className="section membership-section">
          <div className="section-head"><div><div className="section-kicker">04 / INVEST IN YOURSELF</div><h2>CHOOSE YOUR<br/><em>COMMITMENT.</em></h2></div><p>Start where you are. Build from there.<br/>No shortcuts — just progress.</p></div>
          <div className="plan-grid">{plans.map(plan=><article key={plan.name} className={`plan-card ${plan.featured?'plan-featured':''}`}>{plan.featured&&<div className="popular-label">MOST POPULAR</div>}<div className="plan-name">{plan.name}</div><p>{plan.desc}</p><div className="price"><span>₹</span>{plan.price}<small>{plan.period}</small></div><div className="plan-rule"/><ul>{plan.features.map(f=><li key={f}><Check size={15}/>{f}</li>)}</ul><button className={plan.featured?'btn-primary plan-btn':'btn-outline plan-btn'} onClick={()=>openTrial(plan.name)}>ENQUIRE NOW <ArrowUpRight size={17}/></button></article>)}</div>
          <p className="pricing-note">Demo pricing for presentation purposes. Final plans and inclusions can be customized for your gym.</p>
        </section>

        <section className="gallery-section">
          <div className="section gallery-heading"><div><div className="section-kicker">05 / INSIDE THE FORGE</div><h2>BUILT FOR THE <em>WORK.</em></h2></div><a href="#contact" className="arrow-link">COME SEE FOR YOURSELF <ArrowUpRight size={17}/></a></div>
          <div className="gallery-grid">{gallery.map((g,i)=><div className={`gallery-item gallery-${i+1}`} key={g.title}><img src={g.url} alt={g.title}/><span>{g.title}</span></div>)}</div>
        </section>

        <section className="section testimonials-section">
          <div className="section-kicker">06 / THE COMMUNITY SPEAKS</div><div className="testimonial-content"><div className="stars"><Star/><Star/><Star/><Star/><Star/></div><blockquote>“I came in wanting to get fitter. I stayed because the coaches and community made me believe I could do more than I thought.”</blockquote><div className="testimonial-person"><div className="avatar">RV</div><div><strong>Rohan V.</strong><small>MEMBER SINCE 2023 · DEMO TESTIMONIAL</small></div></div></div>
        </section>

        <section className="faq-section section">
          <div className="faq-intro"><div className="section-kicker">07 / GOOD TO KNOW</div><h2>GOT<br/><em>QUESTIONS?</em></h2><p>Everything you need to know before your first rep.</p><button className="text-link" onClick={()=>openTrial('FREE TRIAL')}>ASK US DIRECTLY <ArrowUpRight size={17}/></button></div>
          <div className="faq-list">{faqs.map(([q,a],i)=><div className={`faq-item ${faqOpen===i?'faq-active':''}`} key={q}><button onClick={()=>setFaqOpen(faqOpen===i?-1:i)}><span>0{i+1}</span><strong>{q}</strong><ChevronDown className={faqOpen===i?'rotate':''}/></button>{faqOpen===i&&<p>{a}</p>}</div>)}</div>
        </section>

        <section className="cta-section"><div className="cta-bg"/><div className="cta-content"><div className="section-kicker">YOUR NEXT CHAPTER STARTS HERE</div><h2>READY TO<br/><em>GET FORGED?</em></h2><p>Your first session is on us. Come meet the crew, explore the space and find your starting point.</p><button className="btn-primary" onClick={()=>openTrial('FREE TRIAL')}>CLAIM YOUR FREE TRIAL <ArrowUpRight size={18}/></button></div></section>
      </main>

      <footer id="contact" className="footer">
        <div className="footer-main"><div className="footer-brand"><a href="#home" className="brand"><span className="brand-mark"><Dumbbell size={23}/></span><span>IRONFORGE<span className="brand-sub">FITNESS</span></span></a><p>Train with purpose. Build your strongest self. Your journey starts here.</p><div className="socials"><a href="https://instagram.com" aria-label="Instagram"><Instagram/></a><a href="https://facebook.com" aria-label="Facebook"><Facebook/></a></div></div>
          <div className="footer-col"><h4>EXPLORE</h4><a href="#about">About us</a><a href="#programs">Programs</a><a href="#trainers">Our trainers</a><a href="#membership">Membership</a></div>
          <div className="footer-col"><h4>GET IN TOUCH</h4><p><MapPin size={16}/> [GYM ADDRESS]</p><p><Phone size={16}/> [PHONE NUMBER]</p><p><Mail size={16}/> [EMAIL ADDRESS]</p></div>
          <div className="footer-col"><h4>OPENING HOURS</h4><p>[WORKING DAYS]</p><strong>[OPENING TIME] – [CLOSING TIME]</strong></div>
        </div>
        <div className="footer-bottom"><span>© 2026 IRONFORGE FITNESS. DEMO WEBSITE.</span><span>DESIGNED TO MOVE YOU FORWARD.</span><a href="#home">BACK TO TOP ↑</a></div>
        <div className="demo-disclaimer">DEMO PROJECT · Brand, address, contact details, pricing, testimonials and member statistics are fictional placeholders. Replace with verified client information before launch.</div>
      </footer>

      <button className="floating-whatsapp" onClick={()=>window.open('https://wa.me/PHONENUMBER?text='+encodeURIComponent('Hi IRONFORGE FITNESS, I would like to know more about memberships.'),'_blank')} aria-label="Chat on WhatsApp"><Phone size={21}/><span>LET'S TALK</span></button>

      {modal&&<div className="modal-backdrop" onMouseDown={e=>{if(e.target===e.currentTarget)setModal(false)}}><div className="booking-modal"><button className="modal-close" onClick={()=>setModal(false)} aria-label="Close"><X/></button>{sent?<div className="success-state"><div className="success-icon"><Check size={32}/></div><div className="section-kicker">THANK YOU</div><h2>YOU'RE ONE<br/><em>STEP CLOSER.</em></h2><p>Your email app should open with your enquiry details. This is a demo form; connect a backend to securely store and manage submissions.</p><button className="btn-primary" onClick={()=>setModal(false)}>BACK TO WEBSITE <ArrowRight size={17}/></button></div>:<><div className="section-kicker">TAKE THE FIRST STEP</div><h2>BOOK YOUR<br/><em>FREE TRIAL.</em></h2><p className="modal-copy">Tell us a little about yourself. Our team will help you plan your first visit.</p><form onSubmit={submit}><label>YOUR NAME<input name="name" value={form.name} onChange={update} placeholder="e.g. Alex Kumar" required minLength="2"/></label><div className="form-two"><label>PHONE NUMBER<input name="phone" value={form.phone} onChange={update} placeholder="+91 98765 43210" required pattern="[+0-9 ()-]{8,18}"/></label><label>EMAIL ADDRESS<input name="email" type="email" value={form.email} onChange={update} placeholder="you@example.com" required/></label></div><label>WHAT ARE YOU INTERESTED IN?<select name="interest" value={form.interest} onChange={update}><option>Free trial session</option><option>Enquiry: FORGE STARTER</option><option>Enquiry: FORGE PLUS</option><option>Enquiry: FORGE ELITE</option>{programs.map(p=><option key={p.name}>{p.name}</option>)}</select></label><label>PREFERRED VISIT DAY<input name="day" value={form.day} onChange={update} placeholder="e.g. Weekday evening / Saturday"/></label><label>ANYTHING ELSE? <textarea name="message" value={form.message} onChange={update} placeholder="Tell us about your goals (optional)" rows="3"/></label><button className="btn-primary submit-btn" type="submit">SEND MY ENQUIRY <Send size={16}/></button><small className="privacy-note">Demo only. Your details are not stored by this website.</small></form></>}</div></div>}
    </div>
  )
}
export default App
