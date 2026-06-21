import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Brain, Sparkles, Target, Zap } from 'lucide-react';
const Advisor = () => {
    const [insights, setInsights] = useState(null);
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
        return (_jsxs("div", { className: "flex flex-col items-center justify-center h-64", children: [_jsx("div", { className: "w-12 h-12 border-4 border-emerald-500 border-t-transparent rounded-full animate-spin" }), _jsx("p", { className: "mt-4 text-emerald-600 font-medium animate-pulse", children: "AI is analyzing your habits..." })] }));
    }
    return (_jsxs("div", { className: "max-w-4xl mx-auto space-y-6", children: [_jsxs("div", { className: "glass-card p-8 rounded-3xl eco-gradient text-white flex flex-col md:flex-row items-center gap-6", children: [_jsx("div", { className: "p-4 bg-white/20 rounded-2xl backdrop-blur-md shrink-0", children: _jsx(Brain, { size: 48, className: "text-white" }) }), _jsxs("div", { children: [_jsxs("h2", { className: "text-3xl font-bold mb-2 flex items-center gap-2", children: ["AI Carbon Coach ", _jsx(Sparkles, { size: 24, className: "text-yellow-300" })] }), _jsx("p", { className: "text-emerald-50 text-lg", children: insights.motivationalMessage })] })] }), _jsxs("div", { className: "grid grid-cols-1 md:grid-cols-2 gap-6", children: [_jsxs(motion.div, { initial: { opacity: 0, y: 20 }, animate: { opacity: 1, y: 0 }, className: "glass-card p-6 rounded-2xl border-l-4 border-l-emerald-500", children: [_jsxs("h3", { className: "text-xl font-bold mb-4 flex items-center gap-2", children: [_jsx(Zap, { className: "text-emerald-500" }), " Daily Insight"] }), _jsxs("p", { className: "text-slate-700 dark:text-slate-300 text-lg leading-relaxed bg-emerald-50 dark:bg-emerald-900/10 p-4 rounded-xl border border-emerald-100 dark:border-emerald-800/30", children: ["\"", insights.dailyTip, "\""] })] }), _jsxs(motion.div, { initial: { opacity: 0, y: 20 }, animate: { opacity: 1, y: 0 }, transition: { delay: 0.1 }, className: "glass-card p-6 rounded-2xl border-l-4 border-l-teal-500", children: [_jsxs("h3", { className: "text-xl font-bold mb-4 flex items-center gap-2", children: [_jsx(Target, { className: "text-teal-500" }), " Recommended Challenge"] }), _jsxs("div", { className: "bg-teal-50 dark:bg-teal-900/10 p-4 rounded-xl border border-teal-100 dark:border-teal-800/30", children: [_jsx("h4", { className: "font-semibold text-teal-800 dark:text-teal-300 mb-2", children: insights.weeklyChallenge }), _jsx("button", { className: "mt-2 text-sm bg-teal-500 text-white px-4 py-2 rounded-lg font-medium hover:bg-teal-600 transition-colors", children: "Accept Challenge" })] })] })] }), _jsxs(motion.div, { initial: { opacity: 0, y: 20 }, animate: { opacity: 1, y: 0 }, transition: { delay: 0.2 }, className: "glass-card p-6 rounded-2xl flex flex-col items-center justify-center text-center py-10", children: [_jsx("h3", { className: "text-xl font-semibold mb-2", children: "Potential Annual Savings" }), _jsxs("div", { className: "text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-emerald-500 to-teal-500 mb-2", children: [insights.potentialAnnualSavings, " kg CO\u2082"] }), _jsx("p", { className: "text-slate-500", children: "If you follow all AI recommendations this year." })] })] }));
};
export default Advisor;
