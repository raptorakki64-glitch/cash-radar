import { useState, useEffect, useRef, useCallback } from "react";

// ═══════════════════════════════════════════
//  CashRadar — Financial Intelligence Platform
// ═══════════════════════════════════════════

const PAGES = ["dashboard","forecast","alerts","payments","competitive","investor"];
const PAGE_LABELS = ["⚡ Live Radar","📈 30/60/90 Forecast","🚨 Crisis Alerts","💳 Smart Payments","⚔️ Competitive Edge","📄 Investor Report"];

const SCENARIOS = {
  best:  { cls:"best",  label:"🟢 Best Case", color:"#00FF88", desc:'📗 <strong style="color:#00FF88">Best Case:</strong> All $31,400 in outstanding invoices collected within 10 days. No surprise expenses. Mirrors your top 20% performing months.', v30:"$76K",v60:"$58K",v90:"$92K", h:[72,82,54,78], c:["#00FF88","#00FF88","#FFAA00","#38B6FF"] },
  real:  { cls:"real",  label:"🟡 Realistic", color:"#FFAA00", desc:'📒 <strong style="color:#FFAA00">Realistic:</strong> Invoices collected based on your 34-day average DSO. One minor unexpected expense. Based on your median month.', v30:"$62K",v60:"$38K",v90:"$71K", h:[72,67,40,74], c:["#00FF88","#FFAA00","#FFAA00","#38B6FF"] },
  worst: { cls:"worst", label:"🔴 Worst Case", color:"#FF3355", desc:'📕 <strong style="color:#FF3355">Worst Case:</strong> Two clients pay late. One unexpected $8K expense. Based on your bottom 20% month. Immediate action is needed.', v30:"$38K",v60:"$14K",v90:"$44K", h:[72,44,16,50], c:["#00FF88","#FF3355","#FF3355","#FFAA00"] }
};

const AI_ANSWERS = {
  "Why is my runway low?": 'Your runway sits at 47 days because <strong>$31,400 in invoices</strong> haven\'t been collected yet — that\'s cash you\'ve earned but can\'t spend. Invoice #1041 alone ($5,200) is 14 days overdue. Collect both outstanding invoices this week and your runway jumps to <strong>72+ days immediately</strong>.',
  "How do I improve DSO?": 'You\'re collecting in 34 days vs the industry average of 28 days. Three actions: <strong>1)</strong> Switch new clients to Net-15 terms, <strong>2)</strong> Offer 1.5% early-pay discount for 7-day payment — most clients take it, <strong>3)</strong> Auto-send reminders at Day 7, 14, 21. Impact: <strong>$14,200 freed in working capital permanently.</strong>',
  "Am I ready for investors?": '<strong>Yes — with one clear narrative.</strong> Your 24% growth and consistent cash flow are strong. The 47-day runway is the question they\'ll ask. Your answer: "$31,400 in outstanding AR gets us to 72 days. Investment gets us to 180+." Open the Investor Report page — it frames this story perfectly.'
};

