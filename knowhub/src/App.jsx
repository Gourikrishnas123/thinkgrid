import { useState, useEffect } from "react";

// ─── STYLES ──────────────────────────────────────────────────────────────────
const css = `
@import url('https://fonts.googleapis.com/css2?family=Sora:wght@300;400;500;600;700;800&family=Crimson+Pro:wght@400;500;600;700&display=swap');

*,*::before,*::after{box-sizing:border-box;margin:0;padding:0;}
:root{
  --blue:#1a56db;--blue2:#1e40af;--blue-light:#eff6ff;--blue-mid:#bfdbfe;
  --dark:#0f172a;--dark2:#1e293b;--dark3:#334155;
  --text:#0f172a;--text2:#475569;--muted:#94a3b8;
  --surface:#ffffff;--bg:#f8fafc;--border:#e2e8f0;
  --green:#059669;--green-bg:#ecfdf5;
  --amber:#d97706;--amber-bg:#fffbeb;
  --red:#dc2626;--red-bg:#fef2f2;
  --radius:14px;--radius-sm:8px;
  --shadow:0 2px 16px rgba(0,0,0,0.06);
  --shadow-md:0 8px 32px rgba(0,0,0,0.1);
  --shadow-blue:0 8px 32px rgba(26,86,219,0.2);
  --font-display:'Crimson Pro',Georgia,serif;
  --font-body:'Sora',sans-serif;
}
body{font-family:var(--font-body);background:var(--bg);color:var(--text);line-height:1.6;}
::-webkit-scrollbar{width:5px;}
::-webkit-scrollbar-thumb{background:var(--border);border-radius:10px;}

/* ── ANIMATIONS ── */
@keyframes fadeUp{from{opacity:0;transform:translateY(20px);}to{opacity:1;transform:translateY(0);}}
@keyframes fadeIn{from{opacity:0;}to{opacity:1;}}
@keyframes slideIn{from{opacity:0;transform:translateX(-20px);}to{opacity:1;transform:translateX(0);}}
@keyframes pulse{0%,100%{transform:scale(1);}50%{transform:scale(1.05);}}
.fade-up{animation:fadeUp 0.5s ease both;}
.fade-in{animation:fadeIn 0.4s ease both;}

/* ── PUBLIC NAV ── */
.pub-nav{position:fixed;top:0;left:0;right:0;z-index:100;background:rgba(255,255,255,0.95);backdrop-filter:blur(12px);border-bottom:1px solid var(--border);padding:0 5%;}
.pub-nav-inner{max-width:1200px;margin:0 auto;height:64px;display:flex;align-items:center;gap:32px;}
.nav-logo{display:flex;align-items:center;gap:10px;text-decoration:none;}
.nav-logo-mark{width:36px;height:36px;background:var(--blue);border-radius:10px;display:flex;align-items:center;justify-content:center;color:#fff;font-size:18px;font-weight:800;}
.nav-logo-text{font-family:var(--font-display);font-size:22px;font-weight:700;color:var(--dark);}
.nav-links{display:flex;gap:4px;margin-left:auto;}
.nav-link{padding:8px 16px;border-radius:8px;font-size:14px;color:var(--text2);cursor:pointer;font-weight:500;transition:all 0.2s;border:none;background:transparent;font-family:var(--font-body);}
.nav-link:hover{background:var(--blue-light);color:var(--blue);}
.nav-auth{display:flex;gap:8px;margin-left:16px;}
.btn{padding:9px 20px;border-radius:9px;font-size:13.5px;font-family:var(--font-body);cursor:pointer;font-weight:600;border:none;transition:all 0.2s;display:inline-flex;align-items:center;gap:6px;}
.btn-outline{background:transparent;border:1.5px solid var(--border);color:var(--text2);}
.btn-outline:hover{border-color:var(--blue);color:var(--blue);background:var(--blue-light);}
.btn-primary{background:var(--blue);color:#fff;box-shadow:var(--shadow-blue);}
.btn-primary:hover{background:var(--blue2);transform:translateY(-1px);box-shadow:0 12px 40px rgba(26,86,219,0.3);}
.btn-lg{padding:13px 28px;font-size:15px;border-radius:12px;}
.btn-ghost{background:transparent;border:1.5px solid rgba(255,255,255,0.3);color:#fff;}
.btn-ghost:hover{background:rgba(255,255,255,0.1);}
.btn-danger{background:var(--red);color:#fff;}
.btn-success{background:var(--green);color:#fff;}

/* ── HERO ── */
.hero{min-height:100vh;display:flex;align-items:center;padding:100px 5% 60px;background:linear-gradient(135deg,#0f172a 0%,#1e3a8a 50%,#1a56db 100%);position:relative;overflow:hidden;}
.hero::before{content:'';position:absolute;inset:0;background:url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.03'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E");}
.hero-inner{max-width:1200px;margin:0 auto;display:grid;grid-template-columns:1fr 1fr;gap:60px;align-items:center;position:relative;z-index:1;}
.hero-badge{display:inline-flex;align-items:center;gap:6px;background:rgba(255,255,255,0.1);border:1px solid rgba(255,255,255,0.2);color:rgba(255,255,255,0.9);padding:6px 14px;border-radius:20px;font-size:12.5px;font-weight:600;margin-bottom:20px;}
.hero-title{font-family:var(--font-display);font-size:52px;font-weight:700;color:#fff;line-height:1.15;margin-bottom:18px;}
.hero-title span{color:#93c5fd;}
.hero-desc{font-size:16px;color:rgba(255,255,255,0.7);line-height:1.7;margin-bottom:32px;max-width:480px;}
.hero-btns{display:flex;gap:12px;}
.hero-visual{display:flex;align-items:center;justify-content:center;}
.hero-card-stack{position:relative;width:340px;height:340px;}
.h-card{position:absolute;background:rgba(255,255,255,0.1);backdrop-filter:blur(10px);border:1px solid rgba(255,255,255,0.15);border-radius:16px;padding:20px;}
.h-card-1{width:280px;top:0;left:30px;animation:fadeUp 0.6s ease both;}
.h-card-2{width:260px;top:120px;left:0;animation:fadeUp 0.8s ease both;}
.h-card-3{width:240px;top:220px;left:60px;animation:fadeUp 1s ease both;}
.h-card-label{font-size:10px;color:rgba(255,255,255,0.5);text-transform:uppercase;letter-spacing:1px;margin-bottom:6px;}
.h-card-title{font-size:13px;color:#fff;font-weight:600;}
.h-card-meta{font-size:11px;color:rgba(255,255,255,0.5);margin-top:4px;}
.h-card-bar{height:4px;background:rgba(255,255,255,0.1);border-radius:4px;margin-top:10px;overflow:hidden;}
.h-card-bar-fill{height:100%;border-radius:4px;background:linear-gradient(90deg,#60a5fa,#93c5fd);}

/* ── FEATURES ── */
.section{padding:80px 5%;}
.section-inner{max-width:1200px;margin:0 auto;}
.section-label{font-size:12px;font-weight:700;text-transform:uppercase;letter-spacing:2px;color:var(--blue);margin-bottom:10px;}
.section-title{font-family:var(--font-display);font-size:38px;font-weight:700;color:var(--dark);margin-bottom:14px;}
.section-desc{font-size:16px;color:var(--text2);max-width:520px;line-height:1.7;margin-bottom:48px;}
.features-grid{display:grid;grid-template-columns:repeat(4,1fr);gap:20px;}
.feature-card{background:var(--surface);border-radius:var(--radius);padding:28px 22px;box-shadow:var(--shadow);border:1px solid var(--border);transition:all 0.2s;animation:fadeUp 0.5s ease both;}
.feature-card:hover{transform:translateY(-4px);box-shadow:var(--shadow-md);border-color:var(--blue-mid);}
.feature-icon{width:48px;height:48px;border-radius:12px;background:var(--blue-light);display:flex;align-items:center;justify-content:center;font-size:22px;margin-bottom:16px;}
.feature-title{font-size:15px;font-weight:700;color:var(--dark);margin-bottom:8px;}
.feature-desc{font-size:13px;color:var(--text2);line-height:1.6;}

/* ── HOW IT WORKS ── */
.how-section{background:var(--dark);padding:80px 5%;}
.steps-row{display:grid;grid-template-columns:repeat(4,1fr);gap:24px;position:relative;}
.steps-row::before{content:'';position:absolute;top:28px;left:10%;right:10%;height:2px;background:linear-gradient(90deg,var(--blue),#60a5fa);z-index:0;}
.step-card{background:rgba(255,255,255,0.05);border:1px solid rgba(255,255,255,0.08);border-radius:var(--radius);padding:28px 20px;text-align:center;position:relative;z-index:1;animation:fadeUp 0.5s ease both;}
.step-num{width:56px;height:56px;border-radius:50%;background:var(--blue);display:flex;align-items:center;justify-content:center;font-size:20px;font-weight:800;color:#fff;margin:0 auto 16px;font-family:var(--font-display);box-shadow:var(--shadow-blue);}
.step-title{font-size:14px;font-weight:700;color:#fff;margin-bottom:8px;}
.step-desc{font-size:12.5px;color:rgba(255,255,255,0.5);line-height:1.6;}

/* ── FOOTER ── */
.footer{background:var(--dark2);padding:48px 5% 28px;}
.footer-inner{max-width:1200px;margin:0 auto;}
.footer-grid{display:grid;grid-template-columns:2fr 1fr 1fr 1fr;gap:40px;margin-bottom:40px;}
.footer-brand .fb-logo{display:flex;align-items:center;gap:10px;margin-bottom:14px;}
.footer-brand p{font-size:13px;color:rgba(255,255,255,0.4);line-height:1.7;}
.footer-col h4{font-size:12px;font-weight:700;text-transform:uppercase;letter-spacing:1.5px;color:rgba(255,255,255,0.3);margin-bottom:14px;}
.footer-col a{display:block;font-size:13px;color:rgba(255,255,255,0.5);margin-bottom:8px;cursor:pointer;transition:color 0.2s;}
.footer-col a:hover{color:#fff;}
.footer-bottom{border-top:1px solid rgba(255,255,255,0.07);padding-top:20px;display:flex;justify-content:space-between;align-items:center;}
.footer-bottom p{font-size:12px;color:rgba(255,255,255,0.3);}

/* ── AUTH ── */
.auth-page{min-height:100vh;background:linear-gradient(135deg,#0f172a,#1e3a8a);display:flex;align-items:center;justify-content:center;padding:40px 20px;}
.auth-card{background:#fff;border-radius:20px;padding:40px;width:100%;max-width:440px;box-shadow:0 24px 80px rgba(0,0,0,0.3);animation:fadeUp 0.4s ease;}
.auth-logo{display:flex;align-items:center;gap:10px;justify-content:center;margin-bottom:28px;}
.auth-title{font-family:var(--font-display);font-size:26px;font-weight:700;text-align:center;margin-bottom:6px;}
.auth-sub{font-size:13.5px;color:var(--text2);text-align:center;margin-bottom:28px;}
.form-group{margin-bottom:16px;}
.form-label{font-size:12.5px;font-weight:600;color:var(--dark3);margin-bottom:6px;display:block;}
.form-input{width:100%;border:1.5px solid var(--border);border-radius:9px;padding:11px 14px;font-family:var(--font-body);font-size:14px;color:var(--text);outline:none;transition:all 0.2s;background:var(--bg);}
.form-input:focus{border-color:var(--blue);background:#fff;box-shadow:0 0 0 3px rgba(26,86,219,0.1);}
select.form-input{cursor:pointer;}
.form-row{display:grid;grid-template-columns:1fr 1fr;gap:12px;}
.auth-footer{text-align:center;margin-top:20px;font-size:13px;color:var(--text2);}
.auth-footer span{color:var(--blue);cursor:pointer;font-weight:600;}
.auth-footer span:hover{text-decoration:underline;}

/* ── APP LAYOUT ── */
.app-layout{display:flex;min-height:100vh;}
.sidebar{width:240px;min-width:240px;background:var(--dark2);display:flex;flex-direction:column;padding:0;position:sticky;top:0;height:100vh;overflow-y:auto;}
.sidebar-logo{display:flex;align-items:center;gap:10px;padding:24px 20px 20px;}
.sidebar-user{margin:0 12px 16px;background:rgba(255,255,255,0.06);border:1px solid rgba(255,255,255,0.08);border-radius:12px;padding:12px;}
.su-name{color:#fff;font-size:13px;font-weight:600;}
.su-role{font-size:11px;color:var(--muted);margin-top:2px;}
.sidebar-nav{padding:0 8px;flex:1;}
.sidebar-section{font-size:10px;text-transform:uppercase;letter-spacing:2px;color:#3d4f6a;padding:12px 12px 6px;font-weight:700;}
.sidebar-item{display:flex;align-items:center;gap:10px;padding:10px 12px;border-radius:10px;font-size:13.5px;color:#7a8cad;cursor:pointer;transition:all 0.18s;font-weight:500;margin-bottom:2px;}
.sidebar-item:hover{background:rgba(255,255,255,0.06);color:#fff;}
.sidebar-item.active{background:rgba(26,86,219,0.2);color:#60a5fa;}
.sidebar-item .si-icon{font-size:16px;width:22px;text-align:center;}
.sidebar-footer{padding:16px 12px;border-top:1px solid rgba(255,255,255,0.07);}
.app-main{flex:1;overflow-y:auto;height:100vh;}

/* ── APP HEADER ── */
.app-header{background:#fff;border-bottom:1px solid var(--border);padding:0 28px;height:64px;display:flex;align-items:center;gap:16px;position:sticky;top:0;z-index:50;}
.app-header h2{font-family:var(--font-display);font-size:20px;font-weight:700;}
.header-search{flex:1;max-width:400px;margin-left:20px;position:relative;}
.header-search input{width:100%;border:1.5px solid var(--border);border-radius:10px;padding:9px 14px 9px 38px;font-family:var(--font-body);font-size:13.5px;outline:none;background:var(--bg);transition:all 0.2s;}
.header-search input:focus{border-color:var(--blue);background:#fff;}
.header-search-icon{position:absolute;left:12px;top:50%;transform:translateY(-50%);color:var(--muted);font-size:14px;}
.header-right{margin-left:auto;display:flex;align-items:center;gap:12px;}
.notif-btn{width:38px;height:38px;border-radius:10px;background:var(--bg);border:1.5px solid var(--border);display:flex;align-items:center;justify-content:center;cursor:pointer;font-size:16px;position:relative;transition:all 0.2s;}
.notif-btn:hover{border-color:var(--blue);background:var(--blue-light);}
.notif-dot{position:absolute;top:6px;right:6px;width:8px;height:8px;border-radius:50%;background:var(--red);border:2px solid #fff;}
.page-content{padding:28px;}

/* ── DASHBOARD ── */
.welcome-banner{background:linear-gradient(135deg,var(--dark2),var(--blue2));border-radius:var(--radius);padding:28px 32px;margin-bottom:24px;color:#fff;position:relative;overflow:hidden;}
.welcome-banner::after{content:'🎓';position:absolute;right:32px;top:50%;transform:translateY(-50%);font-size:64px;opacity:0.15;}
.wb-greeting{font-size:13px;color:rgba(255,255,255,0.6);margin-bottom:4px;}
.wb-title{font-family:var(--font-display);font-size:26px;font-weight:700;margin-bottom:8px;}
.wb-desc{font-size:13.5px;color:rgba(255,255,255,0.6);}
.stats-row{display:grid;grid-template-columns:repeat(3,1fr);gap:16px;margin-bottom:24px;}
.stat-card{background:var(--surface);border-radius:var(--radius);padding:20px 22px;box-shadow:var(--shadow);border:1px solid var(--border);display:flex;align-items:center;gap:16px;animation:fadeUp 0.4s ease both;}
.stat-icon{width:48px;height:48px;border-radius:12px;display:flex;align-items:center;justify-content:center;font-size:22px;flex-shrink:0;}
.stat-val{font-family:var(--font-display);font-size:28px;font-weight:700;line-height:1;}
.stat-label{font-size:12px;color:var(--muted);margin-top:3px;font-weight:500;}
.dash-grid{display:grid;grid-template-columns:1fr 1fr;gap:20px;}
.dash-card{background:var(--surface);border-radius:var(--radius);padding:20px;box-shadow:var(--shadow);border:1px solid var(--border);}
.dash-card-title{font-size:14px;font-weight:700;margin-bottom:16px;display:flex;align-items:center;justify-content:space-between;}
.dash-card-title span{font-size:12px;color:var(--blue);cursor:pointer;font-weight:600;}

/* ── RESOURCE CARD ── */
.resource-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:16px;}
.resource-card{background:var(--surface);border-radius:var(--radius);padding:20px;box-shadow:var(--shadow);border:1px solid var(--border);transition:all 0.2s;animation:fadeUp 0.4s ease both;cursor:pointer;}
.resource-card:hover{transform:translateY(-3px);box-shadow:var(--shadow-md);border-color:var(--blue-mid);}
.rc-type{display:inline-flex;align-items:center;gap:5px;font-size:11px;font-weight:700;padding:3px 10px;border-radius:20px;margin-bottom:12px;}
.rc-title{font-size:14px;font-weight:700;margin-bottom:6px;line-height:1.4;}
.rc-subject{font-size:12px;color:var(--muted);margin-bottom:10px;}
.rc-meta{display:flex;align-items:center;gap:8px;font-size:11.5px;color:var(--muted);margin-bottom:14px;}
.rc-footer{display:flex;align-items:center;justify-content:space-between;padding-top:12px;border-top:1px solid var(--border);}
.rc-uploader{display:flex;align-items:center;gap:6px;font-size:12px;color:var(--text2);}
.rc-avatar{width:22px;height:22px;border-radius:50%;background:var(--blue);display:flex;align-items:center;justify-content:center;color:#fff;font-size:9px;font-weight:700;}

/* ── FILTERS ── */
.filters-bar{display:flex;gap:10px;margin-bottom:20px;flex-wrap:wrap;}
.filter-select{border:1.5px solid var(--border);border-radius:9px;padding:8px 14px;font-family:var(--font-body);font-size:13px;color:var(--text);outline:none;background:var(--surface);cursor:pointer;transition:all 0.2s;}
.filter-select:focus{border-color:var(--blue);}

/* ── DISCUSSIONS ── */
.question-list{display:flex;flex-direction:column;gap:12px;}
.question-card{background:var(--surface);border-radius:var(--radius);padding:18px 20px;box-shadow:var(--shadow);border:1px solid var(--border);transition:all 0.2s;cursor:pointer;animation:fadeUp 0.4s ease both;}
.question-card:hover{border-color:var(--blue-mid);box-shadow:var(--shadow-md);}
.qc-header{display:flex;align-items:flex-start;gap:12px;margin-bottom:10px;}
.qc-votes{text-align:center;min-width:40px;}
.qc-vote-num{font-size:18px;font-weight:700;font-family:var(--font-display);color:var(--dark);}
.qc-vote-label{font-size:10px;color:var(--muted);}
.qc-title{font-size:15px;font-weight:700;line-height:1.4;margin-bottom:4px;}
.qc-title:hover{color:var(--blue);}
.qc-excerpt{font-size:13px;color:var(--text2);line-height:1.6;}
.qc-footer{display:flex;align-items:center;gap:12px;padding-top:10px;border-top:1px solid var(--border);}
.qc-tag{font-size:11px;background:var(--blue-light);color:var(--blue);padding:2px 9px;border-radius:20px;font-weight:600;}
.qc-replies{font-size:12px;color:var(--muted);margin-left:auto;}
.qc-asker{font-size:12px;color:var(--text2);}

/* ── UPLOAD FORM ── */
.upload-form-card{background:var(--surface);border-radius:var(--radius);padding:32px;max-width:600px;box-shadow:var(--shadow);border:1px solid var(--border);}
.upload-zone{border:2px dashed var(--border);border-radius:12px;padding:40px;text-align:center;cursor:pointer;transition:all 0.2s;background:var(--bg);margin-bottom:16px;}
.upload-zone:hover{border-color:var(--blue);background:var(--blue-light);}
.upload-zone-icon{font-size:40px;margin-bottom:12px;}
.upload-zone-text{font-size:14px;font-weight:600;color:var(--text2);margin-bottom:4px;}
.upload-zone-sub{font-size:12px;color:var(--muted);}

/* ── PROFILE ── */
.profile-hero{background:linear-gradient(135deg,var(--dark2),var(--blue2));border-radius:var(--radius);padding:32px;margin-bottom:20px;color:#fff;display:flex;gap:24px;align-items:center;}
.profile-avatar{width:80px;height:80px;border-radius:50%;background:linear-gradient(135deg,#60a5fa,#93c5fd);display:flex;align-items:center;justify-content:center;font-size:28px;font-weight:800;color:#fff;border:3px solid rgba(255,255,255,0.2);flex-shrink:0;}
.profile-info h2{font-family:var(--font-display);font-size:24px;font-weight:700;margin-bottom:4px;}
.profile-info p{font-size:13px;color:rgba(255,255,255,0.6);}
.profile-stats-row{display:flex;gap:24px;margin-top:16px;}
.ps-item{text-align:center;}
.ps-val{font-family:var(--font-display);font-size:22px;font-weight:700;}
.ps-label{font-size:11px;color:rgba(255,255,255,0.5);}
.tabs-bar{display:flex;gap:4px;background:var(--surface);padding:4px;border-radius:12px;box-shadow:var(--shadow);margin-bottom:20px;border:1px solid var(--border);}
.tab-btn{padding:8px 20px;border-radius:9px;font-size:13px;cursor:pointer;color:var(--muted);font-weight:600;transition:all 0.2s;border:none;background:transparent;font-family:var(--font-body);}
.tab-btn.active{background:var(--blue);color:#fff;}

/* ── SMALL ITEMS ── */
.small-resource-row{display:flex;align-items:center;gap:12px;padding:10px 0;border-bottom:1px solid var(--border);}
.small-resource-row:last-child{border-bottom:none;}
.sr-icon{width:36px;height:36px;border-radius:9px;background:var(--blue-light);display:flex;align-items:center;justify-content:center;font-size:16px;flex-shrink:0;}
.sr-title{font-size:13px;font-weight:600;}
.sr-sub{font-size:11px;color:var(--muted);margin-top:2px;}
.sr-badge{margin-left:auto;font-size:11px;padding:3px 9px;border-radius:20px;font-weight:600;}
.badge-new{background:var(--green-bg);color:var(--green);}
.badge-hot{background:var(--amber-bg);color:var(--amber);}
.badge-pdf{background:var(--red-bg);color:var(--red);}

/* ── DISCUSSION DETAIL ── */
.question-detail{background:var(--surface);border-radius:var(--radius);padding:28px;box-shadow:var(--shadow);border:1px solid var(--border);margin-bottom:16px;}
.answer-card{background:var(--bg);border-radius:var(--radius);padding:20px;border:1px solid var(--border);margin-bottom:12px;}
.answer-card.accepted{border-color:var(--green);background:var(--green-bg);}
.accepted-badge{display:inline-flex;align-items:center;gap:4px;background:var(--green);color:#fff;font-size:11px;font-weight:700;padding:3px 10px;border-radius:20px;margin-bottom:8px;}
.reply-box{background:var(--surface);border-radius:var(--radius);padding:20px;box-shadow:var(--shadow);border:1px solid var(--border);}
.reply-textarea{width:100%;border:1.5px solid var(--border);border-radius:9px;padding:12px 14px;font-family:var(--font-body);font-size:14px;resize:vertical;min-height:100px;outline:none;transition:all 0.2s;}
.reply-textarea:focus{border-color:var(--blue);}

/* ── ADMIN ── */
.admin-table{width:100%;border-collapse:collapse;}
.admin-table th{text-align:left;padding:10px 14px;font-size:11.5px;font-weight:700;text-transform:uppercase;letter-spacing:0.5px;color:var(--muted);border-bottom:2px solid var(--border);}
.admin-table td{padding:12px 14px;font-size:13.5px;border-bottom:1px solid var(--border);vertical-align:middle;}
.admin-table tr:hover td{background:var(--bg);}
.status-badge{display:inline-flex;align-items:center;gap:4px;font-size:11.5px;font-weight:700;padding:3px 10px;border-radius:20px;}
.status-active{background:var(--green-bg);color:var(--green);}
.status-pending{background:var(--amber-bg);color:var(--amber);}
.status-rejected{background:var(--red-bg);color:var(--red);}
`;

