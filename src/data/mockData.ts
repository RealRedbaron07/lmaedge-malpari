import { Loan, Covenant, ESGMetric, Alert, Document, PortfolioSummary, DashboardMetrics } from '../types';

// Realistic loan data representing a diversified portfolio
export const loans: Loan[] = [
  {
    id: 'L001',
    borrowerName: 'Nordwind Energy Group',
    facilityName: 'Senior Secured Term Loan A',
    loanType: 'term',
    principalAmount: 500000000,
    outstandingAmount: 425000000,
    currency: 'EUR',
    interestRate: 4.25,
    maturityDate: '2028-06-15',
    originationDate: '2023-06-15',
    covenantStatus: 'compliant',
    esgRating: 'A',
    sustainabilityLinked: true,
    sector: 'Energy',
    region: 'EMEA',
    agentBank: 'Deutsche Bank'
  },
  {
    id: 'L002',
    borrowerName: 'Atlas Manufacturing Ltd',
    facilityName: 'Revolving Credit Facility',
    loanType: 'revolving',
    principalAmount: 250000000,
    outstandingAmount: 175000000,
    currency: 'GBP',
    interestRate: 3.85,
    maturityDate: '2026-12-31',
    originationDate: '2022-01-01',
    covenantStatus: 'at_risk',
    esgRating: 'B+',
    sustainabilityLinked: false,
    sector: 'Manufacturing',
    region: 'EMEA',
    agentBank: 'Barclays'
  },
  {
    id: 'L003',
    borrowerName: 'Mediterranean Ports Authority',
    facilityName: 'Infrastructure Term Loan',
    loanType: 'syndicated',
    principalAmount: 750000000,
    outstandingAmount: 680000000,
    currency: 'EUR',
    interestRate: 4.75,
    maturityDate: '2031-03-20',
    originationDate: '2024-03-20',
    covenantStatus: 'compliant',
    esgRating: 'A+',
    sustainabilityLinked: true,
    sector: 'Infrastructure',
    region: 'EMEA',
    agentBank: 'BNP Paribas'
  },
  {
    id: 'L004',
    borrowerName: 'TechVentures Holdings',
    facilityName: 'Acquisition Bridge Facility',
    loanType: 'bridge',
    principalAmount: 180000000,
    outstandingAmount: 180000000,
    currency: 'USD',
    interestRate: 6.50,
    maturityDate: '2025-09-01',
    originationDate: '2024-09-01',
    covenantStatus: 'compliant',
    esgRating: 'B',
    sustainabilityLinked: false,
    sector: 'Technology',
    region: 'EMEA',
    agentBank: 'Goldman Sachs'
  },
  {
    id: 'L005',
    borrowerName: 'GreenBuild Properties REIT',
    facilityName: 'Green Term Loan',
    loanType: 'term',
    principalAmount: 320000000,
    outstandingAmount: 288000000,
    currency: 'EUR',
    interestRate: 3.95,
    maturityDate: '2029-11-30',
    originationDate: '2022-11-30',
    covenantStatus: 'compliant',
    esgRating: 'A+',
    sustainabilityLinked: true,
    sector: 'Real Estate',
    region: 'EMEA',
    agentBank: 'ING Bank'
  },
  {
    id: 'L006',
    borrowerName: 'Sahara Logistics SA',
    facilityName: 'Working Capital Facility',
    loanType: 'revolving',
    principalAmount: 150000000,
    outstandingAmount: 120000000,
    currency: 'EUR',
    interestRate: 5.25,
    maturityDate: '2026-04-15',
    originationDate: '2023-04-15',
    covenantStatus: 'breach',
    esgRating: 'C',
    sustainabilityLinked: false,
    sector: 'Transportation',
    region: 'MEA',
    agentBank: 'Standard Chartered'
  },
  {
    id: 'L007',
    borrowerName: 'Nordic Pharma Group',
    facilityName: 'Sustainability-Linked Term Loan',
    loanType: 'term',
    principalAmount: 400000000,
    outstandingAmount: 360000000,
    currency: 'EUR',
    interestRate: 4.10,
    maturityDate: '2030-08-22',
    originationDate: '2023-08-22',
    covenantStatus: 'compliant',
    esgRating: 'A',
    sustainabilityLinked: true,
    sector: 'Healthcare',
    region: 'EMEA',
    agentBank: 'SEB'
  },
  {
    id: 'L008',
    borrowerName: 'Emirates Steel Industries',
    facilityName: 'Capex Term Loan',
    loanType: 'term',
    principalAmount: 280000000,
    outstandingAmount: 252000000,
    currency: 'USD',
    interestRate: 5.75,
    maturityDate: '2027-02-28',
    originationDate: '2022-02-28',
    covenantStatus: 'at_risk',
    esgRating: 'B',
    sustainabilityLinked: false,
    sector: 'Materials',
    region: 'MEA',
    agentBank: 'Emirates NBD'
  }
];

