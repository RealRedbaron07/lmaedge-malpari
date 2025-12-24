import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { format, formatDistanceToNow } from 'date-fns';
import {
  Bell,
  AlertTriangle,
  FileCheck,
  Calendar,
  Leaf,
  FileText,
  TrendingUp,
  Filter,
  CheckCircle2,
  Circle,
  ArrowRight,
  Clock,
} from 'lucide-react';
import { AlertSeverityBadge } from '../components/StatusBadge';
import { alerts } from '../data/mockData';
import { Alert, AlertSeverity } from '../types';

const typeConfig = {
  covenant_breach: {
    label: 'Covenant Breach',
    icon: AlertTriangle,
    color: 'text-rose-400',
    bgColor: 'bg-rose-500/10',
  },
  covenant_warning: {
    label: 'Covenant Warning',
    icon: AlertTriangle,
    color: 'text-amber-400',
    bgColor: 'bg-amber-500/10',
  },
  reporting_due: {
    label: 'Reporting Due',
    icon: Calendar,
    color: 'text-cyan-400',
    bgColor: 'bg-cyan-500/10',
  },
  esg_milestone: {
    label: 'ESG Milestone',
    icon: Leaf,
    color: 'text-emerald-400',
    bgColor: 'bg-emerald-500/10',
  },
  document_required: {
    label: 'Document Required',
    icon: FileText,
    color: 'text-purple-400',
    bgColor: 'bg-purple-500/10',
  },
  rate_reset: {
    label: 'Rate Reset',
    icon: TrendingUp,
    color: 'text-blue-400',
    bgColor: 'bg-blue-500/10',
  },
};