// ─── MOCK DATA ────────────────────────────────────────────────────────────────
const RESOURCES = [
  { id:1, title:"Data Structures Complete Notes", subject:"Computer Science", semester:"3rd", dept:"Engineering", uploader:"Rahul M.", type:"PDF", size:"2.4 MB", date:"Feb 28", downloads:142, typeColor:"#red" },
  { id:2, title:"Organic Chemistry Reactions Guide", subject:"Chemistry", semester:"2nd", dept:"Science", uploader:"Priya K.", type:"PDF", size:"3.1 MB", date:"Feb 26", downloads:89, typeColor:"green" },
  { id:3, title:"Calculus Problem Set — Integration", subject:"Mathematics", semester:"1st", dept:"All", uploader:"Amit S.", type:"DOC", size:"1.2 MB", date:"Feb 25", downloads:203, typeColor:"blue" },
  { id:4, title:"Microeconomics Lecture Slides", subject:"Economics", semester:"4th", dept:"Commerce", uploader:"Neha R.", type:"PPT", size:"5.8 MB", date:"Feb 22", downloads:67, typeColor:"amber" },
  { id:5, title:"Digital Electronics Lab Manual", subject:"Electronics", semester:"3rd", dept:"Engineering", uploader:"Vikram T.", type:"PDF", size:"4.2 MB", date:"Feb 20", downloads:118, typeColor:"red" },
  { id:6, title:"Indian History — Modern Period", subject:"History", semester:"2nd", dept:"Arts", uploader:"Deepa L.", type:"PDF", size:"2.8 MB", date:"Feb 18", downloads:95, typeColor:"purple" },
];

