// Full-time job listings mock data

export interface FullTimeJob {
  id: string;
  title: string;
  company: string;
  companyLogo?: string;
  category: string;
  type: "Full Time" | "Contract" | "Permanent";
  location: string;
  salary: string;
  salaryRange?: { min: number; max: number };
  description: string;
  responsibilities: string[];
  requirements: string[];
  benefits: string[];
  postedDate: string;
  applicationDeadline: string;
  experience: string;
  education: string;
  employmentType: "Full Time" | "Part Time" | "Contract";
  industry: string;
  department: string;
  featured: boolean;
  urgent: boolean;
  applicants: number;
  views: number;
  status: "open" | "closed" | "filled";
}

export interface JobApplication {
  id: string;
  jobId: string;
  jobTitle: string;
  company: string;
  status: "pending" | "reviewing" | "shortlisted" | "interview" | "offered" | "rejected";
  appliedDate: string;
  lastUpdate: string;
  stage: string;
  notes?: string;
}

export interface SavedJob {
  id: string;
  jobId: string;
  savedDate: string;
}

export const mockFullTimeJobs: FullTimeJob[] = [
  {
    id: "ft1",
    title: "Senior Event Manager",
    company: "Grand Hotel Conference Center",
    category: "Events & Hospitality",
    type: "Full Time",
    location: "Central Business District",
    salary: "$5,500 - $7,500/month",
    salaryRange: { min: 5500, max: 7500 },
    description: "Lead and manage large-scale corporate events and conferences. Work with premium clients to deliver exceptional experiences.",
    responsibilities: [
      "Plan and execute corporate events from conception to completion",
      "Manage event budgets and vendor relationships",
      "Lead a team of event coordinators",
      "Ensure client satisfaction and event success",
      "Develop new event packages and services",
    ],
    requirements: [
      "5+ years of event management experience",
      "Bachelor's degree in Event Management or related field",
      "Strong leadership and communication skills",
      "Proven track record in managing large events",
      "Experience with corporate clients",
    ],
    benefits: [
      "Medical and dental insurance",
      "Annual bonus",
      "Professional development opportunities",
      "Flexible working arrangements",
      "Team building activities",
    ],
    postedDate: "2025-10-15",
    applicationDeadline: "2025-11-15",
    experience: "5+ years",
    education: "Bachelor's Degree",
    employmentType: "Full Time",
    industry: "Hospitality",
    department: "Event Management",
    featured: true,
    urgent: false,
    applicants: 45,
    views: 234,
    status: "open",
  },
  {
    id: "ft2",
    title: "Operations Manager",
    company: "QuickShip Logistics",
    category: "Logistics & Operations",
    type: "Full Time",
    location: "Jurong Industrial Estate",
    salary: "$6,000 - $8,500/month",
    salaryRange: { min: 6000, max: 8500 },
    description: "Oversee daily warehouse operations, manage staff, and optimize logistics processes for efficiency.",
    responsibilities: [
      "Manage warehouse operations and logistics",
      "Optimize supply chain processes",
      "Lead and develop operations team",
      "Ensure safety compliance",
      "Implement continuous improvement initiatives",
    ],
    requirements: [
      "7+ years in logistics/operations management",
      "Degree in Supply Chain Management or related field",
      "Experience with warehouse management systems",
      "Strong analytical and problem-solving skills",
      "Leadership experience managing large teams",
    ],
    benefits: [
      "Comprehensive health coverage",
      "Performance bonuses",
      "Career progression opportunities",
      "Training and certifications",
      "Company transport",
    ],
    postedDate: "2025-10-18",
    applicationDeadline: "2025-11-18",
    experience: "7+ years",
    education: "Bachelor's Degree",
    employmentType: "Full Time",
    industry: "Logistics",
    department: "Operations",
    featured: true,
    urgent: true,
    applicants: 28,
    views: 156,
    status: "open",
  },
  {
    id: "ft3",
    title: "Registered Nurse - Emergency Department",
    company: "City General Hospital",
    category: "Healthcare",
    type: "Permanent",
    location: "Outram Park Medical District",
    salary: "$4,200 - $6,800/month",
    salaryRange: { min: 4200, max: 6800 },
    description: "Provide high-quality emergency care to patients. Work in a fast-paced, collaborative environment.",
    responsibilities: [
      "Assess and triage emergency patients",
      "Administer medications and treatments",
      "Monitor patient vital signs",
      "Collaborate with medical team",
      "Maintain accurate medical records",
    ],
    requirements: [
      "Valid RN license in Singapore",
      "BLS and ACLS certification",
      "3+ years emergency room experience",
      "Strong clinical skills",
      "Ability to work under pressure",
    ],
    benefits: [
      "Medical and dental coverage",
      "Shift allowances",
      "Professional development funding",
      "Annual leave and sick leave",
      "Staff discounts",
    ],
    postedDate: "2025-10-20",
    applicationDeadline: "2025-11-20",
    experience: "3+ years",
    education: "Diploma/Degree in Nursing",
    employmentType: "Full Time",
    industry: "Healthcare",
    department: "Emergency Services",
    featured: false,
    urgent: false,
    applicants: 67,
    views: 312,
    status: "open",
  },
  {
    id: "ft4",
    title: "HR Business Partner",
    company: "BuildRight Construction",
    category: "Human Resources",
    type: "Full Time",
    location: "Tuas South",
    salary: "$5,000 - $7,000/month",
    salaryRange: { min: 5000, max: 7000 },
    description: "Strategic HR role supporting construction teams with recruitment, employee relations, and HR initiatives.",
    responsibilities: [
      "Partner with business leaders on HR strategy",
      "Manage recruitment and onboarding processes",
      "Handle employee relations and conflict resolution",
      "Drive performance management initiatives",
      "Ensure compliance with employment regulations",
    ],
    requirements: [
      "5+ years HR experience, preferably in construction",
      "Degree in HR Management or related field",
      "Strong knowledge of Singapore employment law",
      "Excellent interpersonal skills",
      "Experience with HR systems",
    ],
    benefits: [
      "Annual bonus",
      "Medical insurance",
      "Professional certifications support",
      "Work-life balance initiatives",
      "Career development programs",
    ],
    postedDate: "2025-10-12",
    applicationDeadline: "2025-11-12",
    experience: "5+ years",
    education: "Bachelor's Degree",
    employmentType: "Full Time",
    industry: "Construction",
    department: "Human Resources",
    featured: false,
    urgent: false,
    applicants: 34,
    views: 189,
    status: "open",
  },
  {
    id: "ft5",
    title: "IT Support Specialist",
    company: "TechCorp Solutions",
    category: "Information Technology",
    type: "Full Time",
    location: "One North",
    salary: "$3,800 - $5,500/month",
    salaryRange: { min: 3800, max: 5500 },
    description: "Provide technical support to staff, maintain IT infrastructure, and troubleshoot technical issues.",
    responsibilities: [
      "Respond to IT support requests",
      "Install and configure hardware and software",
      "Maintain network infrastructure",
      "Document technical procedures",
      "Train users on systems and applications",
    ],
    requirements: [
      "2+ years IT support experience",
      "Diploma in IT or related field",
      "Knowledge of Windows and Mac OS",
      "Understanding of networking basics",
      "Good communication skills",
    ],
    benefits: [
      "Medical coverage",
      "Training opportunities",
      "Flexible hours",
      "Modern office environment",
      "Team outings",
    ],
    postedDate: "2025-10-22",
    applicationDeadline: "2025-11-22",
    experience: "2+ years",
    education: "Diploma",
    employmentType: "Full Time",
    industry: "Technology",
    department: "IT Support",
    featured: false,
    urgent: true,
    applicants: 89,
    views: 445,
    status: "open",
  },
];

export const mockJobApplications: JobApplication[] = [
  {
    id: "app1",
    jobId: "ft1",
    jobTitle: "Senior Event Manager",
    company: "Grand Hotel Conference Center",
    status: "interview",
    appliedDate: "2025-10-18",
    lastUpdate: "2025-10-21",
    stage: "First Interview Scheduled",
    notes: "Interview on Oct 28 at 2:00 PM",
  },
  {
    id: "app2",
    jobId: "ft3",
    jobTitle: "Registered Nurse - Emergency Department",
    company: "City General Hospital",
    status: "reviewing",
    appliedDate: "2025-10-20",
    lastUpdate: "2025-10-21",
    stage: "Application Under Review",
  },
  {
    id: "app3",
    jobId: "ft4",
    jobTitle: "HR Business Partner",
    company: "BuildRight Construction",
    status: "rejected",
    appliedDate: "2025-10-14",
    lastUpdate: "2025-10-19",
    stage: "Application Not Successful",
    notes: "Thank you for your interest. We have selected another candidate.",
  },
];

export const mockSavedJobs: SavedJob[] = [
  { id: "sv1", jobId: "ft2", savedDate: "2025-10-20" },
  { id: "sv2", jobId: "ft5", savedDate: "2025-10-22" },
];
