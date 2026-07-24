export type Category = "Real Estate" | "Construction" | "Engineering" | "Facilities" | "Sales";

export interface Job {
  id: string;
  title: string;
  company: string;
  logo: string; // emoji or short mark
  location: string;
  country: "UAE" | "KSA" | "Qatar" | "Oman" | "Bahrain" | "Kuwait";
  category: Category;
  type: "Full-time" | "Contract" | "Part-time";
  seniority: "Junior" | "Mid" | "Senior" | "Lead";
  salary: string;
  posted: string;
  featured?: boolean;
  tags: string[];
  summary: string;
  responsibilities: string[];
}

export const COUNTRIES = ["All", "UAE", "KSA", "Qatar", "Oman", "Bahrain", "Kuwait"] as const;
export const CATEGORIES: (Category | "All")[] = [
  "All",
  "Real Estate",
  "Construction",
  "Engineering",
  "Facilities",
  "Sales",
];

export const JOBS: Job[] = [
  {
    id: "re-001",
    title: "Senior Property Consultant — Off-Plan",
    company: "Meraas Realty",
    logo: "🏙️",
    location: "Dubai, UAE",
    country: "UAE",
    category: "Real Estate",
    type: "Full-time",
    seniority: "Senior",
    salary: "AED 12,000 – 20,000 + commission",
    posted: "2 days ago",
    featured: true,
    tags: ["Off-plan", "RERA", "Luxury", "Arabic a plus"],
    summary:
      "Own the full sales cycle for premium off-plan developments across Dubai's waterfront communities. RERA-certified consultants who thrive on high-ticket, relationship-led selling.",
    responsibilities: [
      "Advise HNW and investor clients on off-plan opportunities and ROI",
      "Manage the pipeline from lead to SPA signing and DLD registration",
      "Maintain deep knowledge of master developers and payment plans",
      "Hit quarterly GCV targets and grow a referral network",
    ],
  },
  {
    id: "con-002",
    title: "Senior Project Manager — High-Rise",
    company: "ALEC Engineering",
    logo: "🏗️",
    location: "Riyadh, KSA",
    country: "KSA",
    category: "Construction",
    type: "Full-time",
    seniority: "Senior",
    salary: "SAR 30,000 – 42,000",
    posted: "1 day ago",
    featured: true,
    tags: ["High-rise", "PMP", "Giga-project", "Primavera P6"],
    summary:
      "Lead delivery of a landmark 45-storey mixed-use tower within a Vision 2030 giga-project. Full accountability for schedule, cost and QHSE across the build.",
    responsibilities: [
      "Drive the main contractor programme against P6 baselines",
      "Manage subcontractor packages, RFIs and variations",
      "Chair progress reviews with client, consultant and PMC",
      "Enforce QHSE standards and Saudi labour compliance",
    ],
  },
  {
    id: "eng-003",
    title: "MEP Design Engineer",
    company: "Dar Group",
    logo: "⚙️",
    location: "Doha, Qatar",
    country: "Qatar",
    category: "Engineering",
    type: "Full-time",
    seniority: "Mid",
    salary: "QAR 15,000 – 22,000",
    posted: "3 days ago",
    tags: ["MEP", "Revit", "HVAC", "LEED"],
    summary:
      "Deliver MEP designs for hospitality and infrastructure projects. Strong Revit/BIM skills and familiarity with Qatar Construction Specifications required.",
    responsibilities: [
      "Produce HVAC, electrical and plumbing designs and calculations",
      "Coordinate services in a federated BIM model",
      "Support tender documentation and value engineering",
      "Ensure compliance with QCS and green-building targets",
    ],
  },
  {
    id: "re-004",
    title: "Leasing Manager — Commercial",
    company: "Aldar Properties",
    logo: "🏢",
    location: "Abu Dhabi, UAE",
    country: "UAE",
    category: "Real Estate",
    type: "Full-time",
    seniority: "Mid",
    salary: "AED 18,000 – 25,000",
    posted: "5 days ago",
    tags: ["Commercial", "Leasing", "Retail", "Portfolio"],
    summary:
      "Maximise occupancy and rental yield across a Grade-A commercial portfolio on Abu Dhabi island. Lead negotiations with corporate and retail tenants.",
    responsibilities: [
      "Drive leasing strategy and reduce vacancy across the portfolio",
      "Negotiate heads of terms and renewals with anchor tenants",
      "Work with property management on fit-out and handover",
      "Report on occupancy, WALE and rental performance",
    ],
  },
  {
    id: "con-005",
    title: "QA/QC Civil Engineer",
    company: "Six Construct",
    logo: "🧱",
    location: "Dubai, UAE",
    country: "UAE",
    category: "Construction",
    type: "Contract",
    seniority: "Mid",
    salary: "AED 10,000 – 15,000",
    posted: "Today",
    tags: ["QA/QC", "Civil", "Infrastructure", "ITP"],
    summary:
      "Ensure quality across civil and structural works on a major infrastructure package. Own inspection and test plans and non-conformance close-out.",
    responsibilities: [
      "Implement the project quality plan and ITPs",
      "Raise, track and close inspection requests and NCRs",
      "Liaise with consultant and third-party testing labs",
      "Maintain quality records and as-built documentation",
    ],
  },
  {
    id: "sal-006",
    title: "Head of Sales — Real Estate Brokerage",
    company: "Betterhomes",
    logo: "🔑",
    location: "Dubai, UAE",
    country: "UAE",
    category: "Sales",
    type: "Full-time",
    seniority: "Lead",
    salary: "AED 30,000 – 45,000 + override",
    posted: "4 days ago",
    featured: true,
    tags: ["Leadership", "Brokerage", "Targets", "Coaching"],
    summary:
      "Build and lead a high-performing brokerage team. Set the sales strategy, recruit top agents and drive GCV growth across secondary and off-plan.",
    responsibilities: [
      "Own the brokerage P&L and monthly GCV targets",
      "Recruit, coach and retain a team of 20+ consultants",
      "Design commission structures and sales incentives",
      "Partner with marketing on lead generation and brand",
    ],
  },
  {
    id: "fac-007",
    title: "Facilities Manager — Mixed-Use Community",
    company: "Emaar Community Management",
    logo: "🛠️",
    location: "Dubai, UAE",
    country: "UAE",
    category: "Facilities",
    type: "Full-time",
    seniority: "Senior",
    salary: "AED 20,000 – 28,000",
    posted: "6 days ago",
    tags: ["FM", "Hard & soft services", "CAFM", "SLA"],
    summary:
      "Oversee hard and soft FM across a flagship mixed-use community. Manage service providers, budgets and resident experience to premium standards.",
    responsibilities: [
      "Manage MEP, cleaning, security and landscaping contracts",
      "Own the FM budget, CAPEX planning and SLAs",
      "Drive PPM compliance through the CAFM system",
      "Handle escalations and elevate resident satisfaction",
    ],
  },
  {
    id: "eng-008",
    title: "Structural Engineer",
    company: "KEO International",
    logo: "📐",
    location: "Muscat, Oman",
    country: "Oman",
    category: "Engineering",
    type: "Full-time",
    seniority: "Mid",
    salary: "OMR 900 – 1,400",
    posted: "1 week ago",
    tags: ["Structural", "ETABS", "Concrete", "Seismic"],
    summary:
      "Design reinforced concrete and steel structures for commercial and residential projects. Confident with ETABS/SAFE and regional codes.",
    responsibilities: [
      "Perform structural analysis and design to BS/ACI codes",
      "Produce calculation packages and design drawings",
      "Coordinate with architects and MEP teams",
      "Review shop drawings and site queries",
    ],
  },
  {
    id: "con-009",
    title: "Site Foreman — Fit-Out",
    company: "Depa Interiors",
    logo: "🪚",
    location: "Manama, Bahrain",
    country: "Bahrain",
    category: "Construction",
    type: "Contract",
    seniority: "Mid",
    salary: "BHD 700 – 1,000",
    posted: "3 days ago",
    tags: ["Fit-out", "Joinery", "Supervision", "Snagging"],
    summary:
      "Supervise high-end interior fit-out works on a luxury hospitality project. Coordinate trades, manage snagging and drive on-time handover.",
    responsibilities: [
      "Supervise daily site activities and labour deployment",
      "Coordinate MEP, joinery and finishing trades",
      "Manage snagging, de-snagging and quality of finishes",
      "Maintain site safety and daily progress reports",
    ],
  },
  {
    id: "re-010",
    title: "Real Estate Investment Analyst",
    company: "Kuwait Real Estate Co.",
    logo: "📊",
    location: "Kuwait City, Kuwait",
    country: "Kuwait",
    category: "Real Estate",
    type: "Full-time",
    seniority: "Junior",
    salary: "KWD 800 – 1,200",
    posted: "2 days ago",
    tags: ["Investment", "Financial modelling", "Valuation", "Excel"],
    summary:
      "Support acquisition and asset-management decisions with rigorous financial analysis, valuations and market research across the GCC.",
    responsibilities: [
      "Build cash-flow and valuation models for target assets",
      "Prepare investment memos and returns analysis",
      "Track GCC market data, yields and comparables",
      "Support due diligence on acquisitions and disposals",
    ],
  },
  {
    id: "con-011",
    title: "Planning Engineer — Primavera P6",
    company: "China State (CSCEC)",
    logo: "📅",
    location: "NEOM, KSA",
    country: "KSA",
    category: "Construction",
    type: "Full-time",
    seniority: "Senior",
    salary: "SAR 22,000 – 30,000",
    posted: "1 day ago",
    tags: ["Planning", "P6", "Giga-project", "EOT"],
    summary:
      "Own programme and progress control on a NEOM package. Baseline, monitor and forecast across a fast-moving, high-complexity build.",
    responsibilities: [
      "Develop and maintain the project baseline in Primavera P6",
      "Produce progress, look-ahead and resource histograms",
      "Prepare EOT claims and delay analysis",
      "Report earned value and critical-path status",
    ],
  },
  {
    id: "sal-012",
    title: "Property Sales Executive",
    company: "Qatar Living Real Estate",
    logo: "🏘️",
    location: "Lusail, Qatar",
    country: "Qatar",
    category: "Sales",
    type: "Full-time",
    seniority: "Junior",
    salary: "QAR 6,000 – 9,000 + commission",
    posted: "5 days ago",
    tags: ["Residential", "Lead gen", "CRM", "Bilingual"],
    summary:
      "Convert warm leads into closings across Lusail's residential towers. Ideal for driven, personable closers building a career in Gulf real estate.",
    responsibilities: [
      "Respond to inbound leads and run property viewings",
      "Negotiate and close residential sales and rentals",
      "Keep the CRM updated and pipeline healthy",
      "Build referrals and repeat business",
    ],
  },
];

export interface Employer {
  name: string;
  logo: string;
  sector: string;
  openings: number;
}

export const EMPLOYERS: Employer[] = [
  { name: "Emaar", logo: "🏙️", sector: "Master Developer", openings: 24 },
  { name: "Aldar", logo: "🏢", sector: "Developer & FM", openings: 18 },
  { name: "ALEC", logo: "🏗️", sector: "Main Contractor", openings: 31 },
  { name: "Dar Group", logo: "⚙️", sector: "Consultancy", openings: 12 },
  { name: "Betterhomes", logo: "🔑", sector: "Brokerage", openings: 40 },
  { name: "Six Construct", logo: "🧱", sector: "Contractor", openings: 22 },
  { name: "KEO", logo: "📐", sector: "Engineering", openings: 15 },
  { name: "Meraas", logo: "🌆", sector: "Developer", openings: 9 },
];
