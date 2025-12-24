import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Leaf,
  Users,
  Building,
  Award,
  TrendingUp,
  CheckCircle2,
  Clock,
  ExternalLink,
  Filter,
  Download,
  Target,
  Zap,
} from 'lucide-react';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  RadarChart,
  Radar,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
} from 'recharts';
import { ESGRatingBadge } from '../components/StatusBadge';
import { esgMetrics, loans, dashboardMetrics } from '../data/mockData';
import { ESGMetric } from '../types';

const categoryConfig = {
  environmental: {
    label: 'Environmental',
    icon: Leaf,
    color: 'emerald',
    bgColor: 'bg-emerald-500/10',
    textColor: 'text-emerald-400',
  },
  social: {
    label: 'Social',
    icon: Users,
    color: 'cyan',
    bgColor: 'bg-cyan-500/10',
    textColor: 'text-cyan-400',
  },
  governance: {
    label: 'Governance',
    icon: Building,
    color: 'purple',
    bgColor: 'bg-purple-500/10',
    textColor: 'text-purple-400',
  },
};

function ESGMetricCard({ metric }: { metric: ESGMetric }) {
  const loan = loans.find(l => l.id === metric.loanId);
  const config = categoryConfig[metric.category];
  const Icon = config.icon;

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="glass rounded-xl p-5 card-hover"
    >
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className={`w-10 h-10 rounded-lg ${config.bgColor} flex items-center justify-center`}>
            <Icon className={`w-5 h-5 ${config.textColor}`} />
          </div>
          <div>
            <h3 className="text-white font-medium">{metric.name}</h3>
            <p className="text-xs text-white/40">{loan?.borrowerName}</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          {metric.verified ? (
            <span className="badge bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
              <CheckCircle2 className="w-3 h-3" />
              Verified
            </span>
          ) : (
            <span className="badge bg-white/5 text-white/40 border border-white/10">
              <Clock className="w-3 h-3" />
              Pending
            </span>
          )}
        </div>
      </div>

      {/* Progress */}
      <div className="mb-4">
        <div className="flex items-end justify-between mb-2">
          <div>
            <p className="text-xs text-white/40">Current</p>
            <p className="text-xl font-semibold text-white num-display">
              {metric.current.toLocaleString()} {metric.unit}
            </p>
          </div>
          <div className="text-right">
            <p className="text-xs text-white/40">Target ({metric.targetYear})</p>
            <p className="text-lg text-white/60 num-display">
              {metric.target.toLocaleString()} {metric.unit}
            </p>
          </div>
        </div>
        <div className="progress-bar h-2">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${metric.progress}%` }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            className={`progress-fill bg-gradient-to-r ${
              metric.category === 'environmental'
                ? 'from-emerald-500 to-emerald-400'
                : metric.category === 'social'
                ? 'from-cyan-500 to-cyan-400'
                : 'from-purple-500 to-purple-400'
            }`}
          />
        </div>
        <p className="text-right text-xs text-white/40 mt-1">{metric.progress}% complete</p>
      </div>

      {/* Historical Mini Chart */}
      {metric.historicalData.length > 1 && (
        <div className="h-16">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={metric.historicalData} margin={{ top: 0, right: 0, left: 0, bottom: 0 }}>
              <defs>
                <linearGradient id={`gradient-${metric.id}`} x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor={config.color === 'emerald' ? '#10b981' : config.color === 'cyan' ? '#06b6d4' : '#a855f7'} stopOpacity={0.3} />
                  <stop offset="95%" stopColor={config.color === 'emerald' ? '#10b981' : config.color === 'cyan' ? '#06b6d4' : '#a855f7'} stopOpacity={0} />
                </linearGradient>
              </defs>
              <Area
                type="monotone"
                dataKey="value"
                stroke={config.color === 'emerald' ? '#10b981' : config.color === 'cyan' ? '#06b6d4' : '#a855f7'}
                fill={`url(#gradient-${metric.id})`}
                strokeWidth={1.5}
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      )}

      {/* Verification Info */}
      {metric.verified && metric.verifier && (
        <div className="mt-4 pt-4 border-t border-white/[0.05]">
          <div className="flex items-center justify-between text-xs">
            <span className="text-white/40">Verified by {metric.verifier}</span>
            <span className="text-white/40">
              {new Date(metric.verificationDate!).toLocaleDateString('en-GB', {
                day: '2-digit',
                month: 'short',
                year: 'numeric',
              })}
            </span>
          </div>
        </div>
      )}
    </motion.div>
  );
}

