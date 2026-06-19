"use client";

import React, { useEffect, useState } from "react";
import {
  Building2, Users, ShieldCheck, Bell, Sparkles, ArrowRight,
  Check, Heart, ClipboardList, CreditCard, BarChart3, Megaphone,
  KeyRound, ScanLine, UserCheck, Vote, CalendarDays, Bot, Coins,
  BadgeCheck, X, Zap, Shield, Lock, Download,
} from "lucide-react";

/* ─────────────────────────────────────────────────────────────────────
   VecinOS — Landing informativa  ·  Paleta: #F29F8D · #F26B5E · #F24B4B · #F2F2F2 · #404040
───────────────────────────────────────────────────────────────────── */

const css = `
:root{
  --navy:#F24B4B;
  --navy-deep:#0D0D0D;
  --accent:#F24B4B;
  --accent-20:rgba(242,75,75,.20);
  --accent-10:rgba(242,75,75,.10);
  --accent-06:rgba(242,75,75,.06);
  --green-soft:rgba(242,107,94,.12);
  --green-dark:#F26B5E;
  --gray-bg:#1A1A1A;
  --white:#FFFFFF;
  --ink:#F0F0F0;
  --muted:rgba(255,255,255,.48);
  --muted-lt:rgba(255,255,255,.28);
  --line:rgba(255,255,255,.08);
  --line-d:rgba(255,255,255,.06);
  --glass:rgba(255,255,255,.05);
  --glass-b:rgba(255,255,255,.08);
  --bg:#121212;
  --card:rgba(255,255,255,.05);
  --card-b:rgba(255,255,255,.09);
}

*,*::before,*::after{box-sizing:border-box}
html{scroll-behavior:smooth}
.vos{
  font-family:var(--font-satoshi),'Satoshi',system-ui,-apple-system,sans-serif;
  color:var(--ink);background:var(--bg);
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
  background:rgba(10,10,10,.92);
  backdrop-filter:blur(24px) saturate(160%);
  -webkit-backdrop-filter:blur(24px) saturate(160%);
  border-bottom:1px solid rgba(255,255,255,.06);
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
  background:var(--accent);color:#fff;
  box-shadow:0 0 0 0 rgba(242,75,75,0);
}
.btn-accent:hover{
  transform:translateY(-2px) scale(1.02);
  box-shadow:0 10px 32px -8px rgba(242,75,75,.55);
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
  background:rgba(255,255,255,.07);color:rgba(255,255,255,.9);border-color:rgba(255,255,255,.14);
}
.btn-outline:hover{
  background:rgba(255,255,255,.12);border-color:var(--accent);
  box-shadow:0 4px 18px -8px rgba(242,75,75,.4);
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
  color:var(--accent);background:var(--accent-10);border-color:var(--accent-20);
}

/* ── HERO ── */
.hero{
  position:relative;overflow:hidden;
  background:linear-gradient(155deg,var(--navy-deep) 0%,var(--navy) 55%,#4A4040 100%);
  min-height:100vh;display:flex;flex-direction:column;padding-top:72px;
}
.hero-grid-bg{
  position:absolute;inset:0;z-index:0;
  background-image:
    linear-gradient(rgba(242,75,75,.06) 1px,transparent 1px),
    linear-gradient(90deg,rgba(242,75,75,.06) 1px,transparent 1px);
  background-size:40px 40px;
}
.hero-orb-1{
  position:absolute;width:800px;height:800px;border-radius:50%;
  background:radial-gradient(circle,rgba(242,75,75,.16) 0%,transparent 70%);
  top:-280px;right:-180px;z-index:0;pointer-events:none;
}
.hero-orb-2{
  position:absolute;width:600px;height:600px;border-radius:50%;
  background:radial-gradient(circle,rgba(45,45,45,.5) 0%,transparent 70%);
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
  background:rgba(242,75,75,.12);border:1px solid rgba(242,75,75,.22);
  border-radius:999px;padding:7px 16px 7px 7px;
  font-size:13px;font-weight:600;color:var(--accent);margin-bottom:26px;
}
.hero-badge-dot{
  width:22px;height:22px;border-radius:50%;
  background:rgba(242,75,75,.2);display:grid;place-items:center;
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
  margin-left:-8px;background:linear-gradient(135deg,var(--accent),#C43A3A);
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

/* ── DEMO CARD ── */
.demo{
  position:relative;
  background:rgba(20,15,15,.72);
  border:1px solid rgba(242,75,75,.22);
  border-radius:24px;padding:22px;
  backdrop-filter:blur(28px);-webkit-backdrop-filter:blur(28px);
  box-shadow:0 48px 96px -32px rgba(0,0,0,.65),0 0 0 1px rgba(242,75,75,.1);
}
.demo::before{
  content:"";position:absolute;inset:0;border-radius:24px;
  background:linear-gradient(135deg,rgba(242,75,75,.12) 0%,transparent 55%);
  pointer-events:none;
}
.demo-float-badge{
  position:absolute;
  background:rgba(30,20,20,.85);
  border:1px solid rgba(242,75,75,.25);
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
  background:rgba(242,107,94,.12);border:1px solid rgba(242,107,94,.25);
  padding:4px 10px;border-radius:999px;
}
.demo-live .blink{
  width:6px;height:6px;border-radius:50%;background:var(--green-dark);
  animation:blink 1.4s infinite,livePulse 2.2s infinite;
}
@keyframes blink{0%,100%{opacity:1}50%{opacity:.2}}
@keyframes livePulse{0%{box-shadow:0 0 0 0 rgba(242,107,94,.6)}70%{box-shadow:0 0 0 7px rgba(242,107,94,0)}100%{box-shadow:0 0 0 0 rgba(242,107,94,0)}}
.demo-progress{display:flex;gap:5px;margin:8px 0 14px}
.dp{width:5px;height:5px;border-radius:50%;background:rgba(255,255,255,.15);transition:all .45s ease;flex:none}
.dp.active{background:var(--accent);width:18px;border-radius:3px}
.dp.done{background:rgba(242,107,94,.7)}
.bubble{
  background:rgba(242,75,75,.1);border:1px solid rgba(242,75,75,.18);
  border-radius:14px 14px 14px 4px;padding:12px 14px;
  font-size:14px;color:rgba(255,255,255,.82);font-weight:500;max-width:91%;
}
.bubble .who{font-size:10.5px;font-weight:800;color:var(--accent);margin-bottom:4px;text-transform:uppercase;letter-spacing:.08em}
.ai-row{display:flex;align-items:flex-start;gap:10px;margin-top:11px;opacity:0;transform:translateY(8px);transition:all .5s ease}
.ai-row.show{opacity:1;transform:none}
.ai-ico{flex:none;width:30px;height:30px;border-radius:9px;background:rgba(242,75,75,.14);display:grid;place-items:center;color:var(--accent)}
.ai-ico.ok{background:rgba(242,107,94,.14);color:var(--green-dark)}
.ai-k{font-size:10px;font-weight:800;color:rgba(255,255,255,.38);text-transform:uppercase;letter-spacing:.06em}
.ai-v{font-size:15px;font-weight:700;color:#fff;margin-top:2px}
.chips{display:flex;gap:6px;flex-wrap:wrap;margin-top:4px}
.chip{font-size:11.5px;font-weight:700;padding:3px 10px;border-radius:999px;background:rgba(242,159,141,.14);color:#F29F8D;border:1px solid rgba(242,159,141,.2)}
.chip.warn{background:rgba(242,75,75,.14);color:#F24B4B;border-color:rgba(242,75,75,.2)}
.thinking{display:inline-flex;gap:4px;align-items:center;color:rgba(255,255,255,.38);font-size:13px;font-weight:600;margin-top:10px}
.thinking i{width:5px;height:5px;border-radius:50%;background:var(--accent);display:inline-block;animation:tdot 1.1s infinite}
.thinking i:nth-child(2){animation-delay:.15s}.thinking i:nth-child(3){animation-delay:.3s}
@keyframes tdot{0%,80%,100%{transform:scale(.5);opacity:.3}40%{transform:scale(1);opacity:1}}
.admin-notif{margin-top:10px;border:1px solid rgba(255,255,255,.1);border-radius:14px;padding:11px 13px;display:flex;align-items:center;gap:11px;background:rgba(255,255,255,.03)}
.admin-av{width:38px;height:38px;border-radius:11px;background:linear-gradient(135deg,#404040,#F24B4B);display:grid;place-items:center;font-size:17px;flex:none}
.admin-name{font-weight:800;font-size:13.5px;color:#fff}
.admin-badge{display:inline-flex;align-items:center;gap:3px;font-size:9.5px;font-weight:700;color:var(--green-dark);background:rgba(242,107,94,.12);padding:2px 7px;border-radius:999px;margin-top:2px}
.admin-meta{display:flex;align-items:center;gap:7px;font-size:11px;color:rgba(255,255,255,.38);font-weight:600;margin-top:2px}
.demo-toast{
  margin-top:10px;border-radius:12px;padding:10px 13px;
  background:rgba(242,75,75,.12);border:1px solid rgba(242,75,75,.22);
  color:#fff;display:flex;align-items:center;gap:10px;font-size:12.5px;font-weight:600;
  opacity:0;transform:translateY(10px) scale(.96);
  transition:all .5s cubic-bezier(.34,1.56,.64,1);
}
.demo-toast.show{opacity:1;transform:none}
.demo-toast .dt-ico{width:26px;height:26px;border-radius:7px;background:var(--accent);color:#fff;display:grid;place-items:center;flex:none}
.demo-toast small{display:block;font-size:9.5px;font-weight:500;color:rgba(255,255,255,.45);margin-bottom:1px}

/* ── TRUST STRIP ── */
.strip{border-top:1px solid rgba(255,255,255,.06);border-bottom:1px solid rgba(255,255,255,.06);background:#1A1A1A}
.strip-in{display:flex;align-items:center;justify-content:center;gap:40px;flex-wrap:wrap;padding:24px 0;font-size:14px;font-weight:600;color:rgba(255,255,255,.4)}
.strip-in span{display:inline-flex;align-items:center;gap:9px}
.strip-in svg{color:rgba(255,255,255,.55)}

/* ── SECTION HEADER ── */
.shead{max-width:660px}
.shead.center{margin:0 auto;text-align:center}
.shead h2{font-size:44px;font-weight:900;margin:14px 0 16px;color:#fff}
.shead p{font-size:18px;color:var(--muted);line-height:1.7}
.shead.dark h2{color:#fff}
.shead.dark p{color:rgba(255,255,255,.5)}
@media(max-width:768px){.shead h2{font-size:31px}.shead p{font-size:16px}}

/* ── STEPS ── */
@keyframes cardFloat{
  0%,100%{transform:translateY(0px)}
  50%{transform:translateY(-8px)}
}
.bg-gray{background:#1A1A1A}
.steps-g{display:grid;grid-template-columns:repeat(3,1fr);gap:20px}
@media(max-width:880px){.steps-g{grid-template-columns:1fr}}
.step-c{
  position:relative;background:var(--card);border:1px solid var(--card-b);
  border-radius:22px;padding:32px 28px;overflow:hidden;
  animation:cardFloat 4s ease-in-out infinite;
  transition:border-color .3s ease,box-shadow .3s ease;
}
.step-c:hover{
  animation-play-state:paused;
  border-color:rgba(242,75,75,.55);
  box-shadow:
    inset 0 0 60px -20px rgba(242,75,75,.14),
    0 0 0 1px rgba(242,75,75,.2),
    0 28px 56px -20px rgba(242,75,75,.18);
}
.step-c::after{content:"";position:absolute;top:0;left:0;right:0;height:1.5px;background:linear-gradient(90deg,transparent,var(--accent),transparent);opacity:0;transition:opacity .35s}
.step-c:hover::after{opacity:1}
.step-n{font-size:11px;font-weight:900;color:var(--accent);letter-spacing:.14em;text-transform:uppercase;margin-bottom:18px;display:flex;align-items:center;gap:8px}
.step-n::after{content:"";flex:1;height:1px;background:linear-gradient(90deg,rgba(242,75,75,.3),transparent)}
.step-ico{width:50px;height:50px;border-radius:14px;background:rgba(242,75,75,.12);display:grid;place-items:center;color:var(--accent);margin-bottom:20px;border:1px solid rgba(242,75,75,.2)}
.step-c h3{font-size:20px;font-weight:800;margin-bottom:10px;color:#fff}
.step-c p{font-size:15px;color:var(--muted);line-height:1.65}
.step-arr{position:absolute;right:-36px;top:50%;transform:translateY(-50%);color:rgba(255,255,255,.15);z-index:10}
@media(max-width:880px){.step-arr{display:none}}

/* ── ROLES ── */
.roles-g{display:grid;grid-template-columns:repeat(3,1fr);gap:20px}
@media(max-width:880px){.roles-g{grid-template-columns:1fr}}
.role-c{
  background:var(--card);border:1px solid var(--card-b);border-radius:22px;padding:32px 28px;
  position:relative;overflow:hidden;
  animation:cardFloat 4.5s ease-in-out infinite;
  transition:border-color .3s ease,box-shadow .3s ease;
}
.role-c:hover{
  animation-play-state:paused;
  border-color:rgba(242,75,75,.5);
  box-shadow:
    inset 0 0 60px -20px rgba(242,75,75,.12),
    0 0 0 1px rgba(242,75,75,.18),
    0 28px 56px -20px rgba(242,75,75,.16);
}
.role-c::after{content:"";position:absolute;top:0;left:0;right:0;height:1.5px;background:linear-gradient(90deg,transparent,var(--accent),transparent);opacity:0;transition:opacity .35s}
.role-c:hover::after{opacity:1}
.role-bar{position:absolute;top:0;left:0;right:0;height:3px;border-radius:22px 22px 0 0}
.rc-top{display:flex;align-items:center;gap:13px;margin-bottom:6px}
.rc-ico{width:48px;height:48px;border-radius:14px;display:grid;place-items:center;color:#fff;flex:none}
.rc-name{font-size:21px;font-weight:800;color:#fff}
.rc-tag{font-size:12px;font-weight:700;color:var(--muted);margin-top:2px}
.role-c ul{list-style:none;padding:0;margin:22px 0 0}
.role-c li{display:flex;gap:10px;align-items:flex-start;font-size:14.5px;color:rgba(255,255,255,.65);font-weight:500;padding:8px 0;border-top:1px solid rgba(255,255,255,.07)}
.role-c li:first-child{border-top:0;padding-top:0}
.role-c li svg{flex:none;margin-top:2px;color:var(--accent);opacity:.8}

/* ── IA DARK SECTION ── */
.bg-dark{background:#0D0D0D}
.ai-g{display:grid;grid-template-columns:repeat(2,1fr);gap:20px;max-width:820px;margin:0 auto}
@media(max-width:880px){.ai-g{grid-template-columns:1fr;max-width:100%}}
.ai-dark-c{
  position:relative;border-radius:22px;padding:32px 28px;overflow:hidden;
  background:rgba(255,255,255,.04);border:1px solid rgba(255,255,255,.08);
  transition:transform .25s ease,border-color .25s ease;
}
.ai-dark-c:hover{transform:translateY(-5px);border-color:rgba(242,75,75,.3)}
.ai-dark-c .orb{position:absolute;width:200px;height:200px;border-radius:50%;filter:blur(55px);opacity:.35;top:-80px;right:-40px}
.ai-dark-c .c-ico{position:relative;width:48px;height:48px;border-radius:14px;background:rgba(255,255,255,.08);display:grid;place-items:center;color:var(--accent);margin-bottom:20px;border:1px solid rgba(255,255,255,.1)}
.ai-dark-c h3{position:relative;font-size:20px;font-weight:800;color:#fff;margin-bottom:10px}
.ai-dark-c p{position:relative;font-size:15px;color:rgba(255,255,255,.5);line-height:1.65}
.ai-tag{position:relative;display:inline-flex;align-items:center;gap:7px;margin-top:20px;font-size:12px;font-weight:700;color:var(--accent);background:rgba(242,75,75,.1);border:1px solid rgba(242,75,75,.2);padding:5px 12px;border-radius:999px}

/* ── STATS ── */
.stats-g{display:grid;grid-template-columns:repeat(3,1fr);gap:1px;background:var(--line-d);border:1px solid var(--line-d);border-radius:22px;overflow:hidden;margin-top:64px}
@media(max-width:880px){.stats-g{grid-template-columns:repeat(2,1fr)}}
@media(max-width:480px){.stats-g{grid-template-columns:1fr}}
.stat-b{padding:40px 28px;background:rgba(255,255,255,.025);text-align:center}
.stat-b .sn{font-size:52px;font-weight:900;color:#fff;letter-spacing:-.04em;line-height:1;margin-bottom:8px}
.stat-b .sn em{color:var(--accent);font-style:normal}
.stat-b .sl{font-size:13.5px;font-weight:600;color:rgba(255,255,255,.4)}

/* ── COMPARISON ── */
.comp-g{display:grid;grid-template-columns:1fr 1fr;gap:20px}
@media(max-width:760px){.comp-g{grid-template-columns:1fr}}
.comp-c{border-radius:22px;padding:34px 30px;border:1px solid}
.comp-bad{background:rgba(255,255,255,.03);border-color:rgba(255,255,255,.07)}
.comp-good{background:rgba(242,75,75,.06);border-color:rgba(242,75,75,.25)}
.comp-head{display:flex;align-items:center;gap:12px;margin-bottom:6px}
.comp-head-ico{width:36px;height:36px;border-radius:10px;display:grid;place-items:center;flex:none}
.comp-bad .comp-head-ico{background:rgba(255,255,255,.07);color:rgba(255,255,255,.45)}
.comp-good .comp-head-ico{background:rgba(242,75,75,.18);color:var(--accent)}
.comp-head h3{font-size:20px;font-weight:800}
.comp-bad .comp-head h3{color:rgba(255,255,255,.55)}
.comp-good .comp-head h3{color:#fff}
.comp-sub{font-size:14px;margin-bottom:24px;margin-left:48px}
.comp-bad .comp-sub{color:rgba(255,255,255,.32)}
.comp-good .comp-sub{color:rgba(255,255,255,.5)}
.comp-row{display:flex;align-items:flex-start;gap:10px;padding:10px 0;border-top:1px solid;font-size:14.5px;font-weight:500}
.comp-bad .comp-row{border-color:rgba(255,255,255,.06);color:rgba(255,255,255,.4)}
.comp-good .comp-row{border-color:rgba(242,75,75,.12);color:rgba(255,255,255,.78)}
.comp-row:first-of-type{border-top:0;padding-top:0}
.ci-x{color:rgba(255,255,255,.25);flex:none;margin-top:2px}
.ci-ok{color:var(--accent);flex:none;margin-top:2px}

/* ── FINAL CTA ── */
.cta-final{
  position:relative;overflow:hidden;border-radius:32px;
  background:linear-gradient(145deg,var(--navy-deep) 0%,var(--navy) 100%);
  color:#fff;padding:80px 48px;text-align:center;
}
@media(max-width:768px){.cta-final{padding:56px 24px}}
.cta-final .fo1{position:absolute;width:600px;height:600px;border-radius:50%;background:radial-gradient(circle,rgba(242,75,75,.22),transparent 70%);top:-240px;left:-120px;pointer-events:none}
.cta-final .fo2{position:absolute;width:500px;height:500px;border-radius:50%;background:radial-gradient(circle,rgba(242,75,75,.16),transparent 70%);bottom:-200px;right:-80px;pointer-events:none}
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
.foot{border-top:1px solid rgba(255,255,255,.06);padding:60px 0 48px;background:#0A0A0A}
.foot-in{display:flex;justify-content:space-between;gap:48px;flex-wrap:wrap;align-items:flex-start}
.foot-brand p{font-size:14px;color:rgba(255,255,255,.35);max-width:280px;margin-top:12px;line-height:1.65}
.foot-cols{display:flex;gap:64px;flex-wrap:wrap}
.foot-col h4{font-size:12px;font-weight:800;text-transform:uppercase;letter-spacing:.1em;color:rgba(255,255,255,.5);margin-bottom:16px}
.foot-col a{display:block;font-size:14px;color:rgba(255,255,255,.3);padding:5px 0;transition:color .2s}
.foot-col a:hover{color:rgba(255,255,255,.85)}
.foot-bottom{display:flex;justify-content:space-between;flex-wrap:wrap;gap:12px;margin-top:52px;padding-top:24px;border-top:1px solid rgba(255,255,255,.06);font-size:13px;color:rgba(255,255,255,.22)}
.foot-mark{display:flex;align-items:center;gap:9px;font-weight:900;font-size:19px;letter-spacing:-.03em;color:rgba(255,255,255,.85)}

/* ── REVEAL ── */
.reveal{opacity:0;transform:translateY(24px);transition:opacity .7s ease,transform .7s ease}
.reveal.in{opacity:1;transform:none}
@media(prefers-reduced-motion:reduce){
  .reveal{opacity:1;transform:none;transition:none}
  .ai-row{opacity:1;transform:none}
  .demo-live .blink,.thinking i{animation:none}
  .demo-wrap{animation:none}
  .step-c,.role-c{animation:none}
}
`;

