import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useMemo, useRef, useState } from "react";
import logo from "@/assets/nura-logo.png";
import mark from "@/assets/nura-mark.png";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Nura — Design que converte" },
      { name: "description", content: "Nura cria experiências digitais cinematográficas que vendem. Design premium focado em conversão." },
      { property: "og:title", content: "Nura — Design que converte" },
      { property: "og:description", content: "Design premium, cinematográfico, focado em resultado." },
    ],
  }),
  component: NuraLanding,
});

const WA = "https://api.whatsapp.com/send?phone=5561994619412&text=Ol%C3%A1!%20%F0%9F%91%8B%0AGostaria%20de%20fazer%20um%20or%C3%A7amento%20para%20o%20meu%20projeto.";

function rand(seed: number) {
  let x = seed;
  return () => {
    x = (x * 9301 + 49297) % 233280;
    return x / 233280;
  };
}

function makeShadow(count: number, seed: number) {
  const r = rand(seed);
  const parts: string[] = [];
  for (let i = 0; i < count; i++) {
    parts.push(`${Math.floor(r() * 2000)}px ${Math.floor(r() * 2000)}px #FFF`);
  }
  return parts.join(", ");
}

function AnimatedBtn({ label, sent, icon = "rocket", href = WA, compact = false }: { label: string; sent: string; icon?: "rocket" | "bolt" | "wa"; href?: string; compact?: boolean }) {
  const letters = label.split("");
  const sentLetters = sent.split("");
  const iconSvg =
    icon === "rocket" ? (
      <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z"/><path d="m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z"/><path d="M9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0"/><path d="M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5"/></svg>
    ) : icon === "bolt" ? (
      <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>
    ) : (
      <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M20.52 3.48A11.93 11.93 0 0 0 12.04 0C5.5 0 .2 5.3.2 11.84a11.78 11.78 0 0 0 1.6 5.93L0 24l6.4-1.67a11.84 11.84 0 0 0 5.64 1.43h.01c6.54 0 11.84-5.3 11.84-11.84 0-3.16-1.23-6.13-3.37-8.44zM12.05 21.5h-.01a9.83 9.83 0 0 1-5.01-1.37l-.36-.21-3.8 1 1.02-3.7-.24-.38a9.83 9.83 0 0 1-1.5-5.22c0-5.43 4.42-9.85 9.86-9.85a9.8 9.8 0 0 1 9.85 9.86c0 5.44-4.42 9.87-9.81 9.87z"/></svg>
    );
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={`button${compact ? " button--compact" : ""}`}>
      <div className="outline" />
      <div className="state state--default">
        <div className="icon">{iconSvg}</div>
        <p>{letters.map((c, i) => (<span key={i} style={{ ["--i" as any]: i }}>{c === " " ? "\u00A0" : c}</span>))}</p>
      </div>
      <div className="state state--sent">
        <div className="icon">{iconSvg}</div>
        <p>{sentLetters.map((c, i) => (<span key={i} style={{ ["--i" as any]: i }}>{c === " " ? "\u00A0" : c}</span>))}</p>
      </div>
    </a>
  );
}

function useCounter(target: number, trigger: boolean, duration = 1600) {
  const [val, setVal] = useState(0);
  useEffect(() => {
    if (!trigger) return;
    let raf = 0;
    const start = performance.now();
    const tick = (t: number) => {
      const p = Math.min(1, (t - start) / duration);
      const eased = 1 - Math.pow(1 - p, 3);
      setVal(Math.floor(eased * target));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [trigger, target, duration]);
  return val;
}

function useInView<T extends HTMLElement>(opts?: IntersectionObserverInit) {
  const ref = useRef<T | null>(null);
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) {
        setSeen(true);
        io.disconnect();
      }
    }, { threshold: 0.3, ...opts });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return { ref, seen };
}

function Countdown() {
  const [t, setT] = useState({ h: 23, m: 59, s: 59 });
  useEffect(() => {
    const end = new Date();
    end.setHours(end.getHours() + 24);
    const id = setInterval(() => {
      const ms = end.getTime() - Date.now();
      if (ms <= 0) return;
      const h = Math.floor(ms / 3.6e6);
      const m = Math.floor((ms % 3.6e6) / 6e4);
      const s = Math.floor((ms % 6e4) / 1000);
      setT({ h, m, s });
    }, 1000);
    return () => clearInterval(id);
  }, []);
  const pad = (n: number) => String(n).padStart(2, "0");
  return (
    <div className="countdown">
      <div className="cd-unit"><span>{pad(t.h)}</span><label>horas</label></div>
      <em>:</em>
      <div className="cd-unit"><span>{pad(t.m)}</span><label>min</label></div>
      <em>:</em>
      <div className="cd-unit"><span>{pad(t.s)}</span><label>seg</label></div>
    </div>
  );
}

function FAQItem({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div className={`faq-item${open ? " open" : ""}`}>
      <button onClick={() => setOpen(!open)}>
        <span>{q}</span>
        <i>{open ? "−" : "+"}</i>
      </button>
      <div className="faq-body"><p>{a}</p></div>
    </div>
  );
}

function CaseCard({ tag, title, metric, label, desc, delay }: { tag: string; title: string; metric: number; label: string; desc: string; delay: number }) {
  const { ref, seen } = useInView<HTMLDivElement>();
  const v = useCounter(metric, seen);
  return (
    <div ref={ref} className="case-card reveal" style={{ transitionDelay: `${delay}ms` }} data-seen={seen}>
      <span className="case-tag">{tag}</span>
      <h3>{title}</h3>
      <div className="case-metric">
        <span className="case-num">+{v}{label.includes("%") ? "%" : ""}</span>
        <span className="case-label">{label.replace("%", "")}</span>
      </div>
      <p>{desc}</p>
    </div>
  );
}

