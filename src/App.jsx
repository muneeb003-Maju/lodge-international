import React, { useEffect, useState } from 'react';
import Icon from './Icons.jsx';
import { Network, Globe, Reveal, Counter, Tilt, KarachiClock, useInView } from './fx.jsx';
import { SITE, PAGES, HERO, STATS, SERVICES, MODES, PROCESS, FAQ, INDUSTRIES, REGIONS, WHY, GROUP, ABOUT, SHIPMENTS } from './data.js';

/* ---------------- storage + router ---------------- */
const store = {
  get(k, d) { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch { return d; } },
  set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch { /* storage unavailable */ } },
};
const parse = () => {
  const h = (window.location.hash || '').slice(1);
  if (h.startsWith('service-') && SERVICES.some((s) => `service-${s.slug}` === h)) return h;
  return PAGES.some((p) => p.id === h) ? h : 'home';
};
function useRoute() {
  const [r, setR] = useState(parse);
  useEffect(() => {
    const on = () => { setR(parse()); window.scrollTo({ top: 0, behavior: 'instant' in window ? 'instant' : 'auto' }); };
    window.addEventListener('hashchange', on); return () => window.removeEventListener('hashchange', on);
  }, []);
  return r;
}
let pendingTrack = '';
let firstLoad = true;

/* ---------------- shell ---------------- */
function Intro() {
  const [gone, setGone] = useState(false);
  useEffect(() => { const id = setTimeout(() => setGone(true), 1500); return () => clearTimeout(id); }, []);
  if (gone) return null;
  return (
    <div className="intro" onClick={() => setGone(true)}>
      <img src={SITE.logoWhite} alt="" />
      <div className="intro-bar"><i /></div>
      <p className="mono">From Karachi to the world</p>
      <button className="intro-skip" onClick={() => setGone(true)}>Skip intro</button>
    </div>
  );
}

function Header({ route }) {
  const [open, setOpen] = useState(false);
  const [solid, setSolid] = useState(false);
  useEffect(() => { const f = () => setSolid(window.scrollY > 30); f(); window.addEventListener('scroll', f, { passive: true }); return () => window.removeEventListener('scroll', f); }, []);
  useEffect(() => setOpen(false), [route]);
  const cur = route.startsWith('service-') ? 'services' : route;
  return (
    <header className={`hdr ${solid || open ? 'solid' : ''}`}>
      <div className="topbar">
        <div className="wrap topbar-in">
          <a href={SITE.phoneLink}><Icon name="phone" size={14} />{SITE.phone}</a>
          <a href={`mailto:${SITE.email}`}><Icon name="mail" size={14} />{SITE.email}</a>
          <span className="tb-r"><Icon name="globe" size={14} />{SITE.group}</span>
        </div>
      </div>
      <div className="wrap hdr-in">
        <a href="#home" className="brand" aria-label="Lodge International home">
          <img className="logo-w" src={SITE.logoWhite} alt="Lodge International logo" width="54" height="52" /><img className="logo-c" src={SITE.logo} alt="" width="54" height="52" />
          <span><b>Lodge International</b><small>{SITE.tagline}</small></span>
        </a>
        <nav className={`nav ${open ? 'open' : ''}`} aria-label="Main">
          {PAGES.filter((p) => p.id !== 'track').map((p) => <a key={p.id} href={`#${p.id}`} className={cur === p.id ? 'on' : ''}>{p.label}</a>)}
          <a href="#track" className={`nav-track ${cur === 'track' ? 'on' : ''}`}><Icon name="search" size={16} />Track</a>
          <a href="#contact" className="btn sm">Get a Quote</a>
        </nav>
        <button className="burger" onClick={() => setOpen(!open)} aria-expanded={open} aria-label="Menu"><Icon name={open ? 'close' : 'menu'} /></button>
      </div>
    </header>
  );
}