// Covenant data with realistic financial metrics
export const covenants: Covenant[] = [
  // Nordwind Energy covenants
  {
    id: 'C001',
    loanId: 'L001',
    name: 'Leverage Ratio',
    type: 'financial',
    description: 'Total Net Debt / EBITDA shall not exceed threshold',
    threshold: 3.5,
    currentValue: 2.8,
    unit: 'x',
    frequency: 'quarterly',
    nextTestDate: '2025-03-31',
    lastTestDate: '2024-12-31',
    status: 'compliant',
    trend: 'improving',
    historicalValues: [
      { date: '2024-03', value: 3.2 },
      { date: '2024-06', value: 3.0 },
      { date: '2024-09', value: 2.9 },
      { date: '2024-12', value: 2.8 }
    ]
  },
  {
    id: 'C002',
    loanId: 'L001',
    name: 'Interest Coverage Ratio',
    type: 'financial',
    description: 'EBITDA / Interest Expense shall be at least threshold',
    threshold: 3.0,
    currentValue: 4.2,
    unit: 'x',
    frequency: 'quarterly',
    nextTestDate: '2025-03-31',
    lastTestDate: '2024-12-31',
    status: 'compliant',
    trend: 'stable',
    historicalValues: [
      { date: '2024-03', value: 4.0 },
      { date: '2024-06', value: 4.1 },
      { date: '2024-09', value: 4.3 },
      { date: '2024-12', value: 4.2 }
    ]
  },
  {
    id: 'C003',
    loanId: 'L001',
    name: 'Carbon Intensity Reduction',
    type: 'esg',
    description: 'Annual CO2 emissions per MWh produced',
    threshold: 280,
    currentValue: 265,
    unit: 'gCO2/kWh',
    frequency: 'annual',
    nextTestDate: '2025-12-31',
    lastTestDate: '2024-12-31',
    status: 'compliant',
    trend: 'improving',
    historicalValues: [
      { date: '2022-12', value: 320 },
      { date: '2023-12', value: 295 },
      { date: '2024-12', value: 265 }
    ]
  },
  // Atlas Manufacturing covenants
  {
    id: 'C004',
    loanId: 'L002',
    name: 'Leverage Ratio',
    type: 'financial',
    description: 'Total Net Debt / EBITDA shall not exceed threshold',
    threshold: 4.0,
    currentValue: 3.8,
    unit: 'x',
    frequency: 'quarterly',
    nextTestDate: '2025-03-31',
    lastTestDate: '2024-12-31',
    status: 'at_risk',
    trend: 'declining',
    historicalValues: [
      { date: '2024-03', value: 3.2 },
      { date: '2024-06', value: 3.4 },
      { date: '2024-09', value: 3.6 },
      { date: '2024-12', value: 3.8 }
    ]
  },
  {
    id: 'C005',
    loanId: 'L002',
    name: 'Minimum EBITDA',
    type: 'financial',
    description: 'LTM EBITDA shall be at least threshold',
    threshold: 45000000,
    currentValue: 48000000,
    unit: 'GBP',
    frequency: 'quarterly',
    nextTestDate: '2025-03-31',
    lastTestDate: '2024-12-31',
    status: 'at_risk',
    trend: 'declining',
    historicalValues: [
      { date: '2024-03', value: 58000000 },
      { date: '2024-06', value: 54000000 },
      { date: '2024-09', value: 51000000 },
      { date: '2024-12', value: 48000000 }
    ]
  },
  // Sahara Logistics covenants
  {
    id: 'C006',
    loanId: 'L006',
    name: 'Leverage Ratio',
    type: 'financial',
    description: 'Total Net Debt / EBITDA shall not exceed threshold',
    threshold: 4.5,
    currentValue: 5.2,
    unit: 'x',
    frequency: 'quarterly',
    nextTestDate: '2025-03-31',
    lastTestDate: '2024-12-31',
    status: 'breach',
    trend: 'declining',
    historicalValues: [
      { date: '2024-03', value: 4.0 },
      { date: '2024-06', value: 4.3 },
      { date: '2024-09', value: 4.8 },
      { date: '2024-12', value: 5.2 }
    ]
  },
  {
    id: 'C007',
    loanId: 'L006',
    name: 'Current Ratio',
    type: 'financial',
    description: 'Current Assets / Current Liabilities shall be at least threshold',
    threshold: 1.1,
    currentValue: 0.95,
    unit: 'x',
    frequency: 'quarterly',
    nextTestDate: '2025-03-31',
    lastTestDate: '2024-12-31',
    status: 'breach',
    trend: 'declining',
    historicalValues: [
      { date: '2024-03', value: 1.25 },
      { date: '2024-06', value: 1.15 },
      { date: '2024-09', value: 1.05 },
      { date: '2024-12', value: 0.95 }
    ]
  },
  // GreenBuild Properties covenants
  {
    id: 'C008',
    loanId: 'L005',
    name: 'Loan-to-Value Ratio',
    type: 'financial',
    description: 'Outstanding Loan / Property Value shall not exceed threshold',
    threshold: 0.65,
    currentValue: 0.52,
    unit: '%',
    frequency: 'semi-annual',
    nextTestDate: '2025-06-30',
    lastTestDate: '2024-12-31',
    status: 'compliant',
    trend: 'improving',
    historicalValues: [
      { date: '2023-06', value: 0.60 },
      { date: '2023-12', value: 0.58 },
      { date: '2024-06', value: 0.55 },
      { date: '2024-12', value: 0.52 }
    ]
  },
  {
    id: 'C009',
    loanId: 'L005',
    name: 'BREEAM Certification',
    type: 'esg',
    description: 'Minimum percentage of properties with BREEAM Excellent or above',
    threshold: 80,
    currentValue: 92,
    unit: '%',
    frequency: 'annual',
    nextTestDate: '2025-12-31',
    lastTestDate: '2024-12-31',
    status: 'compliant',
    trend: 'improving',
    historicalValues: [
      { date: '2022-12', value: 65 },
      { date: '2023-12', value: 78 },
      { date: '2024-12', value: 92 }
    ]
  }
];