function AlertCard({ alert, onToggleRead }: { alert: Alert; onToggleRead: (id: string) => void }) {
  const config = typeConfig[alert.type];
  const Icon = config.icon;

  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      className={`glass rounded-xl overflow-hidden transition-all ${
        !alert.isRead ? 'border-l-2' : ''
      } ${
        alert.severity === 'critical'
          ? 'border-l-rose-500'
          : alert.severity === 'warning'
          ? 'border-l-amber-500'
          : 'border-l-cyan-500'
      }`}
    >
      <div className="p-5">
        <div className="flex items-start gap-4">
          {/* Icon */}
          <div className={`w-10 h-10 rounded-lg ${config.bgColor} flex items-center justify-center flex-shrink-0`}>
            <Icon className={`w-5 h-5 ${config.color}`} />
          </div>

          {/* Content */}
          <div className="flex-1 min-w-0">
            <div className="flex items-start justify-between gap-4">
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <h3 className={`font-medium ${!alert.isRead ? 'text-white' : 'text-white/70'}`}>
                    {alert.title}
                  </h3>
                  <AlertSeverityBadge severity={alert.severity} />
                  {!alert.isRead && (
                    <span className="w-2 h-2 rounded-full bg-emerald-400 status-pulse" />
                  )}
                </div>
                <p className="text-sm text-white/50 mb-2">
                  {alert.borrowerName}
                </p>
                <p className="text-sm text-white/60">
                  {alert.description}
                </p>
              </div>
              <button
                onClick={() => onToggleRead(alert.id)}
                className="text-white/30 hover:text-white/60 transition-colors"
                title={alert.isRead ? 'Mark as unread' : 'Mark as read'}
              >
                {alert.isRead ? (
                  <Circle className="w-5 h-5" />
                ) : (
                  <CheckCircle2 className="w-5 h-5" />
                )}
              </button>
            </div>

            {/* Footer */}
            <div className="flex items-center justify-between mt-4 pt-4 border-t border-white/[0.05]">
              <div className="flex items-center gap-4 text-xs text-white/40">
                <span className="flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5" />
                  {formatDistanceToNow(new Date(alert.createdAt), { addSuffix: true })}
                </span>
                {alert.dueDate && (
                  <span className="flex items-center gap-1">
                    <Calendar className="w-3.5 h-3.5" />
                    Due: {format(new Date(alert.dueDate), 'MMM d, yyyy')}
                  </span>
                )}
                <span className={`px-2 py-0.5 rounded text-[10px] ${config.bgColor} ${config.color}`}>
                  {config.label}
                </span>
              </div>
              <div className="flex items-center gap-3">
                {alert.actionRequired && (
                  <span className="text-xs text-amber-400 font-medium">Action Required</span>
                )}
                <Link
                  to={`/loan/${alert.loanId}`}
                  className="text-emerald-400 hover:text-emerald-300 text-sm font-medium flex items-center gap-1"
                >
                  View Loan
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export function Alerts() {
  const [alertsList, setAlertsList] = useState(alerts);
  const [severityFilter, setSeverityFilter] = useState<'all' | AlertSeverity>('all');
  const [readFilter, setReadFilter] = useState<'all' | 'unread' | 'read'>('all');

  const toggleRead = (id: string) => {
    setAlertsList(prev =>
      prev.map(a =>
        a.id === id ? { ...a, isRead: !a.isRead } : a
      )
    );
  };

  const markAllRead = () => {
    setAlertsList(prev => prev.map(a => ({ ...a, isRead: true })));
  };

  const filteredAlerts = alertsList.filter(a => {
    if (severityFilter !== 'all' && a.severity !== severityFilter) return false;
    if (readFilter === 'unread' && a.isRead) return false;
    if (readFilter === 'read' && !a.isRead) return false;
    return true;
  });

  const stats = {
    total: alertsList.length,
    unread: alertsList.filter(a => !a.isRead).length,
    critical: alertsList.filter(a => a.severity === 'critical').length,
    actionRequired: alertsList.filter(a => a.actionRequired && !a.isRead).length,
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-white">Alert Center</h1>
          <p className="text-white/50 text-sm mt-1">
            Monitor and manage portfolio alerts and notifications
          </p>
        </div>
        <button
          onClick={markAllRead}
          className="btn-secondary"
          disabled={stats.unread === 0}
        >
          <CheckCircle2 className="w-4 h-4" />
          Mark All Read
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-4 gap-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass rounded-xl p-4"
        >
          <div className="flex items-center gap-2 text-white/50 mb-2">
            <Bell className="w-4 h-4" />
            <span className="text-sm">Total Alerts</span>
          </div>
          <p className="text-2xl font-semibold text-white">{stats.total}</p>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.05 }}
          className="glass rounded-xl p-4"
        >
          <div className="flex items-center gap-2 text-white/50 mb-2">
            <Circle className="w-4 h-4" />
            <span className="text-sm">Unread</span>
          </div>
          <p className="text-2xl font-semibold text-emerald-400">{stats.unread}</p>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="glass rounded-xl p-4 border-rose-500/20"
        >
          <div className="flex items-center gap-2 text-rose-400/70 mb-2">
            <AlertTriangle className="w-4 h-4" />
            <span className="text-sm">Critical</span>
          </div>
          <p className="text-2xl font-semibold text-rose-400">{stats.critical}</p>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15 }}
          className="glass rounded-xl p-4 border-amber-500/20"
        >
          <div className="flex items-center gap-2 text-amber-400/70 mb-2">
            <FileCheck className="w-4 h-4" />
            <span className="text-sm">Action Required</span>
          </div>
          <p className="text-2xl font-semibold text-amber-400">{stats.actionRequired}</p>
        </motion.div>
      </div>

      {/* Filters */}
      <div className="flex items-center gap-4">
        <div className="flex items-center gap-2">
          <Filter className="w-4 h-4 text-white/40" />
          <span className="text-sm text-white/40">Severity:</span>
          <div className="flex items-center gap-1">
            {(['all', 'critical', 'warning', 'info'] as const).map((s) => (
              <button
                key={s}
                onClick={() => setSeverityFilter(s)}
                className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${
                  severityFilter === s
                    ? 'bg-white/[0.08] text-white'
                    : 'text-white/50 hover:text-white hover:bg-white/[0.03]'
                }`}
              >
                {s.charAt(0).toUpperCase() + s.slice(1)}
              </button>
            ))}
          </div>
        </div>
        <div className="w-px h-6 bg-white/10" />
        <div className="flex items-center gap-2">
          <span className="text-sm text-white/40">Status:</span>
          <div className="flex items-center gap-1">
            {(['all', 'unread', 'read'] as const).map((r) => (
              <button
                key={r}
                onClick={() => setReadFilter(r)}
                className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${
                  readFilter === r
                    ? 'bg-white/[0.08] text-white'
                    : 'text-white/50 hover:text-white hover:bg-white/[0.03]'
                }`}
              >
                {r.charAt(0).toUpperCase() + r.slice(1)}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Alert List */}
      <div className="space-y-3">
        {filteredAlerts.map((alert, index) => (
          <motion.div
            key={alert.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.05 }}
          >
            <AlertCard alert={alert} onToggleRead={toggleRead} />
          </motion.div>
        ))}
      </div>

      {filteredAlerts.length === 0 && (
        <div className="glass rounded-xl p-12 text-center">
          <Bell className="w-12 h-12 text-white/20 mx-auto mb-4" />
          <p className="text-white/40">No alerts match your filters</p>
        </div>
      )}
    </div>
  );
}

