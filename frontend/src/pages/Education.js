import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Search, BookOpen, ChevronRight } from 'lucide-react';
const Education = () => {
    const [articles, setArticles] = useState([]);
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
    return (_jsxs("div", { className: "space-y-6", children: [_jsxs("div", { className: "flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8", children: [_jsxs("div", { children: [_jsx("h2", { className: "text-3xl font-bold", children: "Education Center" }), _jsx("p", { className: "text-slate-500", children: "Learn more about sustainability and climate action." })] }), _jsxs("div", { className: "relative w-full md:w-72", children: [_jsx("input", { type: "text", placeholder: "Search articles...", value: search, onChange: (e) => setSearch(e.target.value), className: "w-full pl-10 pr-4 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 focus:ring-2 focus:ring-emerald-500 outline-none" }), _jsx(Search, { className: "absolute left-3 top-2.5 text-slate-400", size: 20 })] })] }), _jsx("div", { className: "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6", children: filtered.map((article, i) => (_jsxs(motion.div, { initial: { opacity: 0, y: 20 }, animate: { opacity: 1, y: 0 }, transition: { delay: i * 0.1 }, className: "glass-card flex flex-col h-full rounded-2xl overflow-hidden group cursor-pointer hover:shadow-2xl transition-all", children: [_jsxs("div", { className: "h-40 bg-slate-200 dark:bg-slate-800 relative overflow-hidden", children: [_jsx("div", { className: "absolute inset-0 bg-emerald-500/20 group-hover:bg-emerald-500/30 transition-colors" }), _jsx(BookOpen, { size: 48, className: "absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-emerald-600/50" })] }), _jsxs("div", { className: "p-6 flex-1 flex flex-col", children: [_jsx("span", { className: "text-xs font-bold text-emerald-600 uppercase tracking-wider mb-2", children: article.category }), _jsx("h3", { className: "text-xl font-bold mb-3 group-hover:text-emerald-600 transition-colors", children: article.title }), _jsx("p", { className: "text-slate-600 dark:text-slate-400 mb-6 flex-1", children: article.summary }), _jsxs("div", { className: "flex items-center text-emerald-600 dark:text-emerald-400 font-medium group-hover:underline", children: ["Read Article ", _jsx(ChevronRight, { size: 16, className: "ml-1" })] })] })] }, i))) })] }));
};
export default Education;
