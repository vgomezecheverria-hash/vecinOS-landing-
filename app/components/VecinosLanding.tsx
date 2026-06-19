"use client";

import React, { useEffect, useState } from "react";
import {
  Building2, Users, ShieldCheck, Bell, Wrench, Sparkles, ArrowRight,
  Check, Heart, ClipboardList, CreditCard, BarChart3, Megaphone,
  KeyRound, ScanLine, UserCheck, Vote, CalendarDays, Bot, Coins,
  BadgeCheck, MapPin, Star,
} from "lucide-react";

/* ------------------------------------------------------------------ */
/*  VecinOS — landing page                                            */
/*  Paleta y marca tomadas del brandboard. Tipografía: Satoshi.       */
/*  Pensado para portar a Next.js 14 (page.tsx) + Tailwind + shadcn.  */
/* ------------------------------------------------------------------ */

const css = `

:root{
  --navy-900:#0B1730;
  --navy-800:#102544;
  --navy-700:#1B3A66;
  --blue-600:#2E6FB7;
  --blue-500:#3E8AD6;
  --blue-400:#4A9FE8;
  --sky-300:#7FC4F5;
  --sky-100:#E8F2FD;
  --paper:#F5F8FC;
  --white:#FFFFFF;
  --ink:#0E1B33;
  --muted:#5B6B83;
  --line:#E4EBF4;
  --brand:linear-gradient(135deg,var(--navy-800) 0%,var(--blue-500) 100%);
  --brand-soft:linear-gradient(135deg,rgba(46,111,183,.10),rgba(74,159,232,.06));
}

*{box-sizing:border-box}
.vos{
  font-family:var(--font-satoshi),'Satoshi',system-ui,-apple-system,Segoe UI,Roboto,sans-serif;
  color:var(--ink);background:var(--white);
  -webkit-font-smoothing:antialiased;line-height:1.55;
}
.vos h1,.vos h2,.vos h3,.vos h4{line-height:1.08;letter-spacing:-.02em;margin:0}
.vos p{margin:0}
.vos a{color:inherit;text-decoration:none}
.wrap{max-width:1160px;margin:0 auto;padding:0 24px}
.section{padding:96px 0}
@media(max-width:760px){.section{padding:64px 0}}

/* eyebrow */
.eyebrow{
  display:inline-flex;align-items:center;gap:8px;
  font-size:12px;font-weight:700;letter-spacing:.16em;text-transform:uppercase;
  color:var(--blue-600);
}
.eyebrow .dot{width:5px;height:5px;border-radius:50%;background:var(--blue-400)}

/* buttons */
.btn{
  display:inline-flex;align-items:center;justify-content:center;gap:8px;
  font-family:inherit;font-weight:700;font-size:15px;cursor:pointer;
  border-radius:12px;padding:13px 22px;border:1px solid transparent;
  transition:transform .15s ease,box-shadow .2s ease,background .2s ease;
}
.btn-primary{background:var(--brand);color:#fff;box-shadow:0 8px 22px -8px rgba(16,37,68,.55)}
.btn-primary:hover{transform:translateY(-2px);box-shadow:0 14px 30px -10px rgba(16,37,68,.6)}
.btn-ghost{background:#fff;color:var(--navy-800);border-color:var(--line)}
.btn-ghost:hover{border-color:var(--blue-400);color:var(--blue-600);transform:translateY(-2px)}
.btn-lg{padding:16px 28px;font-size:16px;border-radius:14px}

/* nav */
.nav{position:sticky;top:0;z-index:50;background:rgba(255,255,255,.82);
  backdrop-filter:saturate(160%) blur(12px);border-bottom:1px solid var(--line)}
.nav-in{display:flex;align-items:center;justify-content:space-between;height:68px}
.nav-links{display:flex;gap:30px;align-items:center}
.nav-links a{font-size:14.5px;font-weight:500;color:var(--muted)}
.nav-links a:hover{color:var(--ink)}
@media(max-width:880px){.nav-links{display:none}}

/* wordmark */
.mark{display:flex;align-items:center;gap:10px;font-weight:900;font-size:21px;letter-spacing:-.03em}
.mark .nm{color:var(--navy-800)} .mark .os{color:var(--blue-400)}

/* HERO */
.hero{position:relative;overflow:hidden;background:
  radial-gradient(1100px 520px at 78% -8%,rgba(74,159,232,.16),transparent 60%),
  radial-gradient(900px 480px at 0% 6%,rgba(16,37,68,.06),transparent 55%),var(--white)}
.hero-grid{display:grid;grid-template-columns:1.05fr .95fr;gap:56px;align-items:center;
  padding:74px 0 90px}
@media(max-width:940px){.hero-grid{grid-template-columns:1fr;gap:40px;padding:48px 0 64px}}
.hero h1{font-size:60px;font-weight:900;margin:20px 0 18px}
@media(max-width:940px){.hero h1{font-size:42px}}
.hero .lead{font-size:19px;color:var(--muted);max-width:520px}
.hero-cta{display:flex;gap:14px;margin:30px 0 16px;flex-wrap:wrap}
.note{display:flex;align-items:center;gap:8px;color:var(--muted);font-size:14px;font-weight:500}
.note svg{color:#27AE60}

.activate{display:inline-flex;align-items:center;gap:10px;margin-top:26px;
  background:#fff;border:1px solid var(--line);border-radius:999px;padding:8px 8px 8px 14px;
  font-size:13.5px;font-weight:600;color:var(--navy-700);box-shadow:0 6px 18px -12px rgba(16,37,68,.4)}
.activate .pills{display:flex}
.activate .pill{width:24px;height:24px;border-radius:50%;border:2px solid #fff;margin-left:-8px;
  background:var(--brand);display:grid;place-items:center}
.activate .pill:first-child{margin-left:0}
.activate .pill.on{background:linear-gradient(135deg,#27AE60,#2ECC71)}
.activate b{color:var(--ink)}

/* AI demo card */
.demo{position:relative;background:#fff;border:1px solid var(--line);border-radius:22px;
  padding:20px;box-shadow:0 30px 70px -34px rgba(16,37,68,.45)}
.demo:before{content:"";position:absolute;inset:0;border-radius:22px;padding:1px;
  background:linear-gradient(135deg,rgba(74,159,232,.5),transparent 40%);
  -webkit-mask:linear-gradient(#000 0 0) content-box,linear-gradient(#000 0 0);
  -webkit-mask-composite:xor;mask-composite:exclude;pointer-events:none}
.demo-head{display:flex;align-items:center;justify-content:space-between;margin-bottom:14px}
.demo-app{display:flex;align-items:center;gap:8px;font-weight:700;font-size:13px;color:var(--navy-700)}
.demo-live{display:flex;align-items:center;gap:6px;font-size:11px;font-weight:700;color:#27AE60;
  letter-spacing:.04em;text-transform:uppercase}
.demo-live .blink{width:7px;height:7px;border-radius:50%;background:#2ECC71;animation:blink 1.4s infinite}
@keyframes blink{0%,100%{opacity:1}50%{opacity:.25}}

.bubble{background:var(--sky-100);border-radius:14px 14px 14px 4px;padding:13px 15px;
  font-size:14.5px;color:var(--navy-800);font-weight:500;max-width:88%}
.bubble .who{font-size:11px;font-weight:700;color:var(--blue-600);margin-bottom:4px;
  text-transform:uppercase;letter-spacing:.06em}

.ai-row{display:flex;align-items:flex-start;gap:10px;margin-top:14px;
  opacity:0;transform:translateY(8px);transition:all .5s ease}
.ai-row.show{opacity:1;transform:none}
.ai-ico{flex:none;width:30px;height:30px;border-radius:9px;background:var(--brand-soft);
  display:grid;place-items:center;color:var(--blue-600)}
.ai-ico.ok{background:rgba(39,174,96,.12);color:#27AE60}
.ai-k{font-size:11px;font-weight:700;color:var(--muted);text-transform:uppercase;letter-spacing:.06em}
.ai-v{font-size:15px;font-weight:700;color:var(--ink)}
.chips{display:flex;gap:7px;flex-wrap:wrap;margin-top:4px}
.chip{font-size:12px;font-weight:700;padding:4px 10px;border-radius:999px;
  background:var(--sky-100);color:var(--blue-600)}
.chip.warn{background:#FFF1E8;color:#E0701A}
.thinking{display:inline-flex;gap:4px;align-items:center;color:var(--muted);font-size:13px;font-weight:600;margin-top:14px}
.thinking i{width:6px;height:6px;border-radius:50%;background:var(--blue-400);display:inline-block;
  animation:bounce 1.1s infinite}
.thinking i:nth-child(2){animation-delay:.15s}.thinking i:nth-child(3){animation-delay:.3s}
@keyframes bounce{0%,80%,100%{transform:scale(.5);opacity:.4}40%{transform:scale(1);opacity:1}}

.prov{margin-top:14px;border:1px solid var(--line);border-radius:14px;padding:12px 14px;
  display:flex;align-items:center;gap:12px;background:#fff}
.prov-av{width:40px;height:40px;border-radius:11px;background:var(--brand);color:#fff;
  display:grid;place-items:center;font-weight:900;font-size:15px}
.prov-name{font-weight:800;font-size:14.5px}
.prov-meta{display:flex;align-items:center;gap:10px;font-size:12.5px;color:var(--muted);font-weight:600;margin-top:2px}
.prov-meta .star{color:#F2B705}
.assigned{margin-left:auto;font-size:11px;font-weight:800;color:#27AE60;text-transform:uppercase;letter-spacing:.05em}

/* trust strip */
.strip{border-top:1px solid var(--line);border-bottom:1px solid var(--line);background:var(--paper)}
.strip-in{display:flex;align-items:center;justify-content:center;gap:40px;flex-wrap:wrap;
  padding:22px 0;font-size:14px;font-weight:600;color:var(--muted)}
.strip-in span{display:inline-flex;align-items:center;gap:9px}
.strip-in svg{color:var(--blue-500)}

/* section head */
.shead{max-width:640px;margin-bottom:52px}
.shead.center{margin-left:auto;margin-right:auto;text-align:center}
.shead h2{font-size:40px;font-weight:900;margin:14px 0 14px}
@media(max-width:760px){.shead h2{font-size:31px}}
.shead p{font-size:18px;color:var(--muted)}

/* steps */
.steps{display:grid;grid-template-columns:repeat(3,1fr);gap:24px}
@media(max-width:880px){.steps{grid-template-columns:1fr}}
.step{position:relative;background:#fff;border:1px solid var(--line);border-radius:18px;padding:30px 26px}
.step .n{font-size:13px;font-weight:900;color:var(--blue-400);letter-spacing:.1em}
.step .si{width:48px;height:48px;border-radius:13px;background:var(--brand-soft);
  display:grid;place-items:center;color:var(--blue-600);margin:14px 0 18px}
.step h3{font-size:20px;font-weight:800;margin-bottom:9px}
.step p{font-size:15px;color:var(--muted)}
.step .arrow{position:absolute;right:-24px;top:46%;color:var(--line);z-index:2}
@media(max-width:880px){.step .arrow{display:none}}

/* roles */
.bg-soft{background:var(--paper)}
.roles{display:grid;grid-template-columns:repeat(3,1fr);gap:24px}
@media(max-width:880px){.roles{grid-template-columns:1fr}}
.role{background:#fff;border:1px solid var(--line);border-radius:20px;padding:30px 28px;
  transition:transform .2s ease,box-shadow .2s ease,border-color .2s ease}
.role:hover{transform:translateY(-4px);box-shadow:0 24px 50px -30px rgba(16,37,68,.4);border-color:var(--sky-300)}
.role-top{display:flex;align-items:center;gap:13px;margin-bottom:8px}
.role-ic{width:46px;height:46px;border-radius:13px;display:grid;place-items:center;color:#fff;flex:none}
.role h3{font-size:20px;font-weight:800}
.role .tag{font-size:12.5px;font-weight:700;color:var(--blue-600)}
.role ul{list-style:none;padding:0;margin:20px 0 0}
.role li{display:flex;gap:10px;align-items:flex-start;font-size:14.5px;color:var(--navy-800);
  font-weight:500;padding:7px 0;border-top:1px solid var(--line)}
.role li:first-child{border-top:0}
.role li svg{flex:none;margin-top:2px;color:var(--blue-500)}

/* AI section */
.ai-wrap{display:grid;grid-template-columns:repeat(3,1fr);gap:24px;margin-top:8px}
@media(max-width:880px){.ai-wrap{grid-template-columns:1fr}}
.ai-card{position:relative;border-radius:20px;padding:30px 28px;overflow:hidden;
  background:var(--navy-900);color:#fff}
.ai-card .glow{position:absolute;width:240px;height:240px;border-radius:50%;
  filter:blur(60px);opacity:.5;top:-80px;right:-60px;background:var(--blue-500)}
.ai-card .ai-ic{position:relative;width:46px;height:46px;border-radius:13px;
  background:rgba(255,255,255,.1);display:grid;place-items:center;margin-bottom:18px}
.ai-card h3{position:relative;font-size:19px;font-weight:800;margin-bottom:9px}
.ai-card p{position:relative;font-size:14.5px;color:#B8C6DC}
.ai-tag{display:inline-flex;align-items:center;gap:7px;margin-top:18px;position:relative;
  font-size:12.5px;font-weight:700;color:var(--sky-300);
  background:rgba(127,196,245,.12);padding:6px 12px;border-radius:999px}

/* pricing */
.price{display:grid;grid-template-columns:repeat(3,1fr);gap:24px;align-items:start}
@media(max-width:940px){.price{grid-template-columns:1fr}}
.plan{background:#fff;border:1px solid var(--line);border-radius:22px;padding:32px 28px;position:relative}
.plan.pop{border:1.5px solid var(--blue-400);box-shadow:0 30px 70px -40px rgba(46,111,183,.6)}
.plan .pl-tag{font-size:12.5px;font-weight:800;letter-spacing:.04em;text-transform:uppercase;color:var(--blue-600)}
.plan .badge{position:absolute;top:-13px;left:28px;background:var(--brand);color:#fff;
  font-size:11.5px;font-weight:800;letter-spacing:.05em;text-transform:uppercase;
  padding:6px 13px;border-radius:999px}
.plan h3{font-size:22px;font-weight:900;margin:8px 0 4px}
.plan .sub{font-size:14px;color:var(--muted);min-height:38px}
.plan .amt{display:flex;align-items:baseline;gap:6px;margin:18px 0 4px}
.plan .amt .num{font-size:40px;font-weight:900;letter-spacing:-.03em}
.plan .amt .per{font-size:14px;color:var(--muted);font-weight:600}
.plan .free{color:#27AE60}
.plan ul{list-style:none;padding:0;margin:22px 0 26px}
.plan li{display:flex;gap:10px;align-items:flex-start;font-size:14.5px;font-weight:500;padding:7px 0}
.plan li svg{flex:none;margin-top:3px;color:var(--blue-500)}
.plan .btn{width:100%}
.price-foot{text-align:center;color:var(--muted);font-size:14px;margin-top:26px}

/* final CTA */
.final{position:relative;overflow:hidden;border-radius:28px;background:var(--navy-900);color:#fff;
  padding:64px 40px;text-align:center}
.final .g1{position:absolute;width:380px;height:380px;border-radius:50%;filter:blur(80px);
  opacity:.45;background:var(--blue-500);top:-120px;left:-60px}
.final .g2{position:absolute;width:340px;height:340px;border-radius:50%;filter:blur(80px);
  opacity:.4;background:var(--navy-700);bottom:-140px;right:-40px}
.final h2{position:relative;font-size:42px;font-weight:900;margin-bottom:16px}
@media(max-width:760px){.final h2{font-size:30px}.final{padding:48px 24px}}
.final p{position:relative;font-size:18px;color:#C3D0E4;max-width:520px;margin:0 auto 30px}
.final .fcta{position:relative;display:flex;gap:14px;justify-content:center;flex-wrap:wrap}
.final .btn-ghost{background:rgba(255,255,255,.08);color:#fff;border-color:rgba(255,255,255,.22)}
.final .btn-ghost:hover{background:rgba(255,255,255,.14);color:#fff}

/* footer */
.foot{border-top:1px solid var(--line);padding:48px 0 40px}
.foot-in{display:flex;justify-content:space-between;gap:30px;flex-wrap:wrap;align-items:flex-start}
.foot p{font-size:14px;color:var(--muted);max-width:300px;margin-top:12px}
.foot-cols{display:flex;gap:60px;flex-wrap:wrap}
.foot-col h4{font-size:13px;font-weight:800;text-transform:uppercase;letter-spacing:.08em;color:var(--navy-800);margin-bottom:14px}
.foot-col a{display:block;font-size:14px;color:var(--muted);padding:5px 0}
.foot-col a:hover{color:var(--blue-600)}
.foot-bottom{display:flex;justify-content:space-between;flex-wrap:wrap;gap:12px;
  margin-top:40px;padding-top:24px;border-top:1px solid var(--line);font-size:13px;color:var(--muted)}

/* reveal */
.reveal{opacity:0;transform:translateY(22px);transition:opacity .7s ease,transform .7s ease}
.reveal.in{opacity:1;transform:none}
@media(prefers-reduced-motion:reduce){
  .reveal{opacity:1;transform:none;transition:none}
  .ai-row{opacity:1;transform:none}
  .demo-live .blink,.thinking i{animation:none}
  .demo-wrap{animation:none}
}

/* float animation for hero demo */
@keyframes float{0%,100%{transform:translateY(0)}50%{transform:translateY(-7px)}}
.demo-wrap{animation:float 5.5s ease-in-out infinite}

/* demo step progress dots */
.demo-progress{display:flex;gap:5px;margin:8px 0 14px}
.dp{width:5px;height:5px;border-radius:50%;background:var(--line);transition:all .45s ease;flex:none}
.dp.active{background:var(--blue-400);width:18px;border-radius:3px}
.dp.done{background:rgba(39,174,96,.65)}

/* person provider */
.prov-av.person{background:linear-gradient(135deg,#1B6B45,#27AE60);font-size:17px}
.prov-badge{display:inline-flex;align-items:center;gap:3px;font-size:10px;font-weight:700;
  color:#27AE60;background:rgba(39,174,96,.12);padding:2px 8px;border-radius:999px;margin-top:3px}

/* notification toast */
.demo-toast{margin-top:10px;border-radius:12px;padding:10px 13px;
  background:var(--navy-800);color:#fff;display:flex;align-items:center;gap:10px;
  font-size:12.5px;font-weight:600;
  opacity:0;transform:translateY(10px) scale(.96);
  transition:all .5s cubic-bezier(.34,1.56,.64,1)}
.demo-toast.show{opacity:1;transform:none}
.demo-toast .dt-ico{width:27px;height:27px;border-radius:8px;background:rgba(255,255,255,.14);
  display:grid;place-items:center;flex:none}
.demo-toast small{display:block;font-size:10px;font-weight:500;color:rgba(255,255,255,.55);margin-bottom:1px}

/* live pulse ring */
@keyframes livePulse{0%{box-shadow:0 0 0 0 rgba(46,204,113,.55)}70%{box-shadow:0 0 0 8px rgba(46,204,113,0)}100%{box-shadow:0 0 0 0 rgba(46,204,113,0)}}
.demo-live .blink{animation:blink 1.4s infinite,livePulse 2.2s infinite}

/* hero stats */
.hero-stats{display:flex;gap:22px;flex-wrap:wrap;margin-top:20px;padding-top:18px;border-top:1px solid var(--line)}
.hero-stat .sn{font-size:22px;font-weight:900;color:var(--navy-800);letter-spacing:-.02em;line-height:1}
.hero-stat .sl{font-size:12.5px;font-weight:600;color:var(--muted);margin-top:3px}
`;

