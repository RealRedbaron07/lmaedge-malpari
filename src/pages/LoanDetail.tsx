import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowLeft,
  Calendar,
  Percent,
  Wallet,
  FileCheck,
  Leaf,
  TrendingUp,
  TrendingDown,
  Minus,
  AlertTriangle,
  Download,
  Edit,
  ExternalLink,
} from 'lucide-react';
import {
  LineChart,
  Line,
  ResponsiveContainer,
  ReferenceLine,
} from 'recharts';
import { StatusBadge, ESGRatingBadge, SustainabilityBadge } from '../components/StatusBadge';
import { loans, covenants, esgMetrics, alerts, documents } from '../data/mockData';

function formatCurrency(value: number, currency: string = 'EUR'): string {
  const symbol = currency === 'EUR' ? '€' : currency === 'GBP' ? '£' : '$';
  if (value >= 1000000000) {
    return `${symbol}${(value / 1000000000).toFixed(2)}B`;
  }
  return `${symbol}${(value / 1000000).toFixed(0)}M`;
}

export function LoanDetail() {
  const { id } = useParams<{ id: string }>();
  const loan = loans.find(l => l.id === id);

  if (!loan) {
    return (
      <div className="flex flex-col items-center justify-center h-96">
        <p className="text-white/40 mb-4">Loan not found</p>
        <Link to="/dashboard" className="btn-primary">
          Return to Dashboard
        </Link>
      </div>
    );
  }

  const loanCovenants = covenants.filter(c => c.loanId === loan.id);
  const loanESGMetrics = esgMetrics.filter(m => m.loanId === loan.id);
  const loanAlerts = alerts.filter(a => a.loanId === loan.id);
  const loanDocs = documents.filter(d => d.loanId === loan.id);

  const utilizationRate = (loan.outstandingAmount / loan.principalAmount) * 100;

  return (
    <div className="space-y-6">
      {/* Back Button & Header */}
      <div className="flex items-center gap-4">
        <Link
          to="/dashboard"
          className="w-10 h-10 rounded-lg bg-white/[0.03] hover:bg-white/[0.06] border border-white/[0.06] flex items-center justify-center transition-colors"
        >
          <ArrowLeft className="w-5 h-5 text-white/60" />
        </Link>
        <div className="flex-1">
          <div className="flex items-center gap-3">
            <h1 className="text-2xl font-semibold text-white">{loan.borrowerName}</h1>
            <SustainabilityBadge isLinked={loan.sustainabilityLinked} />
          </div>
          <p className="text-white/50 text-sm mt-0.5">{loan.facilityName}</p>
        </div>
        <div className="flex items-center gap-3">
          <button className="btn-secondary">
            <Edit className="w-4 h-4" />
            Edit
          </button>
          <button className="btn-primary">
            <Download className="w-4 h-4" />
            Export
          </button>
        </div>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-6 gap-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass rounded-xl p-4"
        >
          <div className="flex items-center gap-2 text-white/50 mb-2">
            <Wallet className="w-4 h-4" />
            <span className="text-xs">Outstanding</span>
          </div>
          <p className="text-xl font-semibold text-white num-display">
            {formatCurrency(loan.outstandingAmount, loan.currency)}
          </p>
          <p className="text-xs text-white/40 mt-1">
            of {formatCurrency(loan.principalAmount, loan.currency)}
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.05 }}
          className="glass rounded-xl p-4"
        >
          <div className="flex items-center gap-2 text-white/50 mb-2">
            <Percent className="w-4 h-4" />
            <span className="text-xs">Interest Rate</span>
          </div>
          <p className="text-xl font-semibold text-white num-display">
            {loan.interestRate.toFixed(2)}%
          </p>
          <p className="text-xs text-white/40 mt-1">+ margin</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="glass rounded-xl p-4"
        >
          <div className="flex items-center gap-2 text-white/50 mb-2">
            <Calendar className="w-4 h-4" />
            <span className="text-xs">Maturity</span>
          </div>
          <p className="text-xl font-semibold text-white">
            {new Date(loan.maturityDate).toLocaleDateString('en-GB', {
              day: '2-digit',
              month: 'short',
              year: 'numeric'
            })}
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15 }}
          className="glass rounded-xl p-4"
        >
          <div className="flex items-center gap-2 text-white/50 mb-2">
            <FileCheck className="w-4 h-4" />
            <span className="text-xs">Covenant Status</span>
          </div>
          <StatusBadge status={loan.covenantStatus} />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="glass rounded-xl p-4"
        >
          <div className="flex items-center gap-2 text-white/50 mb-2">
            <Leaf className="w-4 h-4" />
            <span className="text-xs">ESG Rating</span>
          </div>
          <ESGRatingBadge rating={loan.esgRating} size="md" />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.25 }}
          className="glass rounded-xl p-4"
        >
          <div className="flex items-center gap-2 text-white/50 mb-2">
            <TrendingUp className="w-4 h-4" />
            <span className="text-xs">Utilization</span>
          </div>
          <p className="text-xl font-semibold text-white num-display">
            {utilizationRate.toFixed(0)}%
          </p>
          <div className="progress-bar h-1.5 mt-2">
            <div
              className="progress-fill bg-gradient-to-r from-emerald-500 to-cyan-500"
              style={{ width: `${utilizationRate}%` }}
            />
          </div>
        </motion.div>
      </div>

      {/* Loan Info + Alerts */}
      <div className="grid grid-cols-3 gap-4">
        {/* Loan Details */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="glass rounded-xl p-5"
        >
          <h3 className="text-white font-medium mb-4">Loan Details</h3>
          <div className="space-y-3">
            <div className="flex items-center justify-between py-2 border-b border-white/[0.05]">
              <span className="text-sm text-white/50">Facility Type</span>
              <span className="text-sm text-white capitalize">{loan.loanType}</span>
            </div>
            <div className="flex items-center justify-between py-2 border-b border-white/[0.05]">
              <span className="text-sm text-white/50">Currency</span>
              <span className="text-sm text-white">{loan.currency}</span>
            </div>
            <div className="flex items-center justify-between py-2 border-b border-white/[0.05]">
              <span className="text-sm text-white/50">Sector</span>
              <span className="text-sm text-white">{loan.sector}</span>
            </div>
            <div className="flex items-center justify-between py-2 border-b border-white/[0.05]">
              <span className="text-sm text-white/50">Region</span>
              <span className="text-sm text-white">{loan.region}</span>
            </div>
            <div className="flex items-center justify-between py-2 border-b border-white/[0.05]">
              <span className="text-sm text-white/50">Agent Bank</span>
              <span className="text-sm text-white">{loan.agentBank}</span>
            </div>
            <div className="flex items-center justify-between py-2">
              <span className="text-sm text-white/50">Origination Date</span>
              <span className="text-sm text-white">
                {new Date(loan.originationDate).toLocaleDateString('en-GB', {
                  day: '2-digit',
                  month: 'short',
                  year: 'numeric'
                })}
              </span>
            </div>
          </div>
        </motion.div>

        {/* Recent Alerts */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35 }}
          className="glass rounded-xl p-5"
        >
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-white font-medium">Recent Alerts</h3>
            <span className="text-xs text-white/40">{loanAlerts.length} total</span>
          </div>
          <div className="space-y-3">
            {loanAlerts.length > 0 ? (
              loanAlerts.slice(0, 4).map((alert) => (
                <div
                  key={alert.id}
                  className={`p-3 rounded-lg border ${
                    alert.severity === 'critical'
                      ? 'bg-rose-500/5 border-rose-500/20'
                      : alert.severity === 'warning'
                      ? 'bg-amber-500/5 border-amber-500/20'
                      : 'bg-cyan-500/5 border-cyan-500/20'
                  }`}
                >
                  <div className="flex items-start gap-2">
                    <AlertTriangle className={`w-4 h-4 mt-0.5 ${
                      alert.severity === 'critical'
                        ? 'text-rose-400'
                        : alert.severity === 'warning'
                        ? 'text-amber-400'
                        : 'text-cyan-400'
                    }`} />
                    <div className="flex-1 min-w-0">
                      <p className="text-sm text-white">{alert.title}</p>
                      <p className="text-xs text-white/40 mt-0.5 truncate">{alert.description}</p>
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <div className="text-center py-8">
                <FileCheck className="w-8 h-8 text-emerald-400/50 mx-auto mb-2" />
                <p className="text-sm text-white/40">No active alerts</p>
              </div>
            )}
          </div>
        </motion.div>

        {/* Documents */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="glass rounded-xl p-5"
        >
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-white font-medium">Documents</h3>
            <Link to="/documents" className="text-emerald-400 hover:text-emerald-300 text-xs font-medium">
              View All
            </Link>
          </div>
          <div className="space-y-2">
            {loanDocs.map((doc) => (
              <div
                key={doc.id}
                className="flex items-center justify-between p-3 rounded-lg bg-white/[0.02] hover:bg-white/[0.04] transition-colors cursor-pointer"
              >
                <div className="flex items-center gap-3">
                  <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${
                    doc.status === 'received' ? 'bg-emerald-500/10' : 'bg-amber-500/10'
                  }`}>
                    <FileCheck className={`w-4 h-4 ${
                      doc.status === 'received' ? 'text-emerald-400' : 'text-amber-400'
                    }`} />
                  </div>
                  <div>
                    <p className="text-sm text-white">{doc.name}</p>
                    <p className="text-xs text-white/40 capitalize">{doc.type.replace('_', ' ')}</p>
                  </div>
                </div>
                <ExternalLink className="w-4 h-4 text-white/30" />
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Covenants */}
      {loanCovenants.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.45 }}
          className="glass rounded-xl p-5"
        >
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-white font-medium">Covenant Performance</h3>
            <Link to="/covenants" className="text-emerald-400 hover:text-emerald-300 text-xs font-medium">
              View All Covenants
            </Link>
          </div>
          <div className="grid grid-cols-3 gap-4">
            {loanCovenants.map((covenant) => {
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

              return (
                <div key={covenant.id} className="p-4 rounded-lg bg-white/[0.02] border border-white/[0.05]">
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <h4 className="text-white font-medium">{covenant.name}</h4>
                      <span className={`text-[10px] uppercase tracking-wider ${
                        covenant.type === 'financial' ? 'text-cyan-400' : 'text-emerald-400'
                      }`}>
                        {covenant.type}
                      </span>
                    </div>
                    <StatusBadge status={covenant.status} size="sm" />
                  </div>
                  
                  <div className="h-24 mb-3">
                    <ResponsiveContainer width="100%" height="100%">
                      <LineChart data={covenant.historicalValues} margin={{ top: 5, right: 5, left: 5, bottom: 5 }}>
                        <ReferenceLine 
                          y={typeof covenant.threshold === 'number' ? covenant.threshold : 0} 
                          stroke="#f59e0b" 
                          strokeDasharray="3 3"
                        />
                        <Line 
                          type="monotone" 
                          dataKey="value" 
                          stroke={
                            covenant.status === 'breach' ? '#f43f5e' 
                            : covenant.status === 'at_risk' ? '#f59e0b' 
                            : '#10b981'
                          }
                          strokeWidth={2}
                          dot={false}
                        />
                      </LineChart>
                    </ResponsiveContainer>
                  </div>
                  
                  <div className="flex items-end justify-between">
                    <div>
                      <p className="text-xs text-white/40">Current</p>
                      <p className="text-lg font-semibold text-white num-display">
                        {typeof covenant.currentValue === 'number' 
                          ? covenant.currentValue.toFixed(2) 
                          : covenant.currentValue
                        }{covenant.unit === 'x' ? 'x' : ''}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="text-xs text-white/40">Threshold</p>
                      <p className="text-lg text-white/50 num-display">
                        {typeof covenant.threshold === 'number' 
                          ? covenant.threshold.toFixed(2) 
                          : covenant.threshold
                        }{covenant.unit === 'x' ? 'x' : ''}
                      </p>
                    </div>
                    <div className={`flex items-center gap-1 ${trendColor}`}>
                      <TrendIcon className="w-4 h-4" />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </motion.div>
      )}

      {/* ESG Metrics */}
      {loan.sustainabilityLinked && loanESGMetrics.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="glass rounded-xl p-5"
        >
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <Leaf className="w-5 h-5 text-emerald-400" />
              <h3 className="text-white font-medium">ESG Performance</h3>
            </div>
            <Link to="/esg" className="text-emerald-400 hover:text-emerald-300 text-xs font-medium">
              View ESG Monitor
            </Link>
          </div>
          <div className="grid grid-cols-3 gap-4">
            {loanESGMetrics.map((metric) => (
              <div key={metric.id} className="p-4 rounded-lg bg-white/[0.02] border border-white/[0.05]">
                <div className="flex items-center justify-between mb-2">
                  <span className={`text-xs font-medium uppercase tracking-wider ${
                    metric.category === 'environmental' ? 'text-emerald-400'
                    : metric.category === 'social' ? 'text-cyan-400'
                    : 'text-purple-400'
                  }`}>
                    {metric.category}
                  </span>
                  {metric.verified && (
                    <span className="badge bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-[10px]">
                      Verified
                    </span>
                  )}
                </div>
                <h4 className="text-white font-medium mb-3">{metric.name}</h4>
                <div className="flex items-end justify-between mb-2">
                  <span className="text-xl font-semibold text-white num-display">
                    {metric.current.toLocaleString()}
                  </span>
                  <span className="text-sm text-white/40">
                    / {metric.target.toLocaleString()} {metric.unit}
                  </span>
                </div>
                <div className="progress-bar h-1.5">
                  <div
                    className={`progress-fill bg-gradient-to-r ${
                      metric.category === 'environmental' ? 'from-emerald-500 to-emerald-400'
                      : metric.category === 'social' ? 'from-cyan-500 to-cyan-400'
                      : 'from-purple-500 to-purple-400'
                    }`}
                    style={{ width: `${metric.progress}%` }}
                  />
                </div>
                <p className="text-xs text-white/40 mt-1 text-right">{metric.progress}% to target</p>
              </div>
            ))}
          </div>
        </motion.div>
      )}
    </div>
  );
}