const QUESTIONS = [
  { id:1, title:"How does dynamic programming differ from greedy algorithms?", excerpt:"I understand both approaches solve optimization problems, but I'm confused about when to use which one...", asker:"Arjun K.", tags:["#algorithms","#dp"], replies:12, votes:24, time:"3 hours ago" },
  { id:2, title:"What's the best way to balance equations in organic chemistry?", excerpt:"I keep making mistakes when balancing complex organic reactions. Is there a systematic approach?", asker:"Sneha P.", tags:["#chemistry","#organic"], replies:8, votes:15, time:"6 hours ago" },
  { id:3, title:"Difference between definite and indefinite integrals?", excerpt:"My professor explained it but I still don't get the geometric interpretation clearly...", asker:"Rohan V.", tags:["#maths","#calculus"], replies:19, votes:31, time:"1 day ago" },
  { id:4, title:"How to prepare for university entrance exams effectively?", excerpt:"Looking for a study strategy that helps cover all subjects without burning out...", asker:"Kavya M.", tags:["#studytips","#exams"], replies:27, votes:48, time:"2 days ago" },
];

const USERS_ADMIN = [
  { id:1, name:"Arjun Kumar", email:"arjun@university.edu", dept:"Engineering", uploads:12, status:"active", joined:"Jan 2025" },
  { id:2, name:"Sneha Patel", email:"sneha@university.edu", dept:"Science", uploads:8, status:"active", joined:"Jan 2025" },
  { id:3, name:"Rohan Verma", email:"rohan@university.edu", dept:"Commerce", uploads:3, status:"pending", joined:"Feb 2025" },
  { id:4, name:"Kavya Menon", email:"kavya@university.edu", dept:"Arts", uploads:5, status:"active", joined:"Feb 2025" },
];

