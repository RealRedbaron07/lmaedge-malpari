import { motion } from 'framer-motion';
import { LucideIcon, TrendingUp, TrendingDown, Minus } from 'lucide-react';

interface KPICardProps {
  title: string;
  value: string | number;
  subtitle?: string;
  icon: LucideIcon;
  trend?: 'up' | 'down' | 'stable';
  trendValue?: string;
  accent?: 'emerald' | 'amber' | 'rose' | 'cyan';
  delay?: number;
}

export function KPICard({
  title,
  value,
  subtitle,
  icon: Icon,
  trend,
  trendValue,
  accent = 'emerald',
  delay = 0,
}: KPICardProps) {
  const accentColors = {
    emerald: {
      iconBg: 'bg-emerald-500/10',
      iconColor: 'text-emerald-400',
      glow: 'shadow-emerald-500/10',
    },
    amber: {
      iconBg: 'bg-amber-500/10',
      iconColor: 'text-amber-400',
      glow: 'shadow-amber-500/10',
    },
    rose: {
      iconBg: 'bg-rose-500/10',
      iconColor: 'text-rose-400',
      glow: 'shadow-rose-500/10',
    },
    cyan: {
      iconBg: 'bg-cyan-500/10',
      iconColor: 'text-cyan-400',
      glow: 'shadow-cyan-500/10',
    },
  };

  const colors = accentColors[accent];
  const TrendIcon = trend === 'up' ? TrendingUp : trend === 'down' ? TrendingDown : Minus;
  const trendColor = trend === 'up' ? 'text-emerald-400' : trend === 'down' ? 'text-rose-400' : 'text-white/40';

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay }}
      className={`glass rounded-xl p-5 card-hover shadow-lg ${colors.glow}`}
    >
      <div className="flex items-start justify-between mb-4">
        <div className={`w-10 h-10 rounded-lg ${colors.iconBg} flex items-center justify-center`}>
          <Icon className={`w-5 h-5 ${colors.iconColor}`} />
        </div>
        {trend && trendValue && (
          <div className={`flex items-center gap-1 ${trendColor}`}>
            <TrendIcon className="w-3.5 h-3.5" />
            <span className="text-xs font-medium">{trendValue}</span>
          </div>
        )}
      </div>
      <div className="space-y-1">
        <h3 className="text-white/50 text-sm">{title}</h3>
        <p className="text-2xl font-semibold text-white num-display">{value}</p>
        {subtitle && (
          <p className="text-xs text-white/40">{subtitle}</p>
        )}
      </div>
    </motion.div>
  );
}