// ESG metrics for sustainability-linked loans
export const esgMetrics: ESGMetric[] = [
  {
    id: 'E001',
    loanId: 'L001',
    category: 'environmental',
    name: 'Renewable Energy Capacity',
    target: 5000,
    current: 4200,
    unit: 'MW',
    baselineYear: 2023,
    targetYear: 2028,
    progress: 84,
    verified: true,
    verificationDate: '2024-11-15',
    verifier: 'DNV GL',
    dataSource: 'Annual Sustainability Report',
    historicalData: [
      { year: 2023, value: 3200 },
      { year: 2024, value: 4200 }
    ]
  },
  {
    id: 'E002',
    loanId: 'L001',
    category: 'environmental',
    name: 'Carbon Emissions Reduction',
    target: 50,
    current: 32,
    unit: '% reduction',
    baselineYear: 2022,
    targetYear: 2028,
    progress: 64,
    verified: true,
    verificationDate: '2024-11-15',
    verifier: 'DNV GL',
    dataSource: 'CDP Climate Disclosure',
    historicalData: [
      { year: 2022, value: 0 },
      { year: 2023, value: 18 },
      { year: 2024, value: 32 }
    ]
  },
  {
    id: 'E003',
    loanId: 'L003',
    category: 'environmental',
    name: 'Shore Power Availability',
    target: 100,
    current: 78,
    unit: '% of berths',
    baselineYear: 2024,
    targetYear: 2031,
    progress: 78,
    verified: true,
    verificationDate: '2024-10-01',
    verifier: 'Bureau Veritas',
    dataSource: 'Infrastructure Development Report',
    historicalData: [
      { year: 2024, value: 78 }
    ]
  },
  {
    id: 'E004',
    loanId: 'L005',
    category: 'environmental',
    name: 'Energy Efficiency (EPC A/B)',
    target: 95,
    current: 88,
    unit: '% of portfolio',
    baselineYear: 2022,
    targetYear: 2029,
    progress: 93,
    verified: true,
    verificationDate: '2024-09-30',
    verifier: 'JLL',
    dataSource: 'Property Portfolio Assessment',
    historicalData: [
      { year: 2022, value: 62 },
      { year: 2023, value: 75 },
      { year: 2024, value: 88 }
    ]
  },
  {
    id: 'E005',
    loanId: 'L005',
    category: 'social',
    name: 'Affordable Housing Units',
    target: 1500,
    current: 1180,
    unit: 'units',
    baselineYear: 2022,
    targetYear: 2029,
    progress: 79,
    verified: true,
    verificationDate: '2024-09-30',
    verifier: 'Local Authority',
    dataSource: 'Social Impact Report',
    historicalData: [
      { year: 2022, value: 450 },
      { year: 2023, value: 820 },
      { year: 2024, value: 1180 }
    ]
  },
  {
    id: 'E006',
    loanId: 'L007',
    category: 'social',
    name: 'Gender Diversity (Senior Roles)',
    target: 40,
    current: 36,
    unit: '%',
    baselineYear: 2023,
    targetYear: 2030,
    progress: 90,
    verified: true,
    verificationDate: '2024-12-01',
    verifier: 'EY',
    dataSource: 'Annual Report',
    historicalData: [
      { year: 2023, value: 28 },
      { year: 2024, value: 36 }
    ]
  },
  {
    id: 'E007',
    loanId: 'L007',
    category: 'governance',
    name: 'R&D Investment in Sustainable Products',
    target: 30,
    current: 24,
    unit: '% of total R&D',
    baselineYear: 2023,
    targetYear: 2030,
    progress: 80,
    verified: true,
    verificationDate: '2024-12-01',
    verifier: 'KPMG',
    dataSource: 'Financial Statements',
    historicalData: [
      { year: 2023, value: 15 },
      { year: 2024, value: 24 }
    ]
  }
];

