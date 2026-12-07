import React, { useEffect, useRef, useState } from 'react';
import { ORIGIN, REGIONS } from './data.js';
import { LAND, PAK } from './land.js';

const reduce = () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* Canvas helper: resizes to its box with DPR, runs draw(t) each frame while visible */
function useCanvas(draw, deps = []) {
  const ref = useRef(null);
  useEffect(() => {
    const c = ref.current; if (!c) return;
    const ctx = c.getContext('2d');
    let W = 0, H = 0, raf = 0, vis = true, t0 = performance.now();
    const size = () => { const r = c.getBoundingClientRect(); const d = Math.min(2, window.devicePixelRatio || 1); W = r.width; H = r.height; c.width = W * d; c.height = H * d; ctx.setTransform(d, 0, 0, d, 0, 0); };
    size();
    const ro = new ResizeObserver(size); ro.observe(c);
    const io = new IntersectionObserver(([e]) => { vis = e.isIntersecting; if (vis && !raf) loop(); }, { threshold: 0 });
    io.observe(c);
    const state = {};
    const loop = () => { raf = 0; if (!vis) return; draw(ctx, W, H, (performance.now() - t0) / 1000, state); if (!reduce()) raf = requestAnimationFrame(loop); };
    loop();
    return () => { cancelAnimationFrame(raf); ro.disconnect(); io.disconnect(); };
  }, deps);
  return ref;
}

/* Network of drifting nodes joined by lines, reacts to pointer */
export function Network({ density = 1, className = '' }) {
  const mouse = useRef({ x: -999, y: -999 });
  const ref = useCanvas((ctx, W, H, t, s) => {
    if (!s.p || s.w !== W) {
      const n = Math.round(Math.min(90, (W * H) / 16000) * density);
      s.w = W; s.p = Array.from({ length: n }, () => ({ x: Math.random() * W, y: Math.random() * H, vx: (Math.random() - .5) * .25, vy: (Math.random() - .5) * .25, r: Math.random() * 1.6 + .6 }));
    }
    ctx.clearRect(0, 0, W, H);
    const P = s.p, m = mouse.current, L = 130;
    for (const p of P) {
      p.x += p.vx; p.y += p.vy;
      if (p.x < 0 || p.x > W) p.vx *= -1; if (p.y < 0 || p.y > H) p.vy *= -1;
      const dx = p.x - m.x, dy = p.y - m.y, d = Math.hypot(dx, dy);
      if (d < 120) { p.x += dx / d * .8; p.y += dy / d * .8; }
    }
    for (let i = 0; i < P.length; i++) for (let j = i + 1; j < P.length; j++) {
      const a = P[i], b = P[j], d = Math.hypot(a.x - b.x, a.y - b.y);
      if (d < L) { ctx.strokeStyle = `rgba(120,175,240,${(1 - d / L) * .22})`; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke(); }
    }
    for (const [k, p] of P.entries()) {
      const red = k % 7 === 0; const pulse = red ? 1 + Math.sin(t * 2 + k) * .5 : 1;
      ctx.fillStyle = red ? 'rgba(255,59,66,.95)' : 'rgba(170,205,250,.75)';
      ctx.beginPath(); ctx.arc(p.x, p.y, p.r * pulse, 0, 7); ctx.fill();
    }
  }, [density]);
  return (
    <canvas ref={ref} className={`fx-canvas ${className}`} aria-hidden="true"
      onPointerMove={(e) => { const r = e.currentTarget.getBoundingClientRect(); mouse.current = { x: e.clientX - r.left, y: e.clientY - r.top }; }}
      onPointerLeave={() => { mouse.current = { x: -999, y: -999 }; }} />
  );
}

/* Rotating dotted globe with animated trade-route arcs from Karachi */
const rad = (d) => d * Math.PI / 180;
const vec = (lat, lon) => [Math.cos(rad(lat)) * Math.sin(rad(lon)), Math.sin(rad(lat)), Math.cos(rad(lat)) * Math.cos(rad(lon))];
function slerp(a, b, f) {
  const dot = Math.min(1, Math.max(-1, a[0] * b[0] + a[1] * b[1] + a[2] * b[2])); const om = Math.acos(dot); if (om < 1e-6) return a;
  const s1 = Math.sin((1 - f) * om) / Math.sin(om), s2 = Math.sin(f * om) / Math.sin(om);
  return [a[0] * s1 + b[0] * s2, a[1] * s1 + b[1] * s2, a[2] * s1 + b[2] * s2];
}