function NuraLanding() {
  const s1 = useMemo(() => makeShadow(700, 11), []);
  const s2 = useMemo(() => makeShadow(200, 22), []);
  const s3 = useMemo(() => makeShadow(100, 33), []);
  const [loaded, setLoaded] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [progress, setProgress] = useState(0);
  const [showTop, setShowTop] = useState(false);
  const [tIdx, setTIdx] = useState(0);
  const cursorRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const t = setTimeout(() => setLoaded(true), 900);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 40);
      setShowTop(y > 500);
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? (y / max) * 100 : 0);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    let raf = 0;
    let tx = 0, ty = 0, cx = 0, cy = 0;
    const onMove = (e: MouseEvent) => { tx = e.clientX; ty = e.clientY; };
    const loop = () => {
      cx += (tx - cx) * 0.18;
      cy += (ty - cy) * 0.18;
      if (cursorRef.current) cursorRef.current.style.transform = `translate(${cx - 12}px, ${cy - 12}px)`;
      raf = requestAnimationFrame(loop);
    };
    window.addEventListener("mousemove", onMove);
    raf = requestAnimationFrame(loop);
    return () => { window.removeEventListener("mousemove", onMove); cancelAnimationFrame(raf); };
  }, []);

  useEffect(() => {
    const id = setInterval(() => setTIdx(i => (i + 1) % 3), 5000);
    return () => clearInterval(id);
  }, []);

  // Scroll reveal
  useEffect(() => {
    const els = document.querySelectorAll<HTMLElement>(".reveal");
    const io = new IntersectionObserver((entries) => {
      entries.forEach(e => { if (e.isIntersecting) { e.target.setAttribute("data-seen", "true"); io.unobserve(e.target); } });
    }, { threshold: 0.15 });
    els.forEach(el => io.observe(el));
    return () => io.disconnect();
  }, []);

  const css = `
    :root { --gold:#C8B68A; --gold-2:#DCCEB4; --cream:#F2F2EF; --ink:#090a0f; }
    * { box-sizing: border-box; }
    html, body { margin:0; padding:0; background:#090a0f; color:var(--cream); font-family:'DM Sans',sans-serif; -webkit-font-smoothing:antialiased; overflow-x:hidden; max-width:100vw; }
    body { cursor:none; }
    a { color:inherit; text-decoration:none; }

    /* STARS */
    .star-bg { position:fixed; inset:0; z-index:-2; background: radial-gradient(ellipse at bottom, #1b2735 0%, #090a0f 100%); }
    #stars,#stars2,#stars3 { position:fixed; top:0; left:0; width:1px; height:1px; z-index:-1; pointer-events:none; }
    #stars  { background: transparent; box-shadow: ${s1}; animation: animStar 50s linear infinite; }
    #stars2 { width:2px; height:2px; background: transparent; box-shadow: ${s2}; animation: animStar 100s linear infinite; }
    #stars3 { width:3px; height:3px; background: transparent; box-shadow: ${s3}; animation: animStar 150s linear infinite; }
    #stars::after  { content:""; position:absolute; top:2000px; width:1px; height:1px; background:transparent; box-shadow: ${s1}; }
    #stars2::after { content:""; position:absolute; top:2000px; width:2px; height:2px; background:transparent; box-shadow: ${s2}; }
    #stars3::after { content:""; position:absolute; top:2000px; width:3px; height:3px; background:transparent; box-shadow: ${s3}; }
    @keyframes animStar { from { transform: translateY(0); } to { transform: translateY(-2000px); } }

    /* BG DECOR */
    .bg-decor { position:fixed; inset:0; z-index:-1; pointer-events:none; overflow:hidden; }
    .bg-grid { position:absolute; inset:0; background-image:
        linear-gradient(rgba(200,182,138,.05) 1px, transparent 1px),
        linear-gradient(90deg, rgba(200,182,138,.05) 1px, transparent 1px);
      background-size: 80px 80px; mask-image: radial-gradient(ellipse at center, #000 30%, transparent 75%);
      -webkit-mask-image: radial-gradient(ellipse at center, #000 30%, transparent 75%); }
    .orb { position:absolute; border-radius:50%; filter: blur(80px); opacity:.45; mix-blend-mode:screen; }
    .orb-1 { top:-10%; left:-8%; width:520px; height:520px; background: radial-gradient(circle, rgba(200,182,138,.55), transparent 70%); animation: floatA 18s ease-in-out infinite; }
    .orb-2 { bottom:-15%; right:-10%; width:620px; height:620px; background: radial-gradient(circle, rgba(80,120,200,.45), transparent 70%); animation: floatB 22s ease-in-out infinite; }
    .orb-3 { top:40%; left:60%; width:380px; height:380px; background: radial-gradient(circle, rgba(220,206,180,.35), transparent 70%); animation: floatA 26s ease-in-out infinite reverse; }
    @keyframes floatA { 0%,100% { transform: translate(0,0) scale(1); } 50% { transform: translate(40px,-30px) scale(1.08); } }
    @keyframes floatB { 0%,100% { transform: translate(0,0) scale(1); } 50% { transform: translate(-50px,30px) scale(1.1); } }
    .noise { position:absolute; inset:0; opacity:.06; background-image: url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='160' height='160'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='2'/></filter><rect width='100%25' height='100%25' filter='url(%23n)'/></svg>"); }
    .shoot { position:absolute; width:140px; height:1px; background: linear-gradient(90deg, transparent, var(--gold), transparent); opacity:0; transform: rotate(-25deg); animation: shoot 9s linear infinite; }
    .shoot.s1 { top:18%; left:-10%; animation-delay: 0s; }
    .shoot.s2 { top:55%; left:-10%; animation-delay: 4s; }
    .shoot.s3 { top:75%; left:-10%; animation-delay: 7s; }
    @keyframes shoot { 0% { transform: translate(0,0) rotate(-25deg); opacity:0; } 10% { opacity:1; } 60% { opacity:1; } 100% { transform: translate(120vw, 60vh) rotate(-25deg); opacity:0; } }
    .vignette { position:absolute; inset:0; background: radial-gradient(ellipse at center, transparent 40%, rgba(9,10,15,.85) 100%); }
    /* Watermark marks scattered through sections */
    .wm { position:absolute; pointer-events:none; user-select:none; filter: invert(1) sepia(1) saturate(5) hue-rotate(5deg) brightness(.85); mix-blend-mode: screen; z-index:0; }
    .wm-spin { animation: spinSlow 80s linear infinite; transform-origin: center; }
    @keyframes spinSlow { to { transform: rotate(360deg); } }
    .wm-tr { top:6%; right:-40px; width:220px; opacity:.06; }
    .wm-bl { bottom:-40px; left:-50px; width:300px; opacity:.05; }
    .wm-cr { top:50%; right:8%; width:140px; opacity:.07; transform: translateY(-50%); }
    .wm-cl { top:40%; left:6%; width:160px; opacity:.05; }
    .wm-big { top:50%; left:50%; width:520px; opacity:.04; transform: translate(-50%,-50%); }
    section > .wm { z-index:0; }
    section > .container { position:relative; z-index:2; }
    @media (max-width: 768px) { .wm-tr{width:120px} .wm-bl{width:160px} .wm-cr{width:90px} .wm-cl{width:100px} .wm-big{width:300px} }

    /* CURSOR */
    .cursor { position:fixed; top:0; left:0; width:24px; height:24px; border-radius:50%; background:var(--gold); mix-blend-mode:difference; pointer-events:none; z-index:9999; transition: width .25s, height .25s; }

    /* PROGRESS */
    .progress { position:fixed; top:0; left:0; height:2px; background:var(--gold); z-index:9998; box-shadow:0 0 10px rgba(200,182,138,.6); transition: width .1s linear; }

    /* LOADING */
    .loader { position:fixed; inset:0; background:#090a0f; z-index:10000; display:flex; align-items:center; justify-content:center; transition: opacity .8s ease, visibility .8s; }
    .loader.hidden { opacity:0; visibility:hidden; }
    .loader img { width:280px; opacity:0; animation: fadeUp 1s ease forwards .2s; }
    @keyframes fadeUp { from { opacity:0; transform: translateY(20px); filter: blur(8px); } to { opacity:1; transform: translateY(0); filter: blur(0); } }

    /* NAVBAR */
    .nav { position:fixed; top:0; left:0; right:0; z-index:100; padding:18px 48px; display:flex; align-items:center; justify-content:space-between; transition: all .35s ease; background: transparent; }
    .nav.scrolled { background: rgba(9,10,15,.80); backdrop-filter: blur(20px); -webkit-backdrop-filter: blur(20px); border-bottom: 1px solid rgba(200,182,138,.10); padding: 14px 48px; }
    .nav-logo { height: 48px; }
    .nav-links { display:flex; gap:36px; font-size:14px; letter-spacing:.02em; color: rgba(242,242,239,.65); }
    .nav-links a { transition: color .2s; }
    .nav-links a:hover { color: var(--gold); }
    .nav-right { display:flex; gap:20px; align-items:center; }
    .nav-mark { width:48px; height:48px; opacity:.95; filter: invert(1) sepia(.5) saturate(3) hue-rotate(5deg) brightness(.95); }
    .ig-btn { width:40px; height:40px; border-radius:10px; display:flex; align-items:center; justify-content:center; color: rgba(242,242,239,.65); border:1px solid rgba(200,182,138,.25); background: rgba(255,255,255,.04); transition: all .25s ease; }
    .ig-btn:hover { color: var(--gold); border-color: rgba(200,182,138,.55); background: rgba(200,182,138,.10); transform: scale(1.08); }
    @media (max-width: 880px) { .nav-links { display:none; } .nav { padding: 14px 22px; } .nav.scrolled { padding: 12px 22px; } }

    /* SECTIONS */
    section { position: relative; padding: 140px 48px; z-index: 1; }
    section + section { border-top: 1px solid rgba(200,182,138,.08); }
    .sec-even { background: rgba(11,16,26,.75); }
    .sec-odd  { background: rgba(18,14,10,.70); }
    .container { max-width: 1240px; margin: 0 auto; }
    @media (max-width: 768px) { section { padding: 90px 22px; } }

    /* HERO */
    .hero { padding: 180px 48px 100px; background: transparent; }
    .hero::before { content:""; position:absolute; left:50%; top:30%; width:900px; height:900px; transform:translate(-50%,-50%); background: radial-gradient(circle, rgba(200,182,138,.10), transparent 60%); pointer-events:none; z-index:-1; }
    .hero-grid { display:grid; grid-template-columns: 1.1fr .9fr; gap:80px; align-items:center; }
    @media (max-width: 980px) { .hero-grid { grid-template-columns: 1fr; gap: 50px; } .hero { padding: 140px 22px 80px; } }
    .tag { display:inline-flex; align-items:center; gap:10px; font-size:11px; letter-spacing:.32em; text-transform:uppercase; color: rgba(200,182,138,.85); padding:8px 14px; border:1px solid rgba(200,182,138,.25); border-radius:999px; background: rgba(200,182,138,.04); }
    .pulse-dot { width:6px; height:6px; border-radius:50%; background:var(--gold); box-shadow: 0 0 8px rgba(200,182,138,.8); animation: pulse 1.6s ease-in-out infinite; }
    @keyframes pulse { 0%,100% { transform:scale(1); opacity:1; } 50% { transform:scale(1.6); opacity:.5; } }
    .hero h1 { font-size: clamp(44px, 7vw, 96px); line-height: .95; letter-spacing: -0.04em; font-weight: 700; margin: 28px 0; color: var(--cream); }
    .hero h1 .gold { color: var(--gold); font-style: italic; font-weight: 500; }
    .hero h1 .word { display:inline-block; opacity:0; filter: blur(14px); transform: translateY(20px); animation: wordIn .9s cubic-bezier(.2,.7,.2,1) forwards; }
    @keyframes wordIn { to { opacity:1; filter: blur(0); transform: translateY(0); } }
    .hero p.lead { font-size: 19px; line-height: 1.6; color: rgba(242,242,239,.65); max-width: 540px; margin: 0 0 36px; }
    .hero-ctas { display:flex; gap:18px; flex-wrap:wrap; align-items:center; }
    .btn-ghost { padding: 22px 30px; height:68px; border:1px solid rgba(200,182,138,.35); border-radius:14px; color:var(--cream); font-size:15px; font-weight:500; display:inline-flex; align-items:center; gap:10px; transition: all .3s; background: rgba(255,255,255,.02); }
    .btn-ghost:hover { border-color: var(--gold); color: var(--gold); background: rgba(200,182,138,.06); }
    .social-proof { display:flex; gap:14px; align-items:center; margin-top:42px; }
    .avatars { display:flex; }
    .avatars span { width:38px; height:38px; border-radius:50%; border:2px solid rgba(200,182,138,.4); margin-left:-10px; background: linear-gradient(135deg, #2a2a35, #1a1a22); display:flex; align-items:center; justify-content:center; font-size:13px; color:var(--gold-2); font-weight:600; }
    .avatars span:first-child { margin-left:0; }
    .sp-text { font-size:13px; color: rgba(242,242,239,.55); line-height:1.4; }
    .sp-text b { color: var(--cream); font-weight:600; }
    .sp-stars { color: var(--gold); letter-spacing: 2px; }

    /* NOTEBOOK */
    .notebook { position:relative; aspect-ratio: 4/3; perspective: 1200px; }
    .nb-screen { position:absolute; inset:0; transform: rotateX(8deg) rotateY(-10deg); border-radius: 14px; background: linear-gradient(135deg, rgba(20,20,28,.95), rgba(10,10,16,.95)); border:1px solid rgba(200,182,138,.25); box-shadow: 0 50px 100px rgba(0,0,0,.6), 0 0 80px rgba(200,182,138,.10); overflow:hidden; padding:20px; }
    .nb-bar { display:flex; gap:6px; margin-bottom:14px; }
    .nb-bar i { width:10px; height:10px; border-radius:50%; background: rgba(255,255,255,.15); }
    .nb-content { display:grid; grid-template-columns: 1fr 1fr; gap:10px; }
    .nb-block { background: rgba(200,182,138,.06); border:1px solid rgba(200,182,138,.15); border-radius:8px; padding:14px; }
    .nb-line { height:8px; background: rgba(242,242,239,.12); border-radius:4px; margin:6px 0; }
    .nb-line.s { width:60%; }
    .nb-line.g { background: rgba(200,182,138,.5); width:40%; height: 14px; }
    .nb-pill { display:inline-block; padding:4px 10px; background:var(--gold); color:#121212; border-radius:4px; font-size:10px; font-weight:700; }

    .attributes { display:grid; grid-template-columns: repeat(4,1fr); gap:0; margin-top: 90px; background: rgba(11,16,26,.60); border:1px solid rgba(200,182,138,.12); border-radius: 16px; overflow:hidden; }
    .attr { padding: 28px; display:flex; gap:14px; align-items:center; border-right:1px solid rgba(200,182,138,.08); }
    .attr:last-child { border-right:none; }
    .attr svg { stroke: var(--gold); opacity:.85; flex-shrink:0; }
    .attr h4 { margin:0 0 4px; font-size:14px; font-weight:600; color:var(--cream); }
    .attr p { margin:0; font-size:12px; color: rgba(242,242,239,.5); }
    @media (max-width: 880px) { .attributes { grid-template-columns: 1fr 1fr; } .attr { border-right:none; border-bottom:1px solid rgba(200,182,138,.08); } }

    /* URGENCY */
    .urgency { background: rgba(200,182,138,.06); border-top:1px solid rgba(200,182,138,.35); border-bottom:1px solid rgba(200,182,138,.35); padding: 70px 48px; text-align:center; }
    .urg-badge { display:inline-flex; align-items:center; gap:8px; padding:6px 14px; border-radius:999px; background:#ff4444; color:#fff; font-size:11px; letter-spacing:.2em; text-transform:uppercase; font-weight:700; box-shadow: 0 0 24px rgba(255,68,68,.45); animation: pulse 1.6s infinite; }
    .urg-title { font-size: clamp(28px, 4vw, 44px); margin: 20px 0 10px; letter-spacing:-.02em; font-weight:600; }
    .urg-sub { color: rgba(242,242,239,.65); margin: 0 auto 30px; max-width: 560px; }
    .countdown { display:flex; justify-content:center; gap:14px; margin: 30px 0; align-items:center; }
    .cd-unit { background: rgba(11,16,26,.6); border:1px solid rgba(200,182,138,.25); border-radius:12px; padding:18px 22px; min-width:90px; }
    .cd-unit span { display:block; font-size:36px; font-weight:700; color: var(--gold); font-variant-numeric: tabular-nums; }
    .cd-unit label { font-size:11px; letter-spacing:.2em; text-transform:uppercase; color: rgba(242,242,239,.5); }
    .countdown em { font-size:30px; color: var(--gold); }
    .slots { max-width:480px; margin:24px auto; }
    .slots-bar { height:6px; background: rgba(255,255,255,.06); border-radius:99px; overflow:hidden; }
    .slots-fill { height:100%; width:80%; background: linear-gradient(90deg, var(--gold), var(--gold-2)); box-shadow: 0 0 12px rgba(200,182,138,.5); }
    .slots-label { display:flex; justify-content:space-between; font-size:12px; color: rgba(242,242,239,.6); margin-top:8px; }
    .urgency .button { margin: 26px auto 0; }

    /* SECTION HEADINGS */
    .sec-label { display:inline-block; font-size:11px; letter-spacing:.32em; text-transform:uppercase; color: rgba(200,182,138,.8); margin-bottom:18px; }
    .sec-title { font-size: clamp(34px, 5vw, 64px); line-height:1; letter-spacing:-.03em; font-weight:600; margin: 0 0 20px; color: var(--cream); max-width: 820px; }
    .sec-title .gold { color: var(--gold); font-style: italic; font-weight:500; }
    .sec-desc { font-size: 17px; color: rgba(242,242,239,.6); max-width: 620px; margin: 0 0 60px; line-height:1.6; }

    /* CARD GRID — FOR WHOM */
    .grid-4 { display:grid; grid-template-columns: repeat(4, 1fr); gap: 20px; }
    @media (max-width: 980px) { .grid-4 { grid-template-columns: 1fr 1fr; } }
    @media (max-width: 560px) { .grid-4 { grid-template-columns: 1fr; } }
    .card { background: rgba(255,255,255,.04); border:1px solid rgba(200,182,138,.12); border-radius:18px; padding:30px; transition: all .35s cubic-bezier(.2,.7,.2,1); box-shadow: 0 8px 32px rgba(0,0,0,.4); }
    .card:hover { background: rgba(255,255,255,.07); border-color: rgba(200,182,138,.35); transform: translateY(-6px); box-shadow: 0 16px 48px rgba(0,0,0,.6), 0 0 24px rgba(200,182,138,.10); }
    .card .ico { width:46px; height:46px; border-radius:12px; background: rgba(200,182,138,.10); border:1px solid rgba(200,182,138,.25); display:flex; align-items:center; justify-content:center; color:var(--gold); margin-bottom:22px; }
    .card h4 { margin:0 0 10px; font-size:19px; font-weight:600; color:var(--cream); }
    .card p { margin:0; font-size:14px; color: rgba(242,242,239,.55); line-height:1.6; }

    /* CASES */
    .grid-3 { display:grid; grid-template-columns: repeat(3, 1fr); gap: 24px; }
    @media (max-width: 980px) { .grid-3 { grid-template-columns: 1fr; } }
    .case-card { background: rgba(255,255,255,.04); border:1px solid rgba(200,182,138,.12); border-radius:20px; padding: 40px 34px; transition: all .35s; }
    .case-card:hover { border-color: rgba(200,182,138,.35); background: rgba(255,255,255,.06); }
    .case-tag { font-size:11px; letter-spacing:.2em; text-transform:uppercase; color: rgba(200,182,138,.8); }
    .case-card h3 { font-size:24px; font-weight:600; margin:14px 0 28px; color:var(--cream); }
    .case-metric { margin: 30px 0; padding: 24px 0; border-top:1px solid rgba(200,182,138,.12); border-bottom:1px solid rgba(200,182,138,.12); }
    .case-num { display:block; font-size: 72px; font-weight:700; line-height:1; color: var(--gold); letter-spacing:-.03em; text-shadow: 0 0 30px rgba(200,182,138,.4); font-variant-numeric: tabular-nums; }
    .case-label { display:block; margin-top:6px; font-size:12px; letter-spacing:.2em; text-transform:uppercase; color: rgba(242,242,239,.55); }
    .case-card p { margin:0; color: rgba(242,242,239,.55); font-size:14px; line-height:1.6; }

    /* PROCESS */
    .process { display:grid; grid-template-columns: repeat(4,1fr); gap:30px; position:relative; }
    @media (max-width: 980px) { .process { grid-template-columns: 1fr 1fr; } }
    @media (max-width: 560px) { .process { grid-template-columns: 1fr; } }
    .step-num { width:64px; height:64px; border-radius:50%; background: rgba(200,182,138,.08); border:1px solid rgba(200,182,138,.4); color: var(--gold); display:flex; align-items:center; justify-content:center; font-size:22px; font-weight:600; margin-bottom:22px; position:relative; z-index:2; }
    .step h4 { font-size:18px; margin:0 0 8px; color:var(--cream); }
    .step p { font-size:14px; color: rgba(242,242,239,.55); margin:0; line-height:1.6; }

    /* SERVICES */
    .services { display:grid; grid-template-columns: repeat(3,1fr); gap:24px; align-items:stretch; }
    @media (max-width: 980px) { .services { grid-template-columns: 1fr; } }
    .svc { background: rgba(255,255,255,.04); border:1px solid rgba(200,182,138,.12); border-radius:22px; padding:42px 34px; display:flex; flex-direction:column; transition: all .35s; }
    .svc:hover { border-color: rgba(200,182,138,.30); }
    .svc.featured { background: rgba(200,182,138,.08); border:1px solid rgba(200,182,138,.45); transform: scale(1.02); position:relative; }
    .svc.featured::after { content:"MAIS ESCOLHIDO"; position:absolute; top:-12px; left:50%; transform:translateX(-50%); background: var(--gold); color:#121212; font-size:10px; letter-spacing:.2em; padding:6px 14px; border-radius:999px; font-weight:700; }
    .svc h3 { margin:0 0 8px; font-size:22px; color:var(--cream); font-weight:600; }
    .svc .svc-sub { color: rgba(242,242,239,.55); font-size:14px; margin: 0 0 26px; }
    .svc ul { list-style:none; padding:0; margin: 0 0 32px; display:flex; flex-direction:column; gap:12px; flex:1; }
    .svc li { display:flex; gap:10px; align-items:flex-start; font-size:14px; color: rgba(242,242,239,.75); }
    .svc li::before { content:"✓"; color: var(--gold); font-weight:700; }
    .svc .button { width:100%; }

    /* TESTIMONIALS */
    .test-stage { position:relative; min-height: 280px; }
    .test-card { position:absolute; inset:0; background: rgba(255,255,255,.04); border:1px solid rgba(200,182,138,.12); border-radius:22px; padding:50px; opacity:0; transition: opacity .8s ease; display:flex; flex-direction:column; justify-content:center; gap:20px; }
    .test-card.active { opacity:1; }
    .test-stars { color: var(--gold); letter-spacing:4px; }
    .test-card blockquote { margin:0; font-size: clamp(20px, 2.4vw, 28px); line-height:1.4; font-weight:400; color:var(--cream); letter-spacing:-.01em; font-style:italic; }
    .test-who { display:flex; gap:14px; align-items:center; margin-top:10px; }
    .test-who span { width:46px; height:46px; border-radius:50%; border:2px solid rgba(200,182,138,.4); background: linear-gradient(135deg,#2a2a35,#1a1a22); display:flex; align-items:center; justify-content:center; color: var(--gold-2); font-weight:600; }
    .test-who b { display:block; color:var(--cream); font-size:15px; }
    .test-who small { color: rgba(242,242,239,.5); font-size:13px; }
    .test-dots { display:flex; gap:8px; justify-content:center; margin-top:30px; }
    .test-dots i { width:6px; height:6px; border-radius:50%; background: rgba(200,182,138,.3); cursor:pointer; transition: all .3s; }
    .test-dots i.on { background: var(--gold); width: 28px; border-radius:99px; }

    /* FAQ */
    .faq-item { border-bottom: 1px solid rgba(200,182,138,.12); }
    .faq-item button { width:100%; background:transparent; border:none; padding: 28px 0; display:flex; justify-content:space-between; align-items:center; color: var(--cream); font-family:inherit; font-size:18px; font-weight:500; cursor:pointer; text-align:left; }
    .faq-item button i { font-size:24px; color: var(--gold); font-style:normal; transition: transform .3s; }
    .faq-body { max-height:0; overflow:hidden; transition: max-height .4s ease; }
    .faq-item.open .faq-body { max-height: 300px; }
    .faq-body p { color: rgba(242,242,239,.6); line-height:1.7; margin: 0 0 28px; max-width: 760px; }

    /* CTA FINAL */
    .cta-final { padding: 160px 48px; text-align:center; background: rgba(11,16,26,.40); position:relative; }
    .cta-final::before { content:""; position:absolute; left:50%; top:50%; width:1100px; height:1100px; transform:translate(-50%,-50%); background: radial-gradient(ellipse, rgba(200,182,138,.12), transparent 60%); pointer-events:none; }
    .cta-final h2 { font-size: clamp(40px, 6vw, 80px); margin: 24px 0; letter-spacing:-.03em; font-weight:600; color:var(--cream); position:relative; }
    .cta-final h2 .gold { color: var(--gold); font-style:italic; font-weight:500; }
    .cta-final p { color: rgba(242,242,239,.65); max-width: 580px; margin: 0 auto 40px; font-size:18px; line-height:1.6; position:relative; }
    .cta-final .button { margin: 0 auto; box-shadow: 0 0 80px rgba(200,182,138,.30), 0 10px 30px rgba(0,0,0,.4); position:relative; }

    /* FOOTER */
    footer { background: rgba(9,10,15,.90); border-top: 1px solid rgba(200,182,138,.08); padding: 80px 48px 36px; position:relative; z-index:1; }
    .foot-grid { display:grid; grid-template-columns: 1.5fr 1fr 1fr 1fr; gap:40px; max-width:1240px; margin: 0 auto 60px; }
    @media (max-width: 880px) { .foot-grid { grid-template-columns: 1fr 1fr; } }
    .foot-logo img { height: 36px; }
    .foot-tag { margin: 18px 0; color: rgba(242,242,239,.6); font-size:14px; max-width: 280px; line-height:1.6; }
    .foot-col h5 { font-size:12px; letter-spacing:.24em; text-transform:uppercase; color: var(--gold); margin: 0 0 18px; font-weight:600; }
    .foot-col a { display:block; padding:6px 0; color: rgba(242,242,239,.6); font-size:14px; transition: color .2s; }
    .foot-col a:hover { color: var(--gold); }
    .foot-bottom { max-width:1240px; margin:0 auto; padding-top: 28px; border-top: 1px solid rgba(200,182,138,.08); display:flex; justify-content:space-between; align-items:center; color: rgba(242,242,239,.35); font-size:13px; }
    .foot-bottom img { width:36px; opacity:.7; }

    /* WHATSAPP FLOAT */
    .wa-float { position:fixed; bottom:24px; right:24px; width:60px; height:60px; border-radius:50%; background: rgba(200,182,138,.15); border:1px solid rgba(200,182,138,.4); color: var(--gold); display:flex; align-items:center; justify-content:center; z-index:99; backdrop-filter: blur(12px); transition: all .3s; box-shadow: 0 8px 24px rgba(0,0,0,.4); }
    .wa-float:hover { background: rgba(200,182,138,.30); transform: scale(1.08); }
    .wa-tip { position:fixed; bottom:36px; right:96px; background:rgba(9,10,15,.9); border:1px solid rgba(200,182,138,.3); color:var(--cream); padding:10px 16px; border-radius:10px; font-size:13px; z-index:99; opacity:0; transform: translateX(10px); transition: all .3s; pointer-events:none; }
    .wa-float:hover + .wa-tip, .wa-tip:hover { opacity:1; transform: translateX(0); }

    /* SCROLL TOP */
    .scroll-top { position:fixed; bottom:96px; right:30px; width:46px; height:46px; border-radius:50%; background: rgba(200,182,138,.15); border:1px solid rgba(200,182,138,.30); color: var(--gold); display:flex; align-items:center; justify-content:center; z-index:99; cursor:pointer; transition: all .3s; opacity:0; transform: translateY(20px); pointer-events:none; backdrop-filter: blur(12px); }
    .scroll-top.show { opacity:1; transform: translateY(0); pointer-events:auto; }
    .scroll-top:hover { background: rgba(200,182,138,.3); }

    /* REVEAL */
    .reveal { opacity:0; transform: translateY(28px); transition: opacity .9s cubic-bezier(.2,.7,.2,1), transform .9s cubic-bezier(.2,.7,.2,1); }
    .reveal[data-seen="true"] { opacity:1; transform: translateY(0); }

    /* BUTTON (per spec) */
    .button { --primary:#C8B68A; --neutral-1:#F2F2EF; --neutral-2:#DCCEB4; --radius:14px; cursor:pointer; border-radius: var(--radius); text-shadow: 0 1px 1px rgba(0,0,0,.3); border:none; box-shadow: 0 .5px .5px 1px rgba(255,255,255,.2), 0 10px 20px rgba(0,0,0,.2), 0 4px 5px 0 rgba(0,0,0,.05); display:flex; align-items:center; justify-content:center; position:relative; transition: all .3s ease; min-width:220px; padding:20px; height:68px; font-family:"DM Sans",sans-serif; font-size:17px; font-weight:600; color:#121212; background: linear-gradient(to bottom, #C8B68A, #DCCEB4); overflow:hidden; }
    .button.button--compact { min-width: 130px; height: 44px; font-size:13px; padding: 10px 18px; }
    .button:hover { transform: scale(1.02); box-shadow: 0 0 30px rgba(200,182,138,.35), 0 15px 30px rgba(0,0,0,.3); }
    .button:active { transform: scale(1); }
    .button .state { padding-left: 14px; z-index:3; display:flex; position:relative; align-items:center; gap:10px; }
    .button .icon { display:flex; color:#121212; transition: transform .3s; }
    .button:hover .state--default .icon { transform: rotate(20deg) scale(1.1); }
    .button p { margin:0; display:flex; }
    .button p span { display:inline-block; }
    .button .state--sent { display:none; position:absolute; }
    .button .outline { position:absolute; inset:-2px; border-radius:inherit; overflow:hidden; z-index:1; opacity:0; transition: opacity .4s ease; }
    .button .outline::before { content:""; position:absolute; inset:-100%; background: conic-gradient(from 180deg, transparent 60%, #C8B68A 80%, transparent 100%); animation: spin 2s linear infinite paused; }
    .button:hover .outline { opacity:1; }
    .button:hover .outline::before { animation-play-state: running; }
    @keyframes spin { to { transform: rotate(360deg); } }
  `;

  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: css }} />
      <div className={`loader${loaded ? " hidden" : ""}`}><img src={logo} alt="Nura" /></div>
      <div className="cursor" ref={cursorRef} />
      <div className="progress" style={{ width: `${progress}%` }} />
      <div className="star-bg" />
      {/* From Uiverse.io by amir_6539 */}
      <div className="container">
        <div id="stars" />
        <div id="stars2" />
        <div id="stars3" />
      </div>
      <div className="bg-decor" aria-hidden="true">
        <div className="bg-grid" />
        <div className="orb orb-1" />
        <div className="orb orb-2" />
        <div className="orb orb-3" />
        <span className="shoot s1" />
        <span className="shoot s2" />
        <span className="shoot s3" />
        <div className="noise" />
        <div className="vignette" />
      </div>

      <nav className={`nav${scrolled ? " scrolled" : ""}`}>
        <a href="#top"><img className="nav-logo" src={logo} alt="nura." /></a>
        <div className="nav-links">
          <a href="#para-quem">Para quem</a>
          <a href="#cases">Cases</a>
          <a href="#processo">Processo</a>
          <a href="#servicos">Serviços</a>
          <a href="#faq">FAQ</a>
        </div>
        <div className="nav-right">
          <a href="https://www.instagram.com/nuradsg_/" target="_blank" rel="noopener noreferrer" className="ig-btn" aria-label="Instagram">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/></svg>
          </a>
          <AnimatedBtn label="Orçamento" sent="Abrindo..." icon="bolt" compact />
          <img className="nav-mark" src={mark} alt="" />
        </div>
      </nav>

      <section className="hero" id="top">
        <img className="wm wm-spin wm-tr" src={mark} alt="" aria-hidden="true" />
        <div className="container hero-grid">
          <div>
            <span className="tag"><i className="pulse-dot" />Design que converte</span>
            <h1>
              {"Sites que ".split(" ").map((w, i) => (<span key={i} className="word" style={{ animationDelay: `${i * 0.12}s` }}>{w}&nbsp;</span>))}
              <span className="word gold" style={{ animationDelay: "0.36s" }}>aceleram&nbsp;</span>
              <span className="word" style={{ animationDelay: "0.48s" }}>seu&nbsp;</span>
              <span className="word" style={{ animationDelay: "0.60s" }}>negócio.</span>
            </h1>
            <p className="lead">Identidade visual, landing pages e experiências digitais cinematográficas — projetadas para vender no primeiro segundo.</p>
            <div className="hero-ctas">
              <AnimatedBtn label="Quero Acelerar" sent="Abrindo WhatsApp..." icon="rocket" />
              <a href="#cases" className="btn-ghost">Ver cases →</a>
            </div>
            <div className="social-proof">
              <div className="avatars">
                <span>JM</span><span>AR</span><span>LP</span><span>+</span>
              </div>
              <div className="sp-text">
                <span className="sp-stars">★★★★★</span><br />
                <b>+120 projetos</b> entregues · 4.9/5
              </div>
            </div>
          </div>
          <div className="notebook">
            <div className="nb-screen">
              <div className="nb-bar"><i style={{background:"rgba(255,89,89,.5)"}}/><i style={{background:"rgba(255,189,46,.5)"}}/><i style={{background:"rgba(39,201,63,.5)"}}/></div>
              <div className="nb-content">
                <div className="nb-block" style={{gridColumn:"1 / -1"}}>
                  <span className="nb-pill">+312% ROI</span>
                  <div className="nb-line g" style={{marginTop:14}} />
                  <div className="nb-line s" />
                  <div className="nb-line" style={{width:"80%"}} />
                </div>
                <div className="nb-block">
                  <div className="nb-line g" />
                  <div className="nb-line s" />
                  <div className="nb-line" />
                </div>
                <div className="nb-block">
                  <div className="nb-line g" />
                  <div className="nb-line" />
                  <div className="nb-line s" />
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="container">
          <div className="attributes">
            {[
              { t:"Premium", d:"Estética cinematográfica", svg:<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M12 2 15 9l7 .8-5.3 4.7L18.5 22 12 18l-6.5 4 1.8-7.5L2 9.8 9 9z"/></svg> },
              { t:"Veloz", d:"Entrega em 14 dias", svg:<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg> },
              { t:"Estratégico", d:"Cada pixel converte", svg:<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/></svg> },
              { t:"Mensurável", d:"Resultados reais", svg:<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M3 3v18h18"/><path d="m7 14 4-4 4 4 6-6"/></svg> },
            ].map((a,i)=>(
              <div className="attr" key={i}>{a.svg}<div><h4>{a.t}</h4><p>{a.d}</p></div></div>
            ))}
          </div>
        </div>
      </section>

      <section className="urgency">
        <img className="wm wm-cl" src={mark} alt="" aria-hidden="true" />
        <div className="container">
          <span className="urg-badge">● Vagas limitadas</span>
          <h2 className="urg-title">Apenas <span style={{color:"var(--gold)"}}>3 vagas</span> este mês</h2>
          <p className="urg-sub">Trabalhamos com poucos clientes por vez para garantir entregas excepcionais. A oferta atual encerra em:</p>
          <Countdown />
          <div className="slots">
            <div className="slots-bar"><div className="slots-fill" /></div>
            <div className="slots-label"><span>8 de 10 vagas preenchidas</span><span>80%</span></div>
          </div>
          <AnimatedBtn label="Garantir minha vaga" sent="Redirecionando..." icon="bolt" />
        </div>
      </section>

      <section className="sec-even" id="para-quem">
        <img className="wm wm-tr wm-spin" src={mark} alt="" aria-hidden="true" />
        <div className="container">
          <span className="sec-label reveal">Para quem é</span>
          <h2 className="sec-title reveal">Para quem quer <span className="gold">vender mais</span> com design.</h2>
          <p className="sec-desc reveal">Construímos para marcas que entendem que cada detalhe visual é uma decisão de negócio.</p>
          <div className="grid-4">
            {[
              { t:"Founders", d:"Que querem uma marca digna do produto que estão construindo." },
              { t:"E-commerces", d:"Que querem transformar visitantes em compradores recorrentes." },
              { t:"Infoprodutores", d:"Que precisam de páginas que escalam o lançamento." },
              { t:"Agências", d:"Que terceirizam design premium para clientes exigentes." },
            ].map((c,i)=>(
              <div className="card reveal" key={i} style={{transitionDelay:`${i*80}ms`}}>
                <div className="ico"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><circle cx="12" cy="8" r="4"/><path d="M4 22a8 8 0 0 1 16 0"/></svg></div>
                <h4>{c.t}</h4>
                <p>{c.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="sec-odd" id="cases">
        <img className="wm wm-bl" src={mark} alt="" aria-hidden="true" />
        <div className="container">
          <span className="sec-label reveal">Resultados</span>
          <h2 className="sec-title reveal">Números que <span className="gold">falam por si.</span></h2>
          <p className="sec-desc reveal">Cases reais de clientes que transformaram tráfego em receita.</p>
          <div className="grid-3">
            <CaseCard tag="E-commerce de moda" title="Loja Áurea" metric={312} label="% em conversão" desc="Redesign completo do site e checkout. Resultado em 60 dias." delay={0} />
            <CaseCard tag="SaaS B2B" title="Plataforma Helio" metric={184} label="% em leads qualificados" desc="Landing page de captura com narrativa cinematográfica." delay={100} />
            <CaseCard tag="Infoproduto" title="Curso Method" metric={427} label="% em ROAS" desc="Página de vendas e identidade visual para lançamento." delay={200} />
          </div>
        </div>
      </section>

      <section className="sec-even" id="processo">
        <img className="wm wm-big wm-spin" src={mark} alt="" aria-hidden="true" />
        <div className="container">
          <span className="sec-label reveal">Processo</span>
          <h2 className="sec-title reveal">Do briefing ao <span className="gold">lançamento</span> em 4 fases.</h2>
          <p className="sec-desc reveal">Um método claro, sem surpresas, com cronograma definido desde o dia um.</p>
          <div className="process">
            {[
              { n:"01", t:"Discovery", d:"Entendemos seu negócio, público e métricas atuais." },
              { n:"02", t:"Estratégia", d:"Arquitetura de informação e wireframes orientados a conversão." },
              { n:"03", t:"Design", d:"Layout cinematográfico, identidade e protótipo navegável." },
              { n:"04", t:"Entrega", d:"Desenvolvimento, testes, lançamento e otimização contínua." },
            ].map((s,i)=>(
              <div className="step reveal" key={i} style={{transitionDelay:`${i*100}ms`}}>
                <div className="step-num">{s.n}</div>
                <h4>{s.t}</h4>
                <p>{s.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="sec-odd" id="servicos">
        <img className="wm wm-cr" src={mark} alt="" aria-hidden="true" />
        <div className="container">
          <span className="sec-label reveal">Serviços</span>
          <h2 className="sec-title reveal">Escolha o <span className="gold">cenário</span> ideal.</h2>
          <p className="sec-desc reveal">Pacotes pensados para diferentes estágios da sua marca. Investimento sob consulta no WhatsApp.</p>
          <div className="services">
            {[
              { t:"Essencial", s:"Para começar com excelência", items:["Landing page premium","Design responsivo","Copy básico","Entrega em 14 dias","2 rodadas de revisão"], featured:false },
              { t:"Cinematográfico", s:"O mais escolhido", items:["Site completo (até 6 páginas)","Identidade visual","Copywriting estratégico","Animações Motion","Entrega em 21 dias","Revisões ilimitadas","Suporte 60 dias"], featured:true },
              { t:"Studio", s:"Marca de alto impacto", items:["Brand board completo","Site + e-commerce","Estratégia de conversão","Sessão fotográfica AI","Dashboard de métricas","Consultoria 90 dias"], featured:false },
            ].map((p,i)=>(
              <div className={`svc reveal${p.featured?" featured":""}`} key={i} style={{transitionDelay:`${i*100}ms`}}>
                <h3>{p.t}</h3>
                <p className="svc-sub">{p.s}</p>
                <ul>{p.items.map((it,j)=><li key={j}>{it}</li>)}</ul>
                <AnimatedBtn label="Falar agora" sent="Conectando..." icon="wa" />
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="sec-even">
        <img className="wm wm-cl wm-spin" src={mark} alt="" aria-hidden="true" />
        <div className="container">
          <span className="sec-label reveal">Depoimentos</span>
          <h2 className="sec-title reveal">O que dizem <span className="gold">de nós.</span></h2>
          <div className="test-stage" style={{marginTop:60}}>
            {[
              { q:"A Nura não entregou um site. Entregou uma nova versão da nossa marca. As vendas triplicaram no primeiro mês.", n:"Mariana Costa", r:"CEO, Loja Áurea", i:"MC" },
              { q:"Cada detalhe pensado. Cada pixel no lugar certo. Trabalho de outro planeta — recomendo de olhos fechados.", n:"Rafael Lima", r:"Founder, Helio", i:"RL" },
              { q:"Profissionalismo absurdo. Em 21 dias tínhamos uma página que parecia de Apple. ROAS bateu 4.27x.", n:"Camila Ferraz", r:"Head, Method", i:"CF" },
            ].map((t,i)=>(
              <div key={i} className={`test-card${i===tIdx?" active":""}`}>
                <div className="test-stars">★★★★★</div>
                <blockquote>"{t.q}"</blockquote>
                <div className="test-who"><span>{t.i}</span><div><b>{t.n}</b><small>{t.r}</small></div></div>
              </div>
            ))}
          </div>
          <div className="test-dots">{[0,1,2].map(i=><i key={i} className={i===tIdx?"on":""} onClick={()=>setTIdx(i)} />)}</div>
        </div>
      </section>

      <section className="sec-odd" id="faq">
        <img className="wm wm-tr" src={mark} alt="" aria-hidden="true" />
        <div className="container" style={{maxWidth:880}}>
          <span className="sec-label reveal">Perguntas frequentes</span>
          <h2 className="sec-title reveal">Dúvidas <span className="gold">comuns.</span></h2>
          <div style={{marginTop:50}}>
            <FAQItem q="Quanto tempo leva para entregar?" a="Entre 14 e 30 dias, dependendo do pacote escolhido. Sempre com cronograma definido no início do projeto." />
            <FAQItem q="Vocês oferecem revisões?" a="Sim. Pacotes Essencial incluem 2 rodadas. Cinematográfico e Studio incluem revisões ilimitadas dentro do escopo definido." />
            <FAQItem q="Como é o investimento?" a="Compartilhamos os valores no WhatsApp após entender seu projeto. Investimentos variam conforme escopo, prazo e complexidade." />
            <FAQItem q="Vocês desenvolvem ou só desenham?" a="Entregamos design + desenvolvimento + deploy. Você recebe tudo pronto para vender." />
            <FAQItem q="E depois da entrega?" a="O pacote Cinematográfico inclui 60 dias de suporte. O Studio inclui 90 dias de consultoria de otimização." />
          </div>
        </div>
      </section>

      <section className="cta-final">
        <img className="wm wm-big wm-spin" src={mark} alt="" aria-hidden="true" />
        <div className="container">
          <span className="urg-badge reveal">● Última chamada</span>
          <h2>Pronto para um site que <span className="gold">vende sozinho?</span></h2>
          <p>Conte sua ideia no WhatsApp. Em até 24h respondemos com um orçamento personalizado.</p>
          <AnimatedBtn label="Falar no WhatsApp" sent="Conectando..." icon="wa" />
        </div>
      </section>

      <footer>
        <div className="foot-grid">
          <div className="foot-logo">
            <img src={logo} alt="nura." />
            <p className="foot-tag">Design que converte. Estética cinematográfica e estratégia que vende — para marcas que recusam o medíocre.</p>
          </div>
          <div className="foot-col">
            <h5>Navegar</h5>
            <a href="#para-quem">Para quem</a>
            <a href="#cases">Cases</a>
            <a href="#processo">Processo</a>
            <a href="#servicos">Serviços</a>
          </div>
          <div className="foot-col">
            <h5>Empresa</h5>
            <a href="#faq">FAQ</a>
            <a href={WA} target="_blank" rel="noopener noreferrer">Contato</a>
            <a href={WA} target="_blank" rel="noopener noreferrer">Orçamento</a>
          </div>
          <div className="foot-col">
            <h5>Social</h5>
            <a href="https://www.instagram.com/nuradsg_/" target="_blank" rel="noopener noreferrer">Instagram</a>
            <a href="#" target="_blank">Behance</a>
            <a href="#" target="_blank">LinkedIn</a>
          </div>
        </div>
        <div className="foot-bottom">
          <span>© 2026 Nura. Design que converte.</span>
          <img src={mark} alt="" />
        </div>
      </footer>

      <a className="wa-float" href={WA} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp">
        <svg width="28" height="28" viewBox="0 0 24 24" fill="currentColor"><path d="M20.52 3.48A11.93 11.93 0 0 0 12.04 0C5.5 0 .2 5.3.2 11.84a11.78 11.78 0 0 0 1.6 5.93L0 24l6.4-1.67a11.84 11.84 0 0 0 5.64 1.43h.01c6.54 0 11.84-5.3 11.84-11.84 0-3.16-1.23-6.13-3.37-8.44zM12.05 21.5h-.01a9.83 9.83 0 0 1-5.01-1.37l-.36-.21-3.8 1 1.02-3.7-.24-.38a9.83 9.83 0 0 1-1.5-5.22c0-5.43 4.42-9.85 9.86-9.85a9.8 9.8 0 0 1 9.85 9.86c0 5.44-4.42 9.87-9.81 9.87z"/></svg>
      </a>
      <div className="wa-tip">Fale conosco agora!</div>

      <button className={`scroll-top${showTop ? " show" : ""}`} onClick={()=>window.scrollTo({top:0,behavior:"smooth"})} aria-label="Voltar ao topo">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4"><polyline points="18 15 12 9 6 15"/></svg>
      </button>
    </>
  );
}