// Active alerts
export const alerts: Alert[] = [
  {
    id: 'A001',
    loanId: 'L006',
    borrowerName: 'Sahara Logistics SA',
    type: 'covenant_breach',
    severity: 'critical',
    title: 'Leverage Ratio Covenant Breach',
    description: 'Leverage ratio of 5.2x exceeds maximum permitted 4.5x. Immediate action required - consider waiver request or amendment.',
    createdAt: '2025-01-02T09:15:00Z',
    isRead: false,
    actionRequired: true
  },
  {
    id: 'A002',
    loanId: 'L006',
    borrowerName: 'Sahara Logistics SA',
    type: 'covenant_breach',
    severity: 'critical',
    title: 'Current Ratio Covenant Breach',
    description: 'Current ratio of 0.95x is below minimum required 1.1x. Liquidity position requires immediate attention.',
    createdAt: '2025-01-02T09:15:00Z',
    isRead: false,
    actionRequired: true
  },
  {
    id: 'A003',
    loanId: 'L002',
    borrowerName: 'Atlas Manufacturing Ltd',
    type: 'covenant_warning',
    severity: 'warning',
    title: 'Leverage Ratio Approaching Threshold',
    description: 'Current leverage of 3.8x is within 5% of 4.0x maximum. Trend indicates continued pressure - recommend proactive engagement.',
    createdAt: '2025-01-05T14:30:00Z',
    isRead: true,
    actionRequired: true
  },
  {
    id: 'A004',
    loanId: 'L002',
    borrowerName: 'Atlas Manufacturing Ltd',
    type: 'reporting_due',
    severity: 'warning',
    title: 'Q4 Compliance Certificate Due',
    description: 'Quarterly compliance certificate due within 45 days of quarter end. Deadline: February 14, 2025.',
    dueDate: '2025-02-14',
    createdAt: '2025-01-10T08:00:00Z',
    isRead: true,
    actionRequired: true
  },
  {
    id: 'A005',
    loanId: 'L001',
    borrowerName: 'Nordwind Energy Group',
    type: 'esg_milestone',
    severity: 'info',
    title: 'ESG Target Achievement - Carbon Intensity',
    description: 'Carbon intensity reduced to 265 gCO2/kWh, exceeding the 2024 target of 280 gCO2/kWh. Margin step-down triggered.',
    createdAt: '2025-01-08T11:00:00Z',
    isRead: true,
    actionRequired: false
  },
  {
    id: 'A006',
    loanId: 'L004',
    borrowerName: 'TechVentures Holdings',
    type: 'rate_reset',
    severity: 'info',
    title: 'Interest Rate Reset Due',
    description: 'SOFR-based interest rate reset scheduled for January 15, 2025. Current 3M SOFR: 4.35%.',
    dueDate: '2025-01-15',
    createdAt: '2025-01-12T09:00:00Z',
    isRead: false,
    actionRequired: false
  },
  {
    id: 'A007',
    loanId: 'L008',
    borrowerName: 'Emirates Steel Industries',
    type: 'covenant_warning',
    severity: 'warning',
    title: 'DSCR Declining Trend',
    description: 'Debt Service Coverage Ratio has declined for 3 consecutive quarters. Current: 1.35x vs required 1.25x.',
    createdAt: '2025-01-06T16:00:00Z',
    isRead: false,
    actionRequired: true
  },
  {
    id: 'A008',
    loanId: 'L003',
    borrowerName: 'Mediterranean Ports Authority',
    type: 'document_required',
    severity: 'info',
    title: 'Annual ESG Report Required',
    description: 'Annual sustainability report required within 120 days of fiscal year end. Due: April 30, 2025.',
    dueDate: '2025-04-30',
    createdAt: '2025-01-03T10:00:00Z',
    isRead: true,
    actionRequired: true
  }
];

