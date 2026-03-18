const express = require('express');
const cors = require('cors');
const mockData = require('./data');

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

app.get('/api/health', (req, res) => {
  res.json({ status: 'OK' });
});

app.get('/api/dashboard', (req, res) => {
  res.json({
    kpis: [
      { label: "Cash In — This Month", value: "$84,320", badge: "↑ 12.4%", badgeCls: "up", meta: "vs last month", color: "#00FF88" },
      { label: "Cash Out — This Month", value: "$61,880", badge: "↑ 3.1%", badgeCls: "dn", meta: "vs last month", color: "#FF3355" },
      { label: "Net Cash Position", value: "+$22,440", badge: "↑ 28.7%", badgeCls: "up", meta: "vs last month", color: "#FFAA00" },
      { label: "Cash Runway", value: "47 days", badge: "⚠ Watch", badgeCls: "wn", meta: "target 90+ days", color: "#38B6FF" },
    ],
    transactions: mockData.transactions,
    healthScore: 78
  });
});

app.get('/api/forecast', (req, res) => {
  res.json({
    scenarios: mockData.scenarios,
    currentCash: 44210
  });
});

app.get('/api/ai-answers', (req, res) => {
  res.json(mockData.aiAnswers);
});

app.get('/api/competitive', (req, res) => {
  res.json({
    benchmarks: mockData.benchmarks,
    overallRank: "Top 28%"
  });
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
