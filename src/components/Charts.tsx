import {
  AreaChart,
  Area,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';
import { motion } from 'framer-motion';

const COLORS = {
  emerald: '#10b981',
  cyan: '#06b6d4',
  amber: '#f59e0b',
  rose: '#f43f5e',
  purple: '#a855f7',
  blue: '#3b82f6',
};

interface ChartContainerProps {
  title: string;
  subtitle?: string;
  children: React.ReactNode;
  delay?: number;
}

export function ChartContainer({ title, subtitle, children, delay = 0 }: ChartContainerProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay }}
      className="glass rounded-xl p-5"
    >
      <div className="mb-4">
        <h3 className="text-white font-medium">{title}</h3>
        {subtitle && <p className="text-xs text-white/40 mt-0.5">{subtitle}</p>}
      </div>
      {children}
    </motion.div>
  );
}

interface CovenantHealthChartProps {
  data: { month: string; compliant: number; atRisk: number; breach: number }[];
}

export function CovenantHealthChart({ data }: CovenantHealthChartProps) {
  return (
    <ResponsiveContainer width="100%" height={220}>
      <AreaChart data={data} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
        <defs>
          <linearGradient id="compliantGradient" x1="0" y1="0" x2="0" y2="1">
            <stop offset="5%" stopColor={COLORS.emerald} stopOpacity={0.3} />
            <stop offset="95%" stopColor={COLORS.emerald} stopOpacity={0} />
          </linearGradient>
          <linearGradient id="atRiskGradient" x1="0" y1="0" x2="0" y2="1">
            <stop offset="5%" stopColor={COLORS.amber} stopOpacity={0.3} />
            <stop offset="95%" stopColor={COLORS.amber} stopOpacity={0} />
          </linearGradient>
          <linearGradient id="breachGradient" x1="0" y1="0" x2="0" y2="1">
            <stop offset="5%" stopColor={COLORS.rose} stopOpacity={0.3} />
            <stop offset="95%" stopColor={COLORS.rose} stopOpacity={0} />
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
          axisLine={false} 
          tickLine={false} 
          tick={{ fill: 'rgba(255,255,255,0.4)', fontSize: 11 }}
        />
        <Tooltip
          contentStyle={{
            backgroundColor: 'rgba(13, 19, 33, 0.95)',
            border: '1px solid rgba(255,255,255,0.1)',
            borderRadius: '8px',
            boxShadow: '0 4px 20px rgba(0,0,0,0.3)',
          }}
          labelStyle={{ color: 'white' }}
          itemStyle={{ color: 'rgba(255,255,255,0.8)' }}
        />
        <Area
          type="monotone"
          dataKey="compliant"
          stackId="1"
          stroke={COLORS.emerald}
          fill="url(#compliantGradient)"
          strokeWidth={2}
          name="Compliant"
        />
        <Area
          type="monotone"
          dataKey="atRisk"
          stackId="1"
          stroke={COLORS.amber}
          fill="url(#atRiskGradient)"
          strokeWidth={2}
          name="At Risk"
        />
        <Area
          type="monotone"
          dataKey="breach"
          stackId="1"
          stroke={COLORS.rose}
          fill="url(#breachGradient)"
          strokeWidth={2}
          name="Breach"
        />
      </AreaChart>
    </ResponsiveContainer>
  );
}

interface ESGScoreChartProps {
  data: { month: string; environmental: number; social: number; governance: number }[];
}

export function ESGScoreChart({ data }: ESGScoreChartProps) {
  return (
    <ResponsiveContainer width="100%" height={220}>
      <LineChart data={data} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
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
            boxShadow: '0 4px 20px rgba(0,0,0,0.3)',
          }}
          labelStyle={{ color: 'white' }}
          itemStyle={{ color: 'rgba(255,255,255,0.8)' }}
        />
        <Line 
          type="monotone" 
          dataKey="environmental" 
          stroke={COLORS.emerald} 
          strokeWidth={2}
          dot={{ fill: COLORS.emerald, strokeWidth: 0, r: 3 }}
          activeDot={{ r: 5, fill: COLORS.emerald }}
          name="Environmental"
        />
        <Line 
          type="monotone" 
          dataKey="social" 
          stroke={COLORS.cyan} 
          strokeWidth={2}
          dot={{ fill: COLORS.cyan, strokeWidth: 0, r: 3 }}
          activeDot={{ r: 5, fill: COLORS.cyan }}
          name="Social"
        />
        <Line 
          type="monotone" 
          dataKey="governance" 
          stroke={COLORS.purple} 
          strokeWidth={2}
          dot={{ fill: COLORS.purple, strokeWidth: 0, r: 3 }}
          activeDot={{ r: 5, fill: COLORS.purple }}
          name="Governance"
        />
      </LineChart>
    </ResponsiveContainer>
  );
}

interface ExposureChartProps {
  data: { sector: string; amount: number }[] | { region: string; amount: number }[];
  dataKey: 'sector' | 'region';
}