// Documents
export const documents: Document[] = [
  {
    id: 'D001',
    loanId: 'L001',
    name: 'Credit Agreement - Nordwind Energy',
    type: 'credit_agreement',
    uploadDate: '2023-06-15',
    status: 'received',
    size: 2450000,
    uploadedBy: 'Deutsche Bank'
  },
  {
    id: 'D002',
    loanId: 'L001',
    name: 'Q4 2024 Compliance Certificate',
    type: 'compliance_certificate',
    uploadDate: '2025-01-10',
    status: 'received',
    size: 156000,
    uploadedBy: 'Nordwind Energy Group'
  },
  {
    id: 'D003',
    loanId: 'L002',
    name: 'Q4 2024 Compliance Certificate',
    type: 'compliance_certificate',
    uploadDate: '',
    dueDate: '2025-02-14',
    status: 'pending',
    size: 0,
    uploadedBy: ''
  },
  {
    id: 'D004',
    loanId: 'L006',
    name: 'Waiver Request - Covenant Breach',
    type: 'waiver',
    uploadDate: '',
    dueDate: '2025-01-20',
    status: 'pending',
    size: 0,
    uploadedBy: ''
  },
  {
    id: 'D005',
    loanId: 'L003',
    name: '2024 Sustainability Report',
    type: 'esg_report',
    uploadDate: '',
    dueDate: '2025-04-30',
    status: 'pending',
    size: 0,
    uploadedBy: ''
  },
  {
    id: 'D006',
    loanId: 'L005',
    name: 'Green Asset Register',
    type: 'esg_report',
    uploadDate: '2024-12-20',
    status: 'received',
    size: 890000,
    uploadedBy: 'GreenBuild Properties REIT'
  }
];

// Portfolio summary
export const portfolioSummary: PortfolioSummary = {
  totalLoans: 8,
  totalExposure: 2480000000,
  averageRating: 'B+',
  compliantLoans: 5,
  atRiskLoans: 2,
  breachLoans: 1,
  sustainabilityLinkedLoans: 4,
  upcomingCovenantTests: 12,
  pendingDocuments: 3,
  activeAlerts: 8
};

// Dashboard metrics for charts
export const dashboardMetrics: DashboardMetrics = {
  exposureByRegion: [
    { region: 'Western Europe', amount: 1453000000 },
    { region: 'Northern Europe', amount: 785000000 },
    { region: 'Middle East', amount: 372000000 },
    { region: 'Africa', amount: 120000000 }
  ],
  exposureBySector: [
    { sector: 'Infrastructure', amount: 680000000 },
    { sector: 'Energy', amount: 425000000 },
    { sector: 'Healthcare', amount: 360000000 },
    { sector: 'Real Estate', amount: 288000000 },
    { sector: 'Materials', amount: 252000000 },
    { sector: 'Technology', amount: 180000000 },
    { sector: 'Manufacturing', amount: 175000000 },
    { sector: 'Transportation', amount: 120000000 }
  ],
  covenantHealthTrend: [
    { month: 'Jul', compliant: 6, atRisk: 1, breach: 0 },
    { month: 'Aug', compliant: 6, atRisk: 1, breach: 0 },
    { month: 'Sep', compliant: 5, atRisk: 2, breach: 0 },
    { month: 'Oct', compliant: 5, atRisk: 2, breach: 0 },
    { month: 'Nov', compliant: 5, atRisk: 2, breach: 1 },
    { month: 'Dec', compliant: 5, atRisk: 2, breach: 1 }
  ],
  esgScoreTrend: [
    { month: 'Jul', environmental: 72, social: 68, governance: 75 },
    { month: 'Aug', environmental: 73, social: 69, governance: 75 },
    { month: 'Sep', environmental: 75, social: 70, governance: 76 },
    { month: 'Oct', environmental: 76, social: 71, governance: 77 },
    { month: 'Nov', environmental: 78, social: 72, governance: 77 },
    { month: 'Dec', environmental: 80, social: 73, governance: 78 }
  ],
  loanMaturityProfile: [
    { year: '2025', amount: 180000000 },
    { year: '2026', amount: 295000000 },
    { year: '2027', amount: 252000000 },
    { year: '2028', amount: 425000000 },
    { year: '2029', amount: 288000000 },
    { year: '2030', amount: 360000000 },
    { year: '2031', amount: 680000000 }
  ]
};

