import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Wallet,
  FileCheck,
  AlertTriangle,
  Leaf,
  Clock,
  FileText,
  ArrowRight,
  Building2,
  Globe,
} from 'lucide-react';
import { KPICard } from '../components/KPICard';
import {
  ChartContainer,
  CovenantHealthChart,
  ESGScoreChart,
  ExposureChart,
  MaturityChart,
  DonutChart,
} from '../components/Charts';
import { StatusBadge, ESGRatingBadge, SustainabilityBadge } from '../components/StatusBadge';
import { loans, portfolioSummary, dashboardMetrics, alerts } from '../data/mockData';

function formatCurrency(value: number, _currency: string = 'EUR'): string {
  if (value >= 1000000000) {
    return `€${(value / 1000000000).toFixed(2)}B`;
  }
  return `€${(value / 1000000).toFixed(0)}M`;
}

export function Dashboard() {
  const criticalAlerts = alerts.filter(a => a.severity === 'critical' && !a.isRead);

  const statusDistribution = [
    { name: 'Compliant', value: portfolioSummary.compliantLoans, color: '#10b981' },
    { name: 'At Risk', value: portfolioSummary.atRiskLoans, color: '#f59e0b' },
    { name: 'Breach', value: portfolioSummary.breachLoans, color: '#f43f5e' },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-white">Portfolio Dashboard</h1>
          <p className="text-white/50 text-sm mt-1">
            Real-time covenant and ESG compliance monitoring
          </p>
        </div>
        <div className="flex items-center gap-3">
          <span className="text-xs text-white/40">Last updated: Today, 09:15 GMT</span>
          <button className="btn-primary">
            <FileText className="w-4 h-4" />
            Generate Report
          </button>
        </div>
      </div>

      {/* Critical Alerts Banner */}
      {criticalAlerts.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-rose-500/10 border border-rose-500/20 rounded-xl p-4 flex items-center justify-between"
        >
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-rose-500/20 flex items-center justify-center">
              <AlertTriangle className="w-5 h-5 text-rose-400" />
            </div>
            <div>
              <p className="text-rose-400 font-medium">
                {criticalAlerts.length} Critical Alert{criticalAlerts.length > 1 ? 's' : ''} Require Immediate Action
              </p>
              <p className="text-rose-400/60 text-sm">
                {criticalAlerts[0].borrowerName}: {criticalAlerts[0].title}
              </p>
            </div>
          </div>
          <Link
            to="/alerts"
            className="flex items-center gap-2 text-rose-400 hover:text-rose-300 text-sm font-medium"
          >
            View All Alerts
            <ArrowRight className="w-4 h-4" />
          </Link>
        </motion.div>
      )}

      {/* KPI Cards */}
      <div className="grid grid-cols-6 gap-4">
        <KPICard
          title="Total Exposure"
          value={formatCurrency(portfolioSummary.totalExposure)}
          subtitle={`${portfolioSummary.totalLoans} active facilities`}
          icon={Wallet}
          trend="up"
          trendValue="+2.3%"
          accent="emerald"
          delay={0}
        />
        <KPICard
          title="Compliant"
          value={portfolioSummary.compliantLoans}
          subtitle={`${((portfolioSummary.compliantLoans / portfolioSummary.totalLoans) * 100).toFixed(0)}% of portfolio`}
          icon={FileCheck}
          accent="emerald"
          delay={0.05}
        />
        <KPICard
          title="At Risk"
          value={portfolioSummary.atRiskLoans}
          subtitle="Within 10% of threshold"
          icon={AlertTriangle}
          accent="amber"
          delay={0.1}
        />
        <KPICard
          title="In Breach"
          value={portfolioSummary.breachLoans}
          subtitle="Requires action"
          icon={AlertTriangle}
          accent="rose"
          delay={0.15}
        />
        <KPICard
          title="SLL Loans"
          value={portfolioSummary.sustainabilityLinkedLoans}
          subtitle={`${((portfolioSummary.sustainabilityLinkedLoans / portfolioSummary.totalLoans) * 100).toFixed(0)}% of portfolio`}
          icon={Leaf}
          accent="emerald"
          delay={0.2}
        />
        <KPICard
          title="Upcoming Tests"
          value={portfolioSummary.upcomingCovenantTests}
          subtitle="Next 90 days"
          icon={Clock}
          accent="cyan"
          delay={0.25}
        />
      </div>

      {/* Charts Row 1 */}
      <div className="grid grid-cols-3 gap-4">
        <ChartContainer
          title="Covenant Health Trend"
          subtitle="Portfolio status over past 6 months"
          delay={0.3}
        >
          <CovenantHealthChart data={dashboardMetrics.covenantHealthTrend} />
        </ChartContainer>

        <ChartContainer
          title="ESG Score Trend"
          subtitle="Weighted average portfolio scores"
          delay={0.35}
        >
          <ESGScoreChart data={dashboardMetrics.esgScoreTrend} />
        </ChartContainer>

        <ChartContainer
          title="Maturity Profile"
          subtitle="Outstanding by maturity year"
          delay={0.4}
        >
          <MaturityChart data={dashboardMetrics.loanMaturityProfile} />
        </ChartContainer>
      </div>

      {/* Charts Row 2 + Portfolio Status */}
      <div className="grid grid-cols-4 gap-4">
        <ChartContainer
          title="Exposure by Sector"
          subtitle="Outstanding amounts by industry"
          delay={0.45}
        >
          <ExposureChart data={dashboardMetrics.exposureBySector.slice(0, 6)} dataKey="sector" />
        </ChartContainer>

        <ChartContainer
          title="Exposure by Region"
          subtitle="Geographic distribution"
          delay={0.5}
        >
          <ExposureChart data={dashboardMetrics.exposureByRegion} dataKey="region" />
        </ChartContainer>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.55 }}
          className="glass rounded-xl p-5"
        >
          <h3 className="text-white font-medium mb-2">Portfolio Status</h3>
          <p className="text-xs text-white/40 mb-4">Covenant compliance distribution</p>
          <DonutChart
            data={statusDistribution}
            centerLabel="Total"
            centerValue={portfolioSummary.totalLoans}
          />
          <div className="flex items-center justify-center gap-4 mt-4">
            {statusDistribution.map((item) => (
              <div key={item.name} className="flex items-center gap-2">
                <div
                  className="w-2.5 h-2.5 rounded-full"
                  style={{ backgroundColor: item.color }}
                />
                <span className="text-xs text-white/60">{item.name}</span>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Upcoming Actions */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.6 }}
          className="glass rounded-xl p-5"
        >
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-white font-medium">Upcoming Actions</h3>
              <p className="text-xs text-white/40 mt-0.5">Next 30 days</p>
            </div>
            <Link
              to="/alerts"
              className="text-emerald-400 hover:text-emerald-300 text-xs font-medium flex items-center gap-1"
            >
              View all
              <ArrowRight className="w-3 h-3" />
            </Link>
          </div>
          <div className="space-y-3">
            {alerts
              .filter(a => a.actionRequired)
              .slice(0, 4)
              .map((alert) => (
                <div
                  key={alert.id}
                  className="flex items-start gap-3 p-2.5 rounded-lg bg-white/[0.02] hover:bg-white/[0.04] transition-colors cursor-pointer"
                >
                  <div
                    className={`w-1.5 h-1.5 rounded-full mt-2 ${
                      alert.severity === 'critical'
                        ? 'bg-rose-400'
                        : alert.severity === 'warning'
                        ? 'bg-amber-400'
                        : 'bg-cyan-400'
                    }`}
                  />
                  <div className="flex-1 min-w-0">
                    <p className="text-sm text-white truncate">{alert.title}</p>
                    <p className="text-xs text-white/40 truncate">{alert.borrowerName}</p>
                  </div>
                </div>
              ))}
          </div>
        </motion.div>
      </div>

      {/* Loan Portfolio Table */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.65 }}
        className="glass rounded-xl overflow-hidden"
      >
        <div className="p-5 border-b border-white/[0.05]">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-white font-medium">Loan Portfolio</h3>
              <p className="text-xs text-white/40 mt-0.5">All active facilities</p>
            </div>
            <div className="flex items-center gap-2">
              <button className="btn-secondary text-sm py-2">
                <Building2 className="w-4 h-4" />
                Filter by Sector
              </button>
              <button className="btn-secondary text-sm py-2">
                <Globe className="w-4 h-4" />
                Filter by Region
              </button>
            </div>
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-white/[0.05]">
                <th className="text-left text-xs font-medium text-white/40 uppercase tracking-wider px-5 py-3">
                  Borrower
                </th>
                <th className="text-left text-xs font-medium text-white/40 uppercase tracking-wider px-5 py-3">
                  Facility
                </th>
                <th className="text-right text-xs font-medium text-white/40 uppercase tracking-wider px-5 py-3">
                  Outstanding
                </th>
                <th className="text-center text-xs font-medium text-white/40 uppercase tracking-wider px-5 py-3">
                  Covenant Status
                </th>
                <th className="text-center text-xs font-medium text-white/40 uppercase tracking-wider px-5 py-3">
                  ESG Rating
                </th>
                <th className="text-left text-xs font-medium text-white/40 uppercase tracking-wider px-5 py-3">
                  Maturity
                </th>
                <th className="text-right text-xs font-medium text-white/40 uppercase tracking-wider px-5 py-3">
                  Rate
                </th>
                <th className="px-5 py-3"></th>
              </tr>
            </thead>
            <tbody>
              {loans.map((loan, index) => (
                <motion.tr
                  key={loan.id}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.7 + index * 0.03 }}
                  className="data-row"
                >
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-white/5 to-white/[0.02] flex items-center justify-center text-xs font-medium text-white/60">
                        {loan.borrowerName.split(' ').map(w => w[0]).join('').slice(0, 2)}
                      </div>
                      <div>
                        <p className="text-sm text-white font-medium">{loan.borrowerName}</p>
                        <p className="text-xs text-white/40">{loan.sector}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-2">
                      <span className="text-sm text-white/80">{loan.facilityName}</span>
                      <SustainabilityBadge isLinked={loan.sustainabilityLinked} />
                    </div>
                  </td>
                  <td className="px-5 py-4 text-right">
                    <span className="text-sm text-white num-display">
                      {formatCurrency(loan.outstandingAmount, loan.currency)}
                    </span>
                    <p className="text-xs text-white/40">
                      of {formatCurrency(loan.principalAmount, loan.currency)}
                    </p>
                  </td>
                  <td className="px-5 py-4 text-center">
                    <StatusBadge status={loan.covenantStatus} />
                  </td>
                  <td className="px-5 py-4">
                    <div className="flex justify-center">
                      <ESGRatingBadge rating={loan.esgRating} size="sm" />
                    </div>
                  </td>
                  <td className="px-5 py-4">
                    <span className="text-sm text-white/80">
                      {new Date(loan.maturityDate).toLocaleDateString('en-GB', {
                        day: '2-digit',
                        month: 'short',
                        year: 'numeric',
                      })}
                    </span>
                  </td>
                  <td className="px-5 py-4 text-right">
                    <span className="text-sm text-white num-display">{loan.interestRate.toFixed(2)}%</span>
                  </td>
                  <td className="px-5 py-4">
                    <Link
                      to={`/loan/${loan.id}`}
                      className="text-emerald-400 hover:text-emerald-300 text-sm font-medium flex items-center gap-1"
                    >
                      Details
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>
      </motion.div>
    </div>
  );
}

