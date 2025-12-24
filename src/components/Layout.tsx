import { Outlet, NavLink, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  LayoutDashboard,
  FileCheck,
  Leaf,
  Bell,
  FileText,
  Search,
  User,
  ChevronDown,
  Activity,
  TrendingUp,
  BarChart3,
} from 'lucide-react';
import { alerts } from '../data/mockData';

const navItems = [
  { path: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { path: '/covenants', label: 'Covenants', icon: FileCheck },
  { path: '/esg', label: 'ESG Monitor', icon: Leaf },
  { path: '/market', label: 'Market Intel', icon: BarChart3 },
  { path: '/alerts', label: 'Alerts', icon: Bell },
  { path: '/documents', label: 'Documents', icon: FileText },
];

export function Layout() {
  const location = useLocation();
  const unreadAlerts = alerts.filter(a => !a.isRead).length;
  const criticalAlerts = alerts.filter(a => a.severity === 'critical' && !a.isRead).length;

  return (
    <div className="min-h-screen bg-navy-950 grid-bg">
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 h-16 glass-strong z-50 border-b border-white/[0.05]">
        <div className="h-full px-6 flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-emerald-500 to-cyan-500 flex items-center justify-center shadow-lg shadow-emerald-500/20">
              <Activity className="w-5 h-5 text-white" />
            </div>
            <div>
              <h1 className="text-lg font-semibold tracking-tight">
                <span className="text-white">Loan</span>
                <span className="gradient-text">Pulse</span>
              </h1>
              <p className="text-[10px] text-white/40 -mt-0.5 tracking-wide">COVENANT & ESG INTELLIGENCE</p>
            </div>
          </div>

          {/* Navigation */}
          <nav className="flex items-center gap-1">
            {navItems.map((item) => {
              const isActive = location.pathname === item.path;
              const Icon = item.icon;
              return (
                <NavLink
                  key={item.path}
                  to={item.path}
                  className="relative"
                >
                  <motion.div
                    className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-colors relative ${
                      isActive
                        ? 'text-white'
                        : 'text-white/50 hover:text-white/80 hover:bg-white/[0.03]'
                    }`}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <Icon className="w-4 h-4" />
                    <span className="text-sm font-medium">{item.label}</span>
                    {item.path === '/alerts' && unreadAlerts > 0 && (
                      <span className={`absolute -top-0.5 -right-0.5 min-w-[18px] h-[18px] rounded-full text-[10px] font-bold flex items-center justify-center ${
                        criticalAlerts > 0 ? 'bg-rose-500' : 'bg-amber-500'
                      }`}>
                        {unreadAlerts}
                      </span>
                    )}
                    {isActive && (
                      <motion.div
                        layoutId="nav-indicator"
                        className="absolute inset-0 bg-white/[0.06] rounded-lg border border-white/[0.08]"
                        style={{ zIndex: -1 }}
                        transition={{ type: 'spring', bounce: 0.2, duration: 0.4 }}
                      />
                    )}
                  </motion.div>
                </NavLink>
              );
            })}
          </nav>

          {/* Right side */}
          <div className="flex items-center gap-4">
            {/* Search */}
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/30" />
              <input
                type="text"
                placeholder="Search loans, borrowers..."
                className="w-64 bg-white/[0.03] border border-white/[0.06] rounded-lg pl-10 pr-4 py-2 text-sm text-white placeholder-white/30 focus:outline-none focus:border-emerald-500/30 focus:bg-white/[0.05] transition-all"
              />
            </div>

            {/* Market indicator */}
            <div className="flex items-center gap-2 px-3 py-1.5 bg-white/[0.03] rounded-lg border border-white/[0.05]">
              <TrendingUp className="w-3.5 h-3.5 text-emerald-400" />
              <span className="text-xs text-white/60">SONIA</span>
              <span className="text-xs font-mono text-emerald-400">4.70%</span>
            </div>

            {/* User */}
            <button className="flex items-center gap-2 px-2 py-1.5 hover:bg-white/[0.03] rounded-lg transition-colors">
              <div className="w-8 h-8 rounded-full bg-gradient-to-br from-emerald-500/20 to-cyan-500/20 flex items-center justify-center border border-white/[0.08]">
                <User className="w-4 h-4 text-white/60" />
              </div>
              <ChevronDown className="w-4 h-4 text-white/40" />
            </button>
          </div>
        </div>
      </header>

      {/* Main content */}
      <main className="pt-16 min-h-screen">
        <motion.div
          key={location.pathname}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.2 }}
          className="p-6"
        >
          <Outlet />
        </motion.div>
      </main>
    </div>
  );
}

