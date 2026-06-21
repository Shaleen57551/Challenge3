const Database = require('better-sqlite3');
const path = require('path');
const fs = require('fs');

// Ensure data directory exists
const dataDir = path.join(__dirname, 'data');
if (!fs.existsSync(dataDir)) {
  fs.mkdirSync(dataDir);
}

const dbPath = path.join(dataDir, 'ecotrack.db');
const db = new Database(dbPath);

const initDb = () => {
  // Users table
  db.exec(`CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT,
    level TEXT,
    points INTEGER DEFAULT 0,
    co2_saved REAL DEFAULT 0,
    streak INTEGER DEFAULT 0,
    badge TEXT
  )`);

  // Activity Logs table
  db.exec(`CREATE TABLE IF NOT EXISTS activity_logs (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id INTEGER,
    transportation TEXT,
    energy_usage REAL,
    food_type TEXT,
    water_usage REAL,
    plastic_usage REAL,
    co2_emission REAL,
    date TEXT,
    FOREIGN KEY(user_id) REFERENCES users(id)
  )`);

  // Challenges table
  db.exec(`CREATE TABLE IF NOT EXISTS challenges (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    title TEXT,
    description TEXT,
    points INTEGER,
    progress INTEGER DEFAULT 0,
    status TEXT DEFAULT 'pending'
  )`);

  // Achievements table
  db.exec(`CREATE TABLE IF NOT EXISTS achievements (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT,
    description TEXT,
    icon TEXT,
    user_id INTEGER,
    FOREIGN KEY(user_id) REFERENCES users(id)
  )`);

  // Seed Data
  const countRow = db.prepare("SELECT COUNT(*) as count FROM users").get();
  if (countRow && countRow.count === 0) {
    // Seed User
    db.prepare(`INSERT INTO users (name, level, points, co2_saved, streak, badge) 
            VALUES ('Eco Pioneer', 'Eco Warrior', 450, 120.5, 5, 'Green Starter')`).run();
    
    // Seed Activity Logs
    const today = new Date().toISOString().split('T')[0];
    db.prepare(`INSERT INTO activity_logs (user_id, transportation, energy_usage, food_type, water_usage, plastic_usage, co2_emission, date)
            VALUES (1, 'Public Transport', 15.2, 'Vegetarian', 100, 0, 4.5, '${today}')`).run();
    
    // Seed Challenges
    db.prepare(`INSERT INTO challenges (title, description, points, progress, status)
            VALUES ('7-Day Plastic-Free', 'Avoid single-use plastics for a week', 100, 3, 'in_progress')`).run();
    db.prepare(`INSERT INTO challenges (title, description, points, progress, status)
            VALUES ('Cycle to Work', 'Use a bicycle for commuting', 150, 0, 'pending')`).run();
    db.prepare(`INSERT INTO challenges (title, description, points, progress, status)
            VALUES ('Energy Saver Week', 'Reduce electricity consumption by 20%', 200, 100, 'completed')`).run();
    
    // Seed Achievements
    db.prepare(`INSERT INTO achievements (name, description, icon, user_id)
            VALUES ('First Step', 'Completed first activity', 'leaf', 1)`).run();
  }
};

initDb();

module.exports = db;
