import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Flame, CheckCircle, Zap, Droplet, Bus } from 'lucide-react';

const Tracker: React.FC = () => {
  const [log, setLog] = useState({ category: 'transport', value: '' });

  const handleLog = (e: React.FormEvent) => {
    e.preventDefault();
    alert('Activity logged successfully! You saved 2.5 kg CO2 today.');
    setLog({ category: 'transport', value: '' });
  };

  const streakDays = [true, true, true, false, false, false, false];

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div className="flex items-center justify-between glass-card p-6 rounded-2xl">
        <div>
          <h2 className="text-2xl font-bold mb-1">Daily Activity Tracker</h2>
          <p className="text-slate-500 dark:text-slate-400">Log your green habits to build streaks.</p>
        </div>
        <div className="flex items-center gap-2 bg-orange-100 dark:bg-orange-900/30 text-orange-600 dark:text-orange-400 px-4 py-2 rounded-full font-bold">
          <Flame size={20} className="fill-orange-500" />
          <span>3 Day Streak</span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="glass-card p-6 rounded-2xl">
          <h3 className="text-lg font-semibold mb-4">Log Activity</h3>
          <form onSubmit={handleLog} className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-1">Category</label>
              <div className="grid grid-cols-4 gap-2">
                {[
                  { id: 'transport', icon: Bus },
                  { id: 'energy', icon: Zap },
                  { id: 'water', icon: Droplet },
                  { id: 'food', icon: Flame }
                ].map(cat => (
                  <button 
                    key={cat.id} type="button"
                    onClick={() => setLog({...log, category: cat.id})}
                    className={`p-3 flex justify-center rounded-xl border ${log.category === cat.id ? 'bg-emerald-50 border-emerald-500 text-emerald-600 dark:bg-emerald-900/30 dark:border-emerald-400' : 'border-slate-200 dark:border-slate-700'}`}
                  >
                    <cat.icon size={20} />
                  </button>
                ))}
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Details / Value</label>
              <input 
                type="text" 
                value={log.value}
                onChange={e => setLog({...log, value: e.target.value})}
                placeholder="e.g. 5 miles cycled" 
                className="w-full p-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-transparent focus:ring-2 focus:ring-emerald-500 outline-none"
                required
              />
            </div>
            <button type="submit" className="w-full py-3 eco-gradient text-white rounded-xl font-medium shadow-md shadow-emerald-500/20">
              Save Log
            </button>
          </form>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="glass-card p-6 rounded-2xl">
          <h3 className="text-lg font-semibold mb-4">This Week's Streak</h3>
          <div className="flex justify-between items-center mb-6">
            {['M','T','W','T','F','S','S'].map((day, i) => (
              <div key={i} className="flex flex-col items-center gap-2">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center ${streakDays[i] ? 'bg-emerald-500 text-white' : 'bg-slate-200 dark:bg-slate-700 text-slate-400'}`}>
                  {streakDays[i] ? <CheckCircle size={16} /> : <span className="text-xs">{day}</span>}
                </div>
              </div>
            ))}
          </div>

          <h3 className="text-lg font-semibold mb-4">Recent Logs</h3>
          <div className="space-y-3">
            {[
              { text: "Cycled to work", co2: "2.5 kg", time: "2 hours ago" },
              { text: "Plant-based lunch", co2: "1.2 kg", time: "Yesterday" },
              { text: "Used cold water wash", co2: "0.8 kg", time: "Yesterday" }
            ].map((item, i) => (
              <div key={i} className="flex justify-between items-center p-3 bg-slate-50 dark:bg-slate-800/50 rounded-xl border border-slate-100 dark:border-slate-700/50">
                <div>
                  <p className="font-medium">{item.text}</p>
                  <p className="text-xs text-slate-500">{item.time}</p>
                </div>
                <div className="text-emerald-600 dark:text-emerald-400 font-bold text-sm">
                  -{item.co2}
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Tracker;