function Footer() {
  const [mail, setMail] = useState('');
  const [ok, setOk] = useState(() => store.get('li_news', ''));
  const sub = (e) => { e.preventDefault(); if (!/^\S+@\S+\.\S+$/.test(mail)) return; store.set('li_news', mail); setOk(mail); };
  return (
    <footer className="foot dk">
      <div className="foot-glow" />
      <div className="wrap foot-cta">
        <div><p className="eyebrow">Planning your next shipment?</p><h2>Let’s talk about where your business is headed.</h2></div>
        <div className="ctas"><a href="#contact" className="btn lg">Talk to Us <Icon name="arrow" size={18} /></a><a href={SITE.whatsappLink} target="_blank" rel="noreferrer" className="btn glass lg"><Icon name="chat" size={18} />WhatsApp</a></div>
      </div>
      <div className="wrap foot-g">
        <div className="foot-brand">
          <img src={SITE.logoWhite} alt="Lodge International" width="96" height="93" />
          <p>Import, export and freight forwarding. From Karachi to markets worldwide, with your cargo at the heart of every step.</p>
        </div>
        <div><h4>Quick Links</h4><ul className="links">{PAGES.map((p) => <li key={p.id}><a href={`#${p.id}`}>{p.label}</a></li>)}</ul></div>
        <div><h4>Our Services</h4><ul className="links">{SERVICES.slice(0, 7).map((s) => <li key={s.slug}><a href={`#service-${s.slug}`}>{s.title}</a></li>)}</ul></div>
        <div>
          <h4>Get in Touch</h4>
          <ul className="contact">
            <li><Icon name="pin" size={17} />{SITE.city}</li>
            <li><Icon name="phone" size={17} /><a href={SITE.phoneLink}>{SITE.phone}</a></li>
            <li><Icon name="mail" size={17} /><a href={`mailto:${SITE.email}`}>{SITE.email}</a></li>
            <li><Icon name="globe" size={17} /><a href={SITE.websiteLink} target="_blank" rel="noreferrer">{SITE.website}</a></li>
          </ul>
          {ok ? <p className="okmsg"><Icon name="check" size={16} />Subscribed: {ok}</p> : (
            <form className="news" onSubmit={sub}><label className="sr" htmlFor="nl">Newsletter email address</label><input id="nl" type="email" value={mail} onChange={(e) => setMail(e.target.value)} placeholder="Newsletter email" /><button className="btn sm" aria-label="Subscribe"><Icon name="arrow" size={16} /></button></form>
          )}
        </div>
      </div>
      <div className="wrap foot-bot"><span>© {SITE.year} {SITE.name}. All rights reserved.</span><span>{SITE.city} · {SITE.tagline}</span></div>
    </footer>
  );
}

/* ---------------- shared blocks ---------------- */
function SecHead({ eyebrow, title, text, center }) {
  return (
    <Reveal className={`sec-head ${center ? 'center' : ''}`}>
      {eyebrow && <p className="eyebrow">{eyebrow}</p>}
      <h2>{title}</h2>
      {text && <p className="sec-text">{text}</p>}
    </Reveal>
  );
}

function PageHero({ title, text, img, crumb }) {
  const words = String(title).split(' ');
  return (
    <section className="phero dk">
      <div className="phero-bg" style={{ backgroundImage: `url(${img})` }} />
      <div className="phero-shade" />
      <div className="gridlines" />
      <div className="scan" />
      <Network density={.6} />
      <svg className="phero-route" viewBox="0 0 1440 440" preserveAspectRatio="none" aria-hidden="true">
        <path id="pr1" className="draw" d="M-20 380 C 260 300, 520 420, 820 300 S 1240 140, 1460 190" />
        <path id="pr2" className="r2" d="M-20 250 C 300 200, 640 300, 980 210 S 1300 80, 1460 60" />
        <circle r="4.5"><animateMotion dur="7s" repeatCount="indefinite" rotate="auto"><mpath href="#pr1" /></animateMotion></circle>
        <circle r="3" fill="#ff3b42"><animateMotion dur="9s" begin="-3s" repeatCount="indefinite"><mpath href="#pr2" /></animateMotion></circle>
      </svg>
      <div className="hud hud-tl mono"><i />LIVE · <KarachiClock /></div>
      <div className="hud hud-br mono">LODGE INTERNATIONAL · {SITE.coords}</div>
      <div className="wrap phero-in">
        <p className="crumb mono"><a href="#home">Home</a> / {crumb || title}</p>
        <h1>{words.map((w, i) => <span className="wd" key={i}><span style={{ animationDelay: `${0.25 + i * 0.08}s` }}>{w}</span></span>)}</h1>
        {text && <p className="lead">{text}</p>}
      </div>
    </section>
  );
}

