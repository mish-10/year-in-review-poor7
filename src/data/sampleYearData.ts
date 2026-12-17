export interface SampleAchievement {
  id: string;
  quarter: string;
  category: string;
  title: string;
  impact: string;
  metric: string;
}

export interface SampleMonthlyPoint {
  month: string;
  monthFull: string;
  entries: number;
  focusHours: number;
  tasksCompleted: number;
  expenseUsd: number;
  highlight: string;
}

export interface SampleExpenseCategory {
  category: string;
  amountUsd: number;
  sharePct: number;
  transactions: number;
}

export interface SampleChallengeItem {
  period: string;
  title: string;
  description: string;
}

export interface SampleRecommendationItem {
  focusArea: string;
  title: string;
  action: string;
}

export interface SampleDemoFile {
  id: string;
  name: string;
  format: string;
  sizeLabel: string;
  sampleCategory: string;
}

export const SAMPLE_PROFILE = {
  personaName: 'Jordan Alvarez (Sample Profile)',
  reviewYear: 2026,
  editionLabel: 'Basic Edition · Static Frontend Prototype',
  datasetNote: 'All metrics, charts, and summary text below use hardcoded sample data.',
};

export const SAMPLE_YEARLY_OVERVIEW = [
  {
    label: 'Sample Activity Entries',
    value: '142',
    detail: 'Across 12 sample months',
  },
  {
    label: 'Deep Focus Hours',
    value: '684 hrs',
    detail: '13.2 hrs weekly average',
  },
  {
    label: 'Goal Completion',
    value: '84%',
    detail: '21 of 25 sample milestones',
  },
  {
    label: 'Sample Tracked Spend',
    value: '$18,420',
    detail: '194 sample transactions',
  },
];

export const SAMPLE_ACHIEVEMENTS: SampleAchievement[] = [
  {
    id: 'ach-1',
    quarter: 'Q1 2026',
    category: 'Product Delivery',
    title: 'Shipped Customer Onboarding Redesign',
    impact: 'Reduced new-user setup friction in the sample project log and cut support tickets.',
    metric: '-32% setup drop-off',
  },
  {
    id: 'ach-2',
    quarter: 'Q2 2026',
    category: 'Health & Habits',
    title: 'Completed 12-Week Half-Marathon Block',
    impact: 'Maintained 4 weekly training runs through spring with consistent recovery days.',
    metric: '410 km logged',
  },
  {
    id: 'ach-3',
    quarter: 'Q3 2026',
    category: 'Workflow Efficiency',
    title: 'Automated Weekly Reporting Pipeline',
    impact: 'Replaced manual Friday spreadsheet consolidation with scheduled template scripts.',
    metric: '3.5 hrs saved/week',
  },
  {
    id: 'ach-4',
    quarter: 'Q4 2026',
    category: 'Leadership',
    title: 'Facilitated Annual Architecture Workshop',
    impact: 'Aligned cross-functional team priorities and documented Q1–Q4 technical milestones.',
    metric: '4 roadmaps finalized',
  },
];

export const SAMPLE_PRODUCTIVITY_STATS = [
  { label: 'Peak Productivity Month', value: 'October (78 focus hrs)' },
  { label: 'Strongest Focus Window', value: 'Tue – Thu · 08:30–11:30' },
  { label: 'Longest Consistency Streak', value: '19 consecutive workdays' },
  { label: 'Tasks Completed', value: '318 / 378 planned tasks' },
  { label: 'Meeting Load Ratio', value: '24% of weekly calendar' },
  { label: 'Retrospective Cadence', value: '11 of 12 monthly reviews' },
];

export const SAMPLE_MONTHLY_ACTIVITY: SampleMonthlyPoint[] = [
  {
    month: 'Jan',
    monthFull: 'January',
    entries: 11,
    focusHours: 54,
    tasksCompleted: 24,
    expenseUsd: 1420,
    highlight: 'Kicked off Q1 onboarding redesign and set annual focus-hour targets.',
  },
  {
    month: 'Feb',
    monthFull: 'February',
    entries: 10,
    focusHours: 51,
    tasksCompleted: 22,
    expenseUsd: 1290,
    highlight: 'Completed user research interviews and reduced afternoon meeting blocks.',
  },
  {
    month: 'Mar',
    monthFull: 'March',
    entries: 14,
    focusHours: 63,
    tasksCompleted: 31,
    expenseUsd: 1840,
    highlight: 'Shipped onboarding redesign release; higher travel spend from client onsite.',
  },
  {
    month: 'Apr',
    monthFull: 'April',
    entries: 9,
    focusHours: 46,
    tasksCompleted: 21,
    expenseUsd: 1380,
    highlight: 'Mid-spring context switching slowed deep work during sprint handoffs.',
  },
  {
    month: 'May',
    monthFull: 'May',
    entries: 12,
    focusHours: 58,
    tasksCompleted: 27,
    expenseUsd: 1510,
    highlight: 'Completed half-marathon race milestone and stabilized weekly cadence.',
  },
  {
    month: 'Jun',
    monthFull: 'June',
    entries: 11,
    focusHours: 55,
    tasksCompleted: 25,
    expenseUsd: 1620,
    highlight: 'Mid-year retrospective highlighted need for better calendar buffers.',
  },
  {
    month: 'Jul',
    monthFull: 'July',
    entries: 10,
    focusHours: 49,
    tasksCompleted: 23,
    expenseUsd: 1710,
    highlight: 'Took a one-week summer break; lighter delivery volume with steady rest.',
  },
  {
    month: 'Aug',
    monthFull: 'August',
    entries: 13,
    focusHours: 61,
    tasksCompleted: 29,
    expenseUsd: 1490,
    highlight: 'Built reporting automation scripts and cleared technical backlog items.',
  },
  {
    month: 'Sep',
    monthFull: 'September',
    entries: 12,
    focusHours: 57,
    tasksCompleted: 26,
    expenseUsd: 1680,
    highlight: 'Conference travel and Q3 close increased schedule density late in the month.',
  },
  {
    month: 'Oct',
    monthFull: 'October',
    entries: 16,
    focusHours: 78,
    tasksCompleted: 36,
    expenseUsd: 1540,
    highlight: 'Highest-output month of the year following morning focus-block protection.',
  },
  {
    month: 'Nov',
    monthFull: 'November',
    entries: 14,
    focusHours: 64,
    tasksCompleted: 30,
    expenseUsd: 1460,
    highlight: 'Led annual architecture workshop and finalized next-year team roadmap.',
  },
  {
    month: 'Dec',
    monthFull: 'December',
    entries: 10,
    focusHours: 48,
    tasksCompleted: 24,
    expenseUsd: 1480,
    highlight: 'Year-end wrap-up, documentation cleanup, and holiday wind-down.',
  },
];

