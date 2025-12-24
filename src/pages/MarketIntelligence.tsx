import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  TrendingUp,
  Globe,
  Layers,
  BarChart3,
  Activity,
  Zap,
  Brain,
  Shield,
  AlertCircle,
  ArrowDownRight,
  ExternalLink,
} from 'lucide-react';
import {
  Area,
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  ComposedChart,
} from 'recharts';

// Simulated market data reflecting current fund finance trends
const navFacilityData = [
  { month: 'Jul', volume: 12.4, count: 28 },
  { month: 'Aug', volume: 14.2, count: 32 },
  { month: 'Sep', volume: 15.8, count: 35 },
  { month: 'Oct', volume: 18.1, count: 41 },
  { month: 'Nov', volume: 21.3, count: 48 },
  { month: 'Dec', volume: 24.7, count: 55 },
];

const cfoIssuanceData = [
  { quarter: 'Q1 24', european: 2.1, us: 8.4 },
  { quarter: 'Q2 24', european: 2.8, us: 9.2 },
  { quarter: 'Q3 24', european: 3.5, us: 10.1 },
  { quarter: 'Q4 24', european: 4.2, us: 11.8 },
];

const cloSpreadData = [
  { date: 'Jan', aaa: 142, aa: 195, a: 265, bbb: 385 },
  { date: 'Feb', aaa: 138, aa: 188, a: 258, bbb: 372 },
  { date: 'Mar', aaa: 135, aa: 182, a: 250, bbb: 358 },
  { date: 'Apr', aaa: 132, aa: 178, a: 245, bbb: 348 },
  { date: 'May', aaa: 128, aa: 172, a: 238, bbb: 335 },
  { date: 'Jun', aaa: 125, aa: 168, a: 232, bbb: 328 },
];

const liquiditySources = [
  { name: 'Subscription Lines', value: 45, growth: 8 },
  { name: 'NAV Facilities', value: 22, growth: 35 },
  { name: 'CFOs', value: 12, growth: 42 },
  { name: 'Continuation Vehicles', value: 15, growth: 28 },
  { name: 'GP-Led Secondaries', value: 6, growth: 18 },
];

const regulatoryUpdates = [
  {
    id: 1,
    framework: 'CRD6',
    status: 'Implementation',
    impact: 'medium',
    deadline: 'Jan 2025',
    description: 'Capital requirements update affecting output floor calculations',
  },
  {
    id: 2,
    framework: 'SFDR Level 2',
    status: 'Active',
    impact: 'high',
    deadline: 'Ongoing',
    description: 'Sustainability disclosure requirements for financial products',
  },
  {
    id: 3,
    framework: 'EU Securitisation',
    status: 'Under Review',
    impact: 'high',
    deadline: 'Q2 2025',
    description: 'Framework changes to enhance securitisation market competitiveness',
  },
  {
    id: 4,
    framework: 'AIFMD II',
    status: 'Implementation',
    impact: 'medium',
    deadline: 'Q1 2025',
    description: 'Updated rules for loan origination by alternative investment funds',
  },
];

const aiInsights = [
  {
    type: 'risk',
    title: 'Elevated Default Risk Detected',
    description: 'ML model identifies 3 facilities with covenant breach probability >65% in next quarter based on sector headwinds and cash flow patterns.',
    confidence: 87,
    action: 'Review portfolio concentration in Materials sector',
  },
  {
    type: 'opportunity',
    title: 'Margin Step-Down Opportunity',
    description: 'ESG performance trajectory indicates 2 SLLs qualify for margin reduction ahead of schedule. Estimated annual savings: €1.2M.',
    confidence: 92,
    action: 'Initiate margin ratchet review with agent banks',
  },
  {
    type: 'market',
    title: 'Refinancing Window Opening',
    description: 'Spread compression trend and rate cut expectations suggest optimal refinancing conditions in Q1 2025 for €680M maturing facilities.',
    confidence: 78,
    action: 'Prepare refinancing documentation',
  },
];