export function Globe({ active = -1 }) {
  const act = useRef(active); act.current = active;
  const ref = useCanvas((ctx, W, H, t, s) => {
    if (!s.pts) {
      s.pts = []; for (let i = 0; i < LAND.length; i += 2) s.pts.push(vec(LAND[i] / 10, LAND[i + 1] / 10));
      s.pk = []; for (let i = 0; i < PAK.length; i += 2) s.pk.push(vec(PAK[i] / 10, PAK[i + 1] / 10));
      s.o = vec(ORIGIN.lat, ORIGIN.lon); s.d = REGIONS.map((x) => vec(x.lat, x.lon));
    }
    ctx.clearRect(0, 0, W, H);
    const R = Math.min(W, H) * .38, cx = W / 2, cy = H / 2;
    const rot = -rad(40) + Math.sin(t * .12) * .55, tilt = rad(20);
    const P = (v, lift = 1) => {
      const x = v[0] * Math.cos(rot) + v[2] * Math.sin(rot); let z = -v[0] * Math.sin(rot) + v[2] * Math.cos(rot);
      const y = v[1] * Math.cos(tilt) - z * Math.sin(tilt); z = v[1] * Math.sin(tilt) + z * Math.cos(tilt);
      return [cx + x * R * lift, cy - y * R * lift, z];
    };
    // glow
    const g = ctx.createRadialGradient(cx, cy, R * .2, cx, cy, R * 1.25);
    g.addColorStop(0, 'rgba(74,143,217,.20)'); g.addColorStop(.75, 'rgba(74,143,217,.06)'); g.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
    ctx.strokeStyle = 'rgba(11,31,58,.14)'; ctx.lineWidth = 1; ctx.beginPath(); ctx.arc(cx, cy, R, 0, 7); ctx.stroke();
    // dots
    const ds = Math.max(1.6, R / 120);
    ctx.fillStyle = 'rgba(30,90,168,.05)'; ctx.beginPath(); ctx.arc(cx, cy, R, 0, 7); ctx.fill();
    for (const v of s.pts) { const [x, y, z] = P(v); if (z < 0) { ctx.fillStyle = `rgba(30,90,168,${.06 + (z + 1) * .05})`; } else { ctx.fillStyle = `rgba(30,90,168,${.35 + z * .55})`; } if (z < -.3) continue; ctx.beginPath(); ctx.arc(x, y, ds * (z < 0 ? .7 : 1), 0, 7); ctx.fill(); }
    ctx.fillStyle = '#ed1c24'; for (const v of s.pk) { const [x, y, z] = P(v); if (z < 0) continue; ctx.beginPath(); ctx.arc(x, y, ds, 0, 7); ctx.fill(); }
    // arcs
    s.d.forEach((d, i) => {
      const on = act.current === -1 || act.current === i;
      const seg = 60; const pts = [];
      for (let k = 0; k <= seg; k++) { const f = k / seg; pts.push(P(slerp(s.o, d, f), 1 + Math.sin(Math.PI * f) * .2)); }
      ctx.lineWidth = on ? 1.6 : 1; ctx.strokeStyle = on ? 'rgba(237,28,36,.75)' : 'rgba(11,31,58,.12)';
      ctx.beginPath(); pts.forEach(([x, y, z], k) => { if (z < -.2) { ctx.moveTo(x, y); return; } k ? ctx.lineTo(x, y) : ctx.moveTo(x, y); }); ctx.stroke();
      const head = ((t * .35 + i * .21) % 1); const hi = Math.floor(head * seg); const [hx, hy, hz] = pts[hi];
      if (hz > -.2 && on) { ctx.fillStyle = '#1e5aa8'; ctx.shadowColor = '#4a8fd9'; ctx.shadowBlur = 12; ctx.beginPath(); ctx.arc(hx, hy, 2.6, 0, 7); ctx.fill(); ctx.shadowBlur = 0; }
      const [ex, ey, ez] = pts[seg];
      if (ez > -.05) {
        ctx.fillStyle = on ? '#ed1c24' : 'rgba(11,31,58,.35)'; ctx.beginPath(); ctx.arc(ex, ey, 3.2, 0, 7); ctx.fill();
        if (on && W > 300) { ctx.font = '600 12px Inter, sans-serif'; const lbl = REGIONS[i].hub; const tw = ctx.measureText(lbl).width; ctx.fillStyle = 'rgba(255,255,255,.92)'; const lx = REGIONS[i].lon < ORIGIN.lon ? ex - tw - 17 : ex + 7; const ly = REGIONS[i].hub === 'Jebel Ali' ? ey - 22 : ey - 9; ctx.fillRect(lx, ly, tw + 10, 18); ctx.fillStyle = '#0b1f3a'; ctx.fillText(lbl, lx + 5, ly + 13); }
      }
    });
    const [ox, oy] = P(s.o); const pr = (t % 2) / 2;
    ctx.strokeStyle = `rgba(255,40,40,${1 - pr})`; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(ox, oy, 4 + pr * 18, 0, 7); ctx.stroke();
    ctx.fillStyle = '#ed1c24'; ctx.beginPath(); ctx.arc(ox, oy, 5, 0, 7); ctx.fill();
    if (W > 300) { ctx.font = '700 12.5px Inter, sans-serif'; ctx.fillStyle = '#0b1f3a'; ctx.fillRect(ox + 8, oy + 8, 68, 20); ctx.fillStyle = '#fff'; ctx.fillText('KARACHI', ox + 16, oy + 22.5); }
  }, []);
  return <canvas ref={ref} className="fx-canvas" role="img" aria-label="Globe showing trade routes from Karachi to the Middle East, Far East, Europe, North America and Africa" />;
}

