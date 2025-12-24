import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  FileCheck,
  TrendingUp,
  TrendingDown,
  Minus,
  Calendar,
  Filter,
  Download,
  ChevronRight,
  Info,
} from 'lucide-react';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  ReferenceLine,
} from 'recharts';
import { StatusBadge } from '../components/StatusBadge';
import { covenants, loans } from '../data/mockData';
import { Covenant } from '../types';

function formatValue(value: number | string, unit: string): string {
  if (typeof value === 'string') return value;
  if (unit === 'GBP' || unit === 'EUR' || unit === 'USD') {
    return `${unit} ${(value / 1000000).toFixed(0)}M`;
  }
  if (unit === '%') {
    return `${(value * 100).toFixed(0)}%`;
  }
  return `${value.toFixed(2)}${unit}`;
}

function CovenantCard({ covenant }: { covenant: Covenant }) {
  const [expanded, setExpanded] = useState(false);
  const loan = loans.find(l => l.id === covenant.loanId);
  
  const TrendIcon = covenant.trend === 'improving' 
    ? TrendingUp 
    : covenant.trend === 'declining' 
    ? TrendingDown 
    : Minus;
  
  const trendColor = covenant.trend === 'improving' 
    ? 'text-emerald-400' 
    : covenant.trend === 'declining' 
    ? 'text-rose-400' 
    : 'text-white/40';

  const thresholdNum = typeof covenant.threshold === 'number' ? covenant.threshold : parseFloat(covenant.threshold);
  const currentNum = typeof covenant.currentValue === 'number' ? covenant.currentValue : parseFloat(covenant.currentValue);
  
  // Calculate headroom
  const headroom = covenant.type === 'financial' && !isNaN(thresholdNum) && !isNaN(currentNum)
    ? ((thresholdNum - currentNum) / thresholdNum * 100).toFixed(1)
    : null;

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className={`glass rounded-xl overflow-hidden transition-all ${
        covenant.status === 'breach' 
          ? 'border-rose-500/30 glow-rose' 
          : covenant.status === 'at_risk'
          ? 'border-amber-500/30 glow-amber'
          : ''
      }`}
    >
      <div 
        className="p-5 cursor-pointer hover:bg-white/[0.02] transition-colors"
        onClick={() => setExpanded(!expanded)}
      >
        <div className="flex items-start justify-between">
          <div className="flex items-start gap-4">
            <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
              covenant.type === 'financial' 
                ? 'bg-cyan-500/10' 
                : covenant.type === 'esg'
                ? 'bg-emerald-500/10'
                : 'bg-white/5'
            }`}>
              <FileCheck className={`w-5 h-5 ${
                covenant.type === 'financial' 
                  ? 'text-cyan-400' 
                  : covenant.type === 'esg'
                  ? 'text-emerald-400'
                  : 'text-white/40'
              }`} />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-white font-medium">{covenant.name}</h3>
                <span className={`px-2 py-0.5 rounded text-[10px] font-medium uppercase tracking-wider ${
                  covenant.type === 'financial' 
                    ? 'bg-cyan-500/10 text-cyan-400' 
                    : covenant.type === 'esg'
                    ? 'bg-emerald-500/10 text-emerald-400'
                    : 'bg-white/5 text-white/40'
                }`}>
                  {covenant.type}
                </span>
              </div>
              <p className="text-sm text-white/40 mt-0.5">{loan?.borrowerName}</p>
              <p className="text-xs text-white/30 mt-1">{covenant.description}</p>
            </div>
          </div>
          <div className="flex items-center gap-6">
            <div className="text-right">
              <p className="text-xs text-white/40">Current</p>
              <p className="text-lg font-semibold text-white num-display">
                {formatValue(covenant.currentValue, covenant.unit)}
              </p>
            </div>
            <div className="text-right">
              <p className="text-xs text-white/40">Threshold</p>
              <p className="text-lg font-semibold text-white/60 num-display">
                {formatValue(covenant.threshold, covenant.unit)}
              </p>
            </div>
            <div className="flex flex-col items-end gap-1">
              <StatusBadge status={covenant.status} />
              <div className={`flex items-center gap-1 ${trendColor}`}>
                <TrendIcon className="w-3 h-3" />
                <span className="text-xs capitalize">{covenant.trend}</span>
              </div>
            </div>
            <ChevronRight className={`w-5 h-5 text-white/30 transition-transform ${expanded ? 'rotate-90' : ''}`} />
          </div>
        </div>
      </div>

      {/* Expanded Section */}
      {expanded && (
        <motion.div
          initial={{ height: 0, opacity: 0 }}
          animate={{ height: 'auto', opacity: 1 }}
          exit={{ height: 0, opacity: 0 }}
          className="border-t border-white/[0.05]"
        >
          <div className="p-5">
            <div className="grid grid-cols-3 gap-6">
              {/* Chart */}
              <div className="col-span-2">
                <h4 className="text-sm text-white/60 mb-4">Historical Performance</h4>
                <ResponsiveContainer width="100%" height={200}>
                  <LineChart data={covenant.historicalValues} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.03)" />
                    <XAxis 
                      dataKey="date" 
                      axisLine={false} 
                      tickLine={false}
                      tick={{ fill: 'rgba(255,255,255,0.4)', fontSize: 11 }}
                    />
                    <YAxis 
                      axisLine={false} 
                      tickLine={false}
                      tick={{ fill: 'rgba(255,255,255,0.4)', fontSize: 11 }}
                      domain={['auto', 'auto']}
                    />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: 'rgba(13, 19, 33, 0.95)',
                        border: '1px solid rgba(255,255,255,0.1)',
                        borderRadius: '8px',
                      }}
                      labelStyle={{ color: 'white' }}
                    />
                    <ReferenceLine 
                      y={thresholdNum} 
                      stroke="#f59e0b" 
                      strokeDasharray="5 5"
                      label={{ value: 'Threshold', fill: '#f59e0b', fontSize: 10 }}
                    />
                    <Line 
                      type="monotone" 
                      dataKey="value" 
                      stroke={covenant.status === 'breach' ? '#f43f5e' : covenant.status === 'at_risk' ? '#f59e0b' : '#10b981'} 
                      strokeWidth={2}
                      dot={{ fill: '#0d1321', strokeWidth: 2 }}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>

              {/* Details */}
              <div className="space-y-4">
                <div className="p-3 rounded-lg bg-white/[0.02]">
                  <div className="flex items-center gap-2 text-xs text-white/40 mb-1">
                    <Calendar className="w-3.5 h-3.5" />
                    Next Test Date
                  </div>
                  <p className="text-white font-medium">
                    {new Date(covenant.nextTestDate).toLocaleDateString('en-GB', {
                      day: '2-digit',
                      month: 'short',
                      year: 'numeric'
                    })}
                  </p>
                </div>
                <div className="p-3 rounded-lg bg-white/[0.02]">
                  <div className="flex items-center gap-2 text-xs text-white/40 mb-1">
                    <Info className="w-3.5 h-3.5" />
                    Test Frequency
                  </div>
                  <p className="text-white font-medium capitalize">{covenant.frequency}</p>
                </div>
                {headroom && (
                  <div className={`p-3 rounded-lg ${
                    parseFloat(headroom) < 10 
                      ? 'bg-rose-500/10 border border-rose-500/20' 
                      : parseFloat(headroom) < 20
                      ? 'bg-amber-500/10 border border-amber-500/20'
                      : 'bg-emerald-500/10 border border-emerald-500/20'
                  }`}>
                    <div className="text-xs text-white/40 mb-1">Headroom</div>
                    <p className={`text-lg font-semibold num-display ${
                      parseFloat(headroom) < 10 
                        ? 'text-rose-400' 
                        : parseFloat(headroom) < 20
                        ? 'text-amber-400'
                        : 'text-emerald-400'
                    }`}>
                      {parseFloat(headroom) > 0 ? '+' : ''}{headroom}%
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </motion.div>
  );
}

export function Covenants() {
  const [filter, setFilter] = useState<'all' | 'financial' | 'esg' | 'reporting'>('all');
  const [statusFilter, setStatusFilter] = useState<'all' | 'compliant' | 'at_risk' | 'breach'>('all');

  const filteredCovenants = covenants.filter(c => {
    if (filter !== 'all' && c.type !== filter) return false;
    if (statusFilter !== 'all' && c.status !== statusFilter) return false;
    return true;
  });

  const stats = {
    total: covenants.length,
    compliant: covenants.filter(c => c.status === 'compliant').length,
    atRisk: covenants.filter(c => c.status === 'at_risk').length,
    breach: covenants.filter(c => c.status === 'breach').length,
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-white">Covenant Monitoring</h1>
          <p className="text-white/50 text-sm mt-1">
            Track and manage covenant compliance across your portfolio
          </p>
        </div>
        <button className="btn-primary">
          <Download className="w-4 h-4" />
          Export Report
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-4 gap-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass rounded-xl p-4"
        >
          <p className="text-white/50 text-sm">Total Covenants</p>
          <p className="text-2xl font-semibold text-white mt-1">{stats.total}</p>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.05 }}
          className="glass rounded-xl p-4 border-emerald-500/20"
        >
          <p className="text-emerald-400/70 text-sm">Compliant</p>
          <p className="text-2xl font-semibold text-emerald-400 mt-1">{stats.compliant}</p>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="glass rounded-xl p-4 border-amber-500/20"
        >
          <p className="text-amber-400/70 text-sm">At Risk</p>
          <p className="text-2xl font-semibold text-amber-400 mt-1">{stats.atRisk}</p>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15 }}
          className="glass rounded-xl p-4 border-rose-500/20"
        >
          <p className="text-rose-400/70 text-sm">In Breach</p>
          <p className="text-2xl font-semibold text-rose-400 mt-1">{stats.breach}</p>
        </motion.div>
      </div>

      {/* Filters */}
      <div className="flex items-center gap-4">
        <div className="flex items-center gap-2">
          <Filter className="w-4 h-4 text-white/40" />
          <span className="text-sm text-white/40">Type:</span>
          <div className="flex items-center gap-1">
            {(['all', 'financial', 'esg', 'reporting'] as const).map((f) => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${
                  filter === f
                    ? 'bg-white/[0.08] text-white'
                    : 'text-white/50 hover:text-white hover:bg-white/[0.03]'
                }`}
              >
                {f.charAt(0).toUpperCase() + f.slice(1)}
              </button>
            ))}
          </div>
        </div>
        <div className="w-px h-6 bg-white/10" />
        <div className="flex items-center gap-2">
          <span className="text-sm text-white/40">Status:</span>
          <div className="flex items-center gap-1">
            {(['all', 'compliant', 'at_risk', 'breach'] as const).map((s) => (
              <button
                key={s}
                onClick={() => setStatusFilter(s)}
                className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${
                  statusFilter === s
                    ? 'bg-white/[0.08] text-white'
                    : 'text-white/50 hover:text-white hover:bg-white/[0.03]'
                }`}
              >
                {s === 'at_risk' ? 'At Risk' : s.charAt(0).toUpperCase() + s.slice(1)}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Covenant List */}
      <div className="space-y-3">
        {filteredCovenants.map((covenant, index) => (
          <motion.div
            key={covenant.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.05 }}
          >
            <CovenantCard covenant={covenant} />
          </motion.div>
        ))}
      </div>

      {filteredCovenants.length === 0 && (
        <div className="glass rounded-xl p-12 text-center">
          <FileCheck className="w-12 h-12 text-white/20 mx-auto mb-4" />
          <p className="text-white/40">No covenants match your filters</p>
        </div>
      )}
    </div>
  );
}