/* ─────────── Logo ─────────── */
function Logo({ size = 34 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 120 120" aria-hidden="true">
      <defs>
        <linearGradient id="vN" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#404040" />
          <stop offset="1" stopColor="#2D2D2D" />
        </linearGradient>
        <linearGradient id="vA" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#F24B4B" />
          <stop offset="1" stopColor="#C43A3A" />
        </linearGradient>
      </defs>
      <path d="M60 44 C53 31 37 29 29 39 C21 49 25 65 60 99 Z" fill="url(#vN)" />
      <path d="M60 44 C67 31 83 29 91 39 C99 49 95 65 60 99 Z" fill="url(#vA)" />
      <circle cx="44" cy="29" r="8.5" fill="url(#vN)" />
      <circle cx="76" cy="26" r="8.5" fill="url(#vA)" />
      <path d="M60 52 L80 67 L80 86 L40 86 L40 67 Z" fill="#F2F2F2" />
      <path d="M37 68 L60 50 L83 68" fill="none" stroke="#2D2D2D" strokeWidth="5" strokeLinejoin="round" strokeLinecap="round" />
      <rect x="54" y="71" width="12" height="13" rx="1.5" fill="#2D2D2D" />
      <line x1="60" y1="71" x2="60" y2="84" stroke="#F2F2F2" strokeWidth="1.6" />
      <line x1="54" y1="77.5" x2="66" y2="77.5" stroke="#F2F2F2" strokeWidth="1.6" />
    </svg>
  );
}

