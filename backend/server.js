require('dotenv').config();
const express = require('express');
const cors = require('cors');
const path = require('path');
const db = require('./db');
const { GoogleGenerativeAI } = require('@google/generative-ai');

const app = express();
const PORT = process.env.PORT || 8080;

app.use(cors());
app.use(express.json());

// Init Gemini API if key is available
const genAI = process.env.GEMINI_API_KEY ? new GoogleGenerativeAI(process.env.GEMINI_API_KEY) : null;

// API Routes
app.get('/api/dashboard', (req, res) => {
  try {
    const user = db.prepare("SELECT * FROM users LIMIT 1").get();
    const logs = db.prepare("SELECT * FROM activity_logs WHERE user_id = ? ORDER BY date DESC LIMIT 7").all(user ? user.id : 1);
    res.json({
      user,
      logs,
      carbonScore: 'Good',
      dailyEmissions: logs && logs.length > 0 ? logs[0].co2_emission : 0,
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.post('/api/calculate', (req, res) => {
  const { transportation, energy, food, lifestyle } = req.body;
  // Dummy calculation logic
  let score = 4.2; // default
  if (transportation === 'car') score += 2.0;
  if (food === 'non-vegetarian') score += 1.5;
  res.json({ annualFootprint: score.toFixed(1), comparedToGlobal: -15 });
});

app.get('/api/challenges', (req, res) => {
  try {
    const rows = db.prepare("SELECT * FROM challenges").all();
    res.json(rows || []);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.post('/api/challenges/update', (req, res) => {
  const { id, progress } = req.body;
  let status = progress >= 100 ? 'completed' : 'in_progress';
  try {
    db.prepare("UPDATE challenges SET progress = ?, status = ? WHERE id = ?").run(progress, status, id);
    res.json({ success: true, id, progress, status });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.get('/api/leaderboard', (req, res) => {
  // Dummy leaderboard data
  const leaderboard = [
    { rank: 1, user: 'Jane Doe', points: 1200, co2_saved: 350 },
    { rank: 2, user: 'Eco Pioneer', points: 450, co2_saved: 120.5 },
    { rank: 3, user: 'John Smith', points: 300, co2_saved: 90 },
  ];
  res.json(leaderboard);
});

app.get('/api/profile', (req, res) => {
  try {
    const user = db.prepare("SELECT * FROM users LIMIT 1").get();
    const achievements = db.prepare("SELECT * FROM achievements WHERE user_id = ?").all(user ? user.id : 1);
    res.json({ user, achievements: achievements || [] });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.get('/api/education', (req, res) => {
  const articles = [
    { title: "Climate Change Basics", summary: "Understand the fundamentals of global warming.", category: "Basics" },
    { title: "What is Carbon Footprint?", summary: "A deep dive into how CO2 is calculated.", category: "Concepts" },
    { title: "How Transportation Impacts Environment", summary: "The hidden costs of driving and flying.", category: "Transportation" },
    { title: "Top 20 Ways to Reduce Emissions", summary: "Actionable steps to lower your footprint.", category: "Action" },
    { title: "Benefits of Sustainable Living", summary: "Why going green is good for you and the planet.", category: "Lifestyle" }
  ];
  res.json(articles);
});

app.post('/api/advisor', async (req, res) => {
  const { userData } = req.body;
  let tip = "Use public transport three times weekly to reduce 120 kg CO₂ annually.";
  let challenge = "7-Day Meatless Week";
  
  if (genAI) {
    try {
      const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });
      const prompt = `Based on user habits: ${JSON.stringify(userData)}. Provide a daily sustainability tip, a weekly challenge, and predicted annual CO2 savings. Keep it short.`;
      const result = await model.generateContent(prompt);
      const response = await result.response;
      tip = response.text();
    } catch (e) {
      console.error("Gemini API Error, using fallback:", e);
    }
  }
  
  res.json({
    dailyTip: tip,
    weeklyChallenge: challenge,
    potentialAnnualSavings: 580,
    motivationalMessage: "Great progress! You've reduced 48 kg CO₂ this month."
  });
});

// Serve frontend in production
app.use(express.static(path.join(__dirname, 'public')));
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
