"use client";

import React, { useEffect, useState } from "react";
import {
  Building2, Users, ShieldCheck, Bell, Wrench, Sparkles, ArrowRight,
  Check, Heart, ClipboardList, CreditCard, BarChart3, Megaphone,
  KeyRound, ScanLine, UserCheck, Vote, CalendarDays, Bot, Coins,
  BadgeCheck, MapPin, Star, X, Zap, Shield, Lock,
} from "lucide-react";

/* ─────────────────────────────────────────────────────────────────────
   VecinOS — Premium Landing  ·  Design System v2
   Inspirado en Stripe · Linear · Vercel · Framer · Apple
   Paleta: #072B59 · #072040 · #63B0F2 · #E1F2DC · #F2F2F2
───────────────────────────────────────────────────────────────────── */

const css = `
:root{
  --navy:#072B59;
  --navy-deep:#072040;
  --accent:#63B0F2;
  --accent-20:rgba(99,176,242,.20);
  --accent-10:rgba(99,176,242,.10);
  --accent-06:rgba(99,176,242,.06);
  --green-soft:#E1F2DC;
  --green-dark:#4CAF7D;
  --gray-bg:#F2F2F2;
  --white:#FFFFFF;
  --ink:#0A1628;
  --muted:#64748B;
  --muted-lt:#94A3B8;
  --line:#E2E8F0;
  --line-d:rgba(255,255,255,.08);
  --glass:rgba(255,255,255,.05);
  --glass-b:rgba(255,255,255,.10);
}

*,*::before,*::after{box-sizing:border-box}
html{scroll-behavior:smooth}
.vos{
  font-family:var(--font-satoshi),'Satoshi',system-ui,-apple-system,sans-serif;
  color:var(--ink);background:var(--white);
  -webkit-font-smoothing:antialiased;line-height:1.6;
}
.vos h1,.vos h2,.vos h3,.vos h4{line-height:1.08;letter-spacing:-.025em;margin:0}
.vos p{margin:0}
.vos a{color:inherit;text-decoration:none}
.wrap{max-width:1180px;margin:0 auto;padding:0 28px}
.section{padding:100px 0}
@media(max-width:768px){.section{padding:72px 0}.wrap{padding:0 20px}}

/* ── GRADIENT TEXT ── */
.grad{
  background:linear-gradient(135deg,#fff 20%,var(--accent) 100%);
  -webkit-background-clip:text;-webkit-text-fill-color:transparent;background-clip:text;
}
.grad-ink{
  background:linear-gradient(135deg,var(--navy-deep) 0%,var(--accent) 100%);
  -webkit-background-clip:text;-webkit-text-fill-color:transparent;background-clip:text;
}

/* ── NAV ── */
.nav{
  position:fixed;top:0;left:0;right:0;z-index:100;
  transition:background .35s ease,border-color .35s ease,backdrop-filter .35s ease;
}
.nav.scrolled{
  background:rgba(7,32,64,.88);
  backdrop-filter:blur(24px) saturate(180%);
  -webkit-backdrop-filter:blur(24px) saturate(180%);
  border-bottom:1px solid var(--line-d);
}
.nav-in{display:flex;align-items:center;justify-content:space-between;height:72px}
.nav-links{display:flex;gap:32px;align-items:center}
.nav-links a{font-size:14px;font-weight:500;color:rgba(255,255,255,.65);transition:color .2s}
.nav-links a:hover{color:#fff}
@media(max-width:900px){.nav-links{display:none}}
.mark{display:flex;align-items:center;gap:10px;font-weight:900;font-size:20px;letter-spacing:-.03em;color:#fff}

/* ── BUTTONS ── */
.btn{
  display:inline-flex;align-items:center;justify-content:center;gap:8px;
  font-family:inherit;font-weight:700;font-size:15px;cursor:pointer;
  border-radius:12px;padding:13px 24px;border:1px solid transparent;
  transition:all .22s cubic-bezier(.34,1.56,.64,1);white-space:nowrap;
}
.btn-accent{
  background:var(--accent);color:var(--navy-deep);
  box-shadow:0 0 0 0 rgba(99,176,242,0);
}
.btn-accent:hover{
  transform:translateY(-2px) scale(1.02);
  box-shadow:0 10px 32px -8px rgba(99,176,242,.55);
}
.btn-glass{
  background:rgba(255,255,255,.08);color:#fff;
  border-color:rgba(255,255,255,.18);backdrop-filter:blur(8px);
}
.btn-glass:hover{
  background:rgba(255,255,255,.15);border-color:rgba(255,255,255,.32);
  transform:translateY(-2px);
}
.btn-outline{
  background:#fff;color:var(--navy);border-color:var(--line);
}
.btn-outline:hover{
  border-color:var(--accent);
  box-shadow:0 4px 18px -8px rgba(99,176,242,.4);
  transform:translateY(-2px);
}
.btn-lg{padding:16px 30px;font-size:16px;border-radius:14px}

/* ── EYEBROW PILL ── */
.pill-label{
  display:inline-flex;align-items:center;gap:7px;
  font-size:11.5px;font-weight:800;letter-spacing:.16em;text-transform:uppercase;
  color:var(--accent);padding:6px 14px;
  background:var(--accent-10);border:1px solid var(--accent-20);border-radius:999px;
}
.pill-label-dark{
  color:var(--navy);background:rgba(7,43,89,.08);border-color:rgba(7,43,89,.15);
}

/* ── HERO ── */
.hero{
  position:relative;overflow:hidden;
  background:linear-gradient(155deg,var(--navy-deep) 0%,var(--navy) 55%,#0a3a70 100%);
  min-height:100vh;display:flex;flex-direction:column;padding-top:72px;
}
.hero-grid-bg{
  position:absolute;inset:0;z-index:0;
  background-image:
    linear-gradient(rgba(99,176,242,.06) 1px,transparent 1px),
    linear-gradient(90deg,rgba(99,176,242,.06) 1px,transparent 1px);
  background-size:40px 40px;
}
.hero-orb-1{
  position:absolute;width:800px;height:800px;border-radius:50%;
  background:radial-gradient(circle,rgba(99,176,242,.16) 0%,transparent 70%);
  top:-280px;right:-180px;z-index:0;pointer-events:none;
}
.hero-orb-2{
  position:absolute;width:600px;height:600px;border-radius:50%;
  background:radial-gradient(circle,rgba(7,32,64,.5) 0%,transparent 70%);
  bottom:-160px;left:-140px;z-index:0;pointer-events:none;
}
.hero-inner{
  position:relative;z-index:1;
  display:grid;grid-template-columns:1.1fr .9fr;
  gap:64px;align-items:center;padding:88px 0 108px;
}
@media(max-width:960px){
  .hero-inner{grid-template-columns:1fr;gap:52px;padding:60px 0 80px}
}
.hero-badge{
  display:inline-flex;align-items:center;gap:8px;
  background:rgba(99,176,242,.12);border:1px solid rgba(99,176,242,.22);
  border-radius:999px;padding:7px 16px 7px 7px;
  font-size:13px;font-weight:600;color:var(--accent);margin-bottom:26px;
}
.hero-badge-dot{
  width:22px;height:22px;border-radius:50%;
  background:rgba(99,176,242,.2);display:grid;place-items:center;
}
.hero h1{font-size:70px;font-weight:900;color:#fff;margin:0 0 22px}
@media(max-width:960px){.hero h1{font-size:46px}}
@media(max-width:480px){.hero h1{font-size:36px}}
.hero-lead{font-size:18px;color:rgba(255,255,255,.6);max-width:500px;line-height:1.75;margin-bottom:36px}
.hero-cta{display:flex;gap:14px;flex-wrap:wrap;margin-bottom:40px}
.hero-trust{display:flex;align-items:center;gap:12px;font-size:13.5px;font-weight:500;color:rgba(255,255,255,.45)}
.trust-avs{display:flex}
.trust-av{
  width:28px;height:28px;border-radius:50%;border:2px solid var(--navy);
  margin-left:-8px;background:linear-gradient(135deg,var(--accent),#1a5fa8);
  display:grid;place-items:center;font-size:9px;font-weight:800;color:#fff;
}
.trust-av:first-child{margin-left:0}
.hero-trust strong{color:rgba(255,255,255,.75)}

/* hero stats bar */
.hero-stats{
  display:grid;grid-template-columns:repeat(3,1fr);
  gap:1px;margin-top:44px;
  background:var(--line-d);border:1px solid var(--line-d);border-radius:16px;overflow:hidden;
}
.hs{padding:20px 24px;background:rgba(255,255,255,.03)}
.hs .n{font-size:26px;font-weight:900;color:#fff;letter-spacing:-.03em;line-height:1}
.hs .n span{color:var(--accent)}
.hs .l{font-size:12px;font-weight:600;color:rgba(255,255,255,.4);margin-top:3px}
@media(max-width:480px){
  .hero-stats{grid-template-columns:1fr 1fr}
  .hs:last-child{grid-column:1/-1}
}

/* ── DEMO CARD (glassmorphism dark) ── */
.demo{
  position:relative;
  background:rgba(6,18,48,.72);
  border:1px solid rgba(99,176,242,.22);
  border-radius:24px;padding:22px;
  backdrop-filter:blur(28px);-webkit-backdrop-filter:blur(28px);
  box-shadow:0 48px 96px -32px rgba(0,0,0,.65),0 0 0 1px rgba(99,176,242,.1);
}
.demo::before{
  content:"";position:absolute;inset:0;border-radius:24px;
  background:linear-gradient(135deg,rgba(99,176,242,.12) 0%,transparent 55%);
  pointer-events:none;
}

/* floating badges on demo */
.demo-float-badge{
  position:absolute;
  background:rgba(7,20,48,.85);
  border:1px solid rgba(99,176,242,.25);
  backdrop-filter:blur(12px);border-radius:12px;
  padding:8px 12px;font-size:12px;font-weight:700;color:#fff;
  display:flex;align-items:center;gap:7px;white-space:nowrap;
}
.demo-float-badge .fb-dot{width:7px;height:7px;border-radius:50%}
.fb-1{top:-18px;left:-20px;animation:fbFloat1 4s ease-in-out infinite}
.fb-2{bottom:-16px;right:-14px;animation:fbFloat2 5s ease-in-out infinite}
@keyframes fbFloat1{0%,100%{transform:translateY(0) rotate(-2deg)}50%{transform:translateY(-6px) rotate(1deg)}}
@keyframes fbFloat2{0%,100%{transform:translateY(0) rotate(1deg)}50%{transform:translateY(-5px) rotate(-1deg)}}

.demo-wrap{animation:float 6s ease-in-out infinite}
@keyframes float{0%,100%{transform:translateY(0)}50%{transform:translateY(-10px)}}

.demo-head{display:flex;align-items:center;justify-content:space-between;margin-bottom:8px}
.demo-app{display:flex;align-items:center;gap:8px;font-weight:700;font-size:13px;color:rgba(255,255,255,.9)}
.demo-live{
  display:flex;align-items:center;gap:6px;
  font-size:10.5px;font-weight:800;color:var(--green-dark);
  letter-spacing:.06em;text-transform:uppercase;
  background:rgba(76,175,125,.12);border:1px solid rgba(76,175,125,.25);
  padding:4px 10px;border-radius:999px;
}
.demo-live .blink{
  width:6px;height:6px;border-radius:50%;background:var(--green-dark);
  animation:blink 1.4s infinite,livePulse 2.2s infinite;
}
@keyframes blink{0%,100%{opacity:1}50%{opacity:.2}}
@keyframes livePulse{0%{box-shadow:0 0 0 0 rgba(76,175,125,.6)}70%{box-shadow:0 0 0 7px rgba(76,175,125,0)}100%{box-shadow:0 0 0 0 rgba(76,175,125,0)}}

.demo-progress{display:flex;gap:5px;margin:8px 0 14px}
.dp{width:5px;height:5px;border-radius:50%;background:rgba(255,255,255,.15);transition:all .45s ease;flex:none}
.dp.active{background:var(--accent);width:18px;border-radius:3px}
.dp.done{background:rgba(76,175,125,.7)}

.bubble{
  background:rgba(99,176,242,.1);border:1px solid rgba(99,176,242,.18);
  border-radius:14px 14px 14px 4px;padding:12px 14px;
  font-size:14px;color:rgba(255,255,255,.82);font-weight:500;max-width:91%;
}
.bubble .who{font-size:10.5px;font-weight:800;color:var(--accent);margin-bottom:4px;text-transform:uppercase;letter-spacing:.08em}

.ai-row{display:flex;align-items:flex-start;gap:10px;margin-top:11px;opacity:0;transform:translateY(8px);transition:all .5s ease}
.ai-row.show{opacity:1;transform:none}
.ai-ico{flex:none;width:30px;height:30px;border-radius:9px;background:rgba(99,176,242,.14);display:grid;place-items:center;color:var(--accent)}
.ai-ico.ok{background:rgba(76,175,125,.14);color:var(--green-dark)}
.ai-k{font-size:10px;font-weight:800;color:rgba(255,255,255,.38);text-transform:uppercase;letter-spacing:.06em}
.ai-v{font-size:15px;font-weight:700;color:#fff;margin-top:2px}
.chips{display:flex;gap:6px;flex-wrap:wrap;margin-top:4px}
.chip{font-size:11.5px;font-weight:700;padding:3px 10px;border-radius:999px;background:rgba(99,176,242,.14);color:var(--accent);border:1px solid rgba(99,176,242,.2)}
.chip.warn{background:rgba(244,135,75,.14);color:#F4874B;border-color:rgba(244,135,75,.2)}
.thinking{display:inline-flex;gap:4px;align-items:center;color:rgba(255,255,255,.38);font-size:13px;font-weight:600;margin-top:10px}
.thinking i{width:5px;height:5px;border-radius:50%;background:var(--accent);display:inline-block;animation:tdot 1.1s infinite}
.thinking i:nth-child(2){animation-delay:.15s}.thinking i:nth-child(3){animation-delay:.3s}
@keyframes tdot{0%,80%,100%{transform:scale(.5);opacity:.3}40%{transform:scale(1);opacity:1}}

.prov{margin-top:10px;border:1px solid rgba(255,255,255,.1);border-radius:14px;padding:11px 13px;display:flex;align-items:center;gap:11px;background:rgba(255,255,255,.03)}
.prov-av{width:38px;height:38px;border-radius:11px;background:linear-gradient(135deg,#1B6B45,#27AE60);display:grid;place-items:center;font-size:17px;flex:none}
.prov-name{font-weight:800;font-size:13.5px;color:#fff}
.prov-badge{display:inline-flex;align-items:center;gap:3px;font-size:9.5px;font-weight:700;color:var(--green-dark);background:rgba(76,175,125,.12);padding:2px 7px;border-radius:999px;margin-top:2px}
.prov-meta{display:flex;align-items:center;gap:7px;font-size:11px;color:rgba(255,255,255,.38);font-weight:600;margin-top:2px}
.assigned{margin-left:auto;font-size:10px;font-weight:800;color:var(--green-dark);text-transform:uppercase;letter-spacing:.05em}

.demo-toast{
  margin-top:10px;border-radius:12px;padding:10px 13px;
  background:rgba(99,176,242,.12);border:1px solid rgba(99,176,242,.22);
  color:#fff;display:flex;align-items:center;gap:10px;font-size:12.5px;font-weight:600;
  opacity:0;transform:translateY(10px) scale(.96);
  transition:all .5s cubic-bezier(.34,1.56,.64,1);
}
.demo-toast.show{opacity:1;transform:none}
.demo-toast .dt-ico{width:26px;height:26px;border-radius:7px;background:var(--accent);color:var(--navy-deep);display:grid;place-items:center;flex:none}
.demo-toast small{display:block;font-size:9.5px;font-weight:500;color:rgba(255,255,255,.45);margin-bottom:1px}

/* ── TRUST STRIP ── */
.strip{border-top:1px solid var(--line);border-bottom:1px solid var(--line);background:var(--gray-bg)}
.strip-in{display:flex;align-items:center;justify-content:center;gap:40px;flex-wrap:wrap;padding:24px 0;font-size:14px;font-weight:600;color:var(--muted)}
.strip-in span{display:inline-flex;align-items:center;gap:9px}
.strip-in svg{color:var(--navy)}

/* ── SECTION HEADER ── */
.shead{max-width:660px}
.shead.center{margin:0 auto;text-align:center}
.shead h2{font-size:44px;font-weight:900;margin:14px 0 16px;color:var(--ink)}
.shead p{font-size:18px;color:var(--muted);line-height:1.7}
.shead.dark h2{color:#fff}
.shead.dark p{color:rgba(255,255,255,.5)}
@media(max-width:768px){.shead h2{font-size:31px}.shead p{font-size:16px}}

/* ── STEPS ── */
.bg-gray{background:var(--gray-bg)}
.steps-g{display:grid;grid-template-columns:repeat(3,1fr);gap:24px}
@media(max-width:880px){.steps-g{grid-template-columns:1fr}}
.step-c{
  position:relative;background:#fff;border:1px solid var(--line);
  border-radius:22px;padding:32px 28px;overflow:hidden;
  transition:transform .25s ease,box-shadow .25s ease,border-color .25s ease;
}
.step-c:hover{transform:translateY(-6px);box-shadow:0 28px 60px -28px rgba(7,43,89,.22);border-color:rgba(99,176,242,.4)}
.step-c::after{content:"";position:absolute;top:0;left:0;right:0;height:2px;background:linear-gradient(90deg,var(--navy),var(--accent));opacity:0;transition:opacity .25s}
.step-c:hover::after{opacity:1}
.step-n{font-size:11px;font-weight:900;color:var(--accent);letter-spacing:.14em;text-transform:uppercase;margin-bottom:18px;display:flex;align-items:center;gap:8px}
.step-n::after{content:"";flex:1;height:1px;background:linear-gradient(90deg,rgba(99,176,242,.3),transparent)}
.step-ico{width:50px;height:50px;border-radius:14px;background:linear-gradient(135deg,rgba(7,43,89,.06),rgba(99,176,242,.1));display:grid;place-items:center;color:var(--navy);margin-bottom:20px;border:1px solid rgba(99,176,242,.15)}
.step-c h3{font-size:20px;font-weight:800;margin-bottom:10px;color:var(--ink)}
.step-c p{font-size:15px;color:var(--muted);line-height:1.65}
.step-arr{position:absolute;right:-36px;top:50%;transform:translateY(-50%);color:var(--line);z-index:10}
@media(max-width:880px){.step-arr{display:none}}

/* ── ROLES ── */
.roles-g{display:grid;grid-template-columns:repeat(3,1fr);gap:24px}
@media(max-width:880px){.roles-g{grid-template-columns:1fr}}
.role-c{
  background:#fff;border:1px solid var(--line);border-radius:22px;padding:32px 28px;
  position:relative;overflow:hidden;
  transition:transform .25s ease,box-shadow .25s ease;
}
.role-c:hover{transform:translateY(-6px);box-shadow:0 28px 60px -28px rgba(7,43,89,.2)}
.role-bar{position:absolute;top:0;left:0;right:0;height:3px;border-radius:22px 22px 0 0}
.rc-top{display:flex;align-items:center;gap:13px;margin-bottom:6px}
.rc-ico{width:48px;height:48px;border-radius:14px;display:grid;place-items:center;color:#fff;flex:none}
.rc-name{font-size:21px;font-weight:800;color:var(--ink)}
.rc-tag{font-size:12px;font-weight:700;color:var(--muted);margin-top:2px}
.role-c ul{list-style:none;padding:0;margin:22px 0 0}
.role-c li{display:flex;gap:10px;align-items:flex-start;font-size:14.5px;color:var(--ink);font-weight:500;padding:8px 0;border-top:1px solid var(--line)}
.role-c li:first-child{border-top:0;padding-top:0}
.role-c li svg{flex:none;margin-top:2px;color:var(--navy);opacity:.7}

/* ── IA DARK SECTION ── */
.bg-dark{background:linear-gradient(155deg,var(--navy-deep) 0%,var(--navy) 100%)}
.ai-g{display:grid;grid-template-columns:repeat(3,1fr);gap:20px}
@media(max-width:880px){.ai-g{grid-template-columns:1fr}}
.ai-dark-c{
  position:relative;border-radius:22px;padding:32px 28px;overflow:hidden;
  background:rgba(255,255,255,.04);border:1px solid rgba(255,255,255,.08);
  transition:transform .25s ease,border-color .25s ease;
}
.ai-dark-c:hover{transform:translateY(-5px);border-color:rgba(99,176,242,.3)}
.ai-dark-c .orb{position:absolute;width:200px;height:200px;border-radius:50%;filter:blur(55px);opacity:.35;top:-80px;right:-40px}
.ai-dark-c .c-ico{position:relative;width:48px;height:48px;border-radius:14px;background:rgba(255,255,255,.08);display:grid;place-items:center;color:var(--accent);margin-bottom:20px;border:1px solid rgba(255,255,255,.1)}
.ai-dark-c h3{position:relative;font-size:20px;font-weight:800;color:#fff;margin-bottom:10px}
.ai-dark-c p{position:relative;font-size:15px;color:rgba(255,255,255,.5);line-height:1.65}
.ai-tag{position:relative;display:inline-flex;align-items:center;gap:7px;margin-top:20px;font-size:12px;font-weight:700;color:var(--accent);background:rgba(99,176,242,.1);border:1px solid rgba(99,176,242,.2);padding:5px 12px;border-radius:999px}

/* ── STATS ── */
.stats-g{display:grid;grid-template-columns:repeat(4,1fr);gap:1px;background:var(--line-d);border:1px solid var(--line-d);border-radius:22px;overflow:hidden;margin-top:64px}
@media(max-width:880px){.stats-g{grid-template-columns:repeat(2,1fr)}}
@media(max-width:480px){.stats-g{grid-template-columns:1fr}}
.stat-b{padding:40px 28px;background:rgba(255,255,255,.025);text-align:center}
.stat-b .sn{font-size:52px;font-weight:900;color:#fff;letter-spacing:-.04em;line-height:1;margin-bottom:8px}
.stat-b .sn em{color:var(--accent);font-style:normal}
.stat-b .sl{font-size:13.5px;font-weight:600;color:rgba(255,255,255,.4)}

/* ── TESTIMONIALS ── */
.test-g{display:grid;grid-template-columns:repeat(3,1fr);gap:20px}
@media(max-width:880px){.test-g{grid-template-columns:1fr}}
.test-c{
  background:#fff;border:1px solid var(--line);border-radius:22px;padding:28px 26px;
  transition:transform .25s ease,box-shadow .25s ease;
  display:flex;flex-direction:column;
}
.test-c:hover{transform:translateY(-5px);box-shadow:0 24px 55px -24px rgba(7,43,89,.18)}
.test-stars{display:flex;gap:3px;margin-bottom:16px;color:#F59E0B}
.test-body{font-size:15px;color:var(--ink);line-height:1.72;font-weight:500;flex:1;margin-bottom:20px}
.test-body::before{content:'"';font-size:32px;color:var(--accent);line-height:1;display:block;margin-bottom:4px;font-weight:900}
.test-author{display:flex;align-items:center;gap:12px;border-top:1px solid var(--line);padding-top:18px}
.test-av{width:42px;height:42px;border-radius:50%;display:grid;place-items:center;font-weight:800;font-size:14px;color:#fff;flex:none}
.test-name{font-weight:800;font-size:14.5px;color:var(--ink)}
.test-role{font-size:12.5px;color:var(--muted);font-weight:600;margin-top:1px}

/* ── COMPARISON ── */
.comp-g{display:grid;grid-template-columns:1fr 1fr;gap:24px}
@media(max-width:760px){.comp-g{grid-template-columns:1fr}}
.comp-c{border-radius:22px;padding:34px 30px;border:1px solid}
.comp-bad{background:#FFFBF9;border-color:#FDE4D0}
.comp-good{background:linear-gradient(145deg,var(--navy-deep),var(--navy));border-color:rgba(99,176,242,.22)}
.comp-head{display:flex;align-items:center;gap:12px;margin-bottom:6px}
.comp-head-ico{width:36px;height:36px;border-radius:10px;display:grid;place-items:center;flex:none}
.comp-bad .comp-head-ico{background:#FDE4D0;color:#CF6B4B}
.comp-good .comp-head-ico{background:rgba(99,176,242,.15);color:var(--accent)}
.comp-head h3{font-size:20px;font-weight:800}
.comp-bad .comp-head h3{color:var(--ink)}
.comp-good .comp-head h3{color:#fff}
.comp-sub{font-size:14px;margin-bottom:24px;margin-left:48px}
.comp-bad .comp-sub{color:var(--muted)}
.comp-good .comp-sub{color:rgba(255,255,255,.5)}
.comp-row{display:flex;align-items:flex-start;gap:10px;padding:10px 0;border-top:1px solid;font-size:14.5px;font-weight:500}
.comp-bad .comp-row{border-color:#FDE4D0;color:#9B6A50}
.comp-good .comp-row{border-color:rgba(255,255,255,.07);color:rgba(255,255,255,.75)}
.comp-row:first-of-type{border-top:0;padding-top:0}
.ci-x{color:#EF6B6B;flex:none;margin-top:2px}
.ci-ok{color:var(--accent);flex:none;margin-top:2px}

/* ── PRICING ── */
.price-g{display:grid;grid-template-columns:repeat(3,1fr);gap:20px;align-items:start}
@media(max-width:940px){.price-g{grid-template-columns:1fr}}
.plan{background:#fff;border:1px solid var(--line);border-radius:24px;padding:34px 30px;position:relative;transition:transform .25s ease}
.plan:hover{transform:translateY(-4px)}
.plan.pop{border:1.5px solid var(--accent);box-shadow:0 0 0 4px var(--accent-10),0 32px 72px -32px rgba(7,43,89,.4)}
.plan .badge{position:absolute;top:-14px;left:28px;background:linear-gradient(135deg,var(--navy),var(--accent));color:#fff;font-size:11.5px;font-weight:800;letter-spacing:.06em;text-transform:uppercase;padding:6px 14px;border-radius:999px}
.plan .pl-tag{font-size:12px;font-weight:800;letter-spacing:.04em;text-transform:uppercase;color:var(--muted)}
.plan h3{font-size:24px;font-weight:900;margin:8px 0 4px;color:var(--ink)}
.plan .sub{font-size:14px;color:var(--muted);min-height:36px;line-height:1.5}
.plan .amt{display:flex;align-items:baseline;gap:6px;margin:20px 0 4px}
.plan .amt .num{font-size:42px;font-weight:900;letter-spacing:-.04em;color:var(--ink)}
.plan .amt .per{font-size:14px;color:var(--muted);font-weight:600}
.plan .free{color:var(--green-dark)}
.plan ul{list-style:none;padding:0;margin:24px 0 28px}
.plan li{display:flex;gap:10px;align-items:flex-start;font-size:14.5px;font-weight:500;color:var(--ink);padding:8px 0;border-top:1px solid var(--line)}
.plan li:first-child{border-top:0;padding-top:0}
.plan li svg{flex:none;margin-top:3px;color:var(--navy)}
.plan .btn{width:100%}
.price-foot{text-align:center;color:var(--muted);font-size:14px;margin-top:28px;line-height:1.7}

/* ── FINAL CTA ── */
.cta-final{
  position:relative;overflow:hidden;border-radius:32px;
  background:linear-gradient(145deg,var(--navy-deep) 0%,var(--navy) 100%);
  color:#fff;padding:80px 48px;text-align:center;
}
@media(max-width:768px){.cta-final{padding:56px 24px}}
.cta-final .fo1{position:absolute;width:600px;height:600px;border-radius:50%;background:radial-gradient(circle,rgba(99,176,242,.18),transparent 70%);top:-240px;left:-120px;pointer-events:none}
.cta-final .fo2{position:absolute;width:500px;height:500px;border-radius:50%;background:radial-gradient(circle,rgba(99,176,242,.14),transparent 70%);bottom:-200px;right:-80px;pointer-events:none}
.cta-final h2{position:relative;font-size:54px;font-weight:900;margin-bottom:18px}
@media(max-width:768px){.cta-final h2{font-size:36px}}
.cta-final p{position:relative;font-size:19px;color:rgba(255,255,255,.55);max-width:540px;margin:0 auto 36px;line-height:1.72}
.cta-final .btns{position:relative;display:flex;gap:14px;justify-content:center;flex-wrap:wrap}
.cta-final .trust-badges{
  position:relative;margin-top:32px;
  display:flex;align-items:center;justify-content:center;gap:28px;flex-wrap:wrap;
  font-size:13px;font-weight:600;color:rgba(255,255,255,.38);
}
.cta-final .trust-badges span{display:inline-flex;align-items:center;gap:7px}

/* ── FOOTER ── */
.foot{border-top:1px solid var(--line);padding:60px 0 48px}
.foot-in{display:flex;justify-content:space-between;gap:48px;flex-wrap:wrap;align-items:flex-start}
.foot-brand p{font-size:14px;color:var(--muted);max-width:280px;margin-top:12px;line-height:1.65}
.foot-cols{display:flex;gap:64px;flex-wrap:wrap}
.foot-col h4{font-size:12px;font-weight:800;text-transform:uppercase;letter-spacing:.1em;color:var(--ink);margin-bottom:16px}
.foot-col a{display:block;font-size:14px;color:var(--muted);padding:5px 0;transition:color .2s}
.foot-col a:hover{color:var(--navy)}
.foot-bottom{display:flex;justify-content:space-between;flex-wrap:wrap;gap:12px;margin-top:52px;padding-top:24px;border-top:1px solid var(--line);font-size:13px;color:var(--muted)}
.foot-mark{display:flex;align-items:center;gap:9px;font-weight:900;font-size:19px;letter-spacing:-.03em;color:var(--ink)}

/* ── REVEAL ── */
.reveal{opacity:0;transform:translateY(24px);transition:opacity .7s ease,transform .7s ease}
.reveal.in{opacity:1;transform:none}
@media(prefers-reduced-motion:reduce){
  .reveal{opacity:1;transform:none;transition:none}
  .ai-row{opacity:1;transform:none}
  .demo-live .blink,.thinking i{animation:none}
  .demo-wrap,.fb-1,.fb-2{animation:none}
}
`;