const PENDING_RESOURCES = [
  { id:1, title:"Physics Wave Optics Notes", subject:"Physics", uploader:"Rohan V.", date:"Mar 1", size:"3.2 MB" },
  { id:2, title:"Business Law Case Studies", subject:"Law", uploader:"Meera S.", date:"Feb 28", size:"1.8 MB" },
];

// ─── COMPONENTS ──────────────────────────────────────────────────────────────

// PUBLIC PAGES
const PublicNav = ({ setPage }) => (
  <nav className="pub-nav">
    <div className="pub-nav-inner">
      <div className="nav-logo" onClick={() => setPage("home")}>
        <div className="nav-logo-mark">T</div>
        <span className="nav-logo-text">ThinkGrid</span>
      </div>
      <div className="nav-links">
        {["Home","Resources","Discussions","About"].map(l => (
          <button key={l} className="nav-link">{l}</button>
        ))}
      </div>
      <div className="nav-auth">
        <button className="btn btn-outline" onClick={() => setPage("login")}>Login</button>
        <button className="btn btn-primary" onClick={() => setPage("register")}>Register</button>
      </div>
    </div>
  </nav>
);

const HomePage = ({ setPage }) => (
  <>
    <PublicNav setPage={setPage} />

    {/* HERO */}
    <section className="hero">
      <div className="hero-inner">
        <div className="fade-up">
          <div className="hero-badge">🎓 For University Students</div>
          <h1 className="hero-title">Bridging the <span>Academic Knowledge</span> Gap</h1>
          <p className="hero-desc">ThinkGrid connects students to share notes, resources, and academic discussions — making quality education accessible to everyone at your university.</p>
          <div className="hero-btns">
            <button className="btn btn-primary btn-lg" onClick={() => setPage("register")}>Get Started Free</button>
            <button className="btn btn-ghost btn-lg" onClick={() => setPage("login")}>Explore Resources →</button>
          </div>
        </div>
        <div className="hero-visual">
          <div className="hero-card-stack">
            <div className="h-card h-card-1">
              <div className="h-card-label">📚 Latest Resource</div>
              <div className="h-card-title">Data Structures Complete Notes</div>
              <div className="h-card-meta">Computer Science · Semester 3 · 142 downloads</div>
              <div className="h-card-bar"><div className="h-card-bar-fill" style={{width:"78%"}} /></div>
            </div>
            <div className="h-card h-card-2">
              <div className="h-card-label">💬 Trending Discussion</div>
              <div className="h-card-title">Dynamic Programming vs Greedy</div>
              <div className="h-card-meta">24 votes · 12 replies · 3 hours ago</div>
              <div className="h-card-bar"><div className="h-card-bar-fill" style={{width:"55%"}} /></div>
            </div>
            <div className="h-card h-card-3">
              <div className="h-card-label">👥 Active Students</div>
              <div className="h-card-title">1,240+ students sharing knowledge</div>
              <div className="h-card-meta">Across 8 departments</div>
              <div className="h-card-bar"><div className="h-card-bar-fill" style={{width:"90%"}} /></div>
            </div>
          </div>
        </div>
      </div>
    </section>

    {/* FEATURES */}
    <section className="section" style={{background:"#fff"}}>
      <div className="section-inner">
        <div className="section-label">Why ThinkGrid</div>
        <h2 className="section-title">Everything you need to excel academically</h2>
        <p className="section-desc">A complete platform built by students, for students — with all the tools you need to share, learn, and collaborate.</p>
        <div className="features-grid">
          {[
            { icon:"📁", title:"Organized Resources", desc:"Browse study materials by semester, subject, and department. Find exactly what you need." },
            { icon:"💬", title:"Discussion Forums", desc:"Ask questions, share insights, and get answers from peers and seniors." },
            { icon:"🤝", title:"Peer Collaboration", desc:"Connect with classmates, form study groups, and work on projects together." },
            { icon:"🛡️", title:"Secure Moderation", desc:"All uploaded content is reviewed to ensure quality and academic integrity." },
          ].map((f, i) => (
            <div key={f.title} className="feature-card" style={{animationDelay:`${i*0.1}s`}}>
              <div className="feature-icon">{f.icon}</div>
              <div className="feature-title">{f.title}</div>
              <div className="feature-desc">{f.desc}</div>
            </div>
          ))}
        </div>
      </div>
    </section>

    {/* HOW IT WORKS */}
    <section className="how-section">
      <div className="section-inner">
        <div className="section-label" style={{color:"#60a5fa"}}>Simple Process</div>
        <h2 className="section-title" style={{color:"#fff"}}>How ThinkGrid Works</h2>
        <p className="section-desc" style={{color:"rgba(255,255,255,0.5)"}}>Get started in minutes and transform how you study.</p>
        <div className="steps-row">
          {[
            { n:1, title:"Register Account", desc:"Sign up with your university email and complete your profile." },
            { n:2, title:"Upload Materials", desc:"Share your notes, assignments, and study guides with peers." },
            { n:3, title:"Join Discussions", desc:"Ask questions and participate in academic discussions." },
            { n:4, title:"Improve Performance", desc:"Access quality resources and boost your academic results." },
          ].map((s, i) => (
            <div key={s.n} className="step-card" style={{animationDelay:`${i*0.1}s`}}>
              <div className="step-num">{s.n}</div>
              <div className="step-title">{s.title}</div>
              <div className="step-desc">{s.desc}</div>
            </div>
          ))}
        </div>
      </div>
    </section>

    {/* FOOTER */}
    <footer className="footer">
      <div className="footer-inner">
        <div className="footer-grid">
          <div className="footer-brand">
            <div className="fb-logo">
              <div className="nav-logo-mark">T</div>
              <span style={{fontFamily:"var(--font-display)",fontSize:18,color:"#fff",fontWeight:700}}>ThinkGrid</span>
            </div>
            <p>Empowering university students to share knowledge and achieve academic excellence together.</p>
          </div>
          {[
            { title:"Platform", links:["Resources","Discussions","Upload","Dashboard"] },
            { title:"Support", links:["Help Center","Contact Us","Report Issue","Guidelines"] },
            { title:"Legal", links:["Privacy Policy","Terms of Use","Cookie Policy","Academic Policy"] },
          ].map(col => (
            <div key={col.title} className="footer-col">
              <h4>{col.title}</h4>
              {col.links.map(l => <a key={l}>{l}</a>)}
            </div>
          ))}
        </div>
        <div className="footer-bottom">
          <p>© 2025 ThinkGrid. All rights reserved.</p>
          <p>Built for university students everywhere 🎓</p>
        </div>
      </div>
    </footer>
  </>
);

