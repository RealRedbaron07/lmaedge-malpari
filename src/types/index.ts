// Core Types for LoanPulse

export type CovenantStatus = 'compliant' | 'at_risk' | 'breach' | 'pending';
export type ESGRating = 'A+' | 'A' | 'B+' | 'B' | 'C' | 'D' | 'NR';
export type AlertSeverity = 'critical' | 'warning' | 'info';
export type LoanType = 'term' | 'revolving' | 'bridge' | 'syndicated';

export interface Loan {
  id: string;
  borrowerName: string;
  facilityName: string;
  loanType: LoanType;
  principalAmount: number;
  outstandingAmount: number;
  currency: string;
  interestRate: number;
  maturityDate: string;
  originationDate: string;
  covenantStatus: CovenantStatus;
  esgRating: ESGRating;
  sustainabilityLinked: boolean;
  sector: string;
  region: string;
  agentBank: string;
}

export interface Covenant {
  id: string;
  loanId: string;
  name: string;
  type: 'financial' | 'reporting' | 'operational' | 'esg';
  description: string;
  threshold: number | string;
  currentValue: number | string;
  unit: string;
  frequency: 'quarterly' | 'semi-annual' | 'annual' | 'monthly';
  nextTestDate: string;
  lastTestDate: string;
  status: CovenantStatus;
  trend: 'improving' | 'stable' | 'declining';
  historicalValues: { date: string; value: number }[];
}

export interface ESGMetric {
  id: string;
  loanId: string;
  category: 'environmental' | 'social' | 'governance';
  name: string;
  target: number;
  current: number;
  unit: string;
  baselineYear: number;
  targetYear: number;
  progress: number;
  verified: boolean;
  verificationDate?: string;
  verifier?: string;
  dataSource: string;
  historicalData: { year: number; value: number }[];
}

export interface Alert {
  id: string;
  loanId: string;
  borrowerName: string;
  type: 'covenant_breach' | 'covenant_warning' | 'reporting_due' | 'esg_milestone' | 'document_required' | 'rate_reset';
  severity: AlertSeverity;
  title: string;
  description: string;
  dueDate?: string;
  createdAt: string;
  isRead: boolean;
  actionRequired: boolean;
}

export interface Document {
  id: string;
  loanId: string;
  name: string;
  type: 'credit_agreement' | 'compliance_certificate' | 'financial_statement' | 'esg_report' | 'amendment' | 'waiver';
  uploadDate: string;
  dueDate?: string;
  status: 'received' | 'pending' | 'overdue' | 'processing';
  size: number;
  uploadedBy: string;
}

export interface PortfolioSummary {
  totalLoans: number;
  totalExposure: number;
  averageRating: ESGRating;
  compliantLoans: number;
  atRiskLoans: number;
  breachLoans: number;
  sustainabilityLinkedLoans: number;
  upcomingCovenantTests: number;
  pendingDocuments: number;
  activeAlerts: number;
}

export interface DashboardMetrics {
  exposureByRegion: { region: string; amount: number }[];
  exposureBySector: { sector: string; amount: number }[];
  covenantHealthTrend: { month: string; compliant: number; atRisk: number; breach: number }[];
  esgScoreTrend: { month: string; environmental: number; social: number; governance: number }[];
  loanMaturityProfile: { year: string; amount: number }[];
}

