import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { PieChart, Pie, Cell, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip, ResponsiveContainer } from 'recharts';
import { ArrowDown, Wind } from 'lucide-react';

const Dashboard: React.FC = () => {
  const [data, setData] = useState<any>(null);

  useEffect(() => {
    fetch('/api/dashboard')
      .then(res => res.json())
      .then(d => setData(d))
      .catch(console.error);
  }, []);

  const pieData = [
    { name: 'Transport', value: 400, color: '#10b981' },
    { name: 'Energy', value: 300, color: '#14b8a6' },
    { name: 'Food', value: 300, color: '#3b82f6' },
  ];

  const lineData = [
    { name: 'Mon', emissions: 12 },
    { name: 'Tue', emissions: 19 },
    { name: 'Wed', emissions: 15 },
    { name: 'Thu', emissions: 10 },
    { name: 'Fri', emissions: 14 },
    { name: 'Sat', emissions: 22 },
    { name: 'Sun', emissions: 18 },
  ];

  return (
    <div className="space-y-6">
      <h2 className="text-3xl font-bold">Dashboard</h2>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="glass-card p-6 rounded-2xl flex flex-col items-center justify-center text-center">
          <h3 className="text-lg font-semibold text-slate-500 dark:text-slate-400 mb-2">Carbon Score</h3>
          <div className="relative w-32 h-32 flex items-center justify-center rounded-full border-8 border-emerald-500">
            <span className="text-2xl font-bold text-emerald-600 dark:text-emerald-400">Good</span>
          </div>
          <p className="mt-4 text-sm">Keep up the great work!</p>
        </motion.div>

        <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.1 }} className="glass-card p-6 rounded-2xl">
          <h3 className="text-lg font-semibold text-slate-500 dark:text-slate-400 mb-4 flex items-center gap-2"><Wind size={18}/> Emissions Overview</h3>
          <div className="space-y-4">
            <div className="flex justify-between items-center pb-2 border-b dark:border-slate-700">
              <span className="text-slate-600 dark:text-slate-300">Daily</span>
              <span className="font-bold">14 kg CO₂</span>
            </div>
            <div className="flex justify-between items-center pb-2 border-b dark:border-slate-700">
              <span className="text-slate-600 dark:text-slate-300">Weekly</span>
              <span className="font-bold">110 kg CO₂</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-slate-600 dark:text-slate-300">Monthly</span>
              <span className="font-bold">420 kg CO₂</span>
            </div>
          </div>
        </motion.div>

        <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.2 }} className="glass-card p-6 rounded-2xl eco-gradient">
          <h3 className="text-lg font-semibold mb-2">CO₂ Saved</h3>
          <div className="text-4xl font-extrabold mb-2">120 kg</div>
          <p className="flex items-center gap-1 text-emerald-100 text-sm">
            <ArrowDown size={16} /> 15% vs last month
          </p>
          <div className="mt-4 text-xs font-medium bg-white/20 px-3 py-1.5 rounded-full inline-block">
            ≈ 6 trees planted
          </div>
        </motion.div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} className="glass-card p-6 rounded-2xl">
          <h3 className="text-lg font-semibold mb-6">Weekly Trend</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={lineData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" vertical={false} />
                <XAxis dataKey="name" axisLine={false} tickLine={false} />
                <YAxis axisLine={false} tickLine={false} />
                <RechartsTooltip contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }} />
                <Line type="monotone" dataKey="emissions" stroke="#10b981" strokeWidth={3} dot={{ r: 4, strokeWidth: 2 }} activeDot={{ r: 6 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }} className="glass-card p-6 rounded-2xl">
          <h3 className="text-lg font-semibold mb-6">Emission Sources</h3>
          <div className="h-64 flex items-center justify-center">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={pieData} cx="50%" cy="50%" innerRadius={60} outerRadius={80} paddingAngle={5} dataKey="value">
                  {pieData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <RechartsTooltip contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }} />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="flex justify-center gap-4 mt-2">
            {pieData.map(item => (
              <div key={item.name} className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }}></div>
                <span className="text-sm">{item.name}</span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Dashboard;
