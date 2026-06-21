import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Brain, Sparkles, Target, Zap } from 'lucide-react';

const Advisor: React.FC = () => {
  const [insights, setInsights] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/advisor', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ userData: { transport: 'car', meals: 'meat' } })
    })
    .then(res => res.json())
    .then(data => {
      setInsights(data);
      setLoading(false);
    })
    .catch(() => {
      // Fallback
      setInsights({
        dailyTip: "Replacing 5 incandescent bulbs with LEDs saves approximately 250 kg CO₂/year.",
        weeklyChallenge: "Use public transport twice this week.",
        potentialAnnualSavings: 580,
        motivationalMessage: "Great progress! You've reduced 48 kg CO₂ this month."
      });
      setLoading(false);
    });
  }, []);

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center h-64">
        <div className="w-12 h-12 border-4 border-emerald-500 border-t-transparent rounded-full animate-spin"></div>
        <p className="mt-4 text-emerald-600 font-medium animate-pulse">AI is analyzing your habits...</p>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="glass-card p-8 rounded-3xl eco-gradient text-white flex flex-col md:flex-row items-center gap-6">
        <div className="p-4 bg-white/20 rounded-2xl backdrop-blur-md shrink-0">
          <Brain size={48} className="text-white" />
        </div>
        <div>
          <h2 className="text-3xl font-bold mb-2 flex items-center gap-2">AI Carbon Coach <Sparkles size={24} className="text-yellow-300" /></h2>
          <p className="text-emerald-50 text-lg">{insights.motivationalMessage}</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="glass-card p-6 rounded-2xl border-l-4 border-l-emerald-500">
          <h3 className="text-xl font-bold mb-4 flex items-center gap-2"><Zap className="text-emerald-500" /> Daily Insight</h3>
          <p className="text-slate-700 dark:text-slate-300 text-lg leading-relaxed bg-emerald-50 dark:bg-emerald-900/10 p-4 rounded-xl border border-emerald-100 dark:border-emerald-800/30">
            "{insights.dailyTip}"
          </p>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="glass-card p-6 rounded-2xl border-l-4 border-l-teal-500">
          <h3 className="text-xl font-bold mb-4 flex items-center gap-2"><Target className="text-teal-500" /> Recommended Challenge</h3>
          <div className="bg-teal-50 dark:bg-teal-900/10 p-4 rounded-xl border border-teal-100 dark:border-teal-800/30">
            <h4 className="font-semibold text-teal-800 dark:text-teal-300 mb-2">{insights.weeklyChallenge}</h4>
            <button className="mt-2 text-sm bg-teal-500 text-white px-4 py-2 rounded-lg font-medium hover:bg-teal-600 transition-colors">Accept Challenge</button>
          </div>
        </motion.div>
      </div>

      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="glass-card p-6 rounded-2xl flex flex-col items-center justify-center text-center py-10">
        <h3 className="text-xl font-semibold mb-2">Potential Annual Savings</h3>
        <div className="text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-emerald-500 to-teal-500 mb-2">
          {insights.potentialAnnualSavings} kg CO₂
        </div>
        <p className="text-slate-500">If you follow all AI recommendations this year.</p>
      </motion.div>
    </div>
  );
};

export default Advisor;