function Marquee() {
  const items = ['Sea Freight', 'Air Freight', 'Land Transport', 'Customs Clearance', 'Warehousing', 'Trade Documentation', HERO.commitment];
  const row = [...items, ...items];
  return (
    <div className="marquee" aria-hidden="true">
      <div className="marquee-t">{row.map((x, i) => <span key={i}>{x}<i /></span>)}</div>
    </div>
  );
}

function StatsBand() {
  return (
    <section className="stats">
      <div className="wrap stats-g">
        {STATS.map((s, i) => <Reveal key={s.label} className="stat" delay={i * 80}><Counter value={s.value} suffix={s.suffix} /><span>{s.label}</span></Reveal>)}
      </div>
      <p className="wrap note">Sample figures shown — update them in data.js.</p>
    </section>
  );
}

function ServiceGrid({ limit }) {
  return (
    <div className="svc-g">
      {SERVICES.slice(0, limit || SERVICES.length).map((s, i) => (
        <Reveal key={s.slug} delay={(i % 4) * 70}>
          <Tilt as="a" href={`#service-${s.slug}`} className="svc">
            <span className="svc-img" style={{ backgroundImage: `url(${s.img})` }} />
            <span className="svc-body">
              <span className="svc-ic"><Icon name={s.icon} size={22} /></span>
              <span className="svc-no mono">{String(i + 1).padStart(2, '0')}</span>
              <b>{s.title}</b>
              <span className="svc-p">{s.short}</span>
              <span className="svc-more">Learn more <Icon name="arrow" size={16} /></span>
            </span>
          </Tilt>
        </Reveal>
      ))}
    </div>
  );
}