const LoginPage = ({ setPage, setLoggedIn }) => {
  const [form, setForm] = useState({ email:"", password:"" });
  const handleLogin = () => { if(form.email && form.password) setLoggedIn(true); };
  return (
    <div className="auth-page">
      <div className="auth-card">
        <div className="auth-logo">
          <div className="nav-logo-mark" style={{width:44,height:44,fontSize:22}}>T</div>
          <span style={{fontFamily:"var(--font-display)",fontSize:24,fontWeight:700}}>ThinkGrid</span>
        </div>
        <div className="auth-title">Welcome back</div>
        <div className="auth-sub">Sign in to access your academic resources</div>
        <div className="form-group">
          <label className="form-label">University Email</label>
          <input className="form-input" type="email" placeholder="your@university.edu" value={form.email} onChange={e=>setForm({...form,email:e.target.value})} />
        </div>
        <div className="form-group">
          <label className="form-label">Password</label>
          <input className="form-input" type="password" placeholder="••••••••" value={form.password} onChange={e=>setForm({...form,password:e.target.value})} />
        </div>
        <button className="btn btn-primary" style={{width:"100%",justifyContent:"center",padding:"12px"}} onClick={handleLogin}>Sign In →</button>
        <div className="auth-footer">
          Don't have an account? <span onClick={()=>setPage("register")}>Register here</span>
        </div>
        <div style={{textAlign:"center",marginTop:16}}>
          <span style={{fontSize:12,color:"var(--muted)",cursor:"pointer"}} onClick={()=>setLoggedIn(true)}>
            🔧 Demo: Click here to enter without credentials
          </span>
        </div>
      </div>
    </div>
  );
};

const RegisterPage = ({ setPage, setLoggedIn }) => {
  const [form, setForm] = useState({ name:"", email:"", university:"", dept:"", password:"", confirm:"" });
  return (
    <div className="auth-page">
      <div className="auth-card" style={{maxWidth:500}}>
        <div className="auth-logo">
          <div className="nav-logo-mark" style={{width:44,height:44,fontSize:22}}>T</div>
          <span style={{fontFamily:"var(--font-display)",fontSize:24,fontWeight:700}}>ThinkGrid</span>
        </div>
        <div className="auth-title">Create Account</div>
        <div className="auth-sub">Join thousands of students sharing knowledge</div>
        <div className="form-row">
          <div className="form-group">
            <label className="form-label">Full Name</label>
            <input className="form-input" placeholder="Your name" value={form.name} onChange={e=>setForm({...form,name:e.target.value})} />
          </div>
          <div className="form-group">
            <label className="form-label">University Email</label>
            <input className="form-input" type="email" placeholder="your@university.edu" value={form.email} onChange={e=>setForm({...form,email:e.target.value})} />
          </div>
        </div>
        <div className="form-row">
          <div className="form-group">
            <label className="form-label">University</label>
            <input className="form-input" placeholder="University name" value={form.university} onChange={e=>setForm({...form,university:e.target.value})} />
          </div>
          <div className="form-group">
            <label className="form-label">Department</label>
            <select className="form-input" value={form.dept} onChange={e=>setForm({...form,dept:e.target.value})}>
              <option value="">Select dept</option>
              {["Engineering","Science","Commerce","Arts","Law","Medicine"].map(d=><option key={d}>{d}</option>)}
            </select>
          </div>
        </div>
        <div className="form-row">
          <div className="form-group">
            <label className="form-label">Password</label>
            <input className="form-input" type="password" placeholder="••••••••" value={form.password} onChange={e=>setForm({...form,password:e.target.value})} />
          </div>
          <div className="form-group">
            <label className="form-label">Confirm Password</label>
            <input className="form-input" type="password" placeholder="••••••••" value={form.confirm} onChange={e=>setForm({...form,confirm:e.target.value})} />
          </div>
        </div>
        <button className="btn btn-primary" style={{width:"100%",justifyContent:"center",padding:"12px"}} onClick={()=>setLoggedIn(true)}>Create Account →</button>
        <div className="auth-footer">
          Already have an account? <span onClick={()=>setPage("login")}>Sign in</span>
        </div>
      </div>
    </div>
  );
};

// APP LAYOUT
const Sidebar = ({ activePage, setActivePage, setLoggedIn, isAdmin, setIsAdmin }) => {
  const navItems = [
    { id:"dashboard", label:"Dashboard", icon:"🏠" },
    { id:"resources", label:"Resources", icon:"📚" },
    { id:"upload", label:"Upload Resource", icon:"⬆️" },
    { id:"discussions", label:"Discussions", icon:"💬" },
    { id:"profile", label:"My Profile", icon:"👤" },
  ];
  return (
    <aside className="sidebar">
      <div className="sidebar-logo">
        <div className="nav-logo-mark">T</div>
        <span style={{fontFamily:"var(--font-display)",fontSize:20,color:"#fff",fontWeight:700}}>ThinkGrid</span>
      </div>
      <div className="sidebar-user">
        <div className="su-name">Arjun Kumar</div>
        <div className="su-role">Engineering · Semester 3</div>
      </div>
      <div className="sidebar-nav">
        <div className="sidebar-section">Main Menu</div>
        {navItems.map(n => (
          <div key={n.id} className={`sidebar-item ${activePage===n.id?"active":""}`} onClick={()=>setActivePage(n.id)}>
            <span className="si-icon">{n.icon}</span>{n.label}
          </div>
        ))}
        <div className="sidebar-section">Admin</div>
        <div className={`sidebar-item ${activePage==="admin"?"active":""}`} onClick={()=>setActivePage("admin")}>
          <span className="si-icon">⚙️</span>Admin Panel
        </div>
      </div>
      <div className="sidebar-footer">
        <div className="sidebar-item" onClick={()=>setLoggedIn(false)}>
          <span className="si-icon">🚪</span>Logout
        </div>
      </div>
    </aside>
  );
};