export default function CashRadar() {
  const [page, setPage] = useState("dashboard");
  const [scenario, setScenario] = useState("best");
  const [notifOpen, setNotifOpen] = useState(false);
  const [aiOpen, setAiOpen] = useState(false);
  const [aiMsgs, setAiMsgs] = useState([{type:"bot", text:'👋 I\'ve scanned your accounts and found <strong>3 things that need attention today</strong>. One of them could save you from a cash gap next month. What would you like to know?'}]);
  const [aiSuggs, setAiSuggs] = useState(["Why is my runway low?","How do I improve DSO?","Am I ready for investors?"]);
  const [aiInput, setAiInput] = useState("");
  const [tickPos, setTickPos] = useState("$44,210");
  const [dso, setDso] = useState(34);
  const [rev, setRev] = useState(84);
  const [exp, setExp] = useState(62);
  const aiMsgsRef = useRef(null);

  // Live ticker
  useEffect(() => {
    const iv = setInterval(() => {
      const v = 44210 + Math.floor((Math.random()-.5)*300);
      setTickPos("$"+v.toLocaleString());
    }, 3800);
    return () => clearInterval(iv);
  }, []);

  // Auto scroll AI msgs
  useEffect(() => {
    if(aiMsgsRef.current) aiMsgsRef.current.scrollTop = aiMsgsRef.current.scrollHeight;
  }, [aiMsgs]);

  const navigate = useCallback((p) => {
    setPage(p); setNotifOpen(false); setAiOpen(false);
  }, []);

  const askAI = useCallback((q) => {
    setAiSuggs(prev => prev.filter(s => s !== q));
    setAiMsgs(prev => [...prev, {type:"usr", text:q}]);
    setTimeout(() => {
      setAiMsgs(prev => [...prev, {type:"bot", text: AI_ANSWERS[q] || 'Based on your data, your highest-leverage action right now is chasing Invoice #1041. Want me to draft the email?'}]);
    }, 700);
  }, []);

  const sendAI = useCallback(() => {
    if(!aiInput.trim()) return;
    const q = aiInput.trim();
    setAiInput("");
    setAiMsgs(prev => [...prev, {type:"usr", text:q}]);
    setTimeout(() => {
      setAiMsgs(prev => [...prev, {type:"bot", text:'Great question. Looking at your live data — your fastest path to improving cash position is <strong>collecting Invoice #1041 today</strong>. That single action solves your most urgent problem and adds 8 days to your runway. Want me to draft the collection email?'}]);
    }, 700);
  }, [aiInput]);

  const wiResult = Math.round(44 + ((rev - exp) * 3) + (34-dso)*0.3);
  const wiColor = wiResult>60?"#00FF88":wiResult>20?"#FFAA00":"#FF3355";
  const sc = SCENARIOS[scenario];

  return (
    <div style={styles.root}>
      {/* Background effects */}
      <div style={styles.bgGlow}/>
      <div style={styles.bgGrid}/>

      {/* ══ TOP NAV ══ */}
      <nav style={styles.topnav}>
        <div style={styles.navLogo}>
          <div style={styles.navLogoIcon}>📡</div>
          <div style={styles.navLogoText}>Cash<span style={{color:"#00FF88"}}>Radar</span></div>
        </div>
        <div style={styles.navTabs}>
          {PAGES.map((p,i) => (
            <div key={p} onClick={() => navigate(p)} style={{...styles.navTab, ...(page===p?styles.navTabActive:{})}}>
              {PAGE_LABELS[i]}
              {p==="alerts" && <span style={styles.navTabBadge}>2</span>}
            </div>
          ))}
        </div>
        <div style={styles.navRight}>
          <div style={styles.liveChip}><div style={styles.liveDot}/>LIVE</div>
          <button style={styles.btnGhost} onClick={(e) => {e.stopPropagation(); setNotifOpen(!notifOpen); setAiOpen(false);}}>🔔</button>
          <button style={styles.btnGhost}>🌍 USD</button>
          <button style={styles.btnPrimary} onClick={() => navigate("investor")}>↗ Share Report</button>
          <div style={styles.navAvatar}>AV</div>
        </div>
      </nav>

      {/* NOTIFICATION PANEL */}
      {notifOpen && (
        <div style={styles.notifPanel} onClick={e => e.stopPropagation()}>
          <div style={styles.notifHd}>
            <div style={{fontSize:13.5,fontWeight:700}}>🔔 Notifications</div>
            <div style={{fontSize:11.5,color:"#4E6080",cursor:"pointer"}} onClick={() => setNotifOpen(false)}>Mark all read ✕</div>
          </div>
          {[
            {ico:"🚨",bg:"rgba(255,51,85,.08)",title:"Invoice #1041 — 14 days overdue",time:"2 minutes ago",unread:true},
            {ico:"💰",bg:"rgba(0,255,136,.08)",title:"Payment received: NovaTech +$14,200",time:"Today 11:42 AM",unread:true},
            {ico:"⚠️",bg:"rgba(255,170,0,.08)",title:"Cash gap risk detected at Day 52",time:"This morning"},
            {ico:"📊",bg:"rgba(56,182,255,.08)",title:"March investor report is ready",time:"Yesterday"},
          ].map((n,i) => (
            <div key={i} style={styles.notifItem}>
              <div style={{...styles.notifIco,background:n.bg}}>{n.ico}</div>
              <div style={{flex:1}}><div style={{fontSize:12.5,fontWeight:600,marginBottom:2}}>{n.title}</div><div style={{fontSize:11,color:"#4E6080"}}>{n.time}</div></div>
              {n.unread && <div style={styles.notifUnread}/>}
            </div>
          ))}
        </div>
      )}

      {/* ══ MAIN WRAP ══ */}
      <div style={styles.wrap}>

        {/* LIVE TICKER */}
        <div style={styles.tickerBar}>
          <span style={{fontSize:9.5,textTransform:"uppercase",letterSpacing:2,color:"#253040",fontWeight:700,flexShrink:0}}>LIVE</span>
          <span style={styles.tSep}>|</span>
          <span style={styles.tItem}>Position <span style={{...styles.tVal,color:"#00FF88"}}>{tickPos}</span></span>
          <span style={styles.tSep}>·</span>
          <span style={styles.tItem}>Today In <span style={{...styles.tVal,color:"#00FF88"}}>+$14,200</span></span>
          <span style={styles.tSep}>·</span>
          <span style={styles.tItem}>Today Out <span style={{...styles.tVal,color:"#4E6080"}}>−$3,800</span></span>
          <span style={styles.tSep}>·</span>
          <span style={styles.tItem}>Runway <span style={{...styles.tVal,color:"#FFAA00"}}>47 days</span></span>
          <span style={styles.tSep}>·</span>
          <span style={styles.tItem}>Health Score <span style={{...styles.tVal,color:"#00FF88"}}>78/100</span></span>
          <span style={styles.tSep}>·</span>
          <span style={styles.tItem}>AR Outstanding <span style={{...styles.tVal,color:"#FFAA00"}}>$31,400</span></span>
          <span style={styles.tSep}>·</span>
          <span style={styles.tItem}>MRR <span style={{...styles.tVal,color:"#38B6FF"}}>$24,500</span></span>
        </div>

        {/* ═══ PAGES ═══ */}

        {/* DASHBOARD */}
        {page==="dashboard" && <DashboardPage />}
        {page==="forecast" && <ForecastPage scenario={scenario} setScenario={setScenario} sc={sc} dso={dso} setDso={setDso} rev={rev} setRev={setRev} exp={exp} setExp={setExp} wiResult={wiResult} wiColor={wiColor} />}
        {page==="alerts" && <AlertsPage />}
        {page==="payments" && <PaymentsPage />}
        {page==="competitive" && <CompetitivePage />}
        {page==="investor" && <InvestorPage navigate={navigate} />}
      </div>

      {/* ══ AI FAB ══ */}
      <button style={styles.aiFab} onClick={() => {setAiOpen(!aiOpen); setNotifOpen(false);}}>
        🧠<div style={styles.aiFabBadge}>1</div>
      </button>

      {/* AI PANEL */}
      {aiOpen && (
        <div style={styles.aiPanel} onClick={e => e.stopPropagation()}>
          <div style={styles.aiHead}>
            <div style={styles.aiAv}>🧠</div>
            <div><div style={{fontSize:14,fontWeight:700}}>CashRadar AI</div><div style={{fontSize:11,color:"#00FF88",display:"flex",alignItems:"center",gap:5}}><span style={{width:5,height:5,background:"#00FF88",borderRadius:"50%",display:"inline-block"}}/>Analysing your accounts now</div></div>
            <div style={{marginLeft:"auto",cursor:"pointer",color:"#4E6080",fontSize:16}} onClick={() => setAiOpen(false)}>✕</div>
          </div>
          <div ref={aiMsgsRef} style={styles.aiMsgsWrap}>
            {aiMsgs.map((m,i) => (
              <div key={i} style={m.type==="bot"?styles.aiMsgBot:styles.aiMsgUsr} dangerouslySetInnerHTML={{__html:m.text}}/>
            ))}
          </div>
          {aiSuggs.length > 0 && (
            <div style={{padding:"0 14px 12px",display:"flex",gap:6,flexWrap:"wrap"}}>
              {aiSuggs.map(s => (
                <div key={s} style={styles.aiSugg} onClick={() => askAI(s)}>{s}</div>
              ))}
            </div>
          )}
          <div style={styles.aiInpRow}>
            <input style={styles.aiInp} value={aiInput} onChange={e => setAiInput(e.target.value)} onKeyDown={e => e.key==="Enter" && sendAI()} placeholder="Ask anything about your finances…"/>
            <button style={styles.aiSendBtn} onClick={sendAI}>↑</button>
          </div>
        </div>
      )}

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700;800;900&family=Space+Mono:wght@400;700&display=swap');
        * { margin:0; padding:0; box-sizing:border-box; }
        body { background:#040608; overflow-x:hidden; }
        ::-webkit-scrollbar{width:4px}
        ::-webkit-scrollbar-track{background:transparent}
        ::-webkit-scrollbar-thumb{background:#1A2438;border-radius:2px}
        @keyframes livepulse{0%,100%{opacity:1;box-shadow:0 0 0 0 rgba(0,255,136,.5)}50%{opacity:.6;box-shadow:0 0 0 4px rgba(0,255,136,0)}}
        @keyframes radarSweep{from{transform:rotate(0deg)}to{transform:rotate(360deg)}}
        @keyframes pageIn{from{opacity:0;transform:translateY(12px)}to{opacity:1;transform:translateY(0)}}
        @keyframes slideUp{from{opacity:0;transform:translateY(16px) scale(.97)}to{opacity:1;transform:translateY(0) scale(1)}}
        @keyframes pulseDot{0%,100%{r:8;opacity:.2}50%{r:22;opacity:0}}
        input[type=range]{-webkit-appearance:none;background:#12192A;height:3px;border-radius:2px;outline:none;cursor:pointer;flex:1}
        input[type=range]::-webkit-slider-thumb{-webkit-appearance:none;width:15px;height:15px;border-radius:50%;background:#00FF88;cursor:pointer;box-shadow:0 0 8px rgba(0,255,136,.5)}
      `}</style>
    </div>
  );
}

// ═══════════════════════════════════════════
//  DASHBOARD PAGE
// ═══════════════════════════════════════════
function DashboardPage() {
  return (
    <div style={{animation:"pageIn .3s cubic-bezier(.16,1,.3,1)"}}>
      {/* Hero 4-Panel */}
      <div style={styles.hero}>
        {[
          {cls:"g",label:"Cash In — This Month",value:"$84,320",badge:"↑ 12.4%",badgeCls:"up",meta:"vs last month",color:"#00FF88"},
          {cls:"r",label:"Cash Out — This Month",value:"$61,880",badge:"↑ 3.1%",badgeCls:"dn",meta:"vs last month",color:"#FF3355"},
          {cls:"a",label:"Net Cash Position",value:"+$22,440",badge:"↑ 28.7%",badgeCls:"up",meta:"vs last month",color:"#FFAA00"},
          {cls:"b",label:"Cash Runway",value:"47 days",badge:"⚠ Watch",badgeCls:"wn",meta:"target 90+ days",color:"#38B6FF"},
        ].map((p,i) => (
          <div key={i} style={{...styles.heroPanel,borderTop:`3px solid ${p.color}`}}>
            <div style={{...styles.heroGlow,background:p.color}}/>
            <div style={styles.heroLabel}>{p.label}</div>
            <div style={{...styles.heroValue,color:p.color}}>{p.value}</div>
            <div style={styles.heroFooter}>
              <span style={{...styles.heroBadge,background:p.badgeCls==="up"?"rgba(0,255,136,.1)":p.badgeCls==="dn"?"rgba(255,51,85,.1)":"rgba(255,170,0,.1)",color:p.badgeCls==="up"?"#00FF88":p.badgeCls==="dn"?"#FF3355":"#FFAA00"}}>{p.badge}</span>
              <span style={styles.heroMeta}>{p.meta}</span>
            </div>
          </div>
        ))}
      </div>

      {/* Chart + Radar */}
      <div style={{display:"grid",gridTemplateColumns:"2fr 1fr",gap:16,marginBottom:16}}>
        <div style={styles.card}>
          <div style={styles.cardHeader}>
            <div style={styles.cardTitle}>💹 Cash Flow — 6 Month History</div>
            <div style={{display:"flex",gap:14,fontSize:11.5}}>
              <span style={{color:"#00FF88",display:"flex",alignItems:"center",gap:5}}><span style={{width:14,height:2,background:"#00FF88",display:"inline-block",borderRadius:2}}/>Inflow</span>
              <span style={{color:"#FF3355",display:"flex",alignItems:"center",gap:5}}><span style={{width:14,height:2,background:"#FF3355",display:"inline-block",borderRadius:2,opacity:.7}}/>Outflow</span>
            </div>
          </div>
          <div style={styles.chartBox}>
            <svg viewBox="0 0 600 136" preserveAspectRatio="none" style={{width:"100%",height:"100%",overflow:"visible"}}>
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
              {[{cx:130,cy:54},{cx:248,cy:43},{cx:348,cy:38},{cx:458,cy:24}].map((c,i) => <circle key={i} cx={c.cx} cy={c.cy} r="3.5" fill="#00FF88" opacity=".8"/>)}
              <circle cx="550" cy="28" r="4.5" fill="#00FF88" stroke="#040608" strokeWidth="2.5"/>
            </svg>
          </div>
          <div style={{display:"flex",justifyContent:"space-between",fontSize:10.5,color:"#253040",fontFamily:"'Space Mono',monospace",marginTop:8,padding:"0 5px"}}>
            {["Oct","Nov","Dec","Jan","Feb","Mar"].map(m => <span key={m}>{m}</span>)}
          </div>
        </div>

        {/* Radar + Balances */}
        <div style={styles.card}>
          <div style={styles.cardHeader}>
            <div style={styles.cardTitle}>📡 Financial Pulse</div>
            <div style={{fontSize:11,color:"#4E6080"}}>Real-time</div>
          </div>
          <div style={{display:"flex",alignItems:"center",justifyContent:"center",position:"relative",padding:"16px 0 12px"}}>
            <svg width="190" height="190" viewBox="0 0 190 190">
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
              <g style={{transformOrigin:"95px 95px",animation:"radarSweep 3s linear infinite"}}>
                <line x1="95" y1="95" x2="95" y2="16" stroke="rgba(0,255,136,.55)" strokeWidth="1.5" strokeLinecap="round"/>
              </g>
              <circle cx="136" cy="62" r="3.5" fill="#00FF88" opacity=".9"/>
              <circle cx="68" cy="130" r="2.8" fill="#FFAA00" opacity=".8"/>
              <circle cx="150" cy="114" r="2.2" fill="#38B6FF" opacity=".7"/>
            </svg>
            <div style={{position:"absolute",textAlign:"center"}}>
              <div style={{fontSize:38,fontWeight:900,color:"#00FF88",letterSpacing:-2,lineHeight:1}}>78</div>
              <div style={{fontSize:10,textTransform:"uppercase",letterSpacing:1.8,color:"#4E6080",fontWeight:600}}>Health</div>
            </div>
          </div>
          <div>
            {[{ico:"🏦",name:"Chase Business ****4821",amt:"$28,410"},{ico:"💳",name:"Stripe Payments",amt:"$12,840"},{ico:"🅿️",name:"PayPal Business",amt:"$2,960"}].map((b,i) => (
              <div key={i} style={styles.balRow}>
                <div style={styles.balIco}>{b.ico}</div>
                <div style={{flex:1,fontSize:12.5,color:"#4E6080"}}>{b.name}</div>
                <div style={{fontFamily:"'Space Mono',monospace",fontSize:12.5,color:"#00FF88",fontWeight:700}}>{b.amt}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Transactions */}
      <div style={styles.secLbl}>Live Transactions<div style={styles.secLine}/></div>
      <div style={styles.card}>
        <div style={styles.cardHeader}>
          <div style={styles.cardTitle}>⚡ Activity Feed</div>
          <button style={{...styles.btnGhost,fontSize:11.5,padding:"6px 13px"}}>View All →</button>
        </div>
        <div style={{display:"flex",flexDirection:"column",gap:5}}>
          {[
            {ico:"💰",icoCls:"in",name:"Client Payment — NovaTech Solutions",meta:"Today 11:42 AM · Invoice #1049 · Chase ****4821",amt:"+$14,200",amtCls:"in"},
            {ico:"🏢",icoCls:"out",name:"Office Rent — March 2026",meta:"Today 9:00 AM · Auto-pay · Chase ****4821",amt:"−$3,800",amtCls:"out"},
            {ico:"💰",icoCls:"in",name:"Monthly Retainer — Meridian Group",meta:"Yesterday 3:15 PM · Recurring · Stripe",amt:"+$6,500",amtCls:"in"},
            {ico:"☁️",icoCls:"out",name:"Software Stack — AWS · Slack · HubSpot",meta:"Mar 14 · Monthly subscriptions · ↑ 34% vs last month",amt:"−$1,240",amtCls:"out"},
            {ico:"💰",icoCls:"in",name:"Project Completion — BlueWave Inc",meta:"Mar 13 · Invoice #1047 · PayPal",amt:"+$9,800",amtCls:"in"},
          ].map((tx,i) => (
            <div key={i} style={styles.tx}>
              <div style={{...styles.txIco,background:tx.icoCls==="in"?"rgba(0,255,136,.08)":"rgba(255,255,255,.03)"}}>{tx.ico}</div>
              <div style={{flex:1,minWidth:0}}>
                <div style={styles.txName}>{tx.name}</div>
                <div style={styles.txMeta}>{tx.meta}</div>
              </div>
              <div style={{fontFamily:"'Space Mono',monospace",fontSize:13,fontWeight:700,flexShrink:0,color:tx.amtCls==="in"?"#00FF88":"#4E6080"}}>{tx.amt}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════
//  FORECAST PAGE
// ═══════════════════════════════════════════
function ForecastPage({scenario,setScenario,sc,dso,setDso,rev,setRev,exp,setExp,wiResult,wiColor}) {
  return (
    <div style={{animation:"pageIn .3s cubic-bezier(.16,1,.3,1)"}}>
      {/* What-If Simulator */}
      <div style={styles.whatif}>
        <div style={{fontSize:13.5,fontWeight:700,marginBottom:16,display:"flex",alignItems:"center",gap:8}}>🎛️ What-If Simulator — Drag the sliders and watch your 90-day forecast update live</div>
        {[
          {label:"Invoice collect speed (days)",val:`${dso}d`,value:dso,min:7,max:60,onChange:v=>setDso(v)},
          {label:"Monthly revenue ($K)",val:`$${rev}K`,value:rev,min:30,max:200,onChange:v=>setRev(v)},
          {label:"Monthly expenses ($K)",val:`$${exp}K`,value:exp,min:20,max:150,onChange:v=>setExp(v)},
        ].map((s,i) => (
          <div key={i} style={styles.sRow}>
            <div style={{fontSize:12,color:"#4E6080",width:170,flexShrink:0}}>{s.label}</div>
            <input type="range" min={s.min} max={s.max} value={s.value} onChange={e => s.onChange(parseInt(e.target.value))}/>
            <div style={{fontFamily:"'Space Mono',monospace",fontSize:12,color:"#00FF88",width:62,textAlign:"right",flexShrink:0,fontWeight:700}}>{s.val}</div>
          </div>
        ))}
        <div style={styles.whatifResult}>
          <div><div style={{fontSize:12,color:"#4E6080"}}>Projected 90-Day Cash Position</div><div style={{fontSize:11.5,color:"#253040",marginTop:2}}>Starting from your current $44K · Scenarios applied</div></div>
          <div style={{fontSize:22,fontWeight:900,color:wiColor,letterSpacing:-1}}>{wiResult>0?"":"−"}${Math.abs(wiResult)}K</div>
        </div>
      </div>

      {/* Scenario Switcher */}
      <div style={styles.scenarioRow}>
        {Object.entries(SCENARIOS).map(([key,s]) => (
          <div key={key} onClick={() => setScenario(key)} style={{...styles.sTab,...(scenario===key?{background:"#12192A",color:s.color}:{})}}>
            {s.label}
          </div>
        ))}
      </div>
      <div style={{...styles.sDesc,background:scenario==="best"?"rgba(0,255,136,.08)":scenario==="real"?"rgba(255,170,0,.08)":"rgba(255,51,85,.08)",borderColor:scenario==="best"?"rgba(0,255,136,.12)":scenario==="real"?"rgba(255,170,0,.12)":"rgba(255,51,85,.12)"}} dangerouslySetInnerHTML={{__html:sc.desc}}/>

      {/* Forecast Bars */}
      <div style={styles.card}>
        <div style={styles.cardHeader}>
          <div style={styles.cardTitle}>🔮 90-Day Cash Position Forecast</div>
          <div style={{fontSize:11.5,color:"#4E6080"}}>Updates automatically as new transactions arrive</div>
        </div>
        <div style={{display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:10,marginBottom:18}}>
          {[
            {period:"Today",h:72,val:"$44K",color:"#00FF88"},
            {period:"+30 Days",h:sc.h[1],val:sc.v30,color:sc.c[1]},
            {period:"+60 Days",h:sc.h[2],val:sc.v60,color:sc.c[2]},
            {period:"+90 Days",h:sc.h[3],val:sc.v90,color:sc.c[3]},
          ].map((f,i) => (
            <div key={i} style={{textAlign:"center"}}>
              <div style={{fontSize:10,textTransform:"uppercase",letterSpacing:1.2,color:"#4E6080",marginBottom:8,fontWeight:600}}>{f.period}</div>
              <div style={{height:90,display:"flex",alignItems:"flex-end",justifyContent:"center",marginBottom:9}}>
                <div style={{width:40,borderRadius:"6px 6px 0 0",height:f.h,background:`linear-gradient(180deg,${f.color},${f.color}55)`,transition:"height .6s cubic-bezier(.34,1.56,.64,1)"}}/>
              </div>
              <div style={{fontSize:15,fontWeight:800,letterSpacing:-.5,color:f.color,transition:"color .4s"}}>{f.val}</div>
            </div>
          ))}
        </div>
        <div style={{...styles.chartBox,height:110,marginTop:4}}>
          <svg viewBox="0 0 700 96" preserveAspectRatio="none" style={{width:"100%",height:"100%",overflow:"visible"}}>
            <defs><linearGradient id="fcG" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#00FF88" stopOpacity=".18"/><stop offset="100%" stopColor="#00FF88" stopOpacity="0"/></linearGradient></defs>
            <path d="M0,72 L100,54 L200,44 L270,64 L350,38 L450,22 L560,28 L700,12 L700,96 L0,96Z" fill="url(#fcG)"/>
            <path d="M0,72 L100,54 L200,44 L270,64 L350,38 L450,22 L560,28 L700,12" fill="none" stroke="#00FF88" strokeWidth="2.5" strokeLinecap="round"/>
            <circle cx="270" cy="64" r="4" fill="#FFAA00"/>
            <text x="278" y="59" fontSize="9" fill="#FFAA00" fontFamily="Space Mono">⚠ Gap Risk</text>
            <line x1="350" y1="0" x2="350" y2="96" stroke="rgba(255,255,255,.04)" strokeWidth="1" strokeDasharray="3,3"/>
          </svg>
        </div>
      </div>

      {/* Inflows/Outflows */}
      <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:16,marginTop:16}}>
        <div style={styles.card}>
          <div style={styles.cardHeader}><div style={styles.cardTitle}>📥 Expected Inflows</div><div style={{fontFamily:"'Space Mono',monospace",fontSize:13,color:"#00FF88",fontWeight:700}}>+$35,700</div></div>
          <div style={{display:"flex",flexDirection:"column",gap:5}}>
            {[
              {name:"NovaTech Retainer",meta:"Due April 1 · 98% confidence · Recurring",amt:"+$8,500",overdue:false},
              {name:"BlueWave Inc — Phase 2",meta:"Due April 10 · Invoice #1052 · 72% confidence",amt:"+$22,000",overdue:false},
              {name:"Invoice #1041 — OVERDUE",meta:"14 days past due · Vantage Media · Act now",amt:"+$5,200",overdue:true},
            ].map((tx,i) => (
              <div key={i} style={{...styles.tx,...(tx.overdue?{border:"1px solid rgba(255,51,85,.2)"}:{})}}>
                <div style={{...styles.txIco,background:tx.overdue?"rgba(255,51,85,.08)":"rgba(0,255,136,.08)"}}>{tx.overdue?"⚠️":"💰"}</div>
                <div style={{flex:1,minWidth:0}}>
                  <div style={styles.txName}>{tx.name}</div>
                  <div style={{...styles.txMeta,...(tx.overdue?{color:"#FF3355"}:{})}}>{tx.meta}</div>
                </div>
                <div style={{fontFamily:"'Space Mono',monospace",fontSize:13,fontWeight:700,flexShrink:0,color:tx.overdue?"#FFAA00":"#00FF88"}}>{tx.amt}</div>
              </div>
            ))}
          </div>
        </div>
        <div style={styles.card}>
          <div style={styles.cardHeader}><div style={styles.cardTitle}>📤 Upcoming Outflows</div><div style={{fontFamily:"'Space Mono',monospace",fontSize:13,color:"#FF3355",fontWeight:700}}>−$27,400</div></div>
          <div style={{display:"flex",flexDirection:"column",gap:5}}>
            {[
              {ico:"👥",name:"Payroll — 4 Staff",meta:"Due March 28 · Fixed · Cannot delay",amt:"−$18,400"},
              {ico:"📦",name:"Supplier — Office Depot",meta:"Due March 30 · Flexible ±5 days",amt:"−$2,800"},
              {ico:"🏛️",name:"Quarterly Tax Estimate",meta:"Due April 15 · IRS Q1 · Estimate",amt:"−$6,200"},
            ].map((tx,i) => (
              <div key={i} style={styles.tx}>
                <div style={{...styles.txIco,background:"rgba(255,255,255,.03)"}}>{tx.ico}</div>
                <div style={{flex:1,minWidth:0}}><div style={styles.txName}>{tx.name}</div><div style={styles.txMeta}>{tx.meta}</div></div>
                <div style={{fontFamily:"'Space Mono',monospace",fontSize:13,fontWeight:700,flexShrink:0,color:"#4E6080"}}>{tx.amt}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════
//  ALERTS PAGE
// ═══════════════════════════════════════════
function AlertsPage() {
  return (
    <div style={{animation:"pageIn .3s cubic-bezier(.16,1,.3,1)"}}>
      {/* Runway Band */}
      <div style={styles.runwayBand}>
        <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-end",marginBottom:14}}>
          <div>
            <div style={{fontSize:10.5,textTransform:"uppercase",letterSpacing:1.8,color:"#4E6080",marginBottom:5,fontWeight:700}}>Cash Runway Remaining</div>
            <div style={{fontSize:52,fontWeight:900,color:"#FFAA00",letterSpacing:-3,lineHeight:1}}>47 <span style={{fontSize:18,fontWeight:400,color:"#4E6080",letterSpacing:0}}>days</span></div>
          </div>
          <div style={{textAlign:"right"}}>
            <div style={{padding:"5px 13px",borderRadius:6,background:"rgba(255,170,0,.08)",color:"#FFAA00",fontSize:11,fontWeight:700,border:"1px solid rgba(255,170,0,.2)",letterSpacing:.5}}>⚠ WATCH ZONE</div>
            <div style={{fontSize:11.5,color:"#4E6080",marginTop:8}}>Target: 90+ days</div>
          </div>
        </div>
        <div style={{height:10,background:"#12192A",borderRadius:5,overflow:"hidden",marginBottom:7,position:"relative"}}>
          <div style={{height:"100%",width:"52%",background:"linear-gradient(90deg,#FF3355 0%,#FFAA00 38%,#00FF88 72%)",borderRadius:5}}/>
        </div>
        <div style={{display:"flex",justifyContent:"space-between",fontSize:9.5,color:"#253040",fontFamily:"'Space Mono',monospace"}}>
          {["0","Critical (15)","Warning (30)","Watch ← 47","Safe (90+)"].map((m,i) => <span key={i}>{m}</span>)}
        </div>
      </div>

      <div style={styles.secLbl}>Active Alerts — 2 require immediate action<div style={styles.secLine}/></div>
      {[
        {cls:"crit",color:"#FF3355",ico:"🔴",title:"Invoice #1041 — 14 Days Overdue · $5,200 Uncollected",desc:"Client: Vantage Media Group. This invoice covers 28% of your March 28 payroll. Collecting today closes your April 25 cash gap and adds 8 days to your runway.",acts:["📧 Send Reminder Now","📞 Call Client","⚖ Escalate"]},
        {cls:"warn",color:"#FFAA00",ico:"🟠",title:"Cash Gap Forecast — Day 52 · −$4,200 Shortfall",desc:"Your realistic scenario shows a $4,200 shortfall around April 25. Three payments land simultaneously with a historically slow collections week.",acts:["View Fix Plan","Delay supplier","Request early payment"]},
        {cls:"info",color:"#38B6FF",ico:"🔵",title:"Software Spend +34% MoM · 3 Redundant Tools Detected",desc:"Notion, Monday, and Asana all active simultaneously. You're paying for the same features 3 times. Cancelling one saves $180/month — $2,160/year.",acts:["Review subscriptions","See overlap"]},
        {cls:"ok",color:"#00FF88",ico:"🟢",title:"Payroll March 28 Fully Covered · $18,400",desc:"Your $44,210 liquid balance comfortably covers all March obligations. No action needed. Next check: April 11 payroll.",acts:[]},
      ].map((a,i) => (
        <div key={i} style={{...styles.alertCard,background:a.cls==="crit"?"rgba(255,51,85,.08)":a.cls==="warn"?"rgba(255,170,0,.08)":a.cls==="info"?"rgba(56,182,255,.08)":"rgba(0,255,136,.08)",borderColor:a.cls==="crit"?"rgba(255,51,85,.2)":a.cls==="warn"?"rgba(255,170,0,.18)":a.cls==="info"?"rgba(56,182,255,.18)":"rgba(0,255,136,.15)",borderLeft:`3px solid ${a.color}`}}>
          <div style={{fontSize:20,flexShrink:0,marginTop:2}}>{a.ico}</div>
          <div style={{flex:1}}>
            <div style={{fontSize:13.5,fontWeight:700,marginBottom:4}}>{a.title}</div>
            <div style={{fontSize:12.5,color:"#4E6080",lineHeight:1.55}}>{a.desc}</div>
            {a.acts.length > 0 && (
              <div style={{display:"flex",gap:7,marginTop:10,flexWrap:"wrap"}}>
                {a.acts.map((act,j) => (
                  <button key={j} style={j===0?styles.aBtnP:styles.aBtnS}>{act}</button>
                ))}
              </div>
            )}
          </div>
        </div>
      ))}

      <div style={{...styles.secLbl,marginTop:20}}>Priority Actions — Do These Today<div style={styles.secLine}/></div>
      {[
        {cls:"p1",num:1,color:"#FF3355",text:<><strong>Call Vantage Media about Invoice #1041</strong> — $5,200 sitting for 14 days. One call closes your April gap completely.</>,btn:"Act Now →",primary:true},
        {cls:"p2",num:2,color:"#FFAA00",text:<><strong>Request early payment from BlueWave</strong> — Phase 2 invoice due April 10. Request April 5 to pre-empt the cash gap window.</>,btn:"Draft Email",primary:false},
        {cls:"p3",num:3,color:"#38B6FF",text:<><strong>Cancel one of three PM tools</strong> — Asana, Monday, or Notion. Pick one. That's $2,160/year returned to your bottom line immediately.</>,btn:"Review",primary:false},
      ].map((p,i) => (
        <div key={i} style={{...styles.pRow,background:p.cls==="p1"?"rgba(255,51,85,.05)":p.cls==="p2"?"rgba(255,170,0,.05)":"rgba(56,182,255,.05)",borderColor:p.cls==="p1"?"rgba(255,51,85,.15)":p.cls==="p2"?"rgba(255,170,0,.15)":"rgba(56,182,255,.15)"}}>
          <div style={{width:26,height:26,borderRadius:7,display:"flex",alignItems:"center",justifyContent:"center",fontSize:11,fontWeight:800,flexShrink:0,background:p.color,color:p.cls==="p2"?"#000":"#fff"}}>{p.num}</div>
          <div style={{flex:1,fontSize:13,lineHeight:1.45}}>{p.text}</div>
          <button style={{...(p.primary?styles.btnPrimary:styles.btnGhost),fontSize:12,padding:"7px 16px",flexShrink:0}}>{p.btn}</button>
        </div>
      ))}
    </div>
  );
}

// ═══════════════════════════════════════════
//  PAYMENTS PAGE
// ═══════════════════════════════════════════
function PaymentsPage() {
  return (
    <div style={{animation:"pageIn .3s cubic-bezier(.16,1,.3,1)"}}>
      <div style={styles.card}>
        <div style={styles.cardHeader}>
          <div style={styles.cardTitle}>💳 AI-Optimised Payment Queue</div>
          <div style={{fontSize:11.5,color:"#4E6080"}}>7 bills · Ordered by optimal cash-flow timing</div>
        </div>
        {[
          {dot:"#00FF88",glow:true,name:"Office Rent — Q2",due:"Due March 20 · 4 days · No flexibility",badge:"Pay Now ✓",badgeBg:"rgba(0,255,136,.08)",badgeC:"#00FF88",amt:"$3,800"},
          {dot:"#00FF88",glow:true,name:"Payroll — 4 Staff",due:"Due March 28 · Fixed obligation",badge:"Scheduled ✓",badgeBg:"rgba(0,255,136,.08)",badgeC:"#00FF88",amt:"$18,400"},
          {dot:"#FFAA00",glow:false,name:"Supplier — Office Depot",due:"Due March 30 · Safe to delay → March 31",badge:"Hold — Pay Mar 31",badgeBg:"rgba(255,170,0,.08)",badgeC:"#FFAA00",amt:"$2,800"},
          {dot:"#38B6FF",glow:false,name:"Equipment Lease — TechRent Co",due:"Due March 31 · Net-30 available → April 5",badge:"Safe to Delay",badgeBg:"rgba(56,182,255,.08)",badgeC:"#38B6FF",amt:"$1,450"},
          {dot:"#00FF88",glow:true,name:"Cloud Vendor — DataStream",due:"Due April 5 · 💡 Pay today for 2% early-pay discount",badge:"Pay Early · Save $94",badgeBg:"rgba(0,255,136,.08)",badgeC:"#00FF88",amt:"$4,700"},
          {dot:"#38B6FF",glow:false,name:"Quarterly Tax Estimate",due:"Due April 15 · IRS Q1 · Maximise float → Pay April 12",badge:"Pay April 12",badgeBg:"rgba(56,182,255,.08)",badgeC:"#38B6FF",amt:"$6,200"},
        ].map((p,i) => (
          <div key={i} style={styles.payRow}>
            <div style={{width:8,height:8,borderRadius:"50%",flexShrink:0,background:p.dot,...(p.glow?{boxShadow:`0 0 8px ${p.dot}`}:{})}}/>
            <div style={{flex:1}}><div style={{fontSize:13,fontWeight:600,marginBottom:2}}>{p.name}</div><div style={{fontSize:11,color:"#4E6080"}}>{p.due}</div></div>
            <span style={{fontSize:10.5,fontWeight:700,padding:"3px 9px",borderRadius:5,textTransform:"uppercase",letterSpacing:.4,whiteSpace:"nowrap",background:p.badgeBg,color:p.badgeC}}>{p.badge}</span>
            <div style={{fontFamily:"'Space Mono',monospace",fontSize:13,fontWeight:700,color:"#4E6080",marginLeft:10}}>{p.amt}</div>
          </div>
        ))}
        <div style={styles.savingsStrip}>
          <div><div style={{fontSize:12,color:"#4E6080"}}>Following CashRadar's optimised schedule this month</div><div style={{fontSize:11,color:"#253040",marginTop:2}}>$340 avoided late fees · $94 early-pay discount · $180 SaaS savings</div></div>
          <div style={{textAlign:"right"}}><div style={{fontSize:10,color:"#4E6080",textTransform:"uppercase",letterSpacing:1,marginBottom:3}}>Total Saved</div><div style={{fontSize:24,fontWeight:900,color:"#00FF88",letterSpacing:-1}}>$614</div></div>
        </div>
      </div>

      {/* Calendar */}
      <div style={{...styles.card,marginTop:16}}>
        <div style={styles.cardHeader}><div style={styles.cardTitle}>📅 Payment Calendar — March 2026</div></div>
        <div style={{display:"grid",gridTemplateColumns:"repeat(7,1fr)",gap:5,textAlign:"center"}}>
          {["MON","TUE","WED","THU","FRI","SAT","SUN"].map(d => <div key={d} style={{fontSize:9.5,color:"#253040",padding:4,fontWeight:700,letterSpacing:.5}}>{d}</div>)}
          <div/><div/><div/>
          {[17,18,19].map(d => <div key={d} style={styles.calD}>{d}</div>)}
          <div style={{...styles.calD,background:"rgba(255,51,85,.08)",border:"1px solid rgba(255,51,85,.2)",color:"#FF3355"}}>20<div style={{fontSize:8,marginTop:2,opacity:.8,lineHeight:1.1}}>Rent $3.8K</div></div>
          <div style={{...styles.calD,background:"#12192A",border:"1px solid rgba(0,255,136,.3)",color:"#00FF88"}}>21</div>
          {[22,23,24,25,26,27].map(d => <div key={d} style={styles.calD}>{d}</div>)}
          <div style={{...styles.calD,background:"rgba(255,51,85,.08)",border:"1px solid rgba(255,51,85,.2)",color:"#FF3355"}}>28<div style={{fontSize:8,marginTop:2,opacity:.8,lineHeight:1.1}}>Payroll $18.4K</div></div>
          <div style={styles.calD}>29</div>
          <div style={{...styles.calD,background:"rgba(255,170,0,.08)",border:"1px solid rgba(255,170,0,.2)",color:"#FFAA00"}}>30<div style={{fontSize:8,marginTop:2,opacity:.8,lineHeight:1.1}}>Supplier $2.8K</div></div>
          <div style={{...styles.calD,background:"rgba(255,170,0,.08)",border:"1px solid rgba(255,170,0,.2)",color:"#FFAA00"}}>31<div style={{fontSize:8,marginTop:2,opacity:.8,lineHeight:1.1}}>Lease $1.45K</div></div>
        </div>
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════
//  COMPETITIVE PAGE
// ═══════════════════════════════════════════
function CompetitivePage() {
  const benchmarks = [
    {label:"Cash Buffer Days",status:"↑ Ahead",statusColor:"#00FF88",you:{w:"52%",v:"47d"},avg:{w:"44%",v:"40d"},top:{w:"100%",v:"90d+"},youColor:"#00FF88"},
    {label:"Invoice Collection Speed",status:"↓ Behind",statusColor:"#FF3355",you:{w:"76%",v:"34d"},avg:{w:"62%",v:"28d"},top:{w:"31%",v:"14d"},youColor:"#FF3355"},
    {label:"Gross Margin",status:"≈ Average",statusColor:"#FFAA00",you:{w:"66%",v:"38%"},avg:{w:"71%",v:"41%"},top:{w:"100%",v:"58%"},youColor:"#00FF88"},
    {label:"Revenue Growth YoY",status:"↑ Ahead",statusColor:"#00FF88",you:{w:"80%",v:"+24%"},avg:{w:"47%",v:"+14%"},top:{w:"100%",v:"+38%"},youColor:"#00FF88"},
  ];

  return (
    <div style={{animation:"pageIn .3s cubic-bezier(.16,1,.3,1)"}}>
      <div style={{display:"flex",gap:7,flexWrap:"wrap",marginBottom:20}}>
        {["Retail E-Commerce","$500K–$2M Revenue","1–10 Employees"].map((c,i) => (
          <div key={i} style={styles.peerChip}><div style={{width:7,height:7,borderRadius:"50%",background:"#00FF88"}}/>{c}</div>
        ))}
        <div style={styles.peerChip}><div style={{width:7,height:7,borderRadius:"50%",background:"#253040"}}/>⚙ Change Peer Group</div>
      </div>

      {/* Hero Stats */}
      <div style={styles.hero}>
        {[
          {label:"Revenue Growth YoY",value:"+24%",badge:"↑ Top 15%",color:"#00FF88",badgeBg:"rgba(0,255,136,.1)"},
          {label:"Collect Speed (DSO)",value:"34 days",badge:"↓ 6d Slower",color:"#FF3355",badgeBg:"rgba(255,51,85,.1)"},
          {label:"Gross Margin",value:"38%",badge:"≈ Average",color:"#FFAA00",badgeBg:"rgba(255,170,0,.1)"},
          {label:"Cash Buffer",value:"47 days",badge:"↑ Above Avg",color:"#38B6FF",badgeBg:"rgba(0,255,136,.1)"},
        ].map((p,i) => (
          <div key={i} style={{...styles.heroPanel,borderTop:`3px solid ${p.color}`}}>
            <div style={{...styles.heroGlow,background:p.color}}/>
            <div style={styles.heroLabel}>{p.label}</div>
            <div style={{...styles.heroValue,color:p.color}}>{p.value}</div>
            <div style={styles.heroFooter}><span style={{...styles.heroBadge,background:p.badgeBg,color:p.color}}>{p.badge}</span></div>
          </div>
        ))}
      </div>

      <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:16}}>
        <div style={styles.card}>
          <div style={styles.cardHeader}>
            <div style={styles.cardTitle}>⚔️ Benchmark Comparison</div>
            <div style={{display:"flex",gap:12,fontSize:11}}>
              <span style={{color:"#00FF88"}}>■ You</span>
              <span style={{color:"#38B6FF"}}>■ Avg</span>
              <span style={{color:"#FFAA00"}}>■ Top 10%</span>
            </div>
          </div>
          {benchmarks.map((b,i) => (
            <div key={i} style={{marginBottom:16}}>
              <div style={{fontSize:12,color:"#4E6080",marginBottom:7,display:"flex",alignItems:"center",justifyContent:"space-between"}}>
                {b.label} <span style={{color:b.statusColor}}>{b.status}</span>
              </div>
              {[
                {who:"You",w:b.you.w,v:b.you.v,color:b.youColor,txtColor:b.youColor},
                {who:"Avg",w:b.avg.w,v:b.avg.v,color:"#38B6FF",txtColor:"#38B6FF"},
                {who:"Top 10%",w:b.top.w,v:b.top.v,color:"#FFAA00",txtColor:"#FFAA00"},
              ].map((r,j) => (
                <div key={j} style={{display:"flex",alignItems:"center",gap:8,marginBottom:4}}>
                  <div style={{fontSize:10,color:"#253040",width:54,flexShrink:0}}>{r.who}</div>
                  <div style={{flex:1,height:7,background:"#0D1420",borderRadius:4,overflow:"hidden"}}>
                    <div style={{height:"100%",width:r.w,borderRadius:4,background:r.color,opacity:j===0?1:.7,transition:"width 1.3s cubic-bezier(.34,1.56,.64,1)"}}/>
                  </div>
                  <div style={{fontSize:10.5,fontFamily:"'Space Mono',monospace",width:46,textAlign:"right",flexShrink:0,color:r.txtColor}}>{r.v}</div>
                </div>
              ))}
            </div>
          ))}
          <div style={styles.aiBox}>
            <div style={styles.aiBoxIco}>🧠</div>
            <div style={{fontSize:12.5,color:"#4E6080",lineHeight:1.65}}><strong style={{color:"#E2EAF4"}}>Key Insight:</strong> Matching the industry average invoice collection speed (28 days vs your 34) would permanently free up <strong style={{color:"#00FF88"}}>$14,200 in working capital</strong>. Switch new clients to Net-15 terms and offer a 1.5% discount for 7-day payment.</div>
          </div>
        </div>

        <div style={styles.card}>
          <div style={styles.cardHeader}><div style={styles.cardTitle}>📊 Competitive Scoreboard</div></div>
          <table style={{width:"100%",borderCollapse:"collapse"}}>
            <thead><tr>{["Metric","You","Peers","Status"].map((h,i) => <th key={i} style={styles.th}>{h}</th>)}</tr></thead>
            <tbody>
              {[
                {m:"Cash Buffer",y:"47d",p:"40d",s:"ah",sl:"↑ Ahead",you:true},
                {m:"Revenue Growth",y:"24%",p:"14%",s:"ah",sl:"↑ Ahead"},
                {m:"DSO Speed",y:"34d",p:"28d",s:"bh",sl:"↓ Behind"},
                {m:"Gross Margin",y:"38%",p:"41%",s:"bh",sl:"↓ Behind"},
                {m:"Payroll % Rev",y:"31%",p:"27%",s:"ev",sl:"≈ Similar"},
                {m:"MRR Stability",y:"29%",p:"22%",s:"ah",sl:"↑ Ahead"},
              ].map((r,i) => (
                <tr key={i}>
                  <td style={{...styles.td,...(r.you?{color:"#00FF88",fontWeight:700}:{})}}>{r.you?"→ ":""}{r.m}</td>
                  <td style={{...styles.td,...(r.you?{color:"#00FF88",fontWeight:700}:{})}}>{r.y}</td>
                  <td style={styles.td}>{r.p}</td>
                  <td style={styles.td}><span style={{...styles.sBadge,background:r.s==="ah"?"rgba(0,255,136,.08)":r.s==="bh"?"rgba(255,51,85,.08)":"rgba(255,170,0,.08)",color:r.s==="ah"?"#00FF88":r.s==="bh"?"#FF3355":"#FFAA00"}}>{r.sl}</span></td>
                </tr>
              ))}
            </tbody>
          </table>
          <div style={{marginTop:14,padding:14,background:"#0D1420",borderRadius:10,display:"flex",alignItems:"center",justifyContent:"space-between",border:"1px solid rgba(255,255,255,.055)"}}>
            <div><div style={{fontSize:10.5,color:"#4E6080",textTransform:"uppercase",letterSpacing:1,marginBottom:4}}>Overall Rank</div><div style={{fontSize:22,fontWeight:900,color:"#00FF88",letterSpacing:-1}}>Top 28%</div></div>
            <div style={{textAlign:"right"}}><div style={{fontSize:11.5,color:"#4E6080"}}>3 Ahead · 2 Behind</div><div style={{fontSize:12,color:"#38B6FF",marginTop:3}}>vs 4,200 similar businesses</div></div>
          </div>
        </div>
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════
//  INVESTOR REPORT PAGE
// ═══════════════════════════════════════════
function InvestorPage({navigate}) {
  return (
    <div style={{animation:"pageIn .3s cubic-bezier(.16,1,.3,1)"}}>
      {/* Report Hero */}
      <div style={styles.reportHero}>
        <div style={styles.rStamp}>CONFIDENTIAL</div>
        <div style={{display:"flex",alignItems:"center",gap:14,marginBottom:18}}>
          <div style={{width:48,height:48,background:"linear-gradient(135deg,#00FF88,#00CC6A)",borderRadius:13,display:"flex",alignItems:"center",justifyContent:"center",fontSize:24,boxShadow:"0 0 24px rgba(0,255,136,.35)"}}>📡</div>
          <div>
            <div style={{fontSize:28,fontWeight:900,letterSpacing:-.8}}>Apex Ventures LLC</div>
            <div style={{fontSize:12,color:"#4E6080"}}>Financial Health Report · March 16, 2026 · Powered by CashRadar Pro</div>
          </div>
        </div>
        <div style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:12}}>
          {[
            {label:"Cash Position",val:"$44,210",color:"#00FF88"},
            {label:"Net Cash Flow / Mo",val:"+$22,440",color:"#00FF88"},
            {label:"Revenue TTM",val:"$840,000",color:"#38B6FF"},
            {label:"Cash Runway",val:"47 days",color:"#FFAA00"},
            {label:"YoY Growth",val:"+24%",color:"#00FF88"},
            {label:"Gross Margin",val:"38%",color:"#38B6FF"},
          ].map((k,i) => (
            <div key={i} style={styles.rKpi}>
              <div style={{fontSize:10,color:"#4E6080",textTransform:"uppercase",letterSpacing:1.2,marginBottom:5,fontWeight:600}}>{k.label}</div>
              <div style={{fontSize:22,fontWeight:900,letterSpacing:-.5,color:k.color}}>{k.val}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Health Ring + KPIs */}
      <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:16,marginBottom:16}}>
        <div style={styles.ringSection}>
          <div style={{position:"relative",width:88,height:88,flexShrink:0}}>
            <svg viewBox="0 0 88 88" width="88" height="88">
              <circle cx="44" cy="44" r="37" fill="none" stroke="#12192A" strokeWidth="6"/>
              <circle cx="44" cy="44" r="37" fill="none" stroke="#00FF88" strokeWidth="6" strokeLinecap="round" strokeDasharray="185 232" strokeDashoffset="58" transform="rotate(-90 44 44)" style={{filter:"drop-shadow(0 0 6px rgba(0,255,136,.4))"}}/>
            </svg>
            <div style={{position:"absolute",inset:0,display:"flex",alignItems:"center",justifyContent:"center",flexDirection:"column"}}>
              <div style={{fontSize:26,fontWeight:900,color:"#00FF88",letterSpacing:-1,lineHeight:1}}>78</div>
              <div style={{fontSize:10,color:"#253040"}}>/100</div>
            </div>
          </div>
          <div style={{flex:1}}>
            <div style={{fontSize:18,fontWeight:800,color:"#00FF88",letterSpacing:-.3}}>Good Financial Health ✦</div>
            <div style={{fontSize:12,color:"#4E6080",marginTop:2,marginBottom:10}}>Top 28% of 4,200 peer businesses · Trending upward</div>
            {[{l:"Cash Flow",w:"82%",v:82},{l:"Growth Rate",w:"72%",v:72,c:"#38B6FF"},{l:"Runway",w:"52%",v:52,c:"#FFAA00"},{l:"Margins",w:"66%",v:66,c:"#38B6FF"}].map((r,i) => (
              <div key={i} style={{display:"flex",alignItems:"center",gap:8,marginBottom:5}}>
                <div style={{fontSize:10.5,color:"#4E6080",width:82,flexShrink:0}}>{r.l}</div>
                <div style={{flex:1,height:4,background:"#12192A",borderRadius:2}}><div style={{height:"100%",borderRadius:2,width:r.w,background:r.c||"#00FF88",transition:"width 1.5s ease"}}/></div>
                <div style={{fontSize:10,fontFamily:"'Space Mono',monospace",marginLeft:6,color:"#4E6080"}}>{r.v}</div>
              </div>
            ))}
          </div>
        </div>
        <div style={{display:"flex",flexDirection:"column",gap:9}}>
          {[
            {label:"Monthly Burn Rate",val:"$61,880",suffix:" /mo",side:"↓ 3.1% vs last month · Improving",sideColor:"#00FF88"},
            {label:"MRR (Recurring)",val:"$24,500",valColor:"#38B6FF",side:"29% of total revenue · Stable · 6-month streak"},
            {label:"Accounts Receivable",val:"$31,400",valColor:"#FFAA00",side:"Outstanding · 2 invoices · Collectible this month",sideColor:"#FFAA00"},
          ].map((k,i) => (
            <div key={i} style={styles.kpiCard}>
              <div style={{fontSize:10,color:"#4E6080",textTransform:"uppercase",letterSpacing:.8,marginBottom:4,fontWeight:600}}>{k.label}</div>
              <div style={{fontSize:19,fontWeight:800,letterSpacing:-.5,color:k.valColor||"#E2EAF4"}}>{k.val}{k.suffix && <span style={{fontSize:13,color:"#4E6080",fontWeight:400}}>{k.suffix}</span>}</div>
              <div style={{fontSize:11,color:k.sideColor||"#4E6080",marginTop:2}}>{k.side}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Revenue Chart */}
      <div style={{...styles.card,marginBottom:16}}>
        <div style={styles.cardHeader}>
          <div style={styles.cardTitle}>📈 Revenue & Net Cash Flow — 6 Month Trend</div>
          <div style={{display:"flex",gap:14,fontSize:11.5}}>
            <span style={{display:"flex",alignItems:"center",gap:5,color:"#38B6FF"}}><span style={{width:12,height:8,background:"rgba(56,182,255,.2)",display:"inline-block",borderRadius:2}}/>Revenue</span>
            <span style={{display:"flex",alignItems:"center",gap:5,color:"#00FF88"}}><span style={{width:12,height:2,background:"#00FF88",display:"inline-block",borderRadius:2}}/>Net Cash</span>
          </div>
        </div>
        <div style={{...styles.chartBox,height:150}}>
          <svg viewBox="0 0 700 126" preserveAspectRatio="none" style={{width:"100%",height:"100%",overflow:"visible"}}>
            <defs><linearGradient id="ncG" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#00FF88" stopOpacity=".18"/><stop offset="100%" stopColor="#00FF88" stopOpacity="0"/></linearGradient></defs>
            <line x1="0" y1="32" x2="700" y2="32" stroke="rgba(255,255,255,.03)" strokeWidth="1"/><line x1="0" y1="63" x2="700" y2="63" stroke="rgba(255,255,255,.03)" strokeWidth="1"/><line x1="0" y1="94" x2="700" y2="94" stroke="rgba(255,255,255,.03)" strokeWidth="1"/>
            {[{x:42,y:60,h:66,o:.12},{x:152,y:50,h:76,o:.14},{x:262,y:42,h:84,o:.15},{x:372,y:34,h:92,o:.17},{x:482,y:22,h:104,o:.20},{x:592,y:12,h:114,o:.23}].map((b,i) => <rect key={i} x={b.x} y={b.y} width="62" height={b.h} fill={`rgba(56,182,255,${b.o})`} rx="4"/>)}
            {[{x:73,y:56,t:"$58K"},{x:183,y:46,t:"$64K"},{x:293,y:38,t:"$70K"},{x:403,y:30,t:"$74K"},{x:513,y:18,t:"$80K"},{x:623,y:8,t:"$84K"}].map((l,i) => <text key={i} x={l.x} y={l.y} fontSize="9" fill={`rgba(56,182,255,${i>3?.65:i>2?.6:.55})`} fontFamily="Space Mono" textAnchor="middle">{l.t}</text>)}
            <path d="M73,106 L183,96 L293,86 L403,79 L513,66 L623,52 L623,126 L73,126Z" fill="url(#ncG)"/>
            <path d="M73,106 L183,96 L293,86 L403,79 L513,66 L623,52" fill="none" stroke="#00FF88" strokeWidth="2.5" strokeLinecap="round"/>
            {[{cx:73,cy:106},{cx:183,cy:96},{cx:293,cy:86},{cx:403,cy:79},{cx:513,cy:66}].map((c,i) => <circle key={i} cx={c.cx} cy={c.cy} r="3.5" fill="#00FF88"/>)}
            <circle cx="623" cy="52" r="5" fill="#00FF88" stroke="#040608" strokeWidth="2.5"/>
          </svg>
        </div>
        <div style={{display:"flex",justifyContent:"space-between",fontSize:10.5,color:"#253040",fontFamily:"'Space Mono',monospace",marginTop:8,padding:"0 12px"}}>
          {["Oct '25","Nov","Dec","Jan '26","Feb","Mar ←"].map(m => <span key={m}>{m}</span>)}
        </div>
      </div>

      {/* Highlights */}
      <div style={{...styles.card,marginBottom:16}}>
        <div style={styles.cardHeader}>
          <div style={styles.cardTitle}>🔑 Key Investor Highlights</div>
          <div style={{fontSize:11.5,color:"#4E6080"}}>Auto-generated from your live financial data</div>
        </div>
        {[
          {ok:true,text:<><strong>24% YoY revenue growth</strong> — outperforming the industry median of 14% for the $500K–$2M retail e-commerce cohort. Consistent upward trajectory across all 6 tracked months.</>},
          {ok:true,text:<><strong>$24,500 Monthly Recurring Revenue</strong> — 29% of total revenue. This stable base funds core operations and reduces income volatility, a key risk metric for institutional investors.</>},
          {ok:true,text:<><strong>6 consecutive months of positive net cash flow</strong> — improving from +$14K/month in October to +$22K in March. Average month-over-month improvement: +$1,333.</>},
          {ok:true,text:<><strong>Top 28% of 4,200 peer businesses</strong> — ranked ahead on 3 of 5 key benchmarks: cash buffer, revenue growth, and MRR stability. All metrics trending positively.</>},
          {ok:false,text:<><strong>47-day cash runway</strong> — below the 90-day investor benchmark. Root cause: $31,400 in outstanding AR not yet collected. An investment of $150K–$200K extends runway to 180+ days and funds two planned growth initiatives.</>},
          {ok:false,text:<><strong>Gross margin at 38% vs industry average 41%</strong>. Identified opportunity: renegotiating two supplier contracts could add $25,200/year at current revenue levels.</>},
        ].map((h,i) => (
          <div key={i} style={styles.hlRow}>
            <div style={{width:22,height:22,borderRadius:6,display:"flex",alignItems:"center",justifyContent:"center",fontSize:11,fontWeight:700,flexShrink:0,marginTop:1,background:h.ok?"rgba(0,255,136,.08)":"rgba(255,170,0,.08)",color:h.ok?"#00FF88":"#FFAA00"}}>{h.ok?"✓":"!"}</div>
            <div style={{fontSize:13,lineHeight:1.6,color:"#4E6080"}}>{h.text}</div>
          </div>
        ))}
      </div>

      {/* Share Panel */}
      <div style={styles.sharePanel}>
        <div style={{fontSize:13.5,fontWeight:700,marginBottom:5}}>📤 Share This Report</div>
        <div style={{fontSize:12.5,color:"#4E6080",marginBottom:16,lineHeight:1.5}}>This report updates automatically with your live data. Investors always see current numbers — no manual refreshes or re-sending.</div>
        <div style={{display:"flex",gap:9,flexWrap:"wrap"}}>
          <button style={{...styles.btnPrimary,flex:1,justifyContent:"center",padding:12,minWidth:110}}>⬇ Download PDF</button>
          <button style={{...styles.btnGhost,flex:1,justifyContent:"center",padding:12,minWidth:110}}>🔗 Copy Live Link</button>
          <button style={{...styles.btnGhost,flex:1,justifyContent:"center",padding:12,minWidth:110}}>📧 Email to Investor</button>
          <button style={{...styles.btnGhost,flex:1,justifyContent:"center",padding:12,minWidth:110}}>📊 Export to Excel</button>
        </div>
        <div style={{marginTop:11,padding:"9px 13px",background:"#0D1420",borderRadius:8,fontSize:11.5,color:"#4E6080",display:"flex",alignItems:"center",gap:7}}>
          <span style={{color:"#00FF88"}}>🔒</span>
          Link expires in 30 days · Password protection available · View analytics — see exactly when the investor opened it
        </div>
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════
//  STYLES
// ═══════════════════════════════════════════
const styles = {
  root: {
    fontFamily:"'Outfit',sans-serif",
    background:"#040608",
    color:"#E2EAF4",
    minHeight:"100vh",
    overflowX:"hidden",
    position:"relative",
  },
  bgGlow: {
    position:"fixed",inset:0,pointerEvents:"none",zIndex:0,
    background:"radial-gradient(ellipse 80% 50% at 20% 0%, rgba(0,255,136,0.04) 0%, transparent 60%),radial-gradient(ellipse 60% 40% at 80% 100%, rgba(56,182,255,0.04) 0%, transparent 60%),radial-gradient(ellipse 40% 30% at 50% 50%, rgba(167,139,250,0.02) 0%, transparent 70%)",
  },
  bgGrid: {
    position:"fixed",inset:0,pointerEvents:"none",zIndex:0,
    backgroundImage:"linear-gradient(rgba(0,255,136,0.02) 1px, transparent 1px),linear-gradient(90deg, rgba(0,255,136,0.02) 1px, transparent 1px)",
    backgroundSize:"52px 52px",
  },

  // NAV
  topnav: {
    position:"fixed",top:0,left:0,right:0,height:60,zIndex:500,
    background:"rgba(4,6,8,0.85)",
    backdropFilter:"blur(20px) saturate(180%)",
    WebkitBackdropFilter:"blur(20px) saturate(180%)",
    borderBottom:"1px solid rgba(255,255,255,0.055)",
    display:"flex",alignItems:"center",padding:"0 28px",gap:0,
  },
  navLogo: {display:"flex",alignItems:"center",gap:10,marginRight:36,flexShrink:0},
  navLogoIcon: {width:32,height:32,background:"linear-gradient(135deg,#00FF88,#00CC6A)",borderRadius:9,display:"flex",alignItems:"center",justifyContent:"center",fontSize:15,boxShadow:"0 0 18px rgba(0,255,136,0.35),0 0 40px rgba(0,255,136,0.1)"},
  navLogoText: {fontWeight:800,fontSize:17,letterSpacing:-.5},
  navTabs: {display:"flex",alignItems:"center",gap:2,flex:1},
  navTab: {padding:"8px 16px",borderRadius:8,cursor:"pointer",fontSize:13,fontWeight:500,color:"#4E6080",transition:"all .18s ease",display:"flex",alignItems:"center",gap:7,whiteSpace:"nowrap",position:"relative"},
  navTabActive: {color:"#00FF88",background:"rgba(0,255,136,0.08)"},
  navTabBadge: {background:"#FF3355",color:"#fff",fontSize:9,fontWeight:700,padding:"1.5px 5px",borderRadius:99,marginLeft:2},
  navRight: {display:"flex",alignItems:"center",gap:10,marginLeft:"auto",flexShrink:0},
  liveChip: {display:"flex",alignItems:"center",gap:6,background:"rgba(0,255,136,0.08)",border:"1px solid rgba(0,255,136,0.18)",padding:"5px 12px",borderRadius:99,fontSize:11,fontWeight:600,color:"#00FF88",fontFamily:"'Space Mono',monospace",letterSpacing:.5},
  liveDot: {width:6,height:6,background:"#00FF88",borderRadius:"50%",animation:"livepulse 1.4s ease infinite"},
  navAvatar: {width:32,height:32,background:"linear-gradient(135deg,#38B6FF,#00FF88)",borderRadius:9,display:"flex",alignItems:"center",justifyContent:"center",fontSize:12,fontWeight:800,color:"#000",cursor:"pointer",fontFamily:"'Outfit',sans-serif"},

  // BUTTONS
  btnGhost: {padding:"7px 16px",borderRadius:8,fontSize:12.5,fontWeight:600,cursor:"pointer",border:"1px solid rgba(255,255,255,0.055)",background:"#0D1420",color:"#4E6080",fontFamily:"'Outfit',sans-serif",display:"inline-flex",alignItems:"center",gap:6,transition:"all .15s"},
  btnPrimary: {padding:"7px 16px",borderRadius:8,fontSize:12.5,fontWeight:700,cursor:"pointer",border:"none",background:"#00FF88",color:"#000",fontFamily:"'Outfit',sans-serif",display:"inline-flex",alignItems:"center",gap:6,boxShadow:"0 0 16px rgba(0,255,136,0.3)",transition:"all .15s"},

  // WRAP
  wrap: {marginTop:60,padding:"28px 32px",position:"relative",zIndex:1,maxWidth:1400,marginLeft:"auto",marginRight:"auto"},

  // TICKER
  tickerBar: {background:"#080C12",border:"1px solid rgba(255,255,255,0.055)",borderRadius:10,padding:"9px 16px",display:"flex",alignItems:"center",gap:16,marginBottom:20,overflow:"hidden"},
  tSep: {color:"#253040",fontSize:14},
  tItem: {display:"flex",alignItems:"center",gap:6,fontSize:12,color:"#4E6080",whiteSpace:"nowrap"},
  tVal: {fontFamily:"'Space Mono',monospace",fontWeight:700},

  // HERO
  hero: {display:"grid",gridTemplateColumns:"1fr 1fr 1fr 1fr",gap:1,background:"rgba(255,255,255,0.055)",border:"1px solid rgba(255,255,255,0.055)",borderRadius:18,overflow:"hidden",marginBottom:20,boxShadow:"0 0 0 1px rgba(255,255,255,0.055),0 24px 64px rgba(0,0,0,.5)"},
  heroPanel: {background:"#080C12",padding:"26px 28px",position:"relative",overflow:"hidden",transition:"background .2s"},
  heroGlow: {position:"absolute",top:-30,left:-20,width:120,height:120,borderRadius:"50%",filter:"blur(40px)",opacity:.15,pointerEvents:"none"},
  heroLabel: {fontSize:10.5,textTransform:"uppercase",letterSpacing:1.8,color:"#4E6080",fontWeight:600,marginBottom:12},
  heroValue: {fontSize:36,fontWeight:900,letterSpacing:-2,lineHeight:1,marginBottom:10},
  heroFooter: {display:"flex",alignItems:"center",gap:8},
  heroBadge: {fontSize:11.5,fontWeight:600,padding:"3px 9px",borderRadius:5,fontFamily:"'Space Mono',monospace"},
  heroMeta: {fontSize:11.5,color:"#4E6080"},

  // CARD
  card: {background:"#080C12",border:"1px solid rgba(255,255,255,0.055)",borderRadius:16,padding:24,position:"relative",overflow:"hidden",transition:"all .2s ease"},
  cardHeader: {display:"flex",alignItems:"center",justifyContent:"space-between",marginBottom:20},
  cardTitle: {fontSize:13.5,fontWeight:700,display:"flex",alignItems:"center",gap:8,letterSpacing:-.2},

  // CHART
  chartBox: {background:"#0D1420",borderRadius:12,padding:14,height:164,position:"relative",overflow:"hidden"},

  // SEC LBL
  secLbl: {fontSize:9.5,textTransform:"uppercase",letterSpacing:2,color:"#253040",margin:"16px 0 10px",display:"flex",alignItems:"center",gap:8,fontWeight:700},
  secLine: {flex:1,height:1,background:"rgba(255,255,255,0.055)"},

  // BALANCES
  balRow: {display:"flex",alignItems:"center",gap:10,padding:"9px 13px",background:"#0D1420",borderRadius:9,marginBottom:5,border:"1px solid transparent",transition:"all .15s"},
  balIco: {width:24,height:24,background:"#12192A",borderRadius:7,display:"flex",alignItems:"center",justifyContent:"center",fontSize:12,flexShrink:0},

  // TRANSACTIONS
  tx: {display:"flex",alignItems:"center",gap:11,padding:"10px 13px",background:"#0D1420",borderRadius:9,border:"1px solid transparent",transition:"all .15s"},
  txIco: {width:34,height:34,borderRadius:9,display:"flex",alignItems:"center",justifyContent:"center",fontSize:15,flexShrink:0},
  txName: {fontSize:13,fontWeight:500,whiteSpace:"nowrap",overflow:"hidden",textOverflow:"ellipsis",marginBottom:2},
  txMeta: {fontSize:11,color:"#4E6080"},

  // FORECAST
  whatif: {background:"linear-gradient(135deg,rgba(0,255,136,.05),rgba(56,182,255,.03))",border:"1px solid rgba(0,255,136,.12)",borderRadius:14,padding:22,marginBottom:16},
  sRow: {display:"flex",alignItems:"center",gap:14,marginBottom:11},
  whatifResult: {background:"#0D1420",borderRadius:10,padding:"14px 18px",display:"flex",alignItems:"center",justifyContent:"space-between",border:"1px solid rgba(255,255,255,0.055)",marginTop:8},
  scenarioRow: {display:"flex",gap:6,marginBottom:18,background:"#0D1420",padding:5,borderRadius:11,width:"fit-content"},
  sTab: {padding:"7px 20px",borderRadius:8,fontSize:13,fontWeight:600,cursor:"pointer",transition:"all .15s",color:"#4E6080"},
  sDesc: {padding:"13px 16px",borderRadius:10,fontSize:12.5,color:"#4E6080",lineHeight:1.6,marginBottom:18,border:"1px solid"},

  // ALERTS
  runwayBand: {background:"#0D1420",borderRadius:14,padding:"20px 24px",border:"1px solid rgba(255,255,255,0.055)",marginBottom:18},
  alertCard: {padding:"15px 18px",borderRadius:12,marginBottom:9,border:"1px solid",display:"flex",gap:13,position:"relative",overflow:"hidden",transition:"transform .15s"},
  aBtnP: {padding:"5px 12px",borderRadius:6,fontSize:11.5,fontWeight:600,cursor:"pointer",border:"1px solid #00FF88",background:"#00FF88",color:"#000",fontFamily:"'Outfit',sans-serif",transition:"all .15s"},
  aBtnS: {padding:"5px 12px",borderRadius:6,fontSize:11.5,fontWeight:600,cursor:"pointer",border:"1px solid rgba(255,255,255,0.055)",background:"transparent",color:"#4E6080",fontFamily:"'Outfit',sans-serif",transition:"all .15s"},
  pRow: {display:"flex",alignItems:"center",gap:13,padding:"13px 16px",borderRadius:11,border:"1px solid",marginBottom:8},

  // PAYMENTS
  payRow: {display:"flex",alignItems:"center",gap:13,padding:"12px 14px",background:"#0D1420",borderRadius:10,marginBottom:7,border:"1px solid rgba(255,255,255,0.055)",transition:"all .15s"},
  savingsStrip: {background:"linear-gradient(135deg,rgba(0,255,136,.08),rgba(0,255,136,.03))",border:"1px solid rgba(0,255,136,.18)",borderRadius:11,padding:"15px 18px",display:"flex",alignItems:"center",justifyContent:"space-between",marginTop:14},
  calD: {padding:"8px 4px",borderRadius:8,fontSize:11.5,background:"#0D1420",transition:".15s"},

  // COMPETITIVE
  peerChip: {display:"inline-flex",alignItems:"center",gap:6,background:"#0D1420",border:"1px solid rgba(255,255,255,0.055)",padding:"6px 13px",borderRadius:99,fontSize:12,cursor:"pointer",transition:".15s"},
  aiBox: {background:"linear-gradient(135deg,rgba(0,255,136,.06),rgba(56,182,255,.04))",border:"1px solid rgba(0,255,136,.12)",borderRadius:12,padding:15,marginTop:14,display:"flex",gap:11},
  aiBoxIco: {width:32,height:32,background:"rgba(0,255,136,.08)",borderRadius:9,display:"flex",alignItems:"center",justifyContent:"center",fontSize:14,flexShrink:0,border:"1px solid rgba(0,255,136,.18)"},
  th: {textAlign:"left",fontSize:10,textTransform:"uppercase",letterSpacing:1.2,color:"#253040",padding:"8px 12px",borderBottom:"1px solid rgba(255,255,255,0.055)",fontWeight:700},
  td: {padding:"11px 12px",fontSize:12.5,borderBottom:"1px solid rgba(255,255,255,.025)",color:"#4E6080"},
  sBadge: {display:"inline-flex",alignItems:"center",gap:3,fontSize:10.5,padding:"2.5px 8px",borderRadius:5,fontWeight:700},

  // INVESTOR
  reportHero: {background:"linear-gradient(135deg,#080C12,#0D1420)",border:"1px solid rgba(255,255,255,0.055)",borderRadius:18,padding:30,marginBottom:18,position:"relative",overflow:"hidden",boxShadow:"0 0 0 1px rgba(255,255,255,0.055),0 32px 80px rgba(0,0,0,.6)"},
  rStamp: {position:"absolute",top:20,right:20,fontSize:9,letterSpacing:2.5,color:"#253040",border:"1px solid rgba(255,255,255,0.055)",padding:"3px 9px",borderRadius:4,fontFamily:"'Space Mono',monospace",textTransform:"uppercase"},
  rKpi: {background:"#0D1420",borderRadius:11,padding:15,border:"1px solid rgba(255,255,255,0.055)"},
  ringSection: {display:"flex",alignItems:"center",gap:20,background:"#0D1420",borderRadius:13,padding:18,border:"1px solid rgba(255,255,255,0.055)"},
  kpiCard: {background:"#0D1420",borderRadius:10,padding:"13px 16px",border:"1px solid rgba(255,255,255,0.055)",transition:".15s"},
  hlRow: {display:"flex",alignItems:"flex-start",gap:10,padding:"12px 14px",background:"#0D1420",borderRadius:10,border:"1px solid rgba(255,255,255,0.055)",transition:".15s",marginBottom:7},
  sharePanel: {background:"linear-gradient(135deg,#080C12,#0D1420)",border:"1px solid rgba(255,255,255,0.055)",borderRadius:14,padding:20},

  // NOTIF
  notifPanel: {position:"fixed",top:68,right:28,zIndex:501,width:310,background:"#080C12",border:"1px solid rgba(255,255,255,0.055)",borderRadius:14,boxShadow:"0 16px 60px rgba(0,0,0,.6)",animation:"slideUp .2s ease",overflow:"hidden"},
  notifHd: {padding:"14px 16px",borderBottom:"1px solid rgba(255,255,255,0.055)",display:"flex",alignItems:"center",justifyContent:"space-between"},
  notifItem: {padding:"12px 16px",borderBottom:"1px solid rgba(255,255,255,.025)",display:"flex",gap:10,cursor:"pointer",transition:".15s"},
  notifIco: {width:28,height:28,borderRadius:8,display:"flex",alignItems:"center",justifyContent:"center",fontSize:13,flexShrink:0},
  notifUnread: {width:7,height:7,background:"#00FF88",borderRadius:"50%",marginTop:5,flexShrink:0},

  // AI
  aiFab: {position:"fixed",bottom:28,right:28,zIndex:600,width:54,height:54,background:"#00FF88",borderRadius:"50%",display:"flex",alignItems:"center",justifyContent:"center",cursor:"pointer",border:"none",fontSize:22,boxShadow:"0 4px 24px rgba(0,255,136,.5),0 0 48px rgba(0,255,136,.15)",transition:"all .2s"},
  aiFabBadge: {position:"absolute",top:-3,right:-3,width:16,height:16,background:"#FF3355",borderRadius:"50%",border:"2.5px solid #040608",display:"flex",alignItems:"center",justifyContent:"center",fontSize:8,color:"#fff",fontWeight:800},
  aiPanel: {position:"fixed",bottom:96,right:28,zIndex:599,width:346,background:"#080C12",border:"1px solid rgba(255,255,255,0.055)",borderRadius:18,boxShadow:"0 24px 80px rgba(0,0,0,.7),0 0 0 1px rgba(255,255,255,0.055)",animation:"slideUp .25s cubic-bezier(.16,1,.3,1)",overflow:"hidden"},
  aiHead: {padding:"14px 16px",background:"linear-gradient(135deg,rgba(0,255,136,.08),transparent)",borderBottom:"1px solid rgba(255,255,255,0.055)",display:"flex",alignItems:"center",gap:10},
  aiAv: {width:32,height:32,background:"#00FF88",borderRadius:9,display:"flex",alignItems:"center",justifyContent:"center",fontSize:15},
  aiMsgsWrap: {padding:14,display:"flex",flexDirection:"column",gap:9,maxHeight:260,overflowY:"auto"},
  aiMsgBot: {padding:"10px 13px",borderRadius:"10px 10px 10px 3px",fontSize:12.5,lineHeight:1.55,maxWidth:"92%",background:"#0D1420",color:"#4E6080",alignSelf:"flex-start",border:"1px solid rgba(255,255,255,0.055)"},
  aiMsgUsr: {padding:"10px 13px",borderRadius:"10px 10px 3px 10px",fontSize:12.5,lineHeight:1.55,maxWidth:"92%",background:"rgba(0,255,136,.08)",color:"#E2EAF4",border:"1px solid rgba(0,255,136,.18)",alignSelf:"flex-end"},
  aiSugg: {padding:"5px 10px",background:"#0D1420",border:"1px solid rgba(255,255,255,0.055)",borderRadius:6,fontSize:11,cursor:"pointer",color:"#4E6080",transition:".15s"},
  aiInpRow: {padding:12,borderTop:"1px solid rgba(255,255,255,0.055)",display:"flex",gap:8},
  aiInp: {flex:1,background:"#0D1420",border:"1px solid rgba(255,255,255,0.055)",borderRadius:8,padding:"8px 12px",color:"#E2EAF4",fontSize:12.5,outline:"none",fontFamily:"'Outfit',sans-serif",transition:".15s"},
  aiSendBtn: {width:36,height:36,background:"#00FF88",border:"none",borderRadius:8,display:"flex",alignItems:"center",justifyContent:"center",cursor:"pointer",fontSize:15,flexShrink:0,color:"#000",fontWeight:700,transition:".15s"},
};
