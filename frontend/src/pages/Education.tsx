import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Search, BookOpen, ChevronRight } from 'lucide-react';

const Education: React.FC = () => {
  const [articles, setArticles] = useState<any[]>([]);
  const [search, setSearch] = useState('');

  useEffect(() => {
    fetch('/api/education')
      .then(res => res.json())
      .then(d => setArticles(d))
      .catch(() => {
        setArticles([
          { title: "Climate Change Basics", summary: "Understand the fundamentals of global warming.", category: "Basics" },
          { title: "What is Carbon Footprint?", summary: "A deep dive into how CO2 is calculated.", category: "Concepts" },
          { title: "How Transportation Impacts Environment", summary: "The hidden costs of driving and flying.", category: "Transportation" },
          { title: "Top 20 Ways to Reduce Emissions", summary: "Actionable steps to lower your footprint.", category: "Action" },
          { title: "Benefits of Sustainable Living", summary: "Why going green is good for you and the planet.", category: "Lifestyle" }
        ]);
      });
  }, []);

  const filtered = articles.filter(a => a.title.toLowerCase().includes(search.toLowerCase()) || a.category.toLowerCase().includes(search.toLowerCase()));

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
        <div>
          <h2 className="text-3xl font-bold">Education Center</h2>
          <p className="text-slate-500">Learn more about sustainability and climate action.</p>
        </div>
        <div className="relative w-full md:w-72">
          <input 
            type="text" 
            placeholder="Search articles..." 
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-10 pr-4 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 focus:ring-2 focus:ring-emerald-500 outline-none"
          />
          <Search className="absolute left-3 top-2.5 text-slate-400" size={20} />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtered.map((article, i) => (
          <motion.div 
            key={i}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="glass-card flex flex-col h-full rounded-2xl overflow-hidden group cursor-pointer hover:shadow-2xl transition-all"
          >
            <div className="h-40 bg-slate-200 dark:bg-slate-800 relative overflow-hidden">
              <div className="absolute inset-0 bg-emerald-500/20 group-hover:bg-emerald-500/30 transition-colors"></div>
              <BookOpen size={48} className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-emerald-600/50" />
            </div>
            <div className="p-6 flex-1 flex flex-col">
              <span className="text-xs font-bold text-emerald-600 uppercase tracking-wider mb-2">{article.category}</span>
              <h3 className="text-xl font-bold mb-3 group-hover:text-emerald-600 transition-colors">{article.title}</h3>
              <p className="text-slate-600 dark:text-slate-400 mb-6 flex-1">{article.summary}</p>
              <div className="flex items-center text-emerald-600 dark:text-emerald-400 font-medium group-hover:underline">
                Read Article <ChevronRight size={16} className="ml-1" />
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default Education;
