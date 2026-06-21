import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { PieChart, Pie, Cell, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip, ResponsiveContainer } from 'recharts';
import { ArrowDown, Wind } from 'lucide-react';
const Dashboard = () => {
    const [data, setData] = useState(null);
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
    return (_jsxs("div", { className: "space-y-6", children: [_jsx("h2", { className: "text-3xl font-bold", children: "Dashboard" }), _jsxs("div", { className: "grid grid-cols-1 md:grid-cols-3 gap-6", children: [_jsxs(motion.div, { initial: { opacity: 0, scale: 0.9 }, animate: { opacity: 1, scale: 1 }, className: "glass-card p-6 rounded-2xl flex flex-col items-center justify-center text-center", children: [_jsx("h3", { className: "text-lg font-semibold text-slate-500 dark:text-slate-400 mb-2", children: "Carbon Score" }), _jsx("div", { className: "relative w-32 h-32 flex items-center justify-center rounded-full border-8 border-emerald-500", children: _jsx("span", { className: "text-2xl font-bold text-emerald-600 dark:text-emerald-400", children: "Good" }) }), _jsx("p", { className: "mt-4 text-sm", children: "Keep up the great work!" })] }), _jsxs(motion.div, { initial: { opacity: 0, scale: 0.9 }, animate: { opacity: 1, scale: 1 }, transition: { delay: 0.1 }, className: "glass-card p-6 rounded-2xl", children: [_jsxs("h3", { className: "text-lg font-semibold text-slate-500 dark:text-slate-400 mb-4 flex items-center gap-2", children: [_jsx(Wind, { size: 18 }), " Emissions Overview"] }), _jsxs("div", { className: "space-y-4", children: [_jsxs("div", { className: "flex justify-between items-center pb-2 border-b dark:border-slate-700", children: [_jsx("span", { className: "text-slate-600 dark:text-slate-300", children: "Daily" }), _jsx("span", { className: "font-bold", children: "14 kg CO\u2082" })] }), _jsxs("div", { className: "flex justify-between items-center pb-2 border-b dark:border-slate-700", children: [_jsx("span", { className: "text-slate-600 dark:text-slate-300", children: "Weekly" }), _jsx("span", { className: "font-bold", children: "110 kg CO\u2082" })] }), _jsxs("div", { className: "flex justify-between items-center", children: [_jsx("span", { className: "text-slate-600 dark:text-slate-300", children: "Monthly" }), _jsx("span", { className: "font-bold", children: "420 kg CO\u2082" })] })] })] }), _jsxs(motion.div, { initial: { opacity: 0, scale: 0.9 }, animate: { opacity: 1, scale: 1 }, transition: { delay: 0.2 }, className: "glass-card p-6 rounded-2xl eco-gradient", children: [_jsx("h3", { className: "text-lg font-semibold mb-2", children: "CO\u2082 Saved" }), _jsx("div", { className: "text-4xl font-extrabold mb-2", children: "120 kg" }), _jsxs("p", { className: "flex items-center gap-1 text-emerald-100 text-sm", children: [_jsx(ArrowDown, { size: 16 }), " 15% vs last month"] }), _jsx("div", { className: "mt-4 text-xs font-medium bg-white/20 px-3 py-1.5 rounded-full inline-block", children: "\u2248 6 trees planted" })] })] }), _jsxs("div", { className: "grid grid-cols-1 lg:grid-cols-2 gap-6", children: [_jsxs(motion.div, { initial: { opacity: 0, y: 20 }, animate: { opacity: 1, y: 0 }, transition: { delay: 0.3 }, className: "glass-card p-6 rounded-2xl", children: [_jsx("h3", { className: "text-lg font-semibold mb-6", children: "Weekly Trend" }), _jsx("div", { className: "h-64", children: _jsx(ResponsiveContainer, { width: "100%", height: "100%", children: _jsxs(LineChart, { data: lineData, children: [_jsx(CartesianGrid, { strokeDasharray: "3 3", stroke: "#e2e8f0", vertical: false }), _jsx(XAxis, { dataKey: "name", axisLine: false, tickLine: false }), _jsx(YAxis, { axisLine: false, tickLine: false }), _jsx(RechartsTooltip, { contentStyle: { borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' } }), _jsx(Line, { type: "monotone", dataKey: "emissions", stroke: "#10b981", strokeWidth: 3, dot: { r: 4, strokeWidth: 2 }, activeDot: { r: 6 } })] }) }) })] }), _jsxs(motion.div, { initial: { opacity: 0, y: 20 }, animate: { opacity: 1, y: 0 }, transition: { delay: 0.4 }, className: "glass-card p-6 rounded-2xl", children: [_jsx("h3", { className: "text-lg font-semibold mb-6", children: "Emission Sources" }), _jsx("div", { className: "h-64 flex items-center justify-center", children: _jsx(ResponsiveContainer, { width: "100%", height: "100%", children: _jsxs(PieChart, { children: [_jsx(Pie, { data: pieData, cx: "50%", cy: "50%", innerRadius: 60, outerRadius: 80, paddingAngle: 5, dataKey: "value", children: pieData.map((entry, index) => (_jsx(Cell, { fill: entry.color }, `cell-${index}`))) }), _jsx(RechartsTooltip, { contentStyle: { borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' } })] }) }) }), _jsx("div", { className: "flex justify-center gap-4 mt-2", children: pieData.map(item => (_jsxs("div", { className: "flex items-center gap-2", children: [_jsx("div", { className: "w-3 h-3 rounded-full", style: { backgroundColor: item.color } }), _jsx("span", { className: "text-sm", children: item.name })] }, item.name))) })] })] })] }));
};
export default Dashboard;