/* ─────────── Logo ─────────── */
function Logo({ size = 34 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 120 120" aria-hidden="true">
      <defs>
        <linearGradient id="vN" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#1B3A66" />
          <stop offset="1" stopColor="#0B1730" />
        </linearGradient>
        <linearGradient id="vA" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#63B0F2" />
          <stop offset="1" stopColor="#2E6FB7" />
        </linearGradient>
      </defs>
      <path d="M60 44 C53 31 37 29 29 39 C21 49 25 65 60 99 Z" fill="url(#vN)" />
      <path d="M60 44 C67 31 83 29 91 39 C99 49 95 65 60 99 Z" fill="url(#vA)" />
      <circle cx="44" cy="29" r="8.5" fill="url(#vN)" />
      <circle cx="76" cy="26" r="8.5" fill="url(#vA)" />
      <path d="M60 52 L80 67 L80 86 L40 86 L40 67 Z" fill="#F5F8FC" />
      <path d="M37 68 L60 50 L83 68" fill="none" stroke="#102544" strokeWidth="5" strokeLinejoin="round" strokeLinecap="round" />
      <rect x="54" y="71" width="12" height="13" rx="1.5" fill="#102544" />
      <line x1="60" y1="71" x2="60" y2="84" stroke="#F5F8FC" strokeWidth="1.6" />
      <line x1="54" y1="77.5" x2="66" y2="77.5" stroke="#F5F8FC" strokeWidth="1.6" />
    </svg>
  );
}