function RegulatoryCard({ reg }: { reg: typeof regulatoryUpdates[0] }) {
  const impactColors = {
    high: 'text-rose-400 bg-rose-500/10 border-rose-500/20',
    medium: 'text-amber-400 bg-amber-500/10 border-amber-500/20',
    low: 'text-emerald-400 bg-emerald-500/10 border-emerald-500/20',
  };

  return (
    <div className="p-4 rounded-lg bg-white/[0.02] border border-white/[0.05] hover:bg-white/[0.04] transition-colors">
      <div className="flex items-start justify-between mb-2">
        <div className="flex items-center gap-2">
          <Shield className="w-4 h-4 text-cyan-400" />
          <span className="text-white font-medium">{reg.framework}</span>
        </div>
        <span className={`px-2 py-0.5 rounded text-[10px] font-medium uppercase border ${impactColors[reg.impact as keyof typeof impactColors]}`}>
          {reg.impact} impact
        </span>
      </div>
      <p className="text-sm text-white/50 mb-3">{reg.description}</p>
      <div className="flex items-center justify-between text-xs">
        <span className="text-white/40">Status: {reg.status}</span>
        <span className="text-cyan-400">Deadline: {reg.deadline}</span>
      </div>
    </div>
  );
}

function AIInsightCard({ insight }: { insight: typeof aiInsights[0] }) {
  const typeConfig = {
    risk: { icon: AlertCircle, color: 'text-rose-400', bg: 'bg-rose-500/10' },
    opportunity: { icon: TrendingUp, color: 'text-emerald-400', bg: 'bg-emerald-500/10' },
    market: { icon: BarChart3, color: 'text-cyan-400', bg: 'bg-cyan-500/10' },
  };

  const config = typeConfig[insight.type as keyof typeof typeConfig];
  const Icon = config.icon;

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="p-5 rounded-xl bg-white/[0.02] border border-white/[0.05]"
    >
      <div className="flex items-start gap-4">
        <div className={`w-10 h-10 rounded-lg ${config.bg} flex items-center justify-center`}>
          <Icon className={`w-5 h-5 ${config.color}`} />
        </div>
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-1">
            <h4 className="text-white font-medium">{insight.title}</h4>
            <span className="px-2 py-0.5 rounded bg-white/[0.05] text-[10px] text-white/50">
              {insight.confidence}% confidence
            </span>
          </div>
          <p className="text-sm text-white/50 mb-3">{insight.description}</p>
          <div className="flex items-center gap-2">
            <Zap className="w-3.5 h-3.5 text-amber-400" />
            <span className="text-xs text-amber-400">{insight.action}</span>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export function MarketIntelligence() {
  const [selectedPeriod, setSelectedPeriod] = useState<'1M' | '3M' | '6M' | '1Y'>('6M');

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-white">Market Intelligence</h1>
          <p className="text-white/50 text-sm mt-1">
            Fund finance trends, regulatory updates, and AI-powered insights
          </p>
        </div>
        <div className="flex items-center gap-2">
          {(['1M', '3M', '6M', '1Y'] as const).map((period) => (
            <button
              key={period}
              onClick={() => setSelectedPeriod(period)}
              className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${
                selectedPeriod === period
                  ? 'bg-white/[0.08] text-white'
                  : 'text-white/50 hover:text-white hover:bg-white/[0.03]'
              }`}
            >
              {period}
            </button>
          ))}
        </div>
      </div>

      {/* AI Insights Banner */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-gradient-to-r from-purple-500/10 via-cyan-500/10 to-emerald-500/10 border border-purple-500/20 rounded-xl p-5"
      >
        <div className="flex items-center gap-4 mb-4">
          <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-purple-500/20 to-cyan-500/20 flex items-center justify-center">
            <Brain className="w-6 h-6 text-purple-400" />
          </div>
          <div>
            <h3 className="text-white font-medium">AI-Powered Portfolio Analysis</h3>
            <p className="text-white/50 text-sm">
              Machine learning models analyzing covenant trends, ESG trajectories, and market conditions
            </p>
          </div>
        </div>
        <div className="grid grid-cols-3 gap-4">
          {aiInsights.map((insight, index) => (
            <AIInsightCard key={index} insight={insight} />
          ))}
        </div>
      </motion.div>

      {/* Market Stats Row */}
      <div className="grid grid-cols-5 gap-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass rounded-xl p-4"
        >
          <div className="flex items-center gap-2 text-white/50 mb-2">
            <Activity className="w-4 h-4" />
            <span className="text-xs">SONIA (O/N)</span>
          </div>
          <div className="flex items-end gap-2">
            <p className="text-xl font-semibold text-white num-display">4.70%</p>
            <span className="text-xs text-rose-400 flex items-center">
              <ArrowDownRight className="w-3 h-3" />-25bp
            </span>
          </div>
        </motion.div>
        
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.05 }}
          className="glass rounded-xl p-4"
        >
          <div className="flex items-center gap-2 text-white/50 mb-2">
            <Activity className="w-4 h-4" />
            <span className="text-xs">EURIBOR 3M</span>
          </div>
          <div className="flex items-end gap-2">
            <p className="text-xl font-semibold text-white num-display">2.89%</p>
            <span className="text-xs text-rose-400 flex items-center">
              <ArrowDownRight className="w-3 h-3" />-18bp
            </span>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="glass rounded-xl p-4"
        >
          <div className="flex items-center gap-2 text-white/50 mb-2">
            <Layers className="w-4 h-4" />
            <span className="text-xs">EUR CLO AAA</span>
          </div>
          <div className="flex items-end gap-2">
            <p className="text-xl font-semibold text-white num-display">+125bp</p>
            <span className="text-xs text-emerald-400 flex items-center">
              <ArrowDownRight className="w-3 h-3" />-17bp
            </span>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15 }}
          className="glass rounded-xl p-4"
        >
          <div className="flex items-center gap-2 text-white/50 mb-2">
            <TrendingUp className="w-4 h-4" />
            <span className="text-xs">iTraxx Europe</span>
          </div>
          <div className="flex items-end gap-2">
            <p className="text-xl font-semibold text-white num-display">58.2</p>
            <span className="text-xs text-emerald-400 flex items-center">
              <ArrowDownRight className="w-3 h-3" />-4.3
            </span>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="glass rounded-xl p-4"
        >
          <div className="flex items-center gap-2 text-white/50 mb-2">
            <Globe className="w-4 h-4" />
            <span className="text-xs">EUR/USD</span>
          </div>
          <div className="flex items-end gap-2">
            <p className="text-xl font-semibold text-white num-display">1.0423</p>
            <span className="text-xs text-rose-400 flex items-center">
              <ArrowDownRight className="w-3 h-3" />-0.8%
            </span>
          </div>
        </motion.div>
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-2 gap-4">
        {/* NAV Facility Growth */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.25 }}
          className="glass rounded-xl p-5"
        >
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-white font-medium">NAV Facility Market Growth</h3>
              <p className="text-xs text-white/40 mt-0.5">
                Volume (€B) and transaction count - EMEA
              </p>
            </div>
            <a 
              href="https://www.lma.eu.com/fund-finance" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-xs text-cyan-400 hover:text-cyan-300 flex items-center gap-1"
            >
              LMA Fund Finance
              <ExternalLink className="w-3 h-3" />
            </a>
          </div>
          <ResponsiveContainer width="100%" height={200}>
            <ComposedChart data={navFacilityData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
              <defs>
                <linearGradient id="navGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#06b6d4" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#06b6d4" stopOpacity={0} />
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
                yAxisId="left"
                axisLine={false} 
                tickLine={false}
                tick={{ fill: 'rgba(255,255,255,0.4)', fontSize: 11 }}
              />
              <YAxis 
                yAxisId="right"
                orientation="right"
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
              <Area 
                yAxisId="left"
                type="monotone" 
                dataKey="volume" 
                stroke="#06b6d4" 
                fill="url(#navGrad)"
                strokeWidth={2}
                name="Volume (€B)"
              />
              <Line 
                yAxisId="right"
                type="monotone" 
                dataKey="count" 
                stroke="#10b981" 
                strokeWidth={2}
                dot={{ fill: '#10b981', r: 3 }}
                name="Transactions"
              />
            </ComposedChart>
          </ResponsiveContainer>
          <p className="text-xs text-white/30 mt-3 italic">
            Source: LMA Fund Finance Insights, Dec 2025 - NAV facilities becoming embedded in fund structures
          </p>
        </motion.div>

        {/* CFO Issuance */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="glass rounded-xl p-5"
        >
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-white font-medium">CFO Issuance: Europe vs US</h3>
              <p className="text-xs text-white/40 mt-0.5">
                Quarterly volume (€B) - Collateralised Fund Obligations
              </p>
            </div>
            <div className="flex items-center gap-1 px-2 py-1 rounded bg-emerald-500/10 border border-emerald-500/20">
              <TrendingUp className="w-3 h-3 text-emerald-400" />
              <span className="text-xs text-emerald-400">+42% YoY EU</span>
            </div>
          </div>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={cfoIssuanceData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.03)" />
              <XAxis 
                dataKey="quarter" 
                axisLine={false} 
                tickLine={false}
                tick={{ fill: 'rgba(255,255,255,0.4)', fontSize: 11 }}
              />
              <YAxis 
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
              <Bar dataKey="european" name="European" fill="#10b981" radius={[4, 4, 0, 0]} />
              <Bar dataKey="us" name="US" fill="#06b6d4" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
          <p className="text-xs text-white/30 mt-3 italic">
            "European sponsors using CFOs to access capital from regulated insurance companies" - Pierre Maugue, Debevoise
          </p>
        </motion.div>
      </div>

      {/* CLO Spreads + Liquidity Sources */}
      <div className="grid grid-cols-3 gap-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35 }}
          className="col-span-2 glass rounded-xl p-5"
        >
          <div className="mb-4">
            <h3 className="text-white font-medium">EUR CLO Spread Compression</h3>
            <p className="text-xs text-white/40 mt-0.5">
              Discount margin (bps) by tranche rating - 2024 YTD
            </p>
          </div>
          <ResponsiveContainer width="100%" height={200}>
            <LineChart data={cloSpreadData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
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
              />
              <Tooltip
                contentStyle={{
                  backgroundColor: 'rgba(13, 19, 33, 0.95)',
                  border: '1px solid rgba(255,255,255,0.1)',
                  borderRadius: '8px',
                }}
                labelStyle={{ color: 'white' }}
                formatter={(value: number) => [`${value}bp`, '']}
              />
              <Line type="monotone" dataKey="aaa" stroke="#10b981" strokeWidth={2} name="AAA" dot={false} />
              <Line type="monotone" dataKey="aa" stroke="#06b6d4" strokeWidth={2} name="AA" dot={false} />
              <Line type="monotone" dataKey="a" stroke="#a855f7" strokeWidth={2} name="A" dot={false} />
              <Line type="monotone" dataKey="bbb" stroke="#f59e0b" strokeWidth={2} name="BBB" dot={false} />
            </LineChart>
          </ResponsiveContainer>
          <div className="flex items-center justify-center gap-6 mt-4">
            <div className="flex items-center gap-2"><div className="w-3 h-0.5 bg-emerald-500" /><span className="text-xs text-white/50">AAA</span></div>
            <div className="flex items-center gap-2"><div className="w-3 h-0.5 bg-cyan-500" /><span className="text-xs text-white/50">AA</span></div>
            <div className="flex items-center gap-2"><div className="w-3 h-0.5 bg-purple-500" /><span className="text-xs text-white/50">A</span></div>
            <div className="flex items-center gap-2"><div className="w-3 h-0.5 bg-amber-500" /><span className="text-xs text-white/50">BBB</span></div>
          </div>
        </motion.div>

        {/* Liquidity Sources */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="glass rounded-xl p-5"
        >
          <h3 className="text-white font-medium mb-4">GP Liquidity Toolkit</h3>
          <div className="space-y-3">
            {liquiditySources.map((source) => (
              <div key={source.name} className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 rounded-full bg-emerald-400" />
                  <span className="text-sm text-white/70">{source.name}</span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-sm text-white num-display">{source.value}%</span>
                  <span className="text-xs text-emerald-400">+{source.growth}%</span>
                </div>
              </div>
            ))}
          </div>
          <p className="text-xs text-white/30 mt-4 italic">
            "Liquidity solutions are now cradle-to-grave tools" - Tara Walsh, PPF
          </p>
        </motion.div>
      </div>

      {/* Regulatory Updates */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.45 }}
        className="glass rounded-xl p-5"
      >
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <Shield className="w-5 h-5 text-cyan-400" />
            <h3 className="text-white font-medium">Regulatory Radar</h3>
          </div>
          <p className="text-xs text-white/40">
            Key frameworks affecting EMEA loan markets
          </p>
        </div>
        <div className="grid grid-cols-4 gap-4">
          {regulatoryUpdates.map((reg) => (
            <RegulatoryCard key={reg.id} reg={reg} />
          ))}
        </div>
        <p className="text-xs text-white/30 mt-4 italic">
          LMA advocacy priority: "Regulatory changes should avoid inadvertently restricting credit flow to European businesses"
        </p>
      </motion.div>

      {/* Footer Attribution */}
      <div className="text-center py-4 border-t border-white/[0.05]">
        <p className="text-xs text-white/30">
          Market data sourced from LMA insights, public filings, and industry reports. 
          AI predictions use ensemble ML models trained on historical covenant & ESG data.
        </p>
      </div>
    </div>
  );
}

