import React, { useEffect, useState } from 'react';
import './App.css';

const scens = {
  best: {
    cls: 'best',
    desc: '📗 <strong style="color:var(--g)">Best Case:</strong> All $31,400 in outstanding invoices collected within 10 days. No surprise expenses. Mirrors your top 20% performing months.',
    v30: '$76K', v60: '$58K', v90: '$92K',
    h: [72, 82, 54, 78],
    c: ['#00FF88', '#00FF88', '#FFAA00', '#38B6FF']
  },
  real: {
    cls: 'real',
    desc: '📒 <strong style="color:var(--a)">Realistic:</strong> Invoices collected based on your 34-day average DSO. One minor unexpected expense. Based on your median month.',
    v30: '$62K', v60: '$38K', v90: '$71K',
    h: [72, 67, 40, 74],
    c: ['#00FF88', '#FFAA00', '#FFAA00', '#38B6FF']
  },
  worst: {
    cls: 'worst',
    desc: '📕 <strong style="color:var(--r)">Worst Case:</strong> Two clients pay late. One unexpected $8K expense. Based on your bottom 20% month. Immediate action is needed.',
    v30: '$38K', v60: '$14K', v90: '$44K',
    h: [72, 44, 16, 50],
    c: ['#00FF88', '#FF3355', '#FF3355', '#FFAA00']
  }
};

const aiInitialAnswers = [
  { role: 'bot', text: '👋 I\'ve scanned your accounts and found <strong>3 things that need attention today</strong>. One of them could save you from a cash gap next month. What would you like to know?' }
];

const aiAnswers = {
  'Why is my runway low?': 'Your runway sits at 47 days because <strong>$31,400 in invoices</strong> haven\'t been collected yet — that\'s cash you\'ve earned but can\'t spend. Invoice #1041 alone ($5,200) is 14 days overdue. Collect both outstanding invoices this week and your runway jumps to <strong>72+ days immediately</strong>.',
  'How do I improve DSO?': 'You\'re collecting in 34 days vs the industry average of 28 days. Three actions: <strong>1)</strong> Switch new clients to Net-15 terms, <strong>2)</strong> Offer 1.5% early-pay discount for 7-day payment — most clients take it, <strong>3)</strong> Auto-send reminders at Day 7, 14, 21. Impact: <strong>$14,200 freed in working capital permanently.</strong>',
  'Am I ready for investors?': '<strong>Yes — with one clear narrative.</strong> Your 24% growth and consistent cash flow are strong. The 47-day runway is the question they\'ll ask. Your answer: "$31,400 in outstanding AR gets us to 72 days. Investment gets us to 180+." Open the Investor Report page — it frames this story perfectly for a meeting.'
};

