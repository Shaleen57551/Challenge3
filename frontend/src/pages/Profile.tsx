import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Leaf, Award, Flame, Star, Settings } from 'lucide-react';

const Profile: React.FC = () => {
  const [profile, setProfile] = useState<any>(null);

  useEffect(() => {
    fetch('/api/profile')
      .then(res => res.json())
      .then(d => setProfile(d))
      .catch(() => {
        setProfile({
          user: { name: 'Eco Pioneer', level: 'Eco Warrior', points: 450, co2_saved: 120.5, streak: 5, badge: 'Green Starter' },
          achievements: [
            { name: 'First Step', description: 'Completed first activity', icon: 'leaf' }
          ]
        });
      });
  }, []);

  if (!profile) return <div>Loading...</div>;

  return (
    <div className="max-w-5xl mx-auto space-y-8">
      {/* Header Profile Card */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="glass-card p-8 rounded-3xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-500/10 rounded-full blur-3xl -mr-10 -mt-10 pointer-events-none"></div>
        <div className="flex justify-between items-start mb-6 relative z-10">
          <div className="flex items-center gap-6">
            <div className="w-24 h-24 rounded-full border-4 border-emerald-500 p-1">
              <div className="w-full h-full bg-emerald-100 dark:bg-emerald-900 flex items-center justify-center rounded-full text-4xl">
                🌱
              </div>
            </div>
            <div>
              <h2 className="text-3xl font-bold mb-1">{profile.user.name}</h2>
              <div className="flex items-center gap-2 text-emerald-600 dark:text-emerald-400 font-semibold bg-emerald-50 dark:bg-emerald-900/30 px-3 py-1 rounded-full w-max">
                <Award size={16} /> {profile.user.level}
              </div>
            </div>
          </div>
          <button className="p-2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-300">
            <Settings size={24} />
          </button>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-8 relative z-10">
          <div className="bg-slate-50 dark:bg-slate-800/50 p-4 rounded-2xl text-center">
            <Leaf className="mx-auto text-emerald-500 mb-2" size={24} />
            <div className="text-2xl font-bold">{profile.user.co2_saved} kg</div>
            <div className="text-sm text-slate-500">CO₂ Saved</div>
          </div>
          <div className="bg-slate-50 dark:bg-slate-800/50 p-4 rounded-2xl text-center">
            <Star className="mx-auto text-yellow-500 mb-2 fill-yellow-500" size={24} />
            <div className="text-2xl font-bold">{profile.user.points}</div>
            <div className="text-sm text-slate-500">XP Points</div>
          </div>
          <div className="bg-slate-50 dark:bg-slate-800/50 p-4 rounded-2xl text-center border border-orange-200 dark:border-orange-900/50">
            <Flame className="mx-auto text-orange-500 mb-2 fill-orange-500" size={24} />
            <div className="text-2xl font-bold text-orange-600">{profile.user.streak} Days</div>
            <div className="text-sm text-slate-500">Current Streak</div>
          </div>
          <div className="bg-slate-50 dark:bg-slate-800/50 p-4 rounded-2xl text-center">
            <Award className="mx-auto text-purple-500 mb-2" size={24} />
            <div className="text-2xl font-bold text-purple-600">{profile.user.badge}</div>
            <div className="text-sm text-slate-500">Current Badge</div>
          </div>
        </div>
      </motion.div>

      {/* Progress & Achievements */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="glass-card p-6 rounded-2xl">
          <h3 className="text-xl font-bold mb-6">Level Progress</h3>
          <div className="mb-2 flex justify-between text-sm font-bold">
            <span className="text-emerald-600 dark:text-emerald-400">{profile.user.level}</span>
            <span className="text-slate-500">Next: Green Champion</span>
          </div>
          <div className="w-full bg-slate-200 dark:bg-slate-700 h-4 rounded-full overflow-hidden mb-2">
            <div className="h-full eco-gradient" style={{ width: '45%' }}></div>
          </div>
          <p className="text-sm text-slate-500 text-center">550 XP to next level</p>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="glass-card p-6 rounded-2xl">
          <h3 className="text-xl font-bold mb-6">Achievements</h3>
          <div className="space-y-4">
            {profile.achievements.map((ach: any, i: number) => (
              <div key={i} className="flex items-center gap-4 p-3 border border-emerald-100 dark:border-emerald-900/30 bg-emerald-50/50 dark:bg-emerald-900/10 rounded-xl">
                <div className="w-12 h-12 rounded-full bg-emerald-100 dark:bg-emerald-800 flex items-center justify-center text-emerald-600 dark:text-emerald-300">
                  <Award size={24} />
                </div>
                <div>
                  <h4 className="font-bold">{ach.name}</h4>
                  <p className="text-sm text-slate-600 dark:text-slate-400">{ach.description}</p>
                </div>
              </div>
            ))}
            
            {/* Locked Achievements Dummy Data */}
            <div className="flex items-center gap-4 p-3 border border-slate-200 dark:border-slate-700 bg-slate-50/50 dark:bg-slate-800/30 rounded-xl opacity-60">
                <div className="w-12 h-12 rounded-full bg-slate-200 dark:bg-slate-700 flex items-center justify-center text-slate-400">
                  <Award size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-slate-500">Century Club</h4>
                  <p className="text-sm text-slate-500">Save 1000 kg of CO₂</p>
                </div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Profile;