/* ----------------------------- Logo ------------------------------- */
function Logo({ size = 34 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 120 120" aria-hidden="true">
      <defs>
        <linearGradient id="vNavy" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#1B3A66" />
          <stop offset="1" stopColor="#0B1730" />
        </linearGradient>
        <linearGradient id="vBlue" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#5FB6F2" />
          <stop offset="1" stopColor="#2E6FB7" />
        </linearGradient>
      </defs>
      {/* heart halves hugging the house */}
      <path d="M60 44 C53 31 37 29 29 39 C21 49 25 65 60 99 Z" fill="url(#vNavy)" />
      <path d="M60 44 C67 31 83 29 91 39 C99 49 95 65 60 99 Z" fill="url(#vBlue)" />
      {/* heads */}
      <circle cx="44" cy="29" r="8.5" fill="url(#vNavy)" />
      <circle cx="76" cy="26" r="8.5" fill="url(#vBlue)" />
      {/* house */}
      <path d="M60 52 L80 67 L80 86 L40 86 L40 67 Z" fill="#F5F8FC" />
      <path d="M37 68 L60 50 L83 68" fill="none" stroke="#102544" strokeWidth="5" strokeLinejoin="round" strokeLinecap="round" />
      <rect x="54" y="71" width="12" height="13" rx="1.5" fill="#102544" />
      <line x1="60" y1="71" x2="60" y2="84" stroke="#F5F8FC" strokeWidth="1.6" />
      <line x1="54" y1="77.5" x2="66" y2="77.5" stroke="#F5F8FC" strokeWidth="1.6" />
    </svg>
  );
}
const Wordmark = ({ size = 21 }) => (
  <div className="mark" style={{ fontSize: size }}>
    <Logo size={size * 1.6} />
    <span><span className="nm">Vecin</span><span className="os">OS</span></span>
  </div>
);

