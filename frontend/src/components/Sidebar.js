import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import { NavLink } from 'react-router-dom';
import { Home, LayoutDashboard, Calculator, Activity, BrainCircuit, Trophy, BarChart3, BookOpen, Medal, UserCircle, X } from 'lucide-react';
import clsx from 'clsx';
const navItems = [
    { path: '/', name: 'Home', icon: Home },
    { path: '/dashboard', name: 'Dashboard', icon: LayoutDashboard },
    { path: '/calculator', name: 'Calculator', icon: Calculator },
    { path: '/tracker', name: 'Tracker', icon: Activity },
    { path: '/advisor', name: 'AI Advisor', icon: BrainCircuit },
    { path: '/challenges', name: 'Challenges', icon: Trophy },
    { path: '/analytics', name: 'Analytics', icon: BarChart3 },
    { path: '/education', name: 'Education', icon: BookOpen },
    { path: '/leaderboard', name: 'Leaderboard', icon: Medal },
    { path: '/profile', name: 'Profile', icon: UserCircle },
];
const Sidebar = ({ isOpen, setIsOpen }) => {
    return (_jsxs(_Fragment, { children: [isOpen && (_jsx("div", { className: "fixed inset-0 z-40 bg-black/50 lg:hidden", onClick: () => setIsOpen(false) })), _jsxs("aside", { className: clsx("fixed inset-y-0 left-0 z-50 w-64 glass-card transform transition-transform duration-300 ease-in-out lg:static lg:translate-x-0 flex flex-col", isOpen ? "translate-x-0" : "-translate-x-full"), children: [_jsxs("div", { className: "flex items-center justify-between p-4 border-b dark:border-slate-700/50", children: [_jsxs("div", { className: "flex items-center space-x-2", children: [_jsx("div", { className: "w-8 h-8 rounded-full eco-gradient flex items-center justify-center", children: _jsx("span", { className: "text-white font-bold text-xl", children: "E" }) }), _jsx("span", { className: "text-xl font-bold text-gradient", children: "EcoTrack AI" })] }), _jsx("button", { onClick: () => setIsOpen(false), className: "lg:hidden p-2 text-slate-500 hover:text-slate-700 dark:hover:text-slate-300", children: _jsx(X, { size: 20 }) })] }), _jsx("nav", { className: "flex-1 overflow-y-auto py-4", children: _jsx("ul", { className: "space-y-1 px-3", children: navItems.map((item) => (_jsx("li", { children: _jsxs(NavLink, { to: item.path, onClick: () => setIsOpen(false), className: ({ isActive }) => clsx("flex items-center space-x-3 px-3 py-2 rounded-lg transition-colors", isActive
                                        ? "bg-emerald-50 dark:bg-emerald-900/20 text-emerald-600 dark:text-emerald-400 font-medium"
                                        : "text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800/50"), children: [_jsx(item.icon, { size: 20 }), _jsx("span", { children: item.name })] }) }, item.path))) }) })] })] }));
};
export default Sidebar;