export const SAMPLE_EXPENSE_CATEGORIES: SampleExpenseCategory[] = [
  { category: 'Housing & Workspace', amountUsd: 7800, sharePct: 42.3, transactions: 12 },
  { category: 'Travel & Offsites', amountUsd: 3640, sharePct: 19.8, transactions: 24 },
  { category: 'Dining & Coffee', amountUsd: 2980, sharePct: 16.2, transactions: 92 },
  { category: 'Software & Learning', amountUsd: 2150, sharePct: 11.7, transactions: 38 },
  { category: 'Health & Fitness', amountUsd: 1850, sharePct: 10.0, transactions: 28 },
];

export const SAMPLE_CHALLENGES: SampleChallengeItem[] = [
  {
    period: 'April · Q2',
    title: 'Fragmented Afternoon Calendars',
    description: 'Ad-hoc syncs broke up deep-work blocks, dropping April focus hours to 46 hrs.',
  },
  {
    period: 'September · Q3',
    title: 'Post-Travel Fatigue & Carryover',
    description: 'Back-to-back conference travel created a two-week backlog in routine admin tasks.',
  },
  {
    period: 'Recurring · All Year',
    title: 'Scope Creep on Side Initiatives',
    description: 'Four planned exploratory tasks remained unfinished due to unbudgeted Q2 requests.',
  },
];

export const SAMPLE_RECOMMENDATIONS: SampleRecommendationItem[] = [
  {
    focusArea: 'Schedule Design',
    title: 'Protect Morning Focus Windows',
    action: 'Keep Tuesday–Thursday 08:30–11:30 meeting-free, replicating October’s peak cadence.',
  },
  {
    focusArea: 'Energy & Travel',
    title: 'Add 48-Hour Post-Trip Recovery Buffers',
    action: 'Avoid scheduling major release deadlines immediately after multi-day travel weeks.',
  },
  {
    focusArea: 'Expense Discipline',
    title: 'Audit Recurring Subscriptions Quarterly',
    action: 'Review software and dining categories each quarter to trim unused tool licenses.',
  },
];

export const SAMPLE_DEMO_FILES: SampleDemoFile[] = [
  {
    id: 'sample-1',
    name: '2026_personal_journal.pdf',
    format: 'PDF',
    sizeLabel: '1.4 MB',
    sampleCategory: 'Journal (Sample UI Item)',
  },
  {
    id: 'sample-2',
    name: 'annual_expenses_2026.csv',
    format: 'CSV',
    sizeLabel: '240 KB',
    sampleCategory: 'Expenses (Sample UI Item)',
  },
  {
    id: 'sample-3',
    name: 'q1_q4_project_retro.docx',
    format: 'DOCX',
    sizeLabel: '610 KB',
    sampleCategory: 'Retrospective (Sample UI Item)',
  },
];

export const PREDEFINED_YEARLY_SUMMARY = {
  title: 'Predefined Yearly Summary (Static Sample Narrative)',
  overview:
    'In this fictional 2026 sample year, consistent morning focus habits and automated weekly workflows drove steady execution across 142 logged entries and 684 deep-work hours. Output peaked in October (78 focus hours) after consolidating recurring team syncs, while major milestones spanned product delivery in Q1, endurance training in Q2, process automation in Q3, and strategic planning in Q4.',
  balanceNote:
    'Sample expenses totaled $18,420 across five categories, led by housing and workspace costs ($7,800) and periodic travel peaks in March and September. The primary friction points were fragmented April calendars and post-travel carryover in September—both directly addressable by protecting morning focus blocks and adding post-trip buffer days next year.',
  closingTakeaway:
    'Note: This summary is static prototype copy demonstrating how a completed Year-in-Review report looks. It remains identical regardless of buttons clicked or files selected in the demonstration uploader.',
};
