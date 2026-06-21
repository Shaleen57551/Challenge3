import React from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Leaf, Activity, Brain, Trophy, BarChart3, Calculator } from 'lucide-react';

const Home: React.FC = () => {
  const navigate = useNavigate();

  const features = [
    { icon: Calculator, title: 'Carbon Calculator', desc: 'Estimate your annual CO2 footprint accurately.' },
    { icon: Brain, title: 'AI Insights', desc: 'Personalized tips based on your lifestyle.' },
    { icon: Activity, title: 'Activity Tracker', desc: 'Log daily activities to see immediate impact.' },
    { icon: Trophy, title: 'Eco Challenges', desc: 'Gamified goals to reduce emissions.' },
    { icon: BarChart3, title: 'Analytics Dashboard', desc: 'Visual reports of your progress.' },
  ];

  return (
    <div className="max-w-6xl mx-auto space-y-12">
      <section className="text-center py-16 px-4 space-y-8 glass-card rounded-3xl mt-4 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-emerald-500/10 to-teal-500/10 pointer-events-none"></div>
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-5xl md:text-6xl font-extrabold text-slate-800 dark:text-slate-100"
        >
          Understand, Track & <br/>
          <span className="text-gradient">Reduce Your Carbon Footprint</span>
        </motion.h1>
        
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="text-lg md:text-xl text-slate-600 dark:text-slate-300 max-w-2xl mx-auto"
        >
          Join a community of Eco Warriors. Make small changes today for a greener tomorrow using AI-powered insights.
        </motion.p>
        
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <button 
            onClick={() => navigate('/tracker')}
            className="w-full sm:w-auto px-8 py-3 rounded-full eco-gradient font-semibold hover:opacity-90 transition-opacity shadow-lg shadow-emerald-500/30"
          >
            Start Tracking
          </button>
          <button 
            onClick={() => navigate('/calculator')}
            className="w-full sm:w-auto px-8 py-3 rounded-full bg-white dark:bg-slate-800 text-emerald-600 dark:text-emerald-400 font-semibold border-2 border-emerald-500/30 hover:border-emerald-500 transition-colors"
          >
            Calculate Footprint
          </button>
        </motion.div>
      </section>

      <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {features.map((feature, i) => (
          <motion.div 
            key={i}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 * i }}
            className="glass-card p-6 rounded-2xl hover:shadow-2xl transition-shadow cursor-default group"
          >
            <div className="w-12 h-12 rounded-xl bg-emerald-100 dark:bg-emerald-900/30 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
              <feature.icon className="text-emerald-600 dark:text-emerald-400" size={24} />
            </div>
            <h3 className="text-xl font-bold mb-2">{feature.title}</h3>
            <p className="text-slate-600 dark:text-slate-400">{feature.desc}</p>
          </motion.div>
        ))}
      </section>
    </div>
  );
};

export default Home;
