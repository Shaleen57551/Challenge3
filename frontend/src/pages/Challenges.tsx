import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Trophy, CheckCircle } from 'lucide-react';

const Challenges: React.FC = () => {
  const [challenges, setChallenges] = useState<any[]>([]);

  useEffect(() => {
    fetch('/api/challenges')
      .then(res => res.json())
      .then(d => setChallenges(d))
      .catch(() => {
        setChallenges([
          { id: 1, title: '7-Day Plastic-Free', description: 'Avoid single-use plastics for a week', points: 100, progress: 40, status: 'in_progress' },
          { id: 2, title: 'Cycle to Work', description: 'Use a bicycle for commuting', points: 150, progress: 0, status: 'pending' },
          { id: 3, title: 'Energy Saver Week', description: 'Reduce electricity consumption by 20%', points: 200, progress: 100, status: 'completed' },
        ]);
      });
  }, []);

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3 mb-8">
        <div className="p-3 bg-yellow-100 dark:bg-yellow-900/30 rounded-xl">
          <Trophy className="text-yellow-600 dark:text-yellow-400" size={28} />
        </div>
        <div>
          <h2 className="text-3xl font-bold">Eco Challenges</h2>
          <p className="text-slate-500">Complete challenges to earn points and badges.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {challenges.map((challenge, i) => (
          <motion.div 
            key={challenge.id}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: i * 0.1 }}
            className={`glass-card p-6 rounded-2xl border-2 transition-all ${challenge.status === 'completed' ? 'border-emerald-500/50 bg-emerald-50/30 dark:bg-emerald-900/10' : 'border-transparent'}`}
          >
            <div className="flex justify-between items-start mb-4">
              <div>
                <h3 className="text-xl font-bold flex items-center gap-2">
                  {challenge.title}
                  {challenge.status === 'completed' && <CheckCircle size={18} className="text-emerald-500" />}
                </h3>
                <p className="text-slate-500 mt-1">{challenge.description}</p>
              </div>
              <div className="bg-emerald-100 dark:bg-emerald-900/50 text-emerald-700 dark:text-emerald-300 px-3 py-1 rounded-lg font-bold text-sm shrink-0">
                +{challenge.points} XP
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex justify-between text-sm text-slate-600 dark:text-slate-400">
                <span>Progress</span>
                <span>{challenge.progress}%</span>
              </div>
              <div className="w-full bg-slate-200 dark:bg-slate-700 h-2.5 rounded-full overflow-hidden">
                <div 
                  className={`h-full rounded-full transition-all duration-1000 ${challenge.status === 'completed' ? 'bg-emerald-500' : 'eco-gradient'}`}
                  style={{ width: `${challenge.progress}%` }}
                ></div>
              </div>
            </div>
            
            {challenge.status !== 'completed' && (
              <button className="mt-6 w-full py-2.5 rounded-xl border border-emerald-500 text-emerald-600 dark:text-emerald-400 font-medium hover:bg-emerald-50 dark:hover:bg-emerald-900/20 transition-colors">
                {challenge.progress > 0 ? 'Update Progress' : 'Start Challenge'}
              </button>
            )}
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default Challenges;
