import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Trophy, CheckCircle } from 'lucide-react';
const Challenges = () => {
    const [challenges, setChallenges] = useState([]);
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
    return (_jsxs("div", { className: "space-y-6", children: [_jsxs("div", { className: "flex items-center gap-3 mb-8", children: [_jsx("div", { className: "p-3 bg-yellow-100 dark:bg-yellow-900/30 rounded-xl", children: _jsx(Trophy, { className: "text-yellow-600 dark:text-yellow-400", size: 28 }) }), _jsxs("div", { children: [_jsx("h2", { className: "text-3xl font-bold", children: "Eco Challenges" }), _jsx("p", { className: "text-slate-500", children: "Complete challenges to earn points and badges." })] })] }), _jsx("div", { className: "grid grid-cols-1 lg:grid-cols-2 gap-6", children: challenges.map((challenge, i) => (_jsxs(motion.div, { initial: { opacity: 0, scale: 0.95 }, animate: { opacity: 1, scale: 1 }, transition: { delay: i * 0.1 }, className: `glass-card p-6 rounded-2xl border-2 transition-all ${challenge.status === 'completed' ? 'border-emerald-500/50 bg-emerald-50/30 dark:bg-emerald-900/10' : 'border-transparent'}`, children: [_jsxs("div", { className: "flex justify-between items-start mb-4", children: [_jsxs("div", { children: [_jsxs("h3", { className: "text-xl font-bold flex items-center gap-2", children: [challenge.title, challenge.status === 'completed' && _jsx(CheckCircle, { size: 18, className: "text-emerald-500" })] }), _jsx("p", { className: "text-slate-500 mt-1", children: challenge.description })] }), _jsxs("div", { className: "bg-emerald-100 dark:bg-emerald-900/50 text-emerald-700 dark:text-emerald-300 px-3 py-1 rounded-lg font-bold text-sm shrink-0", children: ["+", challenge.points, " XP"] })] }), _jsxs("div", { className: "space-y-2", children: [_jsxs("div", { className: "flex justify-between text-sm text-slate-600 dark:text-slate-400", children: [_jsx("span", { children: "Progress" }), _jsxs("span", { children: [challenge.progress, "%"] })] }), _jsx("div", { className: "w-full bg-slate-200 dark:bg-slate-700 h-2.5 rounded-full overflow-hidden", children: _jsx("div", { className: `h-full rounded-full transition-all duration-1000 ${challenge.status === 'completed' ? 'bg-emerald-500' : 'eco-gradient'}`, style: { width: `${challenge.progress}%` } }) })] }), challenge.status !== 'completed' && (_jsx("button", { className: "mt-6 w-full py-2.5 rounded-xl border border-emerald-500 text-emerald-600 dark:text-emerald-400 font-medium hover:bg-emerald-50 dark:hover:bg-emerald-900/20 transition-colors", children: challenge.progress > 0 ? 'Update Progress' : 'Start Challenge' }))] }, challenge.id))) })] }));
};
export default Challenges;