/* --------------------------- Hero demo ---------------------------- */
function AIDemo() {
  const [step, setStep] = useState(0);
  const reduce = typeof window !== "undefined" &&
    window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
  useEffect(() => {
    if (reduce) { setStep(4); return; }
    let i = 0;
    const t = setInterval(() => { i = (i + 1) % 7; setStep(Math.min(i, 4)); }, 1500);
    return () => clearInterval(t);
  }, [reduce]);

  return (
    <div className="demo">
      <div className="demo-head">
        <div className="demo-app"><Logo size={18} /> Incidencia · Bloque B</div>
        <div className="demo-live"><span className="blink" /> En vivo</div>
      </div>

      <div className="demo-progress">
        {[0, 1, 2, 3].map((s) => (
          <span key={s} className={"dp" + (step > s + 1 ? " done" : step === s + 1 ? " active" : "")} />
        ))}
      </div>

      <div className="bubble">
        <div className="who">Vecino · Apto 803</div>
        Se dañó la bomba de agua del bloque B, no sube agua a los pisos altos. 💧
      </div>

      {step === 0 && (
        <div className="thinking"><i /><i /><i /> La IA está analizando el reporte…</div>
      )}

      <div className={"ai-row" + (step >= 1 ? " show" : "")}>
        <div className="ai-ico"><Sparkles size={16} /></div>
        <div>
          <div className="ai-k">Clasificación</div>
          <div className="chips">
            <span className="chip">Plomería</span>
            <span className="chip warn">Prioridad alta</span>
          </div>
        </div>
      </div>

      <div className={"ai-row" + (step >= 2 ? " show" : "")}>
        <div className="ai-ico"><Coins size={16} /></div>
        <div>
          <div className="ai-k">Costo estimado · validado</div>
          <div className="ai-v">$380.000 – $450.000 COP</div>
        </div>
      </div>

      <div className={"ai-row" + (step >= 3 ? " show" : "")}>
        <div className="ai-ico ok"><BadgeCheck size={16} /></div>
        <div style={{ width: "100%" }}>
          <div className="ai-k">Técnico asignado</div>
          <div className="prov">
            <div className="prov-av person">👷</div>
            <div>
              <div className="prov-name">Carlos M.</div>
              <div className="prov-badge"><BadgeCheck size={10} /> Verificado · ★ 4.9</div>
              <div className="prov-meta">
                <span>Plomero · 9 años exp.</span>
                <span><MapPin size={12} /> 22 min</span>
              </div>
            </div>
            <span className="assigned">✓ En camino</span>
          </div>
        </div>
      </div>

      <div className={"demo-toast" + (step >= 4 ? " show" : "")}>
        <div className="dt-ico"><Bell size={13} /></div>
        <div>
          <small>Notificación · Carlos M.</small>
          Estoy en camino, llego en 22 min 🔧
        </div>
      </div>
    </div>
  );
}