/* ---- small motion utilities ---- */
export function useInView(threshold = 0.15) {
  const ref = useRef(null); const [seen, setSeen] = useState(false);
  useEffect(() => {
    const el = ref.current; if (!el || !('IntersectionObserver' in window)) { setSeen(true); return; }
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setSeen(true); io.disconnect(); } }, { threshold });
    io.observe(el); return () => io.disconnect();
  }, []);
  return [ref, seen];
}

export function Reveal({ as: Tag = 'div', className = '', delay = 0, children, ...rest }) {
  const [ref, seen] = useInView(0.1);
  return <Tag ref={ref} className={`rv ${seen ? 'in' : ''} ${className}`} style={{ '--dl': `${delay}ms`, ...(rest.style || {}) }} {...rest}>{children}</Tag>;
}

export function Counter({ value, suffix = '' }) {
  const [ref, seen] = useInView(0.4); const [n, setN] = useState(value);
  useEffect(() => {
    if (!seen || reduce()) return; let raf; const t0 = performance.now();
    const tick = (t) => { const p = Math.min(1, (t - t0) / 1600); setN(Math.round(value * (1 - (1 - p) ** 4))); if (p < 1) raf = requestAnimationFrame(tick); };
    setN(0); raf = requestAnimationFrame(tick); return () => cancelAnimationFrame(raf);
  }, [seen]);
  return <span ref={ref} className="num">{n.toLocaleString('en-US')}<em>{suffix}</em></span>;
}

/* Card that tilts toward the pointer and shows a red spotlight */
export function Tilt({ as: Tag = 'div', className = '', children, max = 6, ...rest }) {
  const onMove = (e) => {
    const el = e.currentTarget, r = el.getBoundingClientRect(); const x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
    el.style.setProperty('--mx', `${x * 100}%`); el.style.setProperty('--my', `${y * 100}%`);
    if (!reduce() && window.matchMedia('(hover:hover)').matches) el.style.transform = `perspective(900px) rotateX(${(.5 - y) * max}deg) rotateY(${(x - .5) * max}deg) translateY(-4px)`;
  };
  const onLeave = (e) => { e.currentTarget.style.transform = ''; };
  return <Tag className={`tilt ${className}`} onPointerMove={onMove} onPointerLeave={onLeave} {...rest}>{children}</Tag>;
}

/* Karachi live clock for the HUD */
export function KarachiClock() {
  const fmt = () => new Date().toLocaleTimeString('en-GB', { timeZone: 'Asia/Karachi', hour: '2-digit', minute: '2-digit', second: '2-digit' });
  const [t, setT] = useState(fmt());
  useEffect(() => { const id = setInterval(() => setT(fmt()), 1000); return () => clearInterval(id); }, []);
  return <span className="mono">{t} PKT</span>;
}