const AppHeader = ({ title }) => (
  <div className="app-header">
    <h2>{title}</h2>
    <div className="header-search">
      <span className="header-search-icon">🔍</span>
      <input placeholder="Search resources, discussions…" />
    </div>
    <div className="header-right">
      <div className="notif-btn">🔔<div className="notif-dot"/></div>
      <div style={{width:36,height:36,borderRadius:"50%",background:"linear-gradient(135deg,#1a56db,#60a5fa)",display:"flex",alignItems:"center",justifyContent:"center",color:"#fff",fontSize:13,fontWeight:700,cursor:"pointer"}}>AK</div>
    </div>
  </div>
);

// DASHBOARD
const DashboardPage = ({ setActivePage }) => (
  <div className="page-content">
    <div className="welcome-banner fade-up">
      <div className="wb-greeting">Good morning 👋</div>
      <div className="wb-title">Welcome back, Arjun!</div>
      <div className="wb-desc">You have 3 new notifications and 2 unread discussion replies today.</div>
    </div>
    <div className="stats-row">
      {[
        { icon:"📄", val:"1,240", label:"Total Resources", bg:"#eff6ff", iconBg:"#dbeafe" },
        { icon:"💬", val:"48", label:"Active Discussions", bg:"#ecfdf5", iconBg:"#d1fae5" },
        { icon:"⬆️", val:"12", label:"My Uploads", bg:"#fffbeb", iconBg:"#fde68a" },
      ].map((s,i) => (
        <div key={s.label} className="stat-card" style={{animationDelay:`${i*0.1}s`}}>
          <div className="stat-icon" style={{background:s.iconBg}}>{s.icon}</div>
          <div>
            <div className="stat-val">{s.val}</div>
            <div className="stat-label">{s.label}</div>
          </div>
        </div>
      ))}
    </div>
    <div className="dash-grid">
      <div className="dash-card">
        <div className="dash-card-title">Recent Resources <span onClick={()=>setActivePage("resources")}>View all →</span></div>
        {RESOURCES.slice(0,4).map(r => (
          <div key={r.id} className="small-resource-row">
            <div className="sr-icon">📄</div>
            <div>
              <div className="sr-title">{r.title}</div>
              <div className="sr-sub">{r.subject} · {r.semester} Sem</div>
            </div>
            <span className="sr-badge badge-new">{r.type}</span>
          </div>
        ))}
      </div>
      <div className="dash-card">
        <div className="dash-card-title">Trending Discussions <span onClick={()=>setActivePage("discussions")}>View all →</span></div>
        {QUESTIONS.slice(0,4).map(q => (
          <div key={q.id} className="small-resource-row">
            <div className="sr-icon">💬</div>
            <div>
              <div className="sr-title" style={{fontSize:12}}>{q.title}</div>
              <div className="sr-sub">{q.replies} replies · {q.votes} votes</div>
            </div>
            <span className="sr-badge badge-hot">🔥</span>
          </div>
        ))}
      </div>
    </div>
  </div>
);