/* --------------------------- Reveal hook -------------------------- */
function useReveal() {
  useEffect(() => {
    const els = document.querySelectorAll(".reveal");
    const io = new IntersectionObserver((es) => {
      es.forEach((e) => e.isIntersecting && e.target.classList.add("in"));
    }, { threshold: 0.14 });
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
}

/* ------------------------------ Page ------------------------------ */
export default function VecinosLanding() {
  useReveal();

  const roles = [
    {
      ic: "linear-gradient(135deg,#1B3A66,#0B1730)", icon: <Users size={22} />,
      name: "Vecino", tag: "Gratis, para siempre",
      items: [
        { t: "Reporta incidencias con foto y ubicación", Icon: ClipboardList },
        { t: "Sigue el estado de cada reporte en tiempo real", Icon: Bell },
        { t: "Recibe comunicados y notificaciones del edificio", Icon: Megaphone },
        { t: "Vota en decisiones de la comunidad", Icon: Vote },
        { t: "Reserva zonas comunes desde el celular", Icon: CalendarDays },
      ],
    },
    {
      ic: "linear-gradient(135deg,#2E6FB7,#3E8AD6)", icon: <Building2 size={22} />,
      name: "Administrador", tag: "Todo el edificio en un panel",
      items: [
        { t: "Panel web con incidencias, cartera y unidades", Icon: BarChart3 },
        { t: "Asignación automática de proveedores con IA", Icon: Bot },
        { t: "Gestión de cobros y estado de cuenta", Icon: CreditCard },
        { t: "Directorio de proveedores y su historial", Icon: Wrench },
        { t: "Comunicados masivos y métricas del edificio", Icon: Megaphone },
      ],
    },
    {
      ic: "linear-gradient(135deg,#4A9FE8,#5FB6F2)", icon: <ShieldCheck size={22} />,
      name: "Vigilante", tag: "Control desde portería",
      items: [
        { t: "Control de acceso de visitantes y domicilios", Icon: KeyRound },
        { t: "Autorización en tiempo real por el vecino", Icon: UserCheck },
        { t: "Registro y escaneo de ingresos", Icon: ScanLine },
        { t: "Bitácora del turno siempre a la mano", Icon: ClipboardList },
        { t: "Alertas rápidas a la comunidad", Icon: Bell },
      ],
    },
  ];

  const ai = [
    { icon: <Sparkles size={22} />, h: "Clasificación automática",
      p: "La IA lee el reporte del vecino y lo categoriza —plomería, eléctrico, seguridad, aseo— con su nivel de prioridad. Sin formularios eternos.",
      tag: "Entiende lenguaje natural" },
    { icon: <Wrench size={22} />, h: "Asignación de proveedores",
      p: "Encuentra y asigna al proveedor adecuado según la categoría, la zona, su historial y disponibilidad. El admin solo confirma.",
      tag: "Match inteligente" },
    { icon: <BadgeCheck size={22} />, h: "Validación de precios",
      p: "Estima el costo justo de cada arreglo y detecta sobrecostos antes de que se aprueben. Transparencia para toda la comunidad.",
      tag: "Adiós a los sobrecostos" },
  ];

  return (
    <div className="vos">
      <style>{css}</style>

      {/* NAV */}
      <header className="nav">
        <div className="wrap nav-in">
          <Wordmark />
          <nav className="nav-links">
            <a href="#como">Cómo funciona</a>
            <a href="#roles">Funciones</a>
            <a href="#ia">IA</a>
            <a href="#precios">Precios</a>
            <a className="btn btn-primary" href="#precios" style={{ padding: "10px 18px", fontSize: 14 }}>
              Registra tu edificio
            </a>
          </nav>
        </div>
      </header>

      {/* HERO */}
      <section className="hero">
        <div className="wrap hero-grid">
          <div>
            <span className="eyebrow">Comunidad <span className="dot" /> Conexión <span className="dot" /> Cuidado</span>
            <h1>El sistema operativo de tu&nbsp;edificio.</h1>
            <p className="lead">
              Los vecinos reportan, la IA clasifica y cotiza, y el administrador resuelve todo
              desde un solo panel. Se acabaron los grupos de WhatsApp infinitos.
            </p>
            <div className="hero-cta">
              <a className="btn btn-primary btn-lg" href="#precios">Registra tu edificio <ArrowRight size={18} /></a>
              <a className="btn btn-ghost btn-lg" href="#roles">Soy administrador</a>
            </div>
            <div className="note"><Check size={17} /> Gratis para vecinos · El administrador paga la suscripción</div>

            <div className="activate">
              <div className="pills">
                <span className="pill on"><Check size={12} color="#fff" /></span>
                <span className="pill on"><Check size={12} color="#fff" /></span>
                <span className="pill on"><Check size={12} color="#fff" /></span>
                <span className="pill on"><Check size={12} color="#fff" /></span>
                <span className="pill on"><Check size={12} color="#fff" /></span>
              </div>
              <span><b>5 vecinos</b> registrados activan tu edificio</span>
            </div>

            <div className="hero-stats">
              <div className="hero-stat">
                <div className="sn">127+</div>
                <div className="sl">edificios activos</div>
              </div>
              <div className="hero-stat">
                <div className="sn">4.300+</div>
                <div className="sl">vecinos registrados</div>
              </div>
              <div className="hero-stat">
                <div className="sn">98%</div>
                <div className="sl">incidencias resueltas</div>
              </div>
            </div>
          </div>
          <div className="reveal in"><div className="demo-wrap"><AIDemo /></div></div>
        </div>
      </section>

      {/* TRUST STRIP */}
      <div className="strip">
        <div className="wrap strip-in">
          <span><Heart size={17} /> Hecho para comunidades de LATAM</span>
          <span><ShieldCheck size={17} /> Datos del edificio protegidos</span>
          <span><Building2 size={17} /> Edificios, condominios y conjuntos</span>
          <span><Sparkles size={17} /> IA que resuelve, no que estorba</span>
        </div>
      </div>

      {/* CÓMO FUNCIONA */}
      <section className="section" id="como">
        <div className="wrap">
          <div className="shead center reveal">
            <span className="eyebrow">Cómo funciona</span>
            <h2>De un reporte al arreglo, en tres pasos</h2>
            <p>El vecino empieza gratis. El edificio se activa solo. El administrador toma el control.</p>
          </div>
          <div className="steps">
            {[
              { n: "PASO 01", ic: <Users size={22} />, h: "El vecino se registra",
                p: "Crea su cuenta gratis, reporta incidencias, recibe avisos y se conecta con su comunidad." },
              { n: "PASO 02", ic: <Building2 size={22} />, h: "El edificio se activa",
                p: "Cuando 5 vecinos se registran, el administrador recibe una alerta para tomar el control del edificio." },
              { n: "PASO 03", ic: <BarChart3 size={22} />, h: "El administrador gestiona",
                p: "Incidencias, proveedores, cobros y comunicados —todo desde un panel web con IA integrada." },
            ].map((s, i) => (
              <div className="step reveal" key={i} style={{ transitionDelay: `${i * 0.08}s` }}>
                <div className="n">{s.n}</div>
                <div className="si">{s.ic}</div>
                <h3>{s.h}</h3>
                <p>{s.p}</p>
                {i < 2 && <ArrowRight className="arrow" size={26} />}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ROLES */}
      <section className="section bg-soft" id="roles">
        <div className="wrap">
          <div className="shead center reveal">
            <span className="eyebrow">Funciones por rol</span>
            <h2>Una herramienta para cada persona del edificio</h2>
            <p>Cada quien ve lo que necesita. Nada de menús imposibles.</p>
          </div>
          <div className="roles">
            {roles.map((r, i) => (
              <div className="role reveal" key={i} style={{ transitionDelay: `${i * 0.08}s` }}>
                <div className="role-top">
                  <div className="role-ic" style={{ background: r.ic }}>{r.icon}</div>
                  <div>
                    <h3>{r.name}</h3>
                    <span className="tag">{r.tag}</span>
                  </div>
                </div>
                <ul>
                  {r.items.map(({ t, Icon }, k) => (
                    <li key={k}><Icon size={17} /><span>{t}</span></li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* IA */}
      <section className="section" id="ia">
        <div className="wrap">
          <div className="shead center reveal">
            <span className="eyebrow">IA integrada</span>
            <h2>La inteligencia que mueve tu edificio</h2>
            <p>El vecino solo describe el problema. La IA hace el trabajo pesado por detrás.</p>
          </div>
          <div className="ai-wrap">
            {ai.map((c, i) => (
              <div className="ai-card reveal" key={i} style={{ transitionDelay: `${i * 0.08}s` }}>
                <div className="glow" />
                <div className="ai-ic">{c.icon}</div>
                <h3>{c.h}</h3>
                <p>{c.p}</p>
                <span className="ai-tag"><Sparkles size={13} /> {c.tag}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PRECIOS */}
      <section className="section bg-soft" id="precios">
        <div className="wrap">
          <div className="shead center reveal">
            <span className="eyebrow">Precios</span>
            <h2>Gratis para vecinos. Justo para administradores.</h2>
            <p>Sin permanencia. Empieza hoy y crece cuando tu comunidad crezca.</p>
          </div>
          <div className="price">
            {/* vecino */}
            <div className="plan reveal">
              <span className="pl-tag">Vecino</span>
              <h3>Gratis</h3>
              <p className="sub">Para todos los residentes del edificio.</p>
              <div className="amt"><span className="num free">$0</span><span className="per">/ siempre</span></div>
              <ul>
                {["Reportes de incidencias ilimitados", "Notificaciones y comunicados", "Seguimiento en tiempo real", "Votaciones y reservas", "Acceso para toda la familia"].map((t) => (
                  <li key={t}><Check size={17} /><span>{t}</span></li>
                ))}
              </ul>
              <a className="btn btn-ghost" href="#">Crear cuenta gratis</a>
            </div>

            {/* edificio (popular) */}
            <div className="plan pop reveal" style={{ transitionDelay: ".08s" }}>
              <span className="badge">Más elegido</span>
              <span className="pl-tag">Administrador · Edificio</span>
              <h3>$99.000 <span style={{ fontSize: 15, color: "var(--muted)", fontWeight: 600 }}>COP</span></h3>
              <p className="sub">Para edificios de hasta 60 unidades.</p>
              <div className="amt"><span className="num">$99.000</span><span className="per">COP / mes</span></div>
              <ul>
                {["Todo lo del plan Vecino, para todos", "Panel web de administración", "Clasificación de incidencias con IA", "Asignación automática de proveedores", "Validación de precios y sobrecostos", "Gestión de cobros y cartera", "Módulo de portería para vigilantes"].map((t) => (
                  <li key={t}><Check size={17} /><span>{t}</span></li>
                ))}
              </ul>
              <a className="btn btn-primary" href="#">Activar mi edificio</a>
            </div>

            {/* conjunto */}
            <div className="plan reveal" style={{ transitionDelay: ".16s" }}>
              <span className="pl-tag">Administrador · Conjunto</span>
              <h3>$249.000 <span style={{ fontSize: 15, color: "var(--muted)", fontWeight: 600 }}>COP</span></h3>
              <p className="sub">Para conjuntos y condominios multitorre.</p>
              <div className="amt"><span className="num">$249.000</span><span className="per">COP / mes</span></div>
              <ul>
                {["Todo lo del plan Edificio", "Unidades y torres ilimitadas", "IA avanzada de costos y proveedores", "Reportes y métricas por torre", "Múltiples administradores y roles", "Soporte prioritario con WhatsApp"].map((t) => (
                  <li key={t}><Check size={17} /><span>{t}</span></li>
                ))}
              </ul>
              <a className="btn btn-ghost" href="#">Hablar con ventas</a>
            </div>
          </div>
          <p className="price-foot">
            Los vecinos siempre entran gratis. La suscripción la paga el administrador o el consejo del edificio · Precios en pesos colombianos (COP), sin IVA.
          </p>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="section">
        <div className="wrap">
          <div className="final reveal">
            <div className="g1" /><div className="g2" />
            <h2>Tu edificio, en orden.</h2>
            <p>Regístrate gratis como vecino o activa tu edificio hoy. La comunidad que siempre quisiste empieza con un solo reporte.</p>
            <div className="fcta">
              <a className="btn btn-primary btn-lg" href="#precios">Registra tu edificio <ArrowRight size={18} /></a>
              <a className="btn btn-ghost btn-lg" href="#roles">Soy administrador</a>
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="foot">
        <div className="wrap">
          <div className="foot-in">
            <div>
              <Wordmark />
              <p>El sistema operativo para comunidades residenciales. Comunidad, conexión y cuidado en una sola app.</p>
            </div>
            <div className="foot-cols">
              <div className="foot-col">
                <h4>Producto</h4>
                <a href="#como">Cómo funciona</a>
                <a href="#roles">Funciones</a>
                <a href="#ia">IA integrada</a>
                <a href="#precios">Precios</a>
              </div>
              <div className="foot-col">
                <h4>Para</h4>
                <a href="#roles">Vecinos</a>
                <a href="#roles">Administradores</a>
                <a href="#roles">Vigilantes</a>
              </div>
              <div className="foot-col">
                <h4>Empresa</h4>
                <a href="#">Sobre VecinOS</a>
                <a href="#">Contacto</a>
                <a href="#">Términos</a>
                <a href="#">Privacidad</a>
              </div>
            </div>
          </div>
          <div className="foot-bottom">
            <span>© 2026 VecinOS · Hecho en LATAM 🌎</span>
            <span>Comunidad · Conexión · Cuidado</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
