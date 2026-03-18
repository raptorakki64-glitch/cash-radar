const mockData = {
  scenarios: {
    best: {
      label: "Best Case",
      color: "#00FF88",
      desc: '📗 <strong style="color:#00FF88">Best Case:</strong> All $31,400 in outstanding invoices collected within 10 days. No surprise expenses.',
      v30: "$76K", v60: "$58K", v90: "$92K",
      h: [72, 82, 54, 78],
      c: ["#00FF88", "#00FF88", "#FFAA00", "#38B6FF"]
    },
    real: {
      label: "Realistic",
      color: "#FFAA00",
      desc: '📒 <strong style="color:#FFAA00">Realistic:</strong> Invoices collected based on your 34-day average DSO. One minor unexpected expense.',
      v30: "$62K", v60: "$38K", v90: "$71K",
      h: [72, 67, 40, 74],
      c: ["#00FF88", "#FFAA00", "#FFAA00", "#38B6FF"]
    },
    worst: {
      label: "Worst Case",
      color: "#FF3355",
      desc: '📕 <strong style="color:#FF3355">Worst Case:</strong> Two clients pay late. One unexpected $8K expense.',
      v30: "$38K", v60: "$14K", v90: "$44K",
      h: [72, 44, 16, 50],
      c: ["#00FF88", "#FF3355", "#FF3355", "#FFAA00"]
    }
  },
  aiAnswers: {
    "Why is my runway low?": 'Your runway sits at 47 days because <strong>$31,400 in invoices</strong> haven\'t been collected yet.',
    "How do I improve DSO?": 'You\'re collecting in 34 days vs the industry average of 28 days. Switch new clients to Net-15 terms.',
    "Am I ready for investors?": '<strong>Yes — with one clear narrative.</strong> Your 24% growth and consistent cash flow are strong.'
  },
  transactions: [
    { ico: "💰", icoCls: "in", name: "Client Payment — NovaTech Solutions", meta: "Today 11:42 AM · Invoice #1049 · Chase ****4821", amt: "+$14,200", amtCls: "in" },
    { ico: "🏢", icoCls: "out", name: "Office Rent — March 2026", meta: "Today 9:00 AM · Auto-pay · Chase ****4821", amt: "−$3,800", amtCls: "out" },
    { ico: "💰", icoCls: "in", name: "Monthly Retainer — Meridian Group", meta: "Yesterday 3:15 PM · Recurring · Stripe", amt: "+$6,500", amtCls: "in" },
    { ico: "☁️", icoCls: "out", name: "Software Stack — AWS · Slack · HubSpot", meta: "Mar 14 · Monthly subscriptions · ↑ 34% vs last month", amt: "−$1,240", amtCls: "out" },
    { ico: "💰", icoCls: "in", name: "Project Completion — BlueWave Inc", meta: "Mar 13 · Invoice #1047 · PayPal", amt: "+$9,800", amtCls: "in" }
  ],
  benchmarks: [
    { label: "Cash Buffer Days", status: "↑ Ahead", statusColor: "#00FF88", you: { w: "52%", v: "47d" }, avg: { w: "44%", v: "40d" }, top: { w: "100%", v: "90d+" }, youColor: "#00FF88" },
    { label: "Invoice Collection Speed", status: "↓ Behind", statusColor: "#FF3355", you: { w: "76%", v: "34d" }, avg: { w: "62%", v: "28d" }, top: { w: "31%", v: "14d" }, youColor: "#FF3355" },
    { label: "Gross Margin", status: "≈ Average", statusColor: "#FFAA00", you: { w: "66%", v: "38%" }, avg: { w: "71%", v: "41%" }, top: { w: "100%", v: "58%" }, youColor: "#00FF88" },
    { label: "Revenue Growth YoY", status: "↑ Ahead", statusColor: "#00FF88", you: { w: "80%", v: "+24%" }, avg: { w: "47%", v: "+14%" }, top: { w: "100%", v: "+38%" }, youColor: "#00FF88" }
  ]
};

module.exports = mockData;