const Wordmark = ({ size = 20 }: { size?: number }) => (
  <div className="mark" style={{ fontSize: size }}>
    <Logo size={size * 1.65} />
    <span>Vecin<span style={{ color: "#63B0F2" }}>OS</span></span>
  </div>
);

/* ─────────── AIDemo ─────────── */
function AIDemo() {
  const [step, setStep] = useState(0);
  const reduce = typeof window !== "undefined" &&
    window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
  useEffect(() => {
    if (reduce) { setStep(4); return; }
    let i = 0;
    const t = setInterval(() => { i = (i + 1) % 7; setStep(Math.min(i, 4)); }, 1550);
    return () => clearInterval(t);
  }, [reduce]);

  return (
    <div style={{ position: "relative" }}>
      {/* Floating badges */}
      <div className="demo-float-badge fb-1">
        <span className="fb-dot" style={{ background: "#4CAF7D" }} />
        Resuelta en 18 min
      </div>
      <div className="demo-float-badge fb-2">
        <span className="fb-dot" style={{ background: "#63B0F2" }} />
        IA asignó técnico
      </div>

      <div className="demo-wrap">
        <div className="demo">
          <div className="demo-head">
            <div className="demo-app"><Logo size={17} /> Incidencia · Bloque B</div>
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
            <div className="ai-ico"><Sparkles size={15} /></div>
            <div>
              <div className="ai-k">Clasificación</div>
              <div className="chips">
                <span className="chip">Plomería</span>
                <span className="chip warn">Prioridad alta</span>
              </div>
            </div>
          </div>
          <div className={"ai-row" + (step >= 2 ? " show" : "")}>
            <div className="ai-ico"><Coins size={15} /></div>
            <div>
              <div className="ai-k">Costo estimado · validado</div>
              <div className="ai-v">$380.000 – $450.000 COP</div>
            </div>
          </div>
          <div className={"ai-row" + (step >= 3 ? " show" : "")}>
            <div className="ai-ico ok"><BadgeCheck size={15} /></div>
            <div style={{ width: "100%" }}>
              <div className="ai-k">Técnico asignado</div>
              <div className="prov">
                <div className="prov-av">👷</div>
                <div>
                  <div className="prov-name">Carlos M.</div>
                  <div className="prov-badge"><BadgeCheck size={9} /> Verificado · ★ 4.9</div>
                  <div className="prov-meta">
                    <span>Plomero · 9 años exp.</span>
                    <span><MapPin size={11} /> 22 min</span>
                  </div>
                </div>
                <span className="assigned">✓ En camino</span>
              </div>
            </div>
          </div>
          <div className={"demo-toast" + (step >= 4 ? " show" : "")}>
            <div className="dt-ico"><Bell size={12} /></div>
            <div>
              <small>Notificación · Carlos M.</small>
              Estoy en camino, llego en 22 min 🔧
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ─────────── Hooks ─────────── */
function useReveal() {
  useEffect(() => {
    const els = document.querySelectorAll(".reveal");
    const io = new IntersectionObserver((es) => {
      es.forEach((e) => e.isIntersecting && e.target.classList.add("in"));
    }, { threshold: 0.12 });
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
}

function useScrolled() {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", fn, { passive: true });
    return () => window.removeEventListener("scroll", fn);
  }, []);
  return scrolled;
}

/* ─────────── Page ─────────── */
export default function VecinosLanding() {
  useReveal();
  const scrolled = useScrolled();

  const roles = [
    {
      bar: "linear-gradient(90deg,#072B59,#63B0F2)",
      bg: "linear-gradient(135deg,#072040,#072B59)",
      icon: <Users size={22} />,
      name: "Vecino", tag: "Gratis, para siempre",
      items: [
        { t: "Reporta incidencias con foto y ubicación", Icon: ClipboardList },
        { t: "Sigue el estado de cada reporte en tiempo real", Icon: Bell },
        { t: "Recibe comunicados y avisos del edificio", Icon: Megaphone },
        { t: "Vota en decisiones de la comunidad", Icon: Vote },
        { t: "Reserva zonas comunes desde el celular", Icon: CalendarDays },
      ],
    },
    {
      bar: "linear-gradient(90deg,#63B0F2,#4AAFD6)",
      bg: "linear-gradient(135deg,#1a5fa8,#63B0F2)",
      icon: <Building2 size={22} />,
      name: "Administrador", tag: "Todo el edificio en un panel",
      items: [
        { t: "Panel web con incidencias, cartera y unidades", Icon: BarChart3 },
        { t: "Asignación automática de proveedores con IA", Icon: Bot },
        { t: "Gestión de cobros y estado de cuenta", Icon: CreditCard },
        { t: "Directorio de técnicos con historial", Icon: Wrench },
        { t: "Comunicados masivos y métricas del edificio", Icon: Megaphone },
      ],
    },
    {
      bar: "linear-gradient(90deg,#4CAF7D,#7BC67E)",
      bg: "linear-gradient(135deg,#1B6B45,#4CAF7D)",
      icon: <ShieldCheck size={22} />,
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
    {
      orb: "#63B0F2",
      icon: <Sparkles size={22} />,
      h: "Clasificación automática",
      p: "La IA lee el reporte del vecino y lo categoriza —plomería, eléctrico, seguridad, aseo— con su nivel de prioridad. Sin formularios eternos.",
      tag: "Entiende lenguaje natural",
    },
    {
      orb: "#4A9FE8",
      icon: <Wrench size={22} />,
      h: "Match de técnicos",
      p: "Encuentra y asigna al técnico ideal según la categoría, la zona, su historial y disponibilidad. El admin solo confirma.",
      tag: "Match inteligente",
    },
    {
      orb: "#4CAF7D",
      icon: <BadgeCheck size={22} />,
      h: "Validación de precios",
      p: "Estima el costo justo de cada arreglo y detecta sobrecostos antes de que se aprueben. Transparencia total para la comunidad.",
      tag: "Adiós a los sobrecostos",
    },
  ];

  const testimonials = [
    {
      stars: 5,
      body: "VecinOS transformó por completo la gestión de nuestro edificio. Lo que antes tomaba días de grupos de WhatsApp, ahora se resuelve en horas con seguimiento real.",
      av: "MF", avBg: "linear-gradient(135deg,#072B59,#63B0F2)",
      name: "María F.", role: "Administradora · Edificio Laureles 304, Medellín",
    },
    {
      stars: 5,
      body: "La IA para asignación de técnicos es impresionante. Ya no tengo que buscar proveedores; VecinOS los encuentra, valida su historial y me muestra el precio justo.",
      av: "JP", avBg: "linear-gradient(135deg,#1B6B45,#4CAF7D)",
      name: "Jorge P.", role: "Administrador · Conjunto Cedritos Norte, Bogotá",
    },
    {
      stars: 5,
      body: "Por fin una app donde puedo reportar problemas del edificio y ver cómo se solucionan. El administrador responde mucho más rápido. Me encanta el seguimiento en tiempo real.",
      av: "LM", avBg: "linear-gradient(135deg,#1a5fa8,#4AAFD6)",
      name: "Laura M.", role: "Vecina · Apto 402, Torre 3, Cali",
    },
  ];

  const compBad = [
    "Grupos de WhatsApp sin orden ni seguimiento",
    "Técnicos sin historial ni validación",
    "Presupuestos inflados sin control",
    "Incidencias sin registro ni trazabilidad",
    "Comunicación dispersa y costosa",
  ];
  const compGood = [
    "Reportes organizados con seguimiento en tiempo real",
    "IA asigna el técnico ideal con historial verificado",
    "Precios validados automáticamente, sin sorpresas",
    "Historial completo de cada incidencia y resolución",
    "Comunicados directos a todos los residentes",
  ];

  return (
    <div className="vos">
      <style>{css}</style>

      {/* ── NAV ── */}
      <header className={`nav${scrolled ? " scrolled" : ""}`}>
        <div className="wrap nav-in">
          <Wordmark />
          <nav className="nav-links">
            <a href="#como">Cómo funciona</a>
            <a href="#roles">Funciones</a>
            <a href="#ia">IA</a>
            <a href="#precios">Precios</a>
            <a className="btn btn-accent" href="#precios" style={{ padding: "9px 18px", fontSize: 14 }}>
              Registra tu edificio
            </a>
          </nav>
        </div>
      </header>

      {/* ── HERO ── */}
      <section className="hero">
        <div className="hero-grid-bg" />
        <div className="hero-orb-1" />
        <div className="hero-orb-2" />
        <div className="wrap">
          <div className="hero-inner">
            {/* Left */}
            <div>
              <div className="hero-badge">
                <span className="hero-badge-dot"><Sparkles size={12} color="#63B0F2" /></span>
                Comunidad · Conexión · Cuidado
              </div>
              <h1>
                El sistema operativo<br />
                de tu <span className="grad">edificio.</span>
              </h1>
              <p className="hero-lead">
                Los vecinos reportan, la IA clasifica y cotiza, y el administrador
                resuelve todo desde un solo panel. Se acabaron los grupos de WhatsApp infinitos.
              </p>
              <div className="hero-cta">
                <a className="btn btn-accent btn-lg" href="#precios">
                  Registra tu edificio <ArrowRight size={18} />
                </a>
                <a className="btn btn-glass btn-lg" href="#roles">
                  Soy administrador
                </a>
              </div>
              <div className="hero-trust">
                <div className="trust-avs">
                  {["MF", "JP", "LM", "AB", "CR"].map((i) => (
                    <span key={i} className="trust-av">{i[0]}</span>
                  ))}
                </div>
                <span><strong>+4.300 vecinos</strong> ya digitalizaron su edificio</span>
              </div>

              <div className="hero-stats">
                <div className="hs">
                  <div className="n"><em>127</em>+</div>
                  <div className="l">edificios activos</div>
                </div>
                <div className="hs">
                  <div className="n"><em>98</em>%</div>
                  <div className="l">incidencias resueltas</div>
                </div>
                <div className="hs">
                  <div className="n"><em>45</em>min</div>
                  <div className="l">resolución promedio</div>
                </div>
              </div>
            </div>

            {/* Right — demo */}
            <div className="reveal in" style={{ paddingTop: 16 }}>
              <AIDemo />
            </div>
          </div>
        </div>
      </section>

      {/* ── TRUST STRIP ── */}
      <div className="strip">
        <div className="wrap strip-in">
          <span><Heart size={16} /> Hecho para comunidades de LATAM</span>
          <span><ShieldCheck size={16} /> Datos del edificio protegidos</span>
          <span><Building2 size={16} /> Edificios, condominios y conjuntos</span>
          <span><Sparkles size={16} /> IA que resuelve, no que estorba</span>
        </div>
      </div>

      {/* ── CÓMO FUNCIONA ── */}
      <section className="section" id="como">
        <div className="wrap">
          <div className="shead center reveal" style={{ marginBottom: 56 }}>
            <span className="pill-label"><Zap size={11} /> Cómo funciona</span>
            <h2 style={{ marginTop: 14 }}>De un reporte al arreglo,<br />en tres pasos.</h2>
            <p>El vecino empieza gratis. El edificio se activa solo. El administrador toma el control.</p>
          </div>
          <div className="steps-g">
            {[
              { n: "Paso 01", ic: <Users size={22} />, h: "El vecino se registra",
                p: "Crea su cuenta gratis, reporta incidencias con foto, recibe avisos y se conecta con su comunidad desde el celular." },
              { n: "Paso 02", ic: <Building2 size={22} />, h: "El edificio se activa",
                p: "Cuando 5 vecinos se registran, el administrador recibe una alerta para tomar el control completo del edificio." },
              { n: "Paso 03", ic: <BarChart3 size={22} />, h: "El administrador gestiona",
                p: "Incidencias, técnicos, cobros y comunicados —todo desde un panel web con IA integrada que trabaja por ti." },
            ].map((s, i) => (
              <div className="step-c reveal" key={i} style={{ transitionDelay: `${i * 0.09}s` }}>
                <div className="step-n">{s.n}</div>
                <div className="step-ico">{s.ic}</div>
                <h3>{s.h}</h3>
                <p>{s.p}</p>
                {i < 2 && <ArrowRight className="step-arr" size={24} />}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── ROLES ── */}
      <section className="section bg-gray" id="roles">
        <div className="wrap">
          <div className="shead center reveal" style={{ marginBottom: 56 }}>
            <span className="pill-label pill-label-dark"><Users size={11} /> Funciones por rol</span>
            <h2 style={{ marginTop: 14 }}>Una herramienta para<br />cada persona del edificio.</h2>
            <p>Cada quien ve lo que necesita. Nada de menús imposibles ni funciones que sobran.</p>
          </div>
          <div className="roles-g">
            {roles.map((r, i) => (
              <div className="role-c reveal" key={i} style={{ transitionDelay: `${i * 0.09}s` }}>
                <div className="role-bar" style={{ background: r.bar }} />
                <div className="rc-top" style={{ marginTop: 10 }}>
                  <div className="rc-ico" style={{ background: r.bg }}>{r.icon}</div>
                  <div>
                    <div className="rc-name">{r.name}</div>
                    <div className="rc-tag">{r.tag}</div>
                  </div>
                </div>
                <ul>
                  {r.items.map(({ t, Icon }, k) => (
                    <li key={k}><Icon size={16} /><span>{t}</span></li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── IA ── */}
      <section className="section bg-dark" id="ia">
        <div className="wrap">
          <div className="shead center dark reveal" style={{ marginBottom: 56 }}>
            <span className="pill-label"><Bot size={11} /> IA integrada</span>
            <h2 style={{ marginTop: 14 }}>La inteligencia que<br />mueve tu edificio.</h2>
            <p>El vecino solo describe el problema. La IA hace el trabajo pesado por detrás.</p>
          </div>
          <div className="ai-g">
            {ai.map((c, i) => (
              <div className="ai-dark-c reveal" key={i} style={{ transitionDelay: `${i * 0.09}s` }}>
                <div className="orb" style={{ background: c.orb }} />
                <div className="c-ico">{c.icon}</div>
                <h3>{c.h}</h3>
                <p>{c.p}</p>
                <span className="ai-tag"><Sparkles size={12} /> {c.tag}</span>
              </div>
            ))}
          </div>

          {/* Stats inside dark section */}
          <div className="stats-g reveal" style={{ marginTop: 72 }}>
            {[
              { n: "127", suf: "+", l: "edificios activos en LATAM" },
              { n: "4.300", suf: "+", l: "vecinos registrados" },
              { n: "98", suf: "%", l: "incidencias resueltas" },
              { n: "45", suf: "min", l: "tiempo promedio resolución" },
            ].map((s, i) => (
              <div className="stat-b" key={i}>
                <div className="sn">{s.n}<em>{s.suf}</em></div>
                <div className="sl">{s.l}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── TESTIMONIOS ── */}
      <section className="section" id="testimonios">
        <div className="wrap">
          <div className="shead center reveal" style={{ marginBottom: 56 }}>
            <span className="pill-label pill-label-dark"><Star size={11} /> Testimonios</span>
            <h2 style={{ marginTop: 14 }}>Lo que dicen quienes<br />ya digitalizaron su edificio.</h2>
            <p>Comunidades reales que cambiaron los grupos de WhatsApp por VecinOS.</p>
          </div>
          <div className="test-g">
            {testimonials.map((t, i) => (
              <div className="test-c reveal" key={i} style={{ transitionDelay: `${i * 0.09}s` }}>
                <div className="test-stars">
                  {Array.from({ length: t.stars }).map((_, k) => (
                    <Star key={k} size={15} fill="currentColor" />
                  ))}
                </div>
                <div className="test-body">{t.body}</div>
                <div className="test-author">
                  <div className="test-av" style={{ background: t.avBg }}>{t.av}</div>
                  <div>
                    <div className="test-name">{t.name}</div>
                    <div className="test-role">{t.role}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── COMPARATIVA ── */}
      <section className="section bg-gray">
        <div className="wrap">
          <div className="shead center reveal" style={{ marginBottom: 56 }}>
            <span className="pill-label pill-label-dark"><Zap size={11} /> Comparativa</span>
            <h2 style={{ marginTop: 14 }}>¿Por qué cambiar<br />lo que ya "funciona"?</h2>
            <p>Porque hay una diferencia enorme entre sobrevivir y gestionar con inteligencia.</p>
          </div>
          <div className="comp-g reveal">
            <div className="comp-c comp-bad">
              <div className="comp-head">
                <div className="comp-head-ico"><X size={18} /></div>
                <h3>Sin VecinOS</h3>
              </div>
              <p className="comp-sub">El caos de siempre, disfrazado de normalidad</p>
              {compBad.map((t, i) => (
                <div className="comp-row" key={i}>
                  <X size={16} className="ci-x" />
                  <span>{t}</span>
                </div>
              ))}
            </div>
            <div className="comp-c comp-good">
              <div className="comp-head">
                <div className="comp-head-ico"><Check size={18} /></div>
                <h3>Con VecinOS</h3>
              </div>
              <p className="comp-sub">Gestión inteligente desde el primer día</p>
              {compGood.map((t, i) => (
                <div className="comp-row" key={i}>
                  <Check size={16} className="ci-ok" />
                  <span>{t}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── PRECIOS ── */}
      <section className="section" id="precios">
        <div className="wrap">
          <div className="shead center reveal" style={{ marginBottom: 56 }}>
            <span className="pill-label pill-label-dark"><CreditCard size={11} /> Precios</span>
            <h2 style={{ marginTop: 14 }}>Gratis para vecinos.<br />Justo para administradores.</h2>
            <p>Sin permanencia. Empieza hoy y crece cuando tu comunidad crezca.</p>
          </div>
          <div className="price-g">
            <div className="plan reveal">
              <span className="pl-tag">Vecino</span>
              <h3>Gratis</h3>
              <p className="sub">Para todos los residentes del edificio.</p>
              <div className="amt"><span className="num free">$0</span><span className="per">/ siempre</span></div>
              <ul>
                {["Reportes de incidencias ilimitados","Notificaciones y comunicados","Seguimiento en tiempo real","Votaciones y reservas","Acceso para toda la familia"].map((t) => (
                  <li key={t}><Check size={16} /><span>{t}</span></li>
                ))}
              </ul>
              <a className="btn btn-outline" href="#">Crear cuenta gratis</a>
            </div>

            <div className="plan pop reveal" style={{ transitionDelay: ".09s" }}>
              <span className="badge">Más elegido</span>
              <span className="pl-tag">Administrador · Edificio</span>
              <h3>$99.000 <span style={{ fontSize: 15, color: "var(--muted)", fontWeight: 600 }}>COP</span></h3>
              <p className="sub">Para edificios de hasta 60 unidades.</p>
              <div className="amt"><span className="num">$99.000</span><span className="per">COP / mes</span></div>
              <ul>
                {["Todo lo del plan Vecino, para todos","Panel web de administración","Clasificación de incidencias con IA","Asignación automática de técnicos","Validación de precios y sobrecostos","Gestión de cobros y cartera","Módulo de portería para vigilantes"].map((t) => (
                  <li key={t}><Check size={16} /><span>{t}</span></li>
                ))}
              </ul>
              <a className="btn btn-accent" href="#">Activar mi edificio</a>
            </div>

            <div className="plan reveal" style={{ transitionDelay: ".18s" }}>
              <span className="pl-tag">Administrador · Conjunto</span>
              <h3>$249.000 <span style={{ fontSize: 15, color: "var(--muted)", fontWeight: 600 }}>COP</span></h3>
              <p className="sub">Para conjuntos y condominios multitorre.</p>
              <div className="amt"><span className="num">$249.000</span><span className="per">COP / mes</span></div>
              <ul>
                {["Todo lo del plan Edificio","Unidades y torres ilimitadas","IA avanzada de costos y técnicos","Reportes y métricas por torre","Múltiples administradores y roles","Soporte prioritario con WhatsApp"].map((t) => (
                  <li key={t}><Check size={16} /><span>{t}</span></li>
                ))}
              </ul>
              <a className="btn btn-outline" href="#">Hablar con ventas</a>
            </div>
          </div>
          <p className="price-foot">
            Los vecinos siempre entran gratis · La suscripción la paga el administrador o el consejo del edificio<br />
            Precios en pesos colombianos (COP), sin IVA · Sin permanencia
          </p>
        </div>
      </section>

      {/* ── FINAL CTA ── */}
      <section style={{ padding: "0 0 100px" }}>
        <div className="wrap">
          <div className="cta-final reveal">
            <div className="fo1" /><div className="fo2" />
            <h2>Tu edificio,<br /><span className="grad">en orden.</span></h2>
            <p>Regístrate gratis como vecino o activa tu edificio hoy. La comunidad que siempre quisiste empieza con un solo reporte.</p>
            <div className="btns">
              <a className="btn btn-accent btn-lg" href="#precios">Registra tu edificio <ArrowRight size={18} /></a>
              <a className="btn btn-glass btn-lg" href="#roles">Ver funciones</a>
            </div>
            <div className="trust-badges">
              <span><Check size={13} /> Gratis para vecinos</span>
              <span><Shield size={13} /> Sin permanencia</span>
              <span><Lock size={13} /> Datos protegidos</span>
            </div>
          </div>
        </div>
      </section>

      {/* ── FOOTER ── */}
      <footer className="foot">
        <div className="wrap">
          <div className="foot-in">
            <div className="foot-brand">
              <div className="foot-mark">
                <Logo size={32} />
                <span>Vecin<span style={{ color: "var(--navy)" }}>OS</span></span>
              </div>
              <p>El sistema operativo para comunidades residenciales de LATAM. Comunidad, conexión y cuidado en una sola app.</p>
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
