import { CovenantStatus, ESGRating, AlertSeverity } from '../types';
import { CheckCircle2, AlertTriangle, XCircle, Clock, Leaf } from 'lucide-react';

interface StatusBadgeProps {
  status: CovenantStatus;
  size?: 'sm' | 'md';
}

export function StatusBadge({ status, size = 'md' }: StatusBadgeProps) {
  const config = {
    compliant: {
      label: 'Compliant',
      className: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20',
      icon: CheckCircle2,
    },
    at_risk: {
      label: 'At Risk',
      className: 'bg-amber-500/10 text-amber-400 border-amber-500/20',
      icon: AlertTriangle,
    },
    breach: {
      label: 'Breach',
      className: 'bg-rose-500/10 text-rose-400 border-rose-500/20',
      icon: XCircle,
    },
    pending: {
      label: 'Pending',
      className: 'bg-white/5 text-white/50 border-white/10',
      icon: Clock,
    },
  };

  const { label, className, icon: Icon } = config[status];
  const sizeClasses = size === 'sm' ? 'px-2 py-0.5 text-xs gap-1' : 'px-2.5 py-1 text-xs gap-1.5';

  return (
    <span className={`badge border ${className} ${sizeClasses}`}>
      <Icon className={size === 'sm' ? 'w-3 h-3' : 'w-3.5 h-3.5'} />
      {label}
    </span>
  );
}

interface ESGRatingBadgeProps {
  rating: ESGRating;
  size?: 'sm' | 'md' | 'lg';
}

export function ESGRatingBadge({ rating, size = 'md' }: ESGRatingBadgeProps) {
  const config: Record<ESGRating, { className: string }> = {
    'A+': { className: 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30' },
    'A': { className: 'bg-emerald-500/15 text-emerald-400 border-emerald-500/25' },
    'B+': { className: 'bg-cyan-500/15 text-cyan-400 border-cyan-500/25' },
    'B': { className: 'bg-cyan-500/10 text-cyan-400 border-cyan-500/20' },
    'C': { className: 'bg-amber-500/10 text-amber-400 border-amber-500/20' },
    'D': { className: 'bg-rose-500/10 text-rose-400 border-rose-500/20' },
    'NR': { className: 'bg-white/5 text-white/40 border-white/10' },
  };

  const { className } = config[rating];
  const sizeClasses = {
    sm: 'w-7 h-7 text-xs',
    md: 'w-9 h-9 text-sm',
    lg: 'w-12 h-12 text-base',
  };

  return (
    <div className={`${sizeClasses[size]} rounded-lg border ${className} flex items-center justify-center font-semibold`}>
      {rating}
    </div>
  );
}

interface AlertSeverityBadgeProps {
  severity: AlertSeverity;
}

export function AlertSeverityBadge({ severity }: AlertSeverityBadgeProps) {
  const config = {
    critical: {
      label: 'Critical',
      className: 'bg-rose-500/10 text-rose-400 border-rose-500/20',
    },
    warning: {
      label: 'Warning',
      className: 'bg-amber-500/10 text-amber-400 border-amber-500/20',
    },
    info: {
      label: 'Info',
      className: 'bg-cyan-500/10 text-cyan-400 border-cyan-500/20',
    },
  };

  const { label, className } = config[severity];

  return (
    <span className={`badge border ${className}`}>
      {label}
    </span>
  );
}

interface SustainabilityBadgeProps {
  isLinked: boolean;
}

export function SustainabilityBadge({ isLinked }: SustainabilityBadgeProps) {
  if (!isLinked) return null;
  
  return (
    <span className="badge bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
      <Leaf className="w-3 h-3" />
      SLL
    </span>
  );
}

