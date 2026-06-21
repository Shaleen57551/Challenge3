import React from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts';
import { Download } from 'lucide-react';
import { motion } from 'framer-motion';

const Analytics: React.FC = () => {
  const monthlyData = [
    { name: 'Jan', emissions: 400, saved: 240 },
    { name: 'Feb', emissions: 300, saved: 139 },
    { name: 'Mar', emissions: 200, saved: 980 },
    { name: 'Apr', emissions: 278, saved: 390 },
    { name: 'May', emissions: 189, saved: 480 },
    { name: 'Jun', emissions: 239, saved: 380 },
  ];

  const categoryData = [
    { name: 'Transport', value: 400 },
    { name: 'Energy', value: 300 },
    { name: 'Food', value: 200 },
    { name: 'Shopping', value: 100 },
  ];

  const handleExport = (type: 'pdf' | 'csv') => {
    alert(`Exporting report as ${type.toUpperCase()}...`);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
        <div>
          <h2 className="text-3xl font-bold">Analytics Dashboard</h2>
          <p className="text-slate-500">Deep dive into your carbon footprint data.</p>
        </div>
        <div className="flex gap-2">
          <button onClick={() => handleExport('csv')} className="px-4 py-2 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg flex items-center gap-2 hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors">
            <Download size={18} /> CSV
          </button>
          <button onClick={() => handleExport('pdf')} className="px-4 py-2 eco-gradient text-white rounded-lg flex items-center gap-2 hover:opacity-90 transition-opacity">
            <Download size={18} /> PDF Report
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="glass-card p-6 rounded-2xl col-span-1 lg:col-span-2">
          <h3 className="text-lg font-semibold mb-6">Emissions vs Savings (Monthly)</h3>
          <div className="h-80 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={monthlyData} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorEmissions" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#ef4444" stopOpacity={0.8}/>
                    <stop offset="95%" stopColor="#ef4444" stopOpacity={0}/>
                  </linearGradient>
                  <linearGradient id="colorSaved" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#10b981" stopOpacity={0.8}/>
                    <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <XAxis dataKey="name" axisLine={false} tickLine={false} />
                <YAxis axisLine={false} tickLine={false} />
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                <Tooltip contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }} />
                <Area type="monotone" dataKey="emissions" stroke="#ef4444" fillOpacity={1} fill="url(#colorEmissions)" />
                <Area type="monotone" dataKey="saved" stroke="#10b981" fillOpacity={1} fill="url(#colorSaved)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="glass-card p-6 rounded-2xl">
          <h3 className="text-lg font-semibold mb-6">Activity Categories Breakdown</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={categoryData} layout="vertical" margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="#e2e8f0" />
                <XAxis type="number" hide />
                <YAxis dataKey="name" type="category" axisLine={false} tickLine={false} />
                <Tooltip cursor={{fill: 'transparent'}} contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }} />
                <Bar dataKey="value" fill="#14b8a6" radius={[0, 4, 4, 0]} barSize={24} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="glass-card p-6 rounded-2xl bg-emerald-900 text-white border-none">
          <h3 className="text-lg font-semibold mb-2">Did You Know?</h3>
          <p className="text-emerald-100 mb-6">Your carbon savings this year equal the CO2 absorbed by exactly 24 mature trees.</p>
          <div className="flex flex-wrap gap-2">
            {Array.from({length: 24}).map((_, i) => (
              <span key={i} className="text-2xl" role="img" aria-label="tree">🌲</span>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Analytics;