function App() {
  const [page, setPage] = useState('dashboard');
  const [notifOpen, setNotifOpen] = useState(false);
  const [aiOpen, setAiOpen] = useState(false);
  const [tickPos, setTickPos] = useState(44210);
  const [focusScenario, setFocusScenario] = useState('best');
  const [dso, setDso] = useState(34);
  const [rev, setRev] = useState(84);
  const [exp, setExp] = useState(62);
  const [whatIfResult, setWhatIfResult] = useState(110);
  const [messages, setMessages] = useState(aiInitialAnswers);

  useEffect(() => {
    const ticker = setInterval(() => {
      setTickPos(44210 + Math.floor((Math.random() - 0.5) * 300));
    }, 3800);
    return () => clearInterval(ticker);
  }, []);

  useEffect(() => {
    const net = rev - exp;
    const result = Math.round(44 + net * 3 + (34 - dso) * 0.3);
    setWhatIfResult(result);
  }, [dso, rev, exp]);

  const nav = (target) => {
    setPage(target);
    setNotifOpen(false);
    setAiOpen(false);
  };

  const toggleNotif = (e) => {
    e?.stopPropagation();
    setAiOpen(false);
    setNotifOpen((v) => !v);
  };
  const closeNotif = () => setNotifOpen(false);

  const toggleAI = () => {
    setNotifOpen(false);
    setAiOpen((v) => !v);
  };
  const closeAI = () => setAiOpen(false);

  const setScen = (key) => setFocusScenario(key);

  const addMessage = (text, role) => {
    setMessages((m) => [...m, { role, text }]);
  };

  const askAI = (q) => {
    addMessage(q, 'usr');
    setTimeout(() => {
      addMessage(aiAnswers[q] || 'Based on your data, your fastest path to improving cash position is collecting Invoice #1041 today.', 'bot');
    }, 700);
  };

  const sendAI = (query) => {
    const q = query?.trim() || '';
    if (!q) return;
    addMessage(q, 'usr');
    setTimeout(() => {
      addMessage('Great question. Looking at your live data — your fastest path to improving cash position is <strong>collecting Invoice #1041 today</strong>. That single action solves your most urgent problem and adds 8 days to your runway. Want me to draft the collection email?', 'bot');
    }, 700);
  };

  useEffect(() => {
    const close = (e) => {
      if (!e.target.closest('.notif-panel') && !e.target.closest('#notif-btn')) closeNotif();
      if (!e.target.closest('.ai-panel') && !e.target.closest('.ai-fab')) closeAI();
    };
    document.addEventListener('click', close);
    return () => document.removeEventListener('click', close);
  }, []);

  const scen = scens[focusScenario];

  const renderBenchBars = () => {
    return [
      { label: 'Cash Buffer Days', status: '↑ Ahead', statusColor: '--g', you: '47d', avg: '40d', top: '90d+', widthYou: 52, widthAvg: 44, widthTop: 100 },
      { label: 'Invoice Collection Speed', status: '↓ Behind', statusColor: '--r', you: '34d', avg: '28d', top: '14d', widthYou: 76, widthAvg: 62, widthTop: 31 },
      { label: 'Gross Margin', status: '≈ Average', statusColor: '--a', you: '38%', avg: '41%', top: '58%', widthYou: 66, widthAvg: 71, widthTop: 100 },
      { label: 'Revenue Growth YoY', status: '↑ Ahead', statusColor: '--g', you: '+24%', avg: '+14%', top: '+38%', widthYou: 80, widthAvg: 47, widthTop: 100 }
    ].map((b) => (
      <div className="bench" key={b.label}>
        <div className="bench-lbl">{b.label} <span style={{ color: b.statusColor ? `var(${b.statusColor})` : 'inherit' }}>{b.status}</span></div>
        <div className="bench-bars">
          <div className="b-row"><div className="b-who" style={{ color: 'var(--g)' }}>You</div><div className="b-track"><div className="b-fill you" style={{ width: `${b.widthYou}%` }} /></div><div className="b-val you">{b.you}</div></div>
          <div className="b-row"><div className="b-who" style={{ color: 'var(--b)' }}>Avg</div><div className="b-track"><div className="b-fill avg" style={{ width: `${b.widthAvg}%` }} /></div><div className="b-val avg">{b.avg}</div></div>
          <div className="b-row"><div className="b-who" style={{ color: 'var(--a)' }}>Top 10%</div><div className="b-track"><div className="b-fill top" style={{ width: `${b.widthTop}%` }} /></div><div className="b-val top">{b.top}</div></div>
        </div>
      </div>
    ));
  };

  return (
    <div className="root">
      <nav className="topnav">
        <div className="nav-logo">
          <div className="nav-logo-icon">📡</div>
          <div className="nav-logo-text">Cash<span>Radar</span></div>
        </div>

        <div className="nav-tabs">
          {['dashboard', 'forecast', 'alerts', 'payments', 'competitive', 'investor'].map((item, index) => {
            const tabs = [
              ['dashboard', '⚡ Live Radar'],
              ['forecast', '📈 30/60/90 Forecast'],
              ['alerts', '🚨 Crisis Alerts'],
              ['payments', '💳 Smart Payments'],
              ['competitive', '⚔️ Competitive Edge'],
              ['investor', '📄 Investor Report']
            ];
            const [id, label] = tabs[index];
            return (
              <div key={id} className={`nav-tab${page === id ? ' active' : ''}`} onClick={() => nav(id)}>
                <span className="nav-tab-icon">{label.split(' ')[0]}</span> {label.replace(/^\S+\s+/, '')}
                {id === 'alerts' && <span className="nav-tab-badge">2</span>}
              </div>
            );
          })}
        </div>

        <div className="nav-right">
          <div className="live-chip"><div className="live-dot" />LIVE</div>
          <button className="btn btn-ghost" id="notif-btn" onClick={toggleNotif}>🔔</button>
          <button className="btn btn-ghost">🌍 USD</button>
          <button className="btn btn-primary" onClick={() => nav('investor')}>↗ Share Report</button>
          <div className="nav-avatar">AV</div>
        </div>
      </nav>

      <div className={notifOpen ? 'notif-panel open' : 'notif-panel'} id="notif-panel">
        <div className="notif-hd">
          <div className="notif-title">🔔 Notifications</div>
          <div className="notif-x" onClick={closeNotif}>Mark all read ✕</div>
        </div>
        <div className="notif-it"><div className="notif-ico" style={{ background: 'var(--rdim)' }}>🚨</div><div className="notif-body"><div className="notif-ttl">Invoice #1041 — 14 days overdue</div><div className="notif-time">2 minutes ago</div></div><div className="notif-unread" /></div>
        <div className="notif-it"><div className="notif-ico" style={{ background: 'var(--gdim)' }}>💰</div><div className="notif-body"><div className="notif-ttl">Payment received: NovaTech +$14,200</div><div className="notif-time">Today 11:42 AM</div></div><div className="notif-unread" /></div>
        <div className="notif-it"><div className="notif-ico" style={{ background: 'var(--adim)' }}>⚠️</div><div className="notif-body"><div className="notif-ttl">Cash gap risk detected at Day 52</div><div className="notif-time">This morning</div></div></div>
        <div className="notif-it"><div className="notif-ico" style={{ background: 'var(--bdim)' }}>📊</div><div className="notif-body"><div className="notif-ttl">March investor report is ready</div><div className="notif-time">Yesterday</div></div></div>
      </div>

      <div className="wrap">
        <div className="ticker-bar">
          <div style={{ fontSize: '9.5px', textTransform: 'uppercase', letterSpacing: '2px', color: 'var(--txd)', flexShrink: 0, fontWeight: 700 }}>LIVE</div>
          <div className="t-sep">|</div>
          <div className="t-item">Position <span className="t-val g">${tickPos.toLocaleString()}</span></div>
          <div className="t-sep">·</div>
          <div className="t-item">Today In <span className="t-val g">+$14,200</span></div>
          <div className="t-sep">·</div>
          <div className="t-item">Today Out <span className="t-val" style={{ color: 'var(--txm)' }}>−$3,800</span></div>
          <div className="t-sep">·</div>
          <div className="t-item">Runway <span className="t-val a">47 days</span></div>
          <div className="t-sep">·</div>
          <div className="t-item">Health Score <span className="t-val g">78/100</span></div>
          <div className="t-sep">·</div>
          <div className="t-item">AR Outstanding <span className="t-val a">$31,400</span></div>
          <div className="t-sep">·</div>
          <div className="t-item">MRR <span className="t-val b">$24,500</span></div>
        </div>

        <div className={page === 'dashboard' ? 'page active' : 'page'} id="page-dashboard">
          <div className="hero mb">
            {scens.best && [
              { cls:'g', label:'Cash In — This Month', value:'$84,320', badge:'↑ 12.4%', badgeCls:'up', meta:'vs last month' },
              { cls:'r', label:'Cash Out — This Month', value:'$61,880', badge:'↑ 3.1%', badgeCls:'dn', meta:'vs last month' },
              { cls:'a', label:'Net Cash Position', value:'+$22,440', badge:'↑ 28.7%', badgeCls:'up', meta:'vs last month' },
              { cls:'b', label:'Cash Runway', value:'47 days', badge:'⚠ Watch', badgeCls:'wn', meta:'target 90+ days' }
            ].map((item) => (
              <div key={item.label} className={`hero-panel ${item.cls}`}>
                <div className="hero-glow" />
                <div className="hero-label">{item.label}</div>
                <div className="hero-value">{item.value}</div>
                <div className="hero-footer"><span className={`hero-badge ${item.badgeCls}`}>{item.badge}</span><span className="hero-meta">{item.meta}</span></div>
              </div>
            ))}
          </div>

          <div className="g3">
            <div className="card">
              <div className="card-header">
                <div className="card-title">💹 Cash Flow — 6 Month History</div>
              </div>
              <div className="chart-box">
                <svg viewBox="0 0 600 136" preserveAspectRatio="none">
                  <defs>
                    <linearGradient id="gGrad" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#00FF88" stopOpacity=".22"/><stop offset="100%" stopColor="#00FF88" stopOpacity="0"/></linearGradient>
                    <linearGradient id="rGrad" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#FF3355" stopOpacity=".15"/><stop offset="100%" stopColor="#FF3355" stopOpacity="0"/></linearGradient>
                    <filter id="glow"><feGaussianBlur stdDeviation="3" result="blur"/><feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
                  </defs>
                  <line x1="0" y1="34" x2="600" y2="34" stroke="rgba(255,255,255,.03)" strokeWidth="1"/>
                  <line x1="0" y1="68" x2="600" y2="68" stroke="rgba(255,255,255,.03)" strokeWidth="1"/>
                  <line x1="0" y1="102" x2="600" y2="102" stroke="rgba(255,255,255,.03)" strokeWidth="1"/>
                  <path d="M0,100 C50,93 90,68 130,54 S200,32 248,43 S308,60 348,38 S415,14 458,24 S515,39 550,28 S580,17 600,19 L600,136 L0,136Z" fill="url(#gGrad)"/>
                  <path d="M0,100 C50,93 90,68 130,54 S200,32 248,43 S308,60 348,38 S415,14 458,24 S515,39 550,28 S580,17 600,19" fill="none" stroke="#00FF88" strokeWidth="2.5" strokeLinecap="round" filter="url(#glow)"/>
                  <path d="M0,112 C50,107 90,98 130,102 S200,92 248,97 S308,102 348,91 S415,80 458,85 S515,93 550,87 S580,80 600,82 L600,136 L0,136Z" fill="url(#rGrad)"/>
                  <path d="M0,112 C50,107 90,98 130,102 S200,92 248,97 S308,102 348,91 S415,80 458,85 S515,93 550,87 S580,80 600,82" fill="none" stroke="#FF3355" strokeWidth="1.8" strokeDasharray="5,3" opacity=".75"/>
                  <line x1="520" y1="0" x2="520" y2="136" stroke="rgba(255,255,255,.06)" strokeWidth="1" strokeDasharray="3,3"/>
                  <rect x="510" y="4" width="42" height="14" rx="3" fill="rgba(18,25,42,.95)"/>
                  <text x="515" y="14" fontSize="8" fill="rgba(255,255,255,.35)" fontFamily="Space Mono">TODAY</text>
                  <circle cx="130" cy="54" r="3.5" fill="#00FF88" opacity=".8"/>
                  <circle cx="248" cy="43" r="3.5" fill="#00FF88" opacity=".8"/>
                  <circle cx="348" cy="38" r="3.5" fill="#00FF88" opacity=".8"/>
                  <circle cx="458" cy="24" r="3.5" fill="#00FF88" opacity=".8"/>
                  <circle cx="550" cy="28" r="4.5" fill="#00FF88"/>
                  <circle cx="550" cy="28" r="4.5" fill="none" stroke="#040608" strokeWidth="2.5"/>
                  <circle cx="550" cy="28" r="4.5" fill="#00FF88"/>
                </svg>
              </div>
            </div>

            <div className="card">
              <div className="card-header"><div className="card-title">📡 Financial Pulse</div><div style={{ fontSize: '11px', color: 'var(--txm)' }}>Real-time</div></div>
              <div className="radar-wrap">
                <svg className="radar-svg" viewBox="0 0 190 190">
                  <circle cx="95" cy="95" r="80" fill="none" stroke="rgba(0,255,136,.035)" strokeWidth="1"/>
                  <circle cx="95" cy="95" r="62" fill="none" stroke="rgba(0,255,136,.055)" strokeWidth="1"/>
                  <circle cx="95" cy="95" r="44" fill="none" stroke="rgba(0,255,136,.09)" strokeWidth="1"/>
                  <circle cx="95" cy="95" r="26" fill="none" stroke="rgba(0,255,136,.13)" strokeWidth="1"/>
                  <line x1="95" y1="14" x2="95" y2="176" stroke="rgba(0,255,136,.045)" strokeWidth="1"/>
                  <line x1="14" y1="95" x2="176" y2="95" stroke="rgba(0,255,136,.045)" strokeWidth="1"/>
                  <line x1="38" y1="38" x2="152" y2="152" stroke="rgba(0,255,136,.03)" strokeWidth="1"/>
                  <line x1="152" y1="38" x2="38" y2="152" stroke="rgba(0,255,136,.03)" strokeWidth="1"/>
                  <circle cx="95" cy="95" r="71" fill="none" stroke="#00FF88" strokeWidth="5" strokeLinecap="round" strokeDasharray="340 447" strokeDashoffset="112" opacity=".9"/>
                  <circle cx="95" cy="95" r="80" fill="none" stroke="#00FF88" strokeWidth="1.5" strokeDasharray="190 502" strokeDashoffset="126" opacity=".25"/>
                  <line x1="95" y1="95" x2="95" y2="16" stroke="rgba(0,255,136,.55)" strokeWidth="1.5" strokeLinecap="round">
                    <animateTransform attributeName="transform" type="rotate" from="0 95 95" to="360 95 95" dur="3s" repeatCount="indefinite" />
                  </line>
                  <circle cx="95" cy="95" r="8" fill="rgba(0,255,136,.2)">
                    <animate attributeName="r" values="8;22;8" dur="2s" repeatCount="indefinite" />
                    <animate attributeName="opacity" values=".2;0;.2" dur="2s" repeatCount="indefinite" />
                  </circle>
                  <circle cx="136" cy="62" r="3.5" fill="#00FF88" opacity=".9"/>
                  <circle cx="68" cy="130" r="2.8" fill="#FFAA00" opacity=".8"/>
                  <circle cx="150" cy="114" r="2.2" fill="#38B6FF" opacity=".7"/>
                </svg>
                <div className="radar-center"><div className="radar-num">78</div><div className="radar-lbl">Health</div></div>
              </div>
              <div>
                <div className="bal-row"><div className="bal-ico">🏦</div><div className="bal-name">Chase Business ****4821</div><div className="bal-amt">$28,410</div></div>
                <div className="bal-row"><div className="bal-ico">💳</div><div className="bal-name">Stripe Payments</div><div className="bal-amt">$12,840</div></div>
                <div className="bal-row"><div className="bal-ico">🅿️</div><div className="bal-name">PayPal Business</div><div className="bal-amt">$2,960</div></div>
              </div>
            </div>
          </div>

          <div className="sec-lbl">Live Transactions</div>
          <div className="card">
            <div className="card-header"><div className="card-title">⚡ Activity Feed</div><button className="btn btn-ghost" style={{ fontSize: '11.5px', padding: '6px 13px' }}>View All →</button></div>
            <div className="tx-list">
              {[
                {ico:'💰', cls:'in', name:'Client Payment — NovaTech Solutions', meta:'Today 11:42 AM · Invoice #1049 · Chase ****4821', amt:'+$14,200'},
                {ico:'🏢', cls:'out', name:'Office Rent — March 2026', meta:'Today 9:00 AM · Auto-pay · Chase ****4821', amt:'−$3,800'},
                {ico:'💰', cls:'in', name:'Monthly Retainer — Meridian Group', meta:'Yesterday 3:15 PM · Recurring · Stripe', amt:'+$6,500'},
                {ico:'☁️', cls:'out', name:'Software Stack — AWS · Slack · HubSpot', meta:'Mar 14 · Monthly subscriptions · ↑ 34% vs last month', amt:'−$1,240'},
                {ico:'💰', cls:'in', name:'Project Completion — BlueWave Inc', meta:'Mar 13 · Invoice #1047 · PayPal', amt:'+$9,800'}
              ].map((item, idx) => (
                <div key={idx} className="tx"><div className={`tx-ico ${item.cls}`}>{item.ico}</div><div className="tx-info"><div className="tx-name">{item.name}</div><div className="tx-meta">{item.meta}</div></div><div className={`tx-amt ${item.cls}`}>{item.amt}</div></div>
              ))}
            </div>
          </div>
        </div>

        <div className={page === 'forecast' ? 'page active' : 'page'} id="page-forecast">
          <div className="whatif mb">
            <div className="whatif-title">🎛️ What-If Simulator — Drag the sliders and watch your 90-day forecast update live</div>
            <div className="s-row"><div className="s-label">Invoice collect speed (days)</div><input type="range" min="7" max="60" value={dso} onChange={(e)=>setDso(parseInt(e.target.value,10))}/><div className="s-val" id="dso-val">{dso}d</div></div>
            <div className="s-row"><div className="s-label">Monthly revenue ($K)</div><input type="range" min="30" max="200" value={rev} onChange={(e)=>setRev(parseInt(e.target.value,10))}/><div className="s-val" id="rev-val">${rev}K</div></div>
            <div className="s-row"><div className="s-label">Monthly expenses ($K)</div><input type="range" min="20" max="150" value={exp} onChange={(e)=>setExp(parseInt(e.target.value,10))}/><div className="s-val" id="exp-val">${exp}K</div></div>
            <div className="whatif-result"><div><div className="whatif-rlabel">Projected 90-Day Cash Position</div><div style={{ fontSize:'11.5px', color:'var(--txd)', marginTop: '2px' }}>Starting from your current $44K · Scenarios applied</div></div><div className="whatif-rval" id="wi-result" style={{color: whatIfResult > 60 ? 'var(--g)' : whatIfResult > 20 ? 'var(--a)' : 'var(--r)'}}>${Math.abs(whatIfResult)}K</div></div>
          </div>

          <div className="scenario-row">
            {Object.keys(scens).map((key) => (
              <div key={key} className={`s-tab ${key} ${focusScenario === key ? 'active' : ''}`} onClick={() => setScen(key)}>{key === 'best' ? '🟢 Best Case' : key === 'real' ? '🟡 Realistic' : '🔴 Worst Case'}</div>
            ))}
          </div>
          <div className={`s-desc ${scen.cls} mb`} dangerouslySetInnerHTML={{__html: scen.desc}} />

          <div className="card mb">
            <div className="card-header"><div className="card-title">🔮 90-Day Cash Position Forecast</div><div className="card-sub">Updates automatically as new transactions arrive</div></div>
            <div className="f-cols">
              <div className="f-col"><div className="f-period">Today</div><div className="f-bar-wrap"><div className="f-bar" style={{ height:'72px', background:'linear-gradient(180deg,#00FF88,rgba(0,255,136,.35))'}}/></div><div className="f-val g">$44K</div></div>
              <div className="f-col"><div className="f-period">+30 Days</div><div className="f-bar-wrap"><div className="f-bar" style={{ height:'82px', background:'linear-gradient(180deg,#00FF88,rgba(0,255,136,.35))'}}/></div><div className="f-val g">{scen.v30}</div></div>
              <div className="f-col"><div className="f-period">+60 Days</div><div className="f-bar-wrap"><div className="f-bar" style={{ height:'54px', background:'linear-gradient(180deg,#FFAA00,rgba(255,170,0,.35))'}}/></div><div className="f-val a">{scen.v60}</div></div>
              <div className="f-col"><div className="f-period">+90 Days</div><div className="f-bar-wrap"><div className="f-bar" style={{ height:'78px', background:'linear-gradient(180deg,#38B6FF,rgba(56,182,255,.35))'}}/></div><div className="f-val b">{scen.v90}</div></div>
            </div>
          </div>

          <div className="g2">
            <div className="card">
              <div className="card-header"><div className="card-title">📥 Expected Inflows</div><div style={{ fontFamily:'Space Mono, monospace', fontSize:'13px', color:'var(--g)', fontWeight: 700 }}>+$35,700</div></div>
              <div className="tx-list">
                <div className="tx"><div className="tx-ico in">💰</div><div className="tx-info"><div className="tx-name">NovaTech Retainer</div><div className="tx-meta">Due April 1 · 98% confidence · Recurring</div></div><div className="tx-amt in">+$8,500</div></div>
                <div className="tx"><div className="tx-ico in">💰</div><div className="tx-info"><div className="tx-name">BlueWave Inc — Phase 2</div><div className="tx-meta">Due April 10 · Invoice #1052 · 72% confidence</div></div><div className="tx-amt in">+$22,000</div></div>
                <div className="tx" style={{ border:'#FF3355 1px solid' }}><div className="tx-ico" style={{ background:'var(--rdim)' }}>⚠️</div><div className="tx-info"><div className="tx-name">Invoice #1041 — OVERDUE</div><div className="tx-meta" style={{ color: 'var(--r)' }}>14 days past due · Vantage Media · Act now</div></div><div className="tx-amt" style={{ color:'var(--a)' }}>+$5,200</div></div>
              </div>
            </div>
            <div className="card">
              <div className="card-header"><div className="card-title">📤 Upcoming Outflows</div><div style={{ fontFamily:'Space Mono, monospace', fontSize:'13px', color:'var(--r)', fontWeight:700 }}>−$27,400</div></div>
              <div className="tx-list">
                <div className="tx"><div className="tx-ico out">👥</div><div className="tx-info"><div className="tx-name">Payroll — 4 Staff</div><div className="tx-meta">Due March 28 · Fixed obligation</div></div><div className="tx-amt out">−$18,400</div></div>
                <div className="tx"><div className="tx-ico out">📦</div><div className="tx-info"><div className="tx-name">Supplier — Office Depot</div><div className="tx-meta">Due March 30 · Flexible ±5 days</div></div><div className="tx-amt out">−$2,800</div></div>
                <div className="tx"><div className="tx-ico out">🏛️</div><div className="tx-info"><div className="tx-name">Quarterly Tax Estimate</div><div className="tx-meta">Due April 15 · IRS Q1 · Estimate</div></div><div className="tx-amt out">−$6,200</div></div>
              </div>
            </div>
          </div>
        </div>

        <div className={page === 'alerts' ? 'page active' : 'page'} id="page-alerts">
          <div className="runway-band mb">
            <div className="runway-top"><div><div style={{ fontSize:'10.5px', textTransform:'uppercase', letterSpacing:'1.8px', color:'var(--txm)', marginBottom:'5px', fontWeight:700 }}>Cash Runway Remaining</div><div className="runway-big">47 <span>days</span></div></div><div style={{ textAlign:'right' }}><div className="runway-badge">⚠ WATCH ZONE</div><div style={{ fontSize:'11.5px', color:'var(--txm)', marginTop:'8px' }}>Target: 90+ days</div></div></div>
            <div className="runway-track"><div className="runway-fill" /></div>
            <div className="runway-marks"><span>0</span><span>Critical (15)</span><span>Warning (30)</span><span>Watch ← 47</span><span>Safe (90+)</span></div>
          </div>
          <div className="sec-lbl">Active Alerts — 2 require immediate action</div>
          {[
            { type:'crit', icon:'🔴', title:'Invoice #1041 — 14 Days Overdue · $5,200 Uncollected', desc:'Client: Vantage Media Group. This invoice covers 28% of your March 28 payroll. Collecting today closes your April 25 cash gap and adds 8 days to your runway.' },
            { type:'warn', icon:'🟠', title:'Cash Gap Forecast — Day 52 · −$4,200 Shortfall', desc:'Your realistic scenario shows a $4,200 shortfall around April 25. Three payments land simultaneously with a historically slow collections week.' },
            { type:'info', icon:'🔵', title:'Software Spend +34% MoM · 3 Redundant Tools Detected', desc:'Notion, Monday, and Asana all active simultaneously. You\'re paying for the same features 3 times. Cancelling one saves $180/month — $2,160/year.' },
            { type:'ok', icon:'🟢', title:'Payroll March 28 Fully Covered · $18,400', desc:'Your $44,210 liquid balance comfortably covers all March obligations. No action needed. Next check: April 11 payroll.' }
          ].map((a, i) => (
            <div key={i} className={`alert-card ${a.type}`}><div className="alert-icon">{a.icon}</div><div className="alert-body"><div className="alert-title">{a.title}</div><div className="alert-desc">{a.desc}</div>{a.type !== 'ok' && <div className="alert-acts"><button className="a-btn p">View Plan</button><button className="a-btn s">Action</button></div>}</div></div>
          ))}
          <div className="sec-lbl">Priority Actions — Do These Today</div>
          <div className="p-actions">
            {[
              { p:'p1', num:'1', text:'Call Vantage Media about Invoice #1041 — $5,200 sitting for 14 days. One call closes your April gap completely.', btn:'Act Now →', primary:true },
              { p:'p2', num:'2', text:'Request early payment from BlueWave — Phase 2 invoice due April 10. Request April 5 to pre-empt the cash gap window.', btn:'Draft Email', primary:false },
              { p:'p3', num:'3', text:'Cancel one of three PM tools — Asana, Monday, or Notion. Pick one. That is $2,160/year returned to your bottom line immediately.', btn:'Review', primary:false }
            ].map((item)=> (
              <div key={item.num} className={`p-row ${item.p}`}><div className="p-num">{item.num}</div><div className="p-text"><strong>{item.text}</strong></div><button className={item.primary ? 'btn btn-primary' : 'btn btn-ghost'} style={{ fontSize:'12px', padding:'7px 16px', flexShrink:0 }}>{item.btn}</button></div>
            ))}
          </div>
        </div>

        <div className={page === 'payments' ? 'page active' : 'page'} id="page-payments">
          <div className="card mb"><div className="card-header"><div className="card-title">💳 AI-Optimised Payment Queue</div><div className="card-sub">7 bills · Ordered by optimal cash-flow timing</div></div>
            <div className="pay-row"><div className="pay-dot now" /><div className="pay-info"><div className="pay-name">Office Rent — Q2</div><div className="pay-due">Due March 20 · 4 days · No flexibility</div></div><div className="pay-badge now">Pay Now ✓</div><div className="pay-amount">$3,800</div></div>
            <div className="pay-row"><div className="pay-dot now" /><div className="pay-info"><div className="pay-name">Payroll — 4 Staff</div><div className="pay-due">Due March 28 · Fixed obligation</div></div><div className="pay-badge now">Scheduled ✓</div><div className="pay-amount">$18,400</div></div>
            <div className="pay-row"><div className="pay-dot hold" /><div className="pay-info"><div className="pay-name">Supplier — Office Depot</div><div className="pay-due">Due March 30 · Safe to delay → March 31</div></div><div className="pay-badge hold">Hold — Pay Mar 31</div><div className="pay-amount">$2,800</div></div>
            <div className="pay-row"><div className="pay-dot delay" /><div className="pay-info"><div className="pay-name">Equipment Lease — TechRent Co</div><div className="pay-due">Due March 31 · Net-30 available → April 5</div></div><div className="pay-badge delay">Safe to Delay</div><div className="pay-amount">$1,450</div></div>
            <div className="pay-row"><div className="pay-dot now" /><div className="pay-info"><div className="pay-name">Cloud Vendor — DataStream</div><div className="pay-due">Due April 5 · Pay today for 2% early-pay discount</div></div><div className="pay-badge earn">Pay Early · Save $94</div><div className="pay-amount">$4,700</div></div>
            <div className="pay-row"><div className="pay-dot delay" /><div className="pay-info"><div className="pay-name">Quarterly Tax Estimate</div><div className="pay-due">Due April 15 · IRS Q1 · Maximise float → Pay April 12</div></div><div className="pay-badge delay">Pay April 12</div><div className="pay-amount">$6,200</div></div>
            <div className="savings-strip"><div><div className="savings-lbl">Following CashRadar's optimised schedule this month</div><div className="savings-sub">$340 avoided late fees · $94 early-pay discount · $180 SaaS savings</div></div><div style={{ textAlign:'right' }}><div style={{ fontSize:'10px', color:'var(--txm)', textTransform:'uppercase', letterSpacing:'1px', marginBottom:'3px' }}>Total Saved</div><div className="savings-big">$614</div></div></div>
          </div>
          <div className="card"><div className="card-header"><div className="card-title">📅 Payment Calendar — March 2026</div></div>
            <div className="cal">
              <div className="cal-h">MON</div><div className="cal-h">TUE</div><div className="cal-h">WED</div><div className="cal-h">THU</div><div className="cal-h">FRI</div><div className="cal-h">SAT</div><div className="cal-h">SUN</div>
              <div></div><div></div><div></div>
              <div className="cal-d">17</div><div className="cal-d">18</div><div className="cal-d">19</div><div className="cal-d ev-r">20<div className="cal-ev">Rent $3.8K</div></div>
              <div className="cal-d today">21</div><div className="cal-d">22</div><div className="cal-d">23</div><div className="cal-d">24</div><div className="cal-d">25</div><div className="cal-d">26</div><div className="cal-d">27</div>
              <div className="cal-d ev-r">28<div className="cal-ev">Payroll $18.4K</div></div>
              <div className="cal-d">29</div>
              <div className="cal-d ev-a">30<div className="cal-ev">Supplier $2.8K</div></div>
              <div className="cal-d ev-a">31<div className="cal-ev">Lease $1.45K</div></div>
            </div>
          </div>
        </div>

        <div className={page === 'competitive' ? 'page active' : 'page'} id="page-competitive">
          <div className="peer-wrap">
            <div className="peer-chip"><div className="p-dot on" /> Retail E-Commerce</div>
            <div className="peer-chip"><div className="p-dot on" /> $500K–$2M Revenue</div>
            <div className="peer-chip"><div className="p-dot on" /> 1–10 Employees</div>
            <div className="peer-chip"><div className="p-dot off" /> ⚙ Change Peer Group</div>
          </div>

          <div className="hero mb" style={{ gridTemplateColumns:'repeat(4,1fr)' }}>
            {[
              { cls:'g', label:'Revenue Growth YoY', value:'+24%', badge:'↑ Top 15%', badgeCls:'up' },
              { cls:'r', label:'Collect Speed (DSO)', value:'34 days', badge:'↓ 6d Slower', badgeCls:'dn' },
              { cls:'a', label:'Gross Margin', value:'38%', badge:'≈ Average', badgeCls:'wn' },
              { cls:'b', label:'Cash Buffer', value:'47 days', badge:'↑ Above Avg', badgeCls:'up' }
            ].map((item) => (
              <div key={item.label} className={`hero-panel ${item.cls}`}><div className="hero-glow" /><div className="hero-label">{item.label}</div><div className="hero-value">{item.value}</div><div className="hero-footer"><span className={`hero-badge ${item.badgeCls}`}>{item.badge}</span></div></div>
            ))}
          </div>

          <div className="g2">
            <div className="card"><div className="card-header"><div className="card-title">⚔️ Benchmark Comparison</div><div style={{ display:'flex', gap:'12px', fontSize:'11px' }}><span style={{ color:'var(--g)' }}>■ You</span><span style={{ color:'var(--b)' }}>■ Avg</span><span style={{ color:'var(--a)' }}>■ Top 10%</span></div></div>{renderBenchBars()}</div>
            <div className="card"><div className="card-header"><div className="card-title">📊 Competitive Scoreboard</div></div>
              <table className="s-table"><thead><tr><th>Metric</th><th>You</th><th>Peers</th><th>Status</th></tr></thead><tbody>
                {['Cash Buffer','Revenue Growth','DSO Speed','Gross Margin','Payroll % Rev','MRR Stability'].map((label, idx) => null)}
              </tbody></table>
              <div style={{ marginTop:'14px', padding:'14px', background:'var(--s2)', borderRadius:'10px', display:'flex', alignItems:'center', justifyContent:'space-between', border:'1px solid var(--border)' }}>
                <div><div style={{ fontSize:'10.5px', color:'var(--txm)', textTransform:'uppercase', letterSpacing:'1px', marginBottom:'4px' }}>Overall Rank</div><div style={{ fontSize:'22px', fontWeight:'900', color:'var(--g)', letterSpacing:'-1px' }}>Top 28%</div></div>
                <div style={{ textAlign:'right' }}><div style={{ fontSize:'11.5px', color:'var(--txm)' }}>3 Ahead · 2 Behind</div><div style={{ fontSize:'12px', color:'var(--b)', marginTop:'3px' }}>vs 4,200 similar businesses</div></div>
              </div>
            </div>
          </div>

          <div className="ai-box"><div className="ai-ico">🧠</div><div className="ai-txt"><strong>Key Insight:</strong> Matching the industry average invoice collection speed (28 days vs your 34) would permanently free up <strong style={{ color:'var(--g)' }}>$14,200 in working capital</strong>. Switch new clients to Net-15 terms and offer a 1.5% discount for 7-day payment. Most clients accept it.</div></div>
        </div>

        <div className={page === 'investor' ? 'page active' : 'page'} id="page-investor">
          <div className="report-hero">
            <div className="r-stamp">CONFIDENTIAL</div>
            <div style={{ display:'flex', alignItems:'center', gap:'14px', marginBottom:'18px' }}>
              <div style={{ width:'48px', height:'48px', background:'linear-gradient(135deg,var(--g),var(--g2))', borderRadius:'13px', display:'flex', alignItems:'center', justifyContent:'center', fontSize:'24px', boxShadow:'0 0 24px rgba(0,255,136,.35)' }}>📡</div>
              <div><div className="r-company">Apex Ventures LLC</div><div className="r-date">Financial Health Report · March 16, 2026 · Powered by CashRadar Pro</div></div>
            </div>
            <div className="r-kpis">
              {[
                { label:'Cash Position', value:'$44,210', cls:'g' },
                { label:'Net Cash Flow / Mo', value:'+$22,440', cls:'g' },
                { label:'Revenue TTM', value:'$840,000', cls:'b' },
                { label:'Cash Runway', value:'47 days', cls:'a' },
                { label:'YoY Growth', value:'+24%', cls:'g' },
                { label:'Gross Margin', value:'38%', cls:'b' }
              ].map((k,index)=> (<div key={index} className="r-kpi"><div className="r-kpi-lbl">{k.label}</div><div className={`r-kpi-val ${k.cls}`}>{k.value}</div></div>))}
            </div>
          </div>

          <div className="g2 mb">
            <div className="ring-section">
              <div className="ring-wrap"><svg viewBox="0 0 88 88"><circle cx="44" cy="44" r="37" fill="none" stroke="var(--s3)" strokeWidth="6"/><circle cx="44" cy="44" r="37" fill="none" stroke="#00FF88" strokeWidth="6" strokeLinecap="round" strokeDasharray="185 232" strokeDashoffset="58" transform="rotate(-90 44 44)" style={{ filter:'drop-shadow(0 0 6px rgba(0,255,136,.4))' }}/></svg><div className="ring-center"><div className="ring-num">78</div><div className="ring-max">/100</div></div></div>
              <div className="ring-details"><div className="ring-grade">Good Financial Health ✦</div><div className="ring-sub">Top 28% of 4,200 peer businesses · Trending upward</div>
                {['Cash Flow','Growth Rate','Runway','Margins'].map((lbl, idx)=>(<div key={idx} className="ring-bar-row"><div className="rb-lbl">{lbl}</div><div className="rb-track"><div className="rb-fill" style={{ width: idx===0?'82%':idx===1?'72%':idx===2?'52%':'66%', background: idx===0||idx===2?'var(--g)':idx===1||idx===3?'var(--b)':'var(--g)' }} /></div><div className="rb-num">{idx===0?'82':idx===1?'72':idx===2?'52':'66'}</div></div>))}
              </div>
            </div>
            <div className="kpi-trio">
              {[
                { lbl:'Monthly Burn Rate', val:'$61,880/mo', side:'↓ 3.1% vs last month · Improving' },
                { lbl:'MRR (Recurring)', val:'$24,500', side:'29% of total revenue · Stable · 6-month streak'},
                { lbl:'Accounts Receivable', val:'$31,400', side:'Outstanding · 2 invoices · Collectible this month' }
              ].map((item, idx)=>(<div key={idx} className="kpi-card"><div className="kpi-lbl">{item.lbl}</div><div className="kpi-val">{item.val}</div><div className="kpi-side">{item.side}</div></div>))}
            </div>
          </div>

          <div className="card mb"><div className="card-header"><div className="card-title">🔑 Key Investor Highlights</div><div className="card-sub">Auto-generated from your live financial data</div></div>
            <div className="hl-list">
              {[
                '24% YoY revenue growth — outperforming the industry median of 14% for the $500K–$2M retail e-commerce cohort. Consistent upward trajectory across all 6 tracked months.',
                '$24,500 Monthly Recurring Revenue — 29% of total revenue. This stable base funds core operations and reduces income volatility.',
                '6 consecutive months of positive net cash flow — improving from +$14K/month in October to +$22K in March.',
                'Top 28% of 4,200 peer businesses — ranked ahead on 3 of 5 key benchmarks: cash buffer, revenue growth, and MRR stability.',
                '47-day cash runway — below the 90-day investor benchmark. Root cause: $31,400 in outstanding AR not yet collected.',
                'Gross margin at 38% vs industry average 41%. Negotiate 2 suppliers to add $25,200/year.'
              ].map((text, idx)=>(<div key={idx} className="hl-row"><div className={`hl-ico ${idx<4?'ok':'wn'}`}>{idx<4?'✓':'!'}</div><div className="hl-txt"><strong>{text.split('—')[0]}</strong>{text.includes('—')?` — ${text.split('—').slice(1).join('—')}`:''}</div></div>))}
            </div>
          </div>

          <div className="share-panel"><div className="share-title">📤 Share This Report</div><div className="share-sub">This report updates automatically with your live data. Investors always see current numbers — no manual refreshes or re-sending.</div>
            <div className="share-btns"><button className="btn btn-primary">⬇ Download PDF</button><button className="btn btn-ghost">🔗 Copy Live Link</button><button className="btn btn-ghost">📧 Email to Investor</button><button className="btn btn-ghost">📊 Export to Excel</button></div>
            <div className="share-note"><span style={{ color:'var(--g)' }}>🔒</span> Link expires in 30 days · Password protection available · View analytics — see exactly when the investor opened it</div>
          </div>
        </div>
      </div>

      <button className="ai-fab" onClick={toggleAI}>🧠<div className="ai-fab-badge">1</div></button>

      <div className={aiOpen ? 'ai-panel open' : 'ai-panel'} id="ai-panel">
        <div className="ai-head"><div className="ai-av">🧠</div><div><div className="ai-name">CashRadar AI</div><div className="ai-status"><span style={{ width:'5px', height:'5px', background:'var(--g)', borderRadius:'50%', animation:'livepulse 1.4s infinite', display:'inline-block' }}></span> Analysing your accounts now</div></div><div className="ai-close" onClick={closeAI}>✕</div></div>
        <div className="ai-msgs" id="ai-msgs">{messages.map((m,i)=><div key={i} className={`ai-msg ${m.role}`} dangerouslySetInnerHTML={{__html:m.text}} />)}</div>
        <div className="ai-suggs" id="ai-suggs">{Object.keys(aiAnswers).map((q)=> <div key={q} className="ai-sugg" onClick={()=> askAI(q)}>{q}</div>)}</div>
        <div className="ai-inp-row"><input className="ai-inp" id="ai-inp" placeholder="Ask anything about your finances…" onKeyDown={(e)=>{if(e.key==='Enter'){sendAI(e.target.value); e.target.value='';}}} /><button className="ai-send" onClick={()=>{const input = document.getElementById('ai-inp'); sendAI(input?.value); if(input) input.value='';}}>↑</button></div>
      </div>
    </div>
  );
}
export default App;