export function ESGMonitor() {
  const [category, setCategory] = useState<'all' | 'environmental' | 'social' | 'governance'>('all');

  const filteredMetrics = esgMetrics.filter(m => 
    category === 'all' || m.category === category
  );

  const sustainabilityLinkedLoans = loans.filter(l => l.sustainabilityLinked);
  
  // Calculate aggregate ESG scores
  const latestScores = dashboardMetrics.esgScoreTrend[dashboardMetrics.esgScoreTrend.length - 1];
  const radarData = [
    { category: 'Environmental', score: latestScores.environmental, fullMark: 100 },
    { category: 'Social', score: latestScores.social, fullMark: 100 },
    { category: 'Governance', score: latestScores.governance, fullMark: 100 },
  ];

  const stats = {
    totalSLLs: sustainabilityLinkedLoans.length,
    averageRating: 'A',
    verifiedMetrics: esgMetrics.filter(m => m.verified).length,
    totalMetrics: esgMetrics.length,
    onTrack: esgMetrics.filter(m => m.progress >= 70).length,
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-white">ESG Monitor</h1>
          <p className="text-white/50 text-sm mt-1">
            Track sustainability performance and ESG-linked covenant progress
          </p>
        </div>
        <div className="flex items-center gap-3">
          <button className="btn-secondary">
            <ExternalLink className="w-4 h-4" />
            Verification Portal
          </button>
          <button className="btn-primary">
            <Download className="w-4 h-4" />
            ESG Report
          </button>
        </div>
      </div>

      {/* Stats Row */}
      <div className="grid grid-cols-5 gap-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass rounded-xl p-4"
        >
          <div className="flex items-center gap-2 text-white/50 mb-2">
            <Leaf className="w-4 h-4" />
            <span className="text-sm">SLL Facilities</span>
          </div>
          <p className="text-2xl font-semibold text-white">{stats.totalSLLs}</p>
          <p className="text-xs text-white/40 mt-1">
            {((stats.totalSLLs / loans.length) * 100).toFixed(0)}% of portfolio
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.05 }}
          className="glass rounded-xl p-4"
        >
          <div className="flex items-center gap-2 text-white/50 mb-2">
            <Award className="w-4 h-4" />
            <span className="text-sm">Avg. ESG Rating</span>
          </div>
          <div className="flex items-center gap-2">
            <ESGRatingBadge rating={stats.averageRating as 'A'} size="md" />
            <TrendingUp className="w-4 h-4 text-emerald-400" />
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="glass rounded-xl p-4"
        >
          <div className="flex items-center gap-2 text-white/50 mb-2">
            <CheckCircle2 className="w-4 h-4" />
            <span className="text-sm">Verified Metrics</span>
          </div>
          <p className="text-2xl font-semibold text-white">{stats.verifiedMetrics}/{stats.totalMetrics}</p>
          <p className="text-xs text-emerald-400 mt-1">
            {((stats.verifiedMetrics / stats.totalMetrics) * 100).toFixed(0)}% verified
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15 }}
          className="glass rounded-xl p-4"
        >
          <div className="flex items-center gap-2 text-white/50 mb-2">
            <Target className="w-4 h-4" />
            <span className="text-sm">On Track</span>
          </div>
          <p className="text-2xl font-semibold text-emerald-400">{stats.onTrack}/{stats.totalMetrics}</p>
          <p className="text-xs text-white/40 mt-1">
            KPIs meeting targets
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="glass rounded-xl p-4"
        >
          <div className="flex items-center gap-2 text-white/50 mb-2">
            <Zap className="w-4 h-4" />
            <span className="text-sm">Margin Impact</span>
          </div>
          <p className="text-2xl font-semibold text-emerald-400">-12.5 bps</p>
          <p className="text-xs text-white/40 mt-1">
            Achieved step-down
          </p>
        </motion.div>
      </div>

      {/* ESG Radar + Trend Chart */}
      <div className="grid grid-cols-3 gap-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.25 }}
          className="glass rounded-xl p-5"
        >
          <h3 className="text-white font-medium mb-4">ESG Score Breakdown</h3>
          <ResponsiveContainer width="100%" height={220}>
            <RadarChart data={radarData}>
              <PolarGrid stroke="rgba(255,255,255,0.1)" />
              <PolarAngleAxis 
                dataKey="category" 
                tick={{ fill: 'rgba(255,255,255,0.6)', fontSize: 11 }}
              />
              <PolarRadiusAxis 
                angle={90} 
                domain={[0, 100]}
                tick={{ fill: 'rgba(255,255,255,0.4)', fontSize: 10 }}
              />
              <Radar
                name="Score"
                dataKey="score"
                stroke="#10b981"
                fill="#10b981"
                fillOpacity={0.2}
                strokeWidth={2}
              />
            </RadarChart>
          </ResponsiveContainer>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="col-span-2 glass rounded-xl p-5"
        >
          <h3 className="text-white font-medium mb-1">ESG Score Trend</h3>
          <p className="text-xs text-white/40 mb-4">Portfolio weighted average over time</p>
          <ResponsiveContainer width="100%" height={200}>
            <AreaChart data={dashboardMetrics.esgScoreTrend} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
              <defs>
                <linearGradient id="envGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#10b981" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="socGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#06b6d4" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#06b6d4" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="govGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#a855f7" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#a855f7" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.03)" />
              <XAxis 
                dataKey="month" 
                axisLine={false} 
                tickLine={false}
                tick={{ fill: 'rgba(255,255,255,0.4)', fontSize: 11 }}
              />
              <YAxis 
                domain={[60, 100]}
                axisLine={false} 
                tickLine={false}
                tick={{ fill: 'rgba(255,255,255,0.4)', fontSize: 11 }}
              />
              <Tooltip
                contentStyle={{
                  backgroundColor: 'rgba(13, 19, 33, 0.95)',
                  border: '1px solid rgba(255,255,255,0.1)',
                  borderRadius: '8px',
                }}
                labelStyle={{ color: 'white' }}
              />
              <Area type="monotone" dataKey="environmental" stroke="#10b981" fill="url(#envGrad)" strokeWidth={2} name="Environmental" />
              <Area type="monotone" dataKey="social" stroke="#06b6d4" fill="url(#socGrad)" strokeWidth={2} name="Social" />
              <Area type="monotone" dataKey="governance" stroke="#a855f7" fill="url(#govGrad)" strokeWidth={2} name="Governance" />
            </AreaChart>
          </ResponsiveContainer>
          <div className="flex items-center justify-center gap-6 mt-4">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-emerald-500" />
              <span className="text-xs text-white/60">Environmental</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-cyan-500" />
              <span className="text-xs text-white/60">Social</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-purple-500" />
              <span className="text-xs text-white/60">Governance</span>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Filters */}
      <div className="flex items-center gap-4">
        <div className="flex items-center gap-2">
          <Filter className="w-4 h-4 text-white/40" />
          <span className="text-sm text-white/40">Category:</span>
          <div className="flex items-center gap-1">
            {(['all', 'environmental', 'social', 'governance'] as const).map((c) => (
              <button
                key={c}
                onClick={() => setCategory(c)}
                className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors flex items-center gap-1.5 ${
                  category === c
                    ? 'bg-white/[0.08] text-white'
                    : 'text-white/50 hover:text-white hover:bg-white/[0.03]'
                }`}
              >
                {c !== 'all' && (() => {
                  const Icon = categoryConfig[c as keyof typeof categoryConfig].icon;
                  return <Icon className="w-3.5 h-3.5" />;
                })()}
                {c.charAt(0).toUpperCase() + c.slice(1)}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Metrics Grid */}
      <div className="grid grid-cols-3 gap-4">
        {filteredMetrics.map((metric, index) => (
          <motion.div
            key={metric.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.05 }}
          >
            <ESGMetricCard metric={metric} />
          </motion.div>
        ))}
      </div>

      {filteredMetrics.length === 0 && (
        <div className="glass rounded-xl p-12 text-center">
          <Leaf className="w-12 h-12 text-white/20 mx-auto mb-4" />
          <p className="text-white/40">No ESG metrics match your filters</p>
        </div>
      )}
    </div>
  );
}