// RESOURCES
const ResourcesPage = () => {
  const [search, setSearch] = useState("");
  const [sem, setSem] = useState("");
  const [dept, setDept] = useState("");
  const filtered = RESOURCES.filter(r =>
    r.title.toLowerCase().includes(search.toLowerCase()) &&
    (sem === "" || r.semester === sem) &&
    (dept === "" || r.dept === dept)
  );
  const typeColors = { PDF:{ bg:"#fef2f2", color:"#dc2626" }, DOC:{ bg:"#eff6ff", color:"#1a56db" }, PPT:{ bg:"#fffbeb", color:"#d97706" } };
  return (
    <div className="page-content">
      <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:20}}>
        <div>
          <h3 style={{fontFamily:"var(--font-display)",fontSize:20,marginBottom:4}}>Study Resources</h3>
          <p style={{fontSize:13,color:"var(--muted)"}}>{filtered.length} resources found</p>
        </div>
      </div>
      <div className="filters-bar">
        <div style={{position:"relative",flex:1,maxWidth:320}}>
          <span style={{position:"absolute",left:12,top:"50%",transform:"translateY(-50%)",color:"var(--muted)"}}>🔍</span>
          <input className="form-input" style={{paddingLeft:36}} placeholder="Search resources…" value={search} onChange={e=>setSearch(e.target.value)} />
        </div>
        <select className="filter-select" value={sem} onChange={e=>setSem(e.target.value)}>
          <option value="">All Semesters</option>
          {["1st","2nd","3rd","4th","5th","6th"].map(s=><option key={s}>{s}</option>)}
        </select>
        <select className="filter-select" value={dept} onChange={e=>setDept(e.target.value)}>
          <option value="">All Departments</option>
          {["Engineering","Science","Commerce","Arts","All"].map(d=><option key={d}>{d}</option>)}
        </select>
      </div>
      <div className="resource-grid">
        {filtered.map((r,i) => {
          const tc = typeColors[r.type] || { bg:"#f3f4f6", color:"#6b7280" };
          return (
            <div key={r.id} className="resource-card" style={{animationDelay:`${i*0.06}s`}}>
              <div className="rc-type" style={{background:tc.bg, color:tc.color}}>📄 {r.type}</div>
              <div className="rc-title">{r.title}</div>
              <div className="rc-subject">{r.subject} · {r.semester} Semester</div>
              <div className="rc-meta">
                <span>📅 {r.date}</span>
                <span>⬇️ {r.downloads}</span>
                <span>💾 {r.size}</span>
              </div>
              <div className="rc-footer">
                <div className="rc-uploader">
                  <div className="rc-avatar">{r.uploader[0]}</div>
                  {r.uploader}
                </div>
                <button className="btn btn-primary" style={{padding:"6px 14px",fontSize:12}}>Download</button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

// UPLOAD
const UploadPage = () => {
  const [form, setForm] = useState({ title:"", subject:"", semester:"", dept:"", desc:"" });
  const [uploaded, setUploaded] = useState(false);
  if(uploaded) return (
    <div className="page-content">
      <div style={{textAlign:"center",padding:"60px 20px",background:"var(--surface)",borderRadius:"var(--radius)",boxShadow:"var(--shadow)",border:"1px solid var(--border)"}}>
        <div style={{fontSize:56,marginBottom:16}}>🎉</div>
        <h3 style={{fontFamily:"var(--font-display)",fontSize:22,marginBottom:8}}>Resource Uploaded Successfully!</h3>
        <p style={{color:"var(--muted)",fontSize:14,marginBottom:24}}>Your resource has been submitted for review. It will be visible to all students once approved.</p>
        <button className="btn btn-primary" onClick={()=>setUploaded(false)}>Upload Another</button>
      </div>
    </div>
  );
  return (
    <div className="page-content">
      <div className="upload-form-card">
        <h3 style={{fontFamily:"var(--font-display)",fontSize:20,marginBottom:4}}>Upload Study Resource</h3>
        <p style={{fontSize:13,color:"var(--muted)",marginBottom:24}}>Share your notes, assignments or guides with fellow students.</p>
        <div className="upload-zone" onClick={()=>alert("File picker would open here!")}>
          <div className="upload-zone-icon">📂</div>
          <div className="upload-zone-text">Click to upload or drag and drop</div>
          <div className="upload-zone-sub">PDF, DOC, PPT up to 20MB</div>
        </div>
        <div className="form-group">
          <label className="form-label">Resource Title *</label>
          <input className="form-input" placeholder="e.g. Data Structures Complete Notes" value={form.title} onChange={e=>setForm({...form,title:e.target.value})} />
        </div>
        <div className="form-row">
          <div className="form-group">
            <label className="form-label">Subject *</label>
            <select className="form-input" value={form.subject} onChange={e=>setForm({...form,subject:e.target.value})}>
              <option value="">Select subject</option>
              {["Computer Science","Mathematics","Physics","Chemistry","Economics","History"].map(s=><option key={s}>{s}</option>)}
            </select>
          </div>
          <div className="form-group">
            <label className="form-label">Semester *</label>
            <select className="form-input" value={form.semester} onChange={e=>setForm({...form,semester:e.target.value})}>
              <option value="">Select semester</option>
              {["1st","2nd","3rd","4th","5th","6th","7th","8th"].map(s=><option key={s}>{s}</option>)}
            </select>
          </div>
        </div>
        <div className="form-group">
          <label className="form-label">Department</label>
          <select className="form-input" value={form.dept} onChange={e=>setForm({...form,dept:e.target.value})}>
            <option value="">Select department</option>
            {["Engineering","Science","Commerce","Arts","All Departments"].map(d=><option key={d}>{d}</option>)}
          </select>
        </div>
        <div className="form-group">
          <label className="form-label">Description</label>
          <textarea className="reply-textarea" style={{minHeight:80}} placeholder="Briefly describe what this resource covers…" value={form.desc} onChange={e=>setForm({...form,desc:e.target.value})} />
        </div>
        <button className="btn btn-primary" style={{width:"100%",justifyContent:"center",padding:13}} onClick={()=>{if(form.title&&form.subject&&form.semester)setUploaded(true);}}>
          ⬆️ Submit for Review
        </button>
      </div>
    </div>
  );
};

// DISCUSSIONS
const DiscussionsPage = () => {
  const [selected, setSelected] = useState(null);
  const [reply, setReply] = useState("");
  if(selected) return (
    <div className="page-content">
      <button className="btn btn-outline" style={{marginBottom:16}} onClick={()=>setSelected(null)}>← Back to Discussions</button>
      <div className="question-detail">
        <h2 style={{fontFamily:"var(--font-display)",fontSize:22,marginBottom:12}}>{selected.title}</h2>
        <div style={{display:"flex",gap:10,marginBottom:16}}>
          {selected.tags.map(t=><span key={t} className="qc-tag">{t}</span>)}
        </div>
        <p style={{fontSize:14,color:"var(--text2)",lineHeight:1.7,marginBottom:16}}>{selected.excerpt} Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.</p>
        <div style={{display:"flex",alignItems:"center",gap:8,fontSize:12,color:"var(--muted)"}}>
          <span>👤 {selected.asker}</span><span>·</span><span>{selected.time}</span><span>·</span><span>👍 {selected.votes} votes</span>
        </div>
      </div>
      <h3 style={{fontFamily:"var(--font-display)",fontSize:16,marginBottom:12}}>{selected.replies} Answers</h3>
      <div className="answer-card accepted">
        <div className="accepted-badge">✅ Accepted Answer</div>
        <p style={{fontSize:14,lineHeight:1.7,color:"var(--dark3)"}}>Great question! Dynamic programming is used when subproblems overlap and you can store results (memoization). Greedy algorithms make locally optimal choices at each step without reconsidering previous decisions. Use DP when greedy fails to give optimal results.</p>
        <div style={{fontSize:12,color:"var(--muted)",marginTop:10}}>— Priya K. · Senior Student · 18 upvotes</div>
      </div>
      <div className="answer-card">
        <p style={{fontSize:14,lineHeight:1.7,color:"var(--dark3)"}}>A good rule of thumb: if the problem has optimal substructure AND overlapping subproblems, use DP. If only optimal substructure (no overlap), greedy usually works and is faster.</p>
        <div style={{fontSize:12,color:"var(--muted)",marginTop:10}}>— Rahul M. · 6 upvotes</div>
      </div>
      <div className="reply-box">
        <h4 style={{fontSize:14,fontWeight:700,marginBottom:12}}>Your Answer</h4>
        <textarea className="reply-textarea" placeholder="Share your knowledge…" value={reply} onChange={e=>setReply(e.target.value)} />
        <button className="btn btn-primary" style={{marginTop:10}} onClick={()=>{if(reply)setReply("");}}>Post Answer</button>
      </div>
    </div>
  );
  return (
    <div className="page-content">
      <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:20}}>
        <div>
          <h3 style={{fontFamily:"var(--font-display)",fontSize:20,marginBottom:4}}>Discussion Forum</h3>
          <p style={{fontSize:13,color:"var(--muted)"}}>Ask questions and help your peers</p>
        </div>
        <button className="btn btn-primary">✏️ Ask Question</button>
      </div>
      <div className="question-list">
        {QUESTIONS.map((q,i) => (
          <div key={q.id} className="question-card" style={{animationDelay:`${i*0.08}s`}} onClick={()=>setSelected(q)}>
            <div className="qc-header">
              <div className="qc-votes">
                <div className="qc-vote-num">{q.votes}</div>
                <div className="qc-vote-label">votes</div>
              </div>
              <div style={{flex:1}}>
                <div className="qc-title">{q.title}</div>
                <div className="qc-excerpt">{q.excerpt}</div>
              </div>
            </div>
            <div className="qc-footer">
              {q.tags.map(t=><span key={t} className="qc-tag">{t}</span>)}
              <span className="qc-asker">👤 {q.asker}</span>
              <span className="qc-replies">💬 {q.replies} replies</span>
              <span style={{fontSize:11,color:"var(--muted)"}}>{q.time}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

// PROFILE
const ProfilePage = () => {
  const [tab, setTab] = useState("uploads");
  return (
    <div className="page-content">
      <div className="profile-hero fade-up">
        <div className="profile-avatar">AK</div>
        <div className="profile-info">
          <h2>Arjun Kumar</h2>
          <p>arjun@university.edu · Engineering Department</p>
          <p style={{marginTop:4}}>MIT University · Semester 3</p>
          <div className="profile-stats-row">
            {[{v:"12",l:"Uploads"},{v:"34",l:"Questions"},{v:"1.2k",l:"Downloads"},{v:"89",l:"Helpful votes"}].map(s=>(
              <div key={s.l} className="ps-item"><div className="ps-val">{s.v}</div><div className="ps-label">{s.l}</div></div>
            ))}
          </div>
        </div>
        <button className="btn btn-ghost" style={{marginLeft:"auto",alignSelf:"flex-start"}}>Edit Profile</button>
      </div>
      <div className="tabs-bar">
        {[{id:"uploads",label:"📁 My Uploads"},{id:"discussions",label:"💬 My Discussions"},{id:"activity",label:"📊 Activity"}].map(t=>(
          <button key={t.id} className={`tab-btn ${tab===t.id?"active":""}`} onClick={()=>setTab(t.id)}>{t.label}</button>
        ))}
      </div>
      {tab==="uploads" && (
        <div className="resource-grid">
          {RESOURCES.slice(0,3).map((r,i)=>{
            const tc = r.type==="PDF"?{bg:"#fef2f2",color:"#dc2626"}:r.type==="DOC"?{bg:"#eff6ff",color:"#1a56db"}:{bg:"#fffbeb",color:"#d97706"};
            return (
              <div key={r.id} className="resource-card" style={{animationDelay:`${i*0.06}s`}}>
                <div className="rc-type" style={{background:tc.bg,color:tc.color}}>📄 {r.type}</div>
                <div className="rc-title">{r.title}</div>
                <div className="rc-subject">{r.subject} · {r.semester} Semester</div>
                <div className="rc-meta"><span>📅 {r.date}</span><span>⬇️ {r.downloads}</span></div>
                <div className="rc-footer">
                  <span className="status-badge status-active">✓ Approved</span>
                  <button className="btn btn-danger" style={{padding:"5px 12px",fontSize:12}}>Delete</button>
                </div>
              </div>
            );
          })}
        </div>
      )}
      {tab==="discussions" && (
        <div className="question-list">
          {QUESTIONS.slice(0,2).map((q,i)=>(
            <div key={q.id} className="question-card" style={{animationDelay:`${i*0.08}s`}}>
              <div className="qc-title" style={{marginBottom:6}}>{q.title}</div>
              <div className="qc-footer">
                {q.tags.map(t=><span key={t} className="qc-tag">{t}</span>)}
                <span className="qc-replies">💬 {q.replies} replies</span>
              </div>
            </div>
          ))}
        </div>
      )}
      {tab==="activity" && (
        <div className="dash-card">
          <div className="dash-card-title">Recent Activity</div>
          {[
            { icon:"⬆️", text:"Uploaded Data Structures Notes", time:"2 days ago" },
            { icon:"💬", text:"Answered a question on Calculus", time:"3 days ago" },
            { icon:"⬇️", text:"Downloaded Organic Chemistry Guide", time:"4 days ago" },
            { icon:"👍", text:"Received 5 upvotes on your answer", time:"5 days ago" },
          ].map((a,i)=>(
            <div key={i} className="small-resource-row">
              <div className="sr-icon">{a.icon}</div>
              <div><div className="sr-title">{a.text}</div><div className="sr-sub">{a.time}</div></div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

// ADMIN
const AdminPage = () => {
  const [tab, setTab] = useState("users");
  const [resources, setResources] = useState(PENDING_RESOURCES);
  return (
    <div className="page-content">
      <div style={{marginBottom:20}}>
        <h3 style={{fontFamily:"var(--font-display)",fontSize:20,marginBottom:4}}>Admin Panel</h3>
        <p style={{fontSize:13,color:"var(--muted)"}}>Manage users, approve resources, and monitor platform activity</p>
      </div>
      <div className="stats-row" style={{marginBottom:24}}>
        {[{icon:"👥",val:USERS_ADMIN.length,label:"Total Users",bg:"#eff6ff"},{icon:"📄",val:RESOURCES.length,label:"Total Resources",bg:"#ecfdf5"},{icon:"⏳",val:resources.length,label:"Pending Approval",bg:"#fffbeb"}].map((s,i)=>(
          <div key={s.label} className="stat-card" style={{animationDelay:`${i*0.1}s`}}>
            <div className="stat-icon" style={{background:s.bg}}>{s.icon}</div>
            <div><div className="stat-val">{s.val}</div><div className="stat-label">{s.label}</div></div>
          </div>
        ))}
      </div>
      <div className="tabs-bar">
        {[{id:"users",label:"👥 Users"},{id:"approve",label:"✅ Approve Resources"},{id:"reports",label:"📊 Reports"}].map(t=>(
          <button key={t.id} className={`tab-btn ${tab===t.id?"active":""}`} onClick={()=>setTab(t.id)}>{t.label}</button>
        ))}
      </div>
      {tab==="users" && (
        <div className="dash-card">
          <table className="admin-table">
            <thead><tr><th>Name</th><th>Email</th><th>Department</th><th>Uploads</th><th>Status</th><th>Action</th></tr></thead>
            <tbody>
              {USERS_ADMIN.map(u=>(
                <tr key={u.id}>
                  <td style={{fontWeight:600}}>{u.name}</td>
                  <td style={{color:"var(--muted)"}}>{u.email}</td>
                  <td>{u.dept}</td>
                  <td>{u.uploads}</td>
                  <td><span className={`status-badge ${u.status==="active"?"status-active":"status-pending"}`}>{u.status}</span></td>
                  <td><button className="btn btn-danger" style={{padding:"4px 12px",fontSize:12}}>Remove</button></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
      {tab==="approve" && (
        <div className="dash-card">
          {resources.length===0 ? (
            <div style={{textAlign:"center",padding:"40px",color:"var(--muted)"}}>
              <div style={{fontSize:40,marginBottom:12}}>✅</div>
              <p>All resources have been reviewed!</p>
            </div>
          ) : resources.map(r=>(
            <div key={r.id} className="small-resource-row" style={{padding:"14px 0"}}>
              <div className="sr-icon">📄</div>
              <div style={{flex:1}}>
                <div className="sr-title">{r.title}</div>
                <div className="sr-sub">By {r.uploader} · {r.subject} · {r.size} · {r.date}</div>
              </div>
              <div style={{display:"flex",gap:8}}>
                <button className="btn btn-success" style={{padding:"6px 14px",fontSize:12}} onClick={()=>setResources(prev=>prev.filter(x=>x.id!==r.id))}>✅ Approve</button>
                <button className="btn btn-danger" style={{padding:"6px 14px",fontSize:12}} onClick={()=>setResources(prev=>prev.filter(x=>x.id!==r.id))}>❌ Reject</button>
              </div>
            </div>
          ))}
        </div>
      )}
      {tab==="reports" && (
        <div className="dash-grid">
          {[
            { title:"Most Downloaded", items:[{name:"Data Structures Notes",val:"203 downloads"},{name:"Calculus Problem Set",val:"142 downloads"},{name:"Digital Electronics Lab",val:"118 downloads"}] },
            { title:"Most Active Users", items:[{name:"Arjun Kumar",val:"12 uploads"},{name:"Sneha Patel",val:"8 uploads"},{name:"Kavya Menon",val:"5 uploads"}] },
          ].map(card=>(
            <div key={card.title} className="dash-card">
              <div className="dash-card-title">{card.title}</div>
              {card.items.map((item,i)=>(
                <div key={i} className="small-resource-row">
                  <div style={{width:24,height:24,borderRadius:"50%",background:"var(--blue)",color:"#fff",display:"flex",alignItems:"center",justifyContent:"center",fontSize:11,fontWeight:700}}>{i+1}</div>
                  <div style={{flex:1}}><div className="sr-title">{item.name}</div></div>
                  <span style={{fontSize:12,color:"var(--blue)",fontWeight:600}}>{item.val}</span>
                </div>
              ))}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

// ─── APP ROOT ─────────────────────────────────────────────────────────────────
const PAGE_TITLES = { dashboard:"Dashboard", resources:"Resources", upload:"Upload Resource", discussions:"Discussions", profile:"My Profile", admin:"Admin Panel" };

export default function App() {
  const [page, setPage] = useState("home");
  const [loggedIn, setLoggedIn] = useState(false);
  const [activePage, setActivePage] = useState("dashboard");

  useEffect(() => {
    const style = document.createElement("style");
    style.innerHTML = css;
    document.head.appendChild(style);
    return () => document.head.removeChild(style);
  }, []);

  useEffect(() => { if(loggedIn) setPage("app"); }, [loggedIn]);
  useEffect(() => { if(!loggedIn) setPage("home"); }, [loggedIn]);

  if(!loggedIn) {
    if(page==="home") return <HomePage setPage={setPage} />;
    if(page==="login") return <LoginPage setPage={setPage} setLoggedIn={setLoggedIn} />;
    if(page==="register") return <RegisterPage setPage={setPage} setLoggedIn={setLoggedIn} />;
  }

  const renderAppPage = () => {
    switch(activePage) {
      case "dashboard": return <DashboardPage setActivePage={setActivePage} />;
      case "resources": return <ResourcesPage />;
      case "upload": return <UploadPage />;
      case "discussions": return <DiscussionsPage />;
      case "profile": return <ProfilePage />;
      case "admin": return <AdminPage />;
      default: return <DashboardPage setActivePage={setActivePage} />;
    }
  };

  return (
    <div className="app-layout">
      <Sidebar activePage={activePage} setActivePage={setActivePage} setLoggedIn={setLoggedIn} />
      <div className="app-main">
        <AppHeader title={PAGE_TITLES[activePage]} />
        {renderAppPage()}
      </div>
    </div>
  );
}