function Modes() {
  const [m, setM] = useState(0);
  useEffect(() => { const id = setInterval(() => setM((x) => (x + 1) % MODES.length), 7000); return () => clearInterval(id); }, [m]);
  const cur = MODES[m];
  return (
    <section className="band modes">
      <div className="wrap">
        <SecHead eyebrow="By sea. By air. By road." title="The right route for your cargo." />
        <div className="modes-box">
          <div className="modes-pics">
            {MODES.map((x, i) => <div key={x.id} className={`mpic ${i === m ? 'on' : ''}`} style={{ backgroundImage: `url(${x.img})` }} />)}
            <div className="mpic-hud mono"><span>MODE {String(m + 1).padStart(2, '0')}/03</span><span>{cur.name.toUpperCase()}</span></div>
            <div className="mprog"><i key={m} /></div>
          </div>
          <div className="modes-copy">
            <div className="tabs" role="tablist">
              {MODES.map((x, i) => <button key={x.id} role="tab" aria-selected={i === m} className={i === m ? 'on' : ''} onClick={() => setM(i)}><Icon name={x.id} size={18} />{x.name}</button>)}
            </div>
            <div className="mcopy" key={cur.id}>
              <h3>{cur.title}</h3>
              <p>{cur.text}</p>
              <ul className="ticks">{cur.points.map((p) => <li key={p}><Icon name="check" size={17} />{p}</li>)}</ul>
              <a href="#contact" className="btn">Discuss your shipment <Icon name="arrow" size={17} /></a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Regions() {
  const [a, setA] = useState(-1);
  return (
    <section className="band regions">
      <div className="wrap regions-g">
        <div>
          <SecHead eyebrow="Local expertise. Global connections." title="Based in Karachi. Connected to the world." text="We connect Pakistan’s businesses with international markets, coordinating cargo across key trade regions." />
          <ul className="reg-list" onPointerLeave={() => setA(-1)}>
            {REGIONS.map((r, i) => (
              <li key={r.name}>
                <button className={a === i ? 'on' : ''} onPointerEnter={() => setA(i)} onFocus={() => setA(i)} onClick={() => setA(a === i ? -1 : i)}>
                  <span className="mono">{String(i + 1).padStart(2, '0')}</span><b>{r.name}</b><small>via {r.hub}</small><Icon name="arrow" size={16} />
                </button>
              </li>
            ))}
          </ul>
          <p className="note">International trade regions · Illustrative coverage</p>
        </div>
        <div className="globe-box">
          <Globe active={a} />
          <div className="globe-tag mono"><i />KARACHI · {SITE.coords}</div>
        </div>
      </div>
    </section>
  );
}

function ProcessLine({ detailed }) {
  const [ref, seen] = useInView(0.25);
  return (
    <ol ref={ref} className={`proc ${seen ? 'go' : ''} ${detailed ? 'detailed' : ''}`}>
      <span className="proc-line"><i /></span>
      {PROCESS.map((p, i) => (
        <li key={p.title} style={{ '--i': i }}>
          <span className="proc-dot mono">{String(i + 1).padStart(2, '0')}</span>
          <h3>{p.title}</h3>
          <p>{p.text}</p>
          {detailed && <p className="proc-more">{p.more}</p>}
        </li>
      ))}
    </ol>
  );
}

function IndustryGrid({ detailed }) {
  return (
    <div className={`ind-g ${detailed ? 'detailed' : ''}`}>
      {INDUSTRIES.map((x, i) => (
        <Reveal key={x.name} delay={(i % 3) * 70}>
          <Tilt className="ind" max={4}>
            <span className="ind-img" style={{ backgroundImage: `url(${x.img})` }} />
            <span className="ind-shade" />
            <span className="ind-no mono">{String(i + 1).padStart(2, '0')}</span>
            <span className="ind-t"><b>{x.name}</b><small>{x.text}</small></span>
          </Tilt>
        </Reveal>
      ))}
    </div>
  );
}

function WhyBand() {
  return (
    <section className="band why dk">
      <video className="why-vid" src={SITE.video} poster={SITE.poster} autoPlay muted loop playsInline aria-hidden="true" />
      <div className="why-shade" />
      <div className="wrap why-g">
        <div className="why-l">
          <p className="eyebrow">Why Lodge International</p>
          <h2>Your cargo.<br />Our responsibility.</h2>
          <p className="sec-text">Your shipment deserves a dependable partner.</p>
          <a href="#about" className="btn glass">About us <Icon name="arrow" size={17} /></a>
        </div>
        <div className="why-cards">
          {WHY.map((w, i) => (
            <Reveal key={w.title} delay={i * 70}>
              <Tilt className="why-c" max={5}><span className="why-ic"><Icon name="check" size={18} /></span><b>{w.title}</b><p>{w.text}</p></Tilt>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Group() {
  return (
    <section className="band group">
      <div className="wrap">
        <SecHead eyebrow="Our group" title={SITE.group} text="Two companies, together under one group identity." center />
        <div className="group-g">
          {GROUP.map((g, i) => (
            <Reveal key={g.name} delay={i * 100}>
              <Tilt className="group-c"><span className="group-logo"><img src={g.logo} alt={`${g.name} logo`} /></span><b>{g.name}</b><p>{g.text}</p></Tilt>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------- tracking ---------------- */
function Tracker({ compact }) {
  const [code, setCode] = useState(() => pendingTrack);
  const [res, setRes] = useState(null);
  const run = (k) => {
    const key = k.trim().toUpperCase().replace(/\s+/g, '');
    setRes(SHIPMENTS[key] ? { key, ...SHIPMENTS[key] } : { miss: key || '—' });
  };
  useEffect(() => { if (pendingTrack) { run(pendingTrack); pendingTrack = ''; } }, []);
  const submit = (e) => {
    e.preventDefault();
    if (compact) { pendingTrack = code; window.location.hash = 'track'; return; }
    run(code);
  };
  return (
    <div className={`trk ${compact ? 'compact' : ''}`}>
      <form onSubmit={submit}>
        {!compact && <label htmlFor="trk-in" className="trk-l">Tracking number</label>}
        <div className="trk-row">
          <Icon name="search" size={18} />
          <input id={compact ? 'trk-mini' : 'trk-in'} value={code} onChange={(e) => setCode(e.target.value)} placeholder={compact ? 'Where is your shipment?' : 'e.g. LI-240518'} aria-label="Tracking number" autoComplete="off" />
          <button className="btn sm">Track</button>
        </div>
      </form>
      {!compact && <p className="trk-demo">Demo numbers: {Object.keys(SHIPMENTS).map((k) => <button key={k} type="button" className="chip mono" onClick={() => { setCode(k); run(k); }}>{k}</button>)}</p>}
      {!compact && res && (res.miss ? <p className="trk-miss">No shipment found for “{res.miss}”. Please check the number or call {SITE.phone}.</p> : (
        <div className="trk-res" key={res.key}>
          <div className="trk-head">
            <div><small>Shipment</small><b className="mono">{res.key}</b></div>
            <div><small>Mode</small><b>{res.mode}</b></div>
            <div><small>Route</small><b>{res.from} → {res.to}</b></div>
            <div><small>ETA</small><b>{res.eta}</b></div>
          </div>
          <ol className="trk-steps" style={{ '--pp': res.step / (res.steps.length - 1) }}>
            {res.steps.map((s, i) => <li key={s} className={i < res.step ? 'done' : i === res.step ? 'now' : ''}><i />{s}</li>)}
          </ol>
        </div>
      ))}
    </div>
  );
}

/* ---------------- quote form ---------------- */
const EMPTY = { name: '', company: '', email: '', phone: '', type: 'Import', mode: 'Sea', origin: '', destination: '', cargo: '' };
function QuoteForm() {
  const [f, setF] = useState(() => store.get('li_draft', EMPTY));
  const [list, setList] = useState(() => store.get('li_quotes', []));
  const [err, setErr] = useState({});
  const [done, setDone] = useState(null);
  const [copied, setCopied] = useState(false);
  useEffect(() => store.set('li_draft', f), [f]);
  const up = (k) => (e) => setF({ ...f, [k]: e.target.value });
  const summary = (q) => `Quote request ${q.ref}\n${q.name} — ${q.company}\n${q.email} · ${q.phone}\n${q.type} · ${q.mode}\n${q.origin} → ${q.destination}\nCargo: ${q.cargo}`;
  const submit = (e) => {
    e.preventDefault();
    const x = {};
    ['name', 'company', 'origin', 'destination', 'cargo'].forEach((k) => { if (!f[k].trim()) x[k] = 'Required'; });
    if (!/^\S+@\S+\.\S+$/.test(f.email)) x.email = 'Enter a valid email';
    if (f.phone.replace(/\D/g, '').length < 10) x.phone = 'Enter a valid phone number';
    setErr(x); if (Object.keys(x).length) return;
    const q = { ...f, ref: `LQ-${String(Date.now()).slice(-6)}`, at: new Date().toLocaleString('en-GB', { dateStyle: 'medium', timeStyle: 'short' }) };
    const next = [q, ...list].slice(0, 20); setList(next); store.set('li_quotes', next); setDone(q); setF(EMPTY); setCopied(false);
  };
  const del = (ref) => { const next = list.filter((q) => q.ref !== ref); setList(next); store.set('li_quotes', next); };
  const fld = (k, label, type = 'text', wide) => (
    <label className={`fld ${wide ? 'wide' : ''} ${err[k] ? 'bad' : ''}`} htmlFor={`q-${k}`}>
      <span>{label} <em>*</em></span>
      {type === 'area' ? <textarea id={`q-${k}`} rows="3" value={f[k]} onChange={up(k)} placeholder="Commodity, weight / volume, packaging…" /> : <input id={`q-${k}`} type={type} value={f[k]} onChange={up(k)} />}
      {err[k] && <small>{err[k]}</small>}
    </label>
  );
  const seg = (k, opts, label) => (
    <fieldset className="seg"><legend>{label}</legend>{opts.map((o) => <label key={o} className={f[k] === o ? 'on' : ''}><input type="radio" name={k} value={o} checked={f[k] === o} onChange={up(k)} />{o}</label>)}</fieldset>
  );
  return (
    <div className="quote-wrap">
      <form className="qform glass-panel" onSubmit={submit} noValidate>
        {done ? (
          <div className="qdone">
            <span className="qdone-ic"><Icon name="check" size={32} /></span>
            <h3>Request {done.ref} saved</h3>
            <pre>{summary(done)}</pre>
            <div className="ctas">
              <button type="button" className="btn" onClick={async () => { try { await navigator.clipboard.writeText(summary(done)); setCopied(true); } catch { setCopied(false); } }}>{copied ? 'Copied' : 'Copy request'}</button>
              <a className="btn glass" href={`${SITE.whatsappLink}?text=${encodeURIComponent(summary(done))}`} target="_blank" rel="noreferrer"><Icon name="chat" size={17} />Send on WhatsApp</a>
              <button type="button" className="btn glass" onClick={() => setDone(null)}>New request</button>
            </div>
          </div>
        ) : (
          <>
            <h3>Request a quote</h3>
            <p className="qsub">Tell us a little about your next shipment.</p>
            <div className="fgrid">
              {fld('name', 'Your name')}{fld('company', 'Company')}
              {fld('email', 'Email address', 'email')}{fld('phone', 'Phone number', 'tel')}
              {seg('type', ['Import', 'Export'], 'Shipment type')}{seg('mode', ['Sea', 'Air', 'Land'], 'Shipping mode')}
              {fld('origin', 'Origin')}{fld('destination', 'Destination')}
              {fld('cargo', 'Cargo details', 'area', true)}
            </div>
            <button className="btn lg full">Submit Quote Request <Icon name="arrow" size={18} /></button>
            <p className="note">Saved in this browser only — nothing is sent to a server. Use Copy or WhatsApp to send it.</p>
          </>
        )}
      </form>
      {list.length > 0 && (
        <div className="saved glass-panel">
          <h4>Saved requests <span>{list.length}</span></h4>
          {list.map((q) => (
            <div className="saved-i" key={q.ref}>
              <div><b className="mono">{q.ref}</b><span>{q.origin} → {q.destination} · {q.mode}</span><small>{q.at}</small></div>
              <button className="x" onClick={() => del(q.ref)} aria-label={`Delete ${q.ref}`}><Icon name="close" size={15} /></button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

/* ---------------- pages ---------------- */
function Home() {
  const [base] = useState(() => (firstLoad ? 1.55 : 0.15));
  useEffect(() => { firstLoad = false; }, []);
  return (
    <>
      <section className="hero dk">
        <video className="hero-vid" src={SITE.video} poster={SITE.poster} autoPlay muted loop playsInline aria-hidden="true" />
        <div className="hero-shade" />
        <div className="gridlines" />
        <div className="scan" />
        <Network />
        <div className="hud hud-tl mono"><i />LIVE · <KarachiClock /></div>
        <div className="hud hud-tr mono">{SITE.coords}</div>
        <div className="hud hud-br mono">KHI → WORLD · SEA · AIR · LAND</div>
        <div className="wrap hero-in">
          <p className="kicker mono"><i />{HERO.kicker}</p>
          <h1 className="hero-h">{HERO.lines.map((l, i) => <span key={l} className="ln"><span style={{ animationDelay: `${base + i * .14}s` }}>{l}</span></span>)}</h1>
          <p className="lead hero-lead">{HERO.text}</p>
          <div className="ctas hero-ctas"><a href="#contact" className="btn lg">Request a Quote <Icon name="arrow" size={18} /></a><a href="#services" className="btn glass lg">Our Services</a></div>
          <div className="hero-trk"><Tracker compact /></div>
        </div>
        <div className="hero-modes">
          {MODES.map((m) => <a key={m.id} href={`#service-${m.id}`} className="hm"><Icon name={m.id} size={20} /><span><b>{m.name.split(' ')[0]}</b><small>{m.title}</small></span></a>)}
        </div>
      </section>
      <Marquee />
      <StatsBand />
      <section className="band vid-band">
        <video className="band-vid" src={SITE.video} poster={SITE.poster} autoPlay muted loop playsInline aria-hidden="true" />
        <div className="band-veil" />
        <div className="wrap">
          <div className="head-row"><SecHead eyebrow="What we do" title="One partner. Every step of your shipment." text="From the first document to the final delivery, we bring your import, export and logistics needs together." /><a href="#services" className="btn glass">All services <Icon name="arrow" size={17} /></a></div>
          <ServiceGrid />
        </div>
      </section>
      <Modes />
      <section className="band">
        <div className="wrap"><SecHead eyebrow="A straightforward process" title="From your inquiry to your doorstep." center /><ProcessLine /></div>
      </section>
      <Regions />
      <section className="band">
        <div className="wrap"><div className="head-row"><SecHead eyebrow="Industries we serve" title="Different industries. The same care." text="Cargo comes in every shape and size. We coordinate logistics around the requirements of your business." /><a href="#industries" className="btn glass">View industries <Icon name="arrow" size={17} /></a></div><IndustryGrid /></div>
      </section>
      <WhyBand />
      <Group />
    </>
  );
}

function ServicesPage() {
  return (
    <>
      <PageHero title="Our Services" text="One partner for every step: import, export, customs, freight, transport, storage and documentation." img={SERVICES[3].img} />
      <section className="band"><div className="wrap"><ServiceGrid /></div></section>
      <section className="band alt">
        <div className="wrap svc-rows">
          {SERVICES.map((s, i) => (
            <Reveal key={s.slug} className={`srow ${i % 2 ? 'rev' : ''}`}>
              <div className="srow-img" style={{ backgroundImage: `url(${s.img})` }}><span className="mono">{String(i + 1).padStart(2, '0')}</span></div>
              <div className="srow-copy">
                <span className="svc-ic"><Icon name={s.icon} size={22} /></span>
                <h3>{s.title}</h3><p>{s.body}</p>
                <ul className="ticks">{s.points.slice(0, 4).map((p) => <li key={p}><Icon name="check" size={17} />{p}</li>)}</ul>
                <a href={`#service-${s.slug}`} className="btn glass">Learn more <Icon name="arrow" size={17} /></a>
              </div>
            </Reveal>
          ))}
        </div>
      </section>
      <Modes />
    </>
  );
}

function ServiceDetail({ slug }) {
  const s = SERVICES.find((x) => x.slug === slug);
  const others = SERVICES.filter((x) => x.slug !== slug).slice(0, 3);
  return (
    <>
      <PageHero title={s.title} text={s.short} img={s.img} crumb={<><a href="#services">Services</a> / {s.title}</>} />
      <section className="band">
        <div className="wrap sd">
          <Reveal className="sd-main">
            <p className="sd-lead">{s.body}</p>
            <h3>What’s included</h3>
            <ul className="sd-list">{s.points.map((p, i) => <li key={p}><span className="mono">{String(i + 1).padStart(2, '0')}</span>{p}</li>)}</ul>
            <h3>How it works</h3>
            <ProcessLine />
          </Reveal>
          <aside className="sd-side glass-panel">
            <h4>Need help with {s.title}?</h4>
            <p>Share your shipment details and we’ll suggest the right route and mode.</p>
            <a href="#contact" className="btn full">Request a Quote</a>
            <a href={SITE.whatsappLink} target="_blank" rel="noreferrer" className="btn glass full"><Icon name="chat" size={17} />WhatsApp {SITE.whatsapp}</a>
            <a href={SITE.phoneLink} className="sd-call"><Icon name="phone" size={17} />{SITE.phone}</a>
          </aside>
        </div>
      </section>
      <section className="band alt">
        <div className="wrap"><SecHead eyebrow="Related services" title="Often combined with" />
          <div className="svc-g three">{others.map((o) => (
            <Tilt as="a" key={o.slug} href={`#service-${o.slug}`} className="svc"><span className="svc-img" style={{ backgroundImage: `url(${o.img})` }} /><span className="svc-body"><span className="svc-ic"><Icon name={o.icon} size={22} /></span><b>{o.title}</b><span className="svc-p">{o.short}</span><span className="svc-more">Learn more <Icon name="arrow" size={16} /></span></span></Tilt>
          ))}</div>
        </div>
      </section>
    </>
  );
}

function IndustriesPage() {
  return (
    <>
      <PageHero title="Industries we serve" text="Different industries. The same care. We coordinate logistics around the requirements of your business." img={INDUSTRIES[0].img} crumb="Industries" />
      <section className="band"><div className="wrap"><IndustryGrid detailed /></div></section>
      <Regions />
    </>
  );
}

function ProcessPage() {
  const [open, setOpen] = useState(0);
  return (
    <>
      <PageHero title="How it works" text="A straightforward process, from your inquiry to your doorstep." img={SITE.poster} />
      <section className="band"><div className="wrap"><ProcessLine detailed /></div></section>
      <section className="band alt">
        <div className="wrap faq-g">
          <SecHead eyebrow="Questions" title="Before you ship" text="Common questions from importers and exporters." />
          <div className="faq">
            {FAQ.map((x, i) => (
              <div key={x.q} className={`faq-i ${open === i ? 'open' : ''}`}>
                <button onClick={() => setOpen(open === i ? -1 : i)} aria-expanded={open === i}><span>{x.q}</span><Icon name="plus" size={20} /></button>
                <div className="faq-a"><p>{x.a}</p></div>
              </div>
            ))}
          </div>
        </div>
      </section>
      <WhyBand />
    </>
  );
}

function AboutPage() {
  return (
    <>
      <PageHero title="About Lodge International" text="Part of The Lodge Group of Companies." img={SERVICES[0].img} crumb="About" />
      <section className="band">
        <div className="wrap about-g">
          <Reveal className="about-copy"><p className="eyebrow">Who we are</p><h2>{ABOUT.title}</h2>{ABOUT.text.map((t) => <p key={t.slice(0, 24)}>{t}</p>)}</Reveal>
          <Reveal className="about-pic" delay={120}><div style={{ backgroundImage: `url(${SERVICES[6].img})` }} /><div style={{ backgroundImage: `url(${SERVICES[4].img})` }} /><span className="about-badge glass-panel"><img src={SITE.logoWhite} alt="" /><b>{HERO.commitment}</b></span></Reveal>
        </div>
      </section>
      <StatsBand />
      <section className="band alt">
        <div className="wrap"><SecHead eyebrow="What we stand for" title="Our values" center />
          <div className="val-g">{ABOUT.values.map((v, i) => <Reveal key={v.title} delay={i * 90}><Tilt className="why-c"><span className="mono val-n">{String(i + 1).padStart(2, '0')}</span><b>{v.title}</b><p>{v.text}</p></Tilt></Reveal>)}</div>
        </div>
      </section>
      <Regions />
      <Group />
    </>
  );
}

function TrackPage() {
  return (
    <>
      <PageHero title="Track your shipment" text="Track your cargo, every step of the way." img={SERVICES[3].img} crumb="Track" />
      <section className="band"><div className="wrap narrow"><div className="glass-panel trk-panel"><Tracker /></div><p className="note">Demo tracking with sample shipments. Connect a real tracking source later by editing data.js.</p></div></section>
    </>
  );
}

function ContactPage() {
  return (
    <>
      <PageHero title="Let’s get your cargo moving" text="Every shipment starts with a conversation. Share your shipment details and we’ll find the right route, the right mode and a clear path forward." img={SERVICES[1].img} crumb="Contact" />
      <section className="band">
        <div className="wrap contact-g">
          <div className="cards">
            {[{ i: 'phone', t: 'Call us', v: SITE.phone, h: SITE.phoneLink }, { i: 'mail', t: 'Email us', v: SITE.email, h: `mailto:${SITE.email}` }, { i: 'chat', t: 'WhatsApp', v: SITE.whatsapp, h: SITE.whatsappLink }, { i: 'pin', t: 'Office', v: `${SITE.city} · ${SITE.tagline}` }].map((c, k) => (
              <Reveal key={c.t} delay={k * 70}><Tilt as={c.h ? 'a' : 'div'} href={c.h} target={c.h?.startsWith('http') ? '_blank' : undefined} rel="noreferrer" className="ccard"><span className="svc-ic"><Icon name={c.i} size={22} /></span><span><small>{c.t}</small><b>{c.v}</b></span></Tilt></Reveal>
            ))}
          </div>
          <QuoteForm />
        </div>
      </section>
    </>
  );
}

/* ---------------- app ---------------- */
export default function App() {
  const route = useRoute();
  const [navs, setNavs] = useState(0);
  const first = React.useRef(route);
  useEffect(() => { if (route !== first.current) setNavs((n) => n + 1); first.current = route; }, [route]);
  useEffect(() => {
    const p = PAGES.find((x) => x.id === route); const s = SERVICES.find((x) => `service-${x.slug}` === route);
    document.title = route === 'home' ? 'Lodge International' : `${s ? s.title : p?.label} · Lodge International`;
  }, [route]);
  let page;
  if (route.startsWith('service-')) page = <ServiceDetail slug={route.slice(8)} />;
  else page = { home: <Home />, services: <ServicesPage />, industries: <IndustriesPage />, process: <ProcessPage />, about: <AboutPage />, track: <TrackPage />, contact: <ContactPage /> }[route];
  return (
    <>
      <Intro />
      <Header route={route} />
      <main className={`page ${navs ? 'anim' : ''}`} key={route}>{page}</main>
      {navs > 0 && <div className="wipe" key={`w-${navs}`} aria-hidden="true" />}
      <Footer />
      <a className="wa-fab" href={SITE.whatsappLink} target="_blank" rel="noreferrer" aria-label="Chat on WhatsApp"><Icon name="chat" size={26} /></a>
    </>
  );
}