const Wordmark = ({ size = 20 }: { size?: number }) => (
  <div className="mark" style={{ fontSize: size }}>
    <Logo size={size * 1.65} />
    <span>Vecin<span style={{ color: "#F24B4B" }}>OS</span></span>
  </div>
);

/* ─────────── AIDemo ─────────── */
function AIDemo() {
  const [step, setStep] = useState(0);
  const reduce = typeof window !== "undefined" &&
    window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
  useEffect(() => {
    if (reduce) { setStep(3); return; }
    let i = 0;
    const t = setInterval(() => { i = (i + 1) % 6; setStep(Math.min(i, 3)); }, 1550);
    return () => clearInterval(t);
  }, [reduce]);

  return (
    <div style={{ position: "relative" }}>
      <div className="demo-wrap">
        <div className="demo">
          <div className="demo-head">
            <div className="demo-app"><Logo size={17} /> Incidencia · Bloque B</div>
            <div className="demo-live"><span className="blink" /> En vivo</div>
          </div>
          <div className="demo-progress">
            {[0, 1, 2].map((s) => (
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
              <div className="ai-k">Clasificación automática</div>
              <div className="chips">
                <span className="chip">Plomería</span>
                <span className="chip warn">Prioridad alta</span>
              </div>
            </div>
          </div>
          <div className={"ai-row" + (step >= 2 ? " show" : "")}>
            <div className="ai-ico"><Coins size={15} /></div>
            <div>
              <div className="ai-k">Costo estimado</div>
              <div className="ai-v">$380.000 – $450.000 COP</div>
            </div>
          </div>
          <div className={"ai-row" + (step >= 3 ? " show" : "")}>
            <div className="ai-ico ok"><BadgeCheck size={15} /></div>
            <div style={{ width: "100%" }}>
              <div className="ai-k">Administrador notificado</div>
              <div className="admin-notif">
                <div className="admin-av">👤</div>
                <div>
                  <div className="admin-name">Administrador</div>
                  <div className="admin-badge"><BadgeCheck size={9} /> Reporte recibido</div>
                  <div className="admin-meta">
                    <span>Revisando incidencia</span>
                    <span><Bell size={11} /> Notificado</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className={"demo-toast" + (step >= 3 ? " show" : "")}>
            <div className="dt-ico"><Check size={12} /></div>
            <div>
              <small>Reporte registrado · VecinOS</small>
              Tu reporte fue enviado al administrador ✓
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
      bar: "linear-gradient(90deg,#404040,#F24B4B)",
      bg: "linear-gradient(135deg,#2D2D2D,#404040)",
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
      bar: "linear-gradient(90deg,#F24B4B,#F26B5E)",
      bg: "linear-gradient(135deg,#C43A3A,#F24B4B)",
      icon: <Building2 size={22} />,
      name: "Administrador", tag: "Todo el edificio en un panel",
      items: [
        { t: "Panel web con incidencias y unidades", Icon: BarChart3 },
        { t: "Gestión de cobros y estado de cuenta", Icon: CreditCard },
        { t: "Comunicados masivos a todos los residentes", Icon: Megaphone },
        { t: "Historial completo de cada incidencia", Icon: ClipboardList },
        { t: "Clasificación automática con IA", Icon: Bot },
      ],
    },
    {
      bar: "linear-gradient(90deg,#F26B5E,#F29F8D)",
      bg: "linear-gradient(135deg,#D45A50,#F26B5E)",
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
      orb: "#F24B4B",
      icon: <Sparkles size={22} />,
      h: "Clasificación automática",
      p: "La IA lee el reporte del vecino y lo categoriza —plomería, eléctrico, seguridad, aseo— con su nivel de prioridad. Sin formularios eternos.",
      tag: "Entiende lenguaje natural",
    },
    {
      orb: "#F29F8D",
      icon: <BadgeCheck size={22} />,
      h: "Validación de precios",
      p: "Estima el costo justo de cada arreglo y detecta sobrecostos antes de que se aprueben. Transparencia total para la comunidad.",
      tag: "Adiós a los sobrecostos",
    },
  ];

  const compBad = [
    "Grupos de WhatsApp sin orden ni seguimiento",
    "Reportes perdidos entre mensajes y stickers",
    "Sin trazabilidad de incidencias",
    "Comunicación dispersa y costosa",
    "El vecino nunca sabe qué pasó con su reporte",
  ];
  const compGood = [
    "Reportes organizados con seguimiento en tiempo real",
    "Historial completo de cada incidencia",
    "Trazabilidad total desde el reporte hasta el cierre",
    "Comunicados directos a todos los residentes",
    "El vecino ve el estado de su reporte en todo momento",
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
            <a className="btn btn-accent" href="#descargar" style={{ padding: "9px 18px", fontSize: 14 }}>
              Descargar app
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
                <span className="hero-badge-dot"><Sparkles size={12} color="#F24B4B" /></span>
                Comunidad · Conexión · Cuidado
              </div>
              <h1>
                El sistema operativo<br />
                de tu <span className="grad">edificio.</span>
              </h1>
              <p className="hero-lead">
                Los vecinos reportan incidencias desde el celular, la IA las clasifica
                automáticamente y el administrador las gestiona desde un solo panel.
                Se acabaron los grupos de WhatsApp infinitos.
              </p>
              <div className="hero-cta">
                <a className="btn btn-accent btn-lg" href="#descargar">
                  Descargar app <Download size={18} />
                </a>
                <a className="btn btn-glass btn-lg" href="#roles">
                  Ver funciones
                </a>
              </div>
              <div className="hero-trust">
                <div className="trust-avs">
                  {["MF", "JP", "LM", "AB", "CR"].map((i) => (
                    <span key={i} className="trust-av">{i[0]}</span>
                  ))}
                </div>
                <span><strong>Próximamente</strong> en App Store y Google Play</span>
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
              { n: "Paso 01", ic: <Users size={22} />, h: "El vecino reporta",
                p: "Abre la app, describe el problema con foto y ubicación. En segundos el reporte queda registrado y visible para el administrador." },
              { n: "Paso 02", ic: <Sparkles size={22} />, h: "La IA clasifica",
                p: "La inteligencia artificial analiza el reporte, lo categoriza por tipo y prioridad, y estima el costo del arreglo automáticamente." },
              { n: "Paso 03", ic: <BarChart3 size={22} />, h: "El administrador gestiona",
                p: "Recibe la alerta al instante, ve todos los detalles en su panel web y coordina la solución con historial y seguimiento completo." },
            ].map((s, i) => (
              <div className="step-c reveal" key={i} style={{ transitionDelay: `${i * 0.09}s`, animationDelay: `${i * 0.9}s` }}>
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
              <div className="role-c reveal" key={i} style={{ transitionDelay: `${i * 0.09}s`, animationDelay: `${i * 0.75}s` }}>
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

          <div className="stats-g reveal" style={{ marginTop: 72 }}>
            {[
              { n: "127", suf: "+", l: "edificios activos en LATAM" },
              { n: "4.300", suf: "+", l: "vecinos registrados" },
              { n: "98", suf: "%", l: "incidencias resueltas" },
            ].map((s, i) => (
              <div className="stat-b" key={i}>
                <div className="sn">{s.n}<em>{s.suf}</em></div>
                <div className="sl">{s.l}</div>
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
            <h2 style={{ marginTop: 14 }}>¿Por qué cambiar<br />lo que ya &quot;funciona&quot;?</h2>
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

      {/* ── FINAL CTA ── */}
      <section style={{ padding: "0 0 100px" }} id="descargar">
        <div className="wrap">
          <div className="cta-final reveal">
            <div className="fo1" /><div className="fo2" />
            <h2>Tu edificio,<br /><span className="grad">en orden.</span></h2>
            <p>Descarga VecinOS y conecta tu comunidad. Reporta incidencias, recibe avisos y mantente informado —todo desde el celular.</p>
            <div className="btns">
              <a className="btn btn-accent btn-lg" href="#">
                <Download size={18} /> App Store
              </a>
              <a className="btn btn-glass btn-lg" href="#">
                <Download size={18} /> Google Play
              </a>
            </div>
            <div className="trust-badges">
              <span><Check size={13} /> Gratis para vecinos</span>
              <span><Shield size={13} /> Datos protegidos</span>
              <span><Lock size={13} /> Próximamente disponible</span>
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
                <span>Vecin<span style={{ color: "var(--accent)" }}>OS</span></span>
              </div>
              <p>El sistema operativo para comunidades residenciales de LATAM. Comunidad, conexión y cuidado en una sola app.</p>
            </div>
            <div className="foot-cols">
              <div className="foot-col">
                <h4>Producto</h4>
                <a href="#como">Cómo funciona</a>
                <a href="#roles">Funciones</a>
                <a href="#ia">IA integrada</a>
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
