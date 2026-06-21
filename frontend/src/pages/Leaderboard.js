import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Medal, Award, Star } from 'lucide-react';
const Leaderboard = () => {
    const [leaders, setLeaders] = useState([]);
    useEffect(() => {
        fetch('/api/leaderboard')
            .then(res => res.json())
            .then(d => setLeaders(d))
            .catch(() => {
            setLeaders([
                { rank: 1, user: 'Jane Doe', points: 1200, co2_saved: 350 },
                { rank: 2, user: 'Eco Pioneer', points: 450, co2_saved: 120.5 },
                { rank: 3, user: 'John Smith', points: 300, co2_saved: 90 },
                { rank: 4, user: 'Alice Green', points: 250, co2_saved: 75 },
                { rank: 5, user: 'Bob Tree', points: 100, co2_saved: 30 },
            ]);
        });
    }, []);
    return (_jsxs("div", { className: "max-w-4xl mx-auto space-y-8", children: [_jsxs("div", { className: "text-center py-8", children: [_jsxs("h2", { className: "text-4xl font-extrabold mb-4 bg-clip-text text-transparent bg-gradient-to-r from-yellow-500 to-orange-500 flex justify-center items-center gap-3", children: [_jsx(Medal, { size: 40, className: "text-yellow-500" }), "Top Green Heroes"] }), _jsx("p", { className: "text-slate-500 text-lg", children: "Compete with the community and save the planet." })] }), _jsxs("div", { className: "glass-card rounded-3xl overflow-hidden shadow-xl border border-slate-200 dark:border-slate-700", children: [_jsxs("div", { className: "grid grid-cols-12 gap-4 p-4 bg-slate-50 dark:bg-slate-800/80 font-bold text-sm text-slate-500 uppercase tracking-wider border-b dark:border-slate-700", children: [_jsx("div", { className: "col-span-2 text-center", children: "Rank" }), _jsx("div", { className: "col-span-5", children: "Eco Warrior" }), _jsx("div", { className: "col-span-2 text-right", children: "Points" }), _jsx("div", { className: "col-span-3 text-right", children: "CO\u2082 Saved" })] }), _jsx("div", { className: "divide-y divide-slate-100 dark:divide-slate-800", children: leaders.map((leader, i) => (_jsxs(motion.div, { initial: { opacity: 0, x: -20 }, animate: { opacity: 1, x: 0 }, transition: { delay: i * 0.1 }, className: `grid grid-cols-12 gap-4 p-4 items-center transition-colors hover:bg-slate-50 dark:hover:bg-slate-800/50 ${leader.user === 'Eco Pioneer' ? 'bg-emerald-50 dark:bg-emerald-900/10 border-l-4 border-emerald-500' : ''}`, children: [_jsx("div", { className: "col-span-2 flex justify-center", children: leader.rank === 1 ? _jsx("div", { className: "w-8 h-8 bg-yellow-100 text-yellow-600 rounded-full flex items-center justify-center font-bold shadow", children: _jsx(Award, { size: 20 }) }) :
                                        leader.rank === 2 ? _jsx("div", { className: "w-8 h-8 bg-slate-200 text-slate-600 rounded-full flex items-center justify-center font-bold shadow", children: _jsx(Award, { size: 20 }) }) :
                                            leader.rank === 3 ? _jsx("div", { className: "w-8 h-8 bg-orange-100 text-orange-600 rounded-full flex items-center justify-center font-bold shadow", children: _jsx(Award, { size: 20 }) }) :
                                                _jsxs("span", { className: "font-bold text-slate-400", children: ["#", leader.rank] }) }), _jsxs("div", { className: "col-span-5 flex items-center gap-3", children: [_jsx("div", { className: "w-10 h-10 rounded-full bg-gradient-to-br from-emerald-400 to-teal-500 flex items-center justify-center text-white font-bold", children: leader.user.charAt(0) }), _jsxs("div", { children: [_jsx("div", { className: "font-bold", children: leader.user }), leader.user === 'Eco Pioneer' && _jsx("span", { className: "text-xs text-emerald-500 font-semibold", children: "You" })] })] }), _jsxs("div", { className: "col-span-2 text-right font-bold text-slate-700 dark:text-slate-300 flex items-center justify-end gap-1", children: [leader.points, " ", _jsx(Star, { size: 14, className: "text-yellow-500 fill-yellow-500" })] }), _jsxs("div", { className: "col-span-3 text-right font-bold text-emerald-600 dark:text-emerald-400", children: [leader.co2_saved, " kg"] })] }, i))) })] })] }));
};
export default Leaderboard;