export function ExposureChart({ data, dataKey }: ExposureChartProps) {
  const chartColors = [COLORS.emerald, COLORS.cyan, COLORS.blue, COLORS.purple, COLORS.amber, COLORS.rose];
  
  return (
    <ResponsiveContainer width="100%" height={220}>
      <BarChart data={data} layout="vertical" margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
        <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.03)" horizontal={false} />
        <XAxis 
          type="number"
          axisLine={false} 
          tickLine={false} 
          tick={{ fill: 'rgba(255,255,255,0.4)', fontSize: 10 }}
          tickFormatter={(value) => `${(value / 1000000).toFixed(0)}M`}
        />
        <YAxis 
          type="category"
          dataKey={dataKey}
          axisLine={false} 
          tickLine={false} 
          tick={{ fill: 'rgba(255,255,255,0.5)', fontSize: 10 }}
          width={90}
        />
        <Tooltip
          contentStyle={{
            backgroundColor: 'rgba(13, 19, 33, 0.95)',
            border: '1px solid rgba(255,255,255,0.1)',
            borderRadius: '8px',
            boxShadow: '0 4px 20px rgba(0,0,0,0.3)',
          }}
          labelStyle={{ color: 'white' }}
          formatter={(value: number) => [`€${(value / 1000000).toFixed(0)}M`, 'Exposure']}
        />
        <Bar 
          dataKey="amount" 
          radius={[0, 4, 4, 0]}
        >
          {data.map((_, index) => (
            <Cell key={`cell-${index}`} fill={chartColors[index % chartColors.length]} fillOpacity={0.8} />
          ))}
        </Bar>
      </BarChart>
    </ResponsiveContainer>
  );
}

interface MaturityChartProps {
  data: { year: string; amount: number }[];
}

export function MaturityChart({ data }: MaturityChartProps) {
  return (
    <ResponsiveContainer width="100%" height={220}>
      <BarChart data={data} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
        <defs>
          <linearGradient id="maturityGradient" x1="0" y1="0" x2="0" y2="1">
            <stop offset="5%" stopColor={COLORS.cyan} stopOpacity={0.8} />
            <stop offset="95%" stopColor={COLORS.emerald} stopOpacity={0.8} />
          </linearGradient>
        </defs>
        <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.03)" />
        <XAxis 
          dataKey="year" 
          axisLine={false} 
          tickLine={false} 
          tick={{ fill: 'rgba(255,255,255,0.4)', fontSize: 11 }}
        />
        <YAxis 
          axisLine={false} 
          tickLine={false} 
          tick={{ fill: 'rgba(255,255,255,0.4)', fontSize: 11 }}
          tickFormatter={(value) => `${(value / 1000000).toFixed(0)}M`}
        />
        <Tooltip
          contentStyle={{
            backgroundColor: 'rgba(13, 19, 33, 0.95)',
            border: '1px solid rgba(255,255,255,0.1)',
            borderRadius: '8px',
            boxShadow: '0 4px 20px rgba(0,0,0,0.3)',
          }}
          labelStyle={{ color: 'white' }}
          formatter={(value: number) => [`€${(value / 1000000).toFixed(0)}M`, 'Maturing']}
        />
        <Bar 
          dataKey="amount" 
          fill="url(#maturityGradient)"
          radius={[4, 4, 0, 0]}
        />
      </BarChart>
    </ResponsiveContainer>
  );
}

interface DonutChartProps {
  data: { name: string; value: number; color: string }[];
  centerLabel?: string;
  centerValue?: string | number;
}

export function DonutChart({ data, centerLabel, centerValue }: DonutChartProps) {
  return (
    <div className="relative">
      <ResponsiveContainer width="100%" height={180}>
        <PieChart>
          <Pie
            data={data}
            cx="50%"
            cy="50%"
            innerRadius={55}
            outerRadius={75}
            paddingAngle={3}
            dataKey="value"
            strokeWidth={0}
          >
            {data.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={entry.color} />
            ))}
          </Pie>
          <Tooltip
            contentStyle={{
              backgroundColor: 'rgba(13, 19, 33, 0.95)',
              border: '1px solid rgba(255,255,255,0.1)',
              borderRadius: '8px',
              boxShadow: '0 4px 20px rgba(0,0,0,0.3)',
            }}
            labelStyle={{ color: 'white' }}
          />
        </PieChart>
      </ResponsiveContainer>
      {centerLabel && centerValue && (
        <div className="absolute inset-0 flex items-center justify-center flex-col">
          <span className="text-2xl font-semibold text-white">{centerValue}</span>
          <span className="text-xs text-white/40">{centerLabel}</span>
        </div>
      )}
    </div>
  );
}

interface ProgressChartProps {
  current: number;
  target: number;
  label: string;
  color?: 'emerald' | 'cyan' | 'amber';
}

export function ProgressChart({ current, target, label, color = 'emerald' }: ProgressChartProps) {
  const percentage = Math.min((current / target) * 100, 100);
  const colorClasses = {
    emerald: 'from-emerald-500 to-emerald-400',
    cyan: 'from-cyan-500 to-cyan-400',
    amber: 'from-amber-500 to-amber-400',
  };

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between text-sm">
        <span className="text-white/60">{label}</span>
        <span className="text-white font-medium num-display">
          {current.toLocaleString()} / {target.toLocaleString()}
        </span>
      </div>
      <div className="progress-bar h-2">
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${percentage}%` }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          className={`progress-fill bg-gradient-to-r ${colorClasses[color]}`}
        />
      </div>
      <div className="text-right">
        <span className="text-xs text-white/40">{percentage.toFixed(1)}% complete</span>
      </div>
    </div>
  );
}

