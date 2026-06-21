import React from 'react';
import { NavLink } from 'react-router-dom';
import { 
  Home, LayoutDashboard, Calculator, Activity, 
  BrainCircuit, Trophy, BarChart3, BookOpen, 
  Medal, UserCircle, X 
} from 'lucide-react';
import clsx from 'clsx';

interface SidebarProps {
  isOpen: boolean;
  setIsOpen: (isOpen: boolean) => void;
}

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

const Sidebar: React.FC<SidebarProps> = ({ isOpen, setIsOpen }) => {
  return (
    <>
      {/* Mobile overlay */}
      {isOpen && (
        <div 
          className="fixed inset-0 z-40 bg-black/50 lg:hidden"
          onClick={() => setIsOpen(false)}
        />
      )}
      
      {/* Sidebar */}
      <aside className={clsx(
        "fixed inset-y-0 left-0 z-50 w-64 glass-card transform transition-transform duration-300 ease-in-out lg:static lg:translate-x-0 flex flex-col",
        isOpen ? "translate-x-0" : "-translate-x-full"
      )}>
        <div className="flex items-center justify-between p-4 border-b dark:border-slate-700/50">
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 rounded-full eco-gradient flex items-center justify-center">
              <span className="text-white font-bold text-xl">E</span>
            </div>
            <span className="text-xl font-bold text-gradient">EcoTrack AI</span>
          </div>
          <button 
            onClick={() => setIsOpen(false)}
            className="lg:hidden p-2 text-slate-500 hover:text-slate-700 dark:hover:text-slate-300"
          >
            <X size={20} />
          </button>
        </div>

        <nav className="flex-1 overflow-y-auto py-4">
          <ul className="space-y-1 px-3">
            {navItems.map((item) => (
              <li key={item.path}>
                <NavLink
                  to={item.path}
                  onClick={() => setIsOpen(false)}
                  className={({ isActive }) => clsx(
                    "flex items-center space-x-3 px-3 py-2 rounded-lg transition-colors",
                    isActive 
                      ? "bg-emerald-50 dark:bg-emerald-900/20 text-emerald-600 dark:text-emerald-400 font-medium" 
                      : "text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800/50"
                  )}
                >
                  <item.icon size={20} />
                  <span>{item.name}</span>
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
      </aside>
    </>
  );
};

export default Sidebar;
