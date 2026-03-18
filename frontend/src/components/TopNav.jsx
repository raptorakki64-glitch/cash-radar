import React from 'react';

const TopNav = ({ page, navigate, setNotifOpen, notifOpen, setAiOpen }) => {
  const PAGES = ["dashboard", "forecast", "alerts", "payments", "competitive", "investor"];
  const PAGE_LABELS = ["⚡ Live Radar", "📈 30/60/90 Forecast", "🚨 Crisis Alerts", "💳 Smart Payments", "⚔️ Competitive Edge", "📄 Investor Report"];

  return (
    <nav className="topnav">
      <div className="navLogo">
        <div className="navLogoIcon">📡</div>
        <div className="navLogoText">Cash<span style={{ color: "#00FF88" }}>Radar</span></div>
      </div>
      <div className="navTabs">
        {PAGES.map((p, i) => (
          <div key={p} onClick={() => navigate(p)} className={`navTab ${page === p ? 'navTabActive' : ''}`}>
            {PAGE_LABELS[i]}
            {p === "alerts" && <span style={{ background: "#FF3355", color: "#fff", fontSize: 9, padding: "1px 5px", borderRadius: 4, marginLeft: 6 }}>2</span>}
          </div>
        ))}
      </div>
      <div className="navRight">
        <div className="liveChip"><div className="liveDot" />LIVE</div>
        <button className="btnGhost" onClick={(e) => { e.stopPropagation(); setNotifOpen(!notifOpen); setAiOpen(false); }}>🔔</button>
        <button className="btnGhost">🌍 USD</button>
        <button className="btnPrimary" onClick={() => navigate("investor")}>↗ Share Report</button>
        <div style={{ width: 32, height: 32, background: "#1A2438", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 11, fontWeight: 700, color: "#4E6080", cursor: "pointer", border: "1px solid rgba(255,255,255,.05)" }}>AV</div>
      </div>
    </nav>
  );
};

export default TopNav;
