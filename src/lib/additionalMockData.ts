// Additional mock data for various features

// AI Chat History
export interface AIChatMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
  timestamp: string;
  context?: string;
}

export interface AIChatSession {
  id: string;
  title: string;
  createdAt: string;
  lastMessageAt: string;
  messages: AIChatMessage[];
}

export const mockAIChatSessions: AIChatSession[] = [
  {
    id: "chat1",
    title: "Staff Scheduling Help",
    createdAt: "2025-10-22T09:00:00",
    lastMessageAt: "2025-10-22T09:15:00",
    messages: [
      {
        id: "m1",
        role: "user",
        content: "I need to schedule 10 security guards for an event next week",
        timestamp: "2025-10-22T09:00:00",
      },
      {
        id: "m2",
        role: "assistant",
        content: "I can help you with that! Let me find available security guards for next week. Can you provide:\n1. Event date and time\n2. Location\n3. Duration of the event\n4. Any specific requirements?",
        timestamp: "2025-10-22T09:00:30",
      },
      {
        id: "m3",
        role: "user",
        content: "October 28, 6 PM to 11 PM, South Convention Center, need experienced guards with security licenses",
        timestamp: "2025-10-22T09:05:00",
      },
      {
        id: "m4",
        role: "assistant",
        content: "Perfect! Based on your requirements, I found 12 available security guards with active licenses for October 28. Here are the top-rated ones:\n\n1. Sarah Johnson (Rating: 4.8) - 45 completed shifts\n2. Anna Smith (Rating: 4.9) - 52 completed shifts\n3. William Lewis (Rating: 4.5) - 30 completed shifts\n\nWould you like me to create a slot request with these details?",
        timestamp: "2025-10-22T09:05:45",
        context: "Found available staff",
      },
    ],
  },
  {
    id: "chat2",
    title: "Invoice Query",
    createdAt: "2025-10-21T14:30:00",
    lastMessageAt: "2025-10-21T14:35:00",
    messages: [
      {
        id: "m5",
        role: "user",
        content: "Show me pending invoices",
        timestamp: "2025-10-21T14:30:00",
      },
      {
        id: "m6",
        role: "assistant",
        content: "You have 3 pending invoices:\n\n1. INV-2025-007 - $14,100 (Due: Oct 24)\n2. INV-2025-008 - $13,800 (Due: Oct 31)\n3. INV-2025-009 - $12,900 (Due: Nov 7)\n\nTotal pending: $40,800\n\nWould you like to process any payments or see more details?",
        timestamp: "2025-10-21T14:30:15",
      },
    ],
  },
];

// Demo Request Data
export interface DemoRequest {
  id: string;
  companyName: string;
  contactName: string;
  email: string;
  phone: string;
  industry: string;
  companySize: string;
  useCase: string;
  message?: string;
  status: "pending" | "contacted" | "scheduled" | "completed" | "declined";
  requestDate: string;
  scheduledDate?: string;
  notes?: string;
}

export const mockDemoRequests: DemoRequest[] = [
  {
    id: "demo1",
    companyName: "Event Masters Pte Ltd",
    contactName: "John Tan",
    email: "john.tan@eventmasters.com",
    phone: "+65 9111 2222",
    industry: "Events & Hospitality",
    companySize: "50-100 employees",
    useCase: "Event staffing management",
    message: "We organize 20+ events monthly and need better staff scheduling",
    status: "scheduled",
    requestDate: "2025-10-20",
    scheduledDate: "2025-10-25",
    notes: "High priority - large potential client",
  },
  {
    id: "demo2",
    companyName: "MegaMart Retail",
    contactName: "Sarah Lim",
    email: "sarah.lim@megamart.sg",
    phone: "+65 9222 3333",
    industry: "Retail",
    companySize: "200-500 employees",
    useCase: "Part-time staff management",
    message: "Need to manage 100+ part-time staff across 15 stores",
    status: "contacted",
    requestDate: "2025-10-21",
  },
  {
    id: "demo3",
    companyName: "Swift Logistics Hub",
    contactName: "David Wong",
    email: "d.wong@swiftlogistics.com",
    phone: "+65 9333 4444",
    industry: "Logistics",
    companySize: "100-200 employees",
    useCase: "Warehouse shift management",
    status: "pending",
    requestDate: "2025-10-22",
  },
];

// Staff Performance Metrics
export interface StaffPerformance {
  staffId: string;
  staffName: string;
  metrics: {
    totalShifts: number;
    completedShifts: number;
    cancelledShifts: number;
    averageRating: number;
    punctualityScore: number;
    attendanceRate: number;
    lastShiftDate: string;
  };
  recentRatings: {
    date: string;
    rating: number;
    comment?: string;
  }[];
  certifications: {
    name: string;
    issueDate: string;
    expiryDate: string;
    status: "valid" | "expiring" | "expired";
  }[];
}

export const mockStaffPerformance: StaffPerformance[] = [
  {
    staffId: "1",
    staffName: "Sarah Johnson",
    metrics: {
      totalShifts: 47,
      completedShifts: 45,
      cancelledShifts: 2,
      averageRating: 4.8,
      punctualityScore: 98,
      attendanceRate: 95.7,
      lastShiftDate: "2025-10-22",
    },
    recentRatings: [
      { date: "2025-10-21", rating: 5, comment: "Excellent performance" },
      { date: "2025-10-18", rating: 5, comment: "Very professional" },
      { date: "2025-10-15", rating: 4, comment: "Good job overall" },
    ],
    certifications: [
      { name: "Food Handler Certificate", issueDate: "2024-01-15", expiryDate: "2026-01-15", status: "valid" },
      { name: "First Aid", issueDate: "2024-03-10", expiryDate: "2025-03-10", status: "valid" },
      { name: "Security License", issueDate: "2023-06-20", expiryDate: "2025-06-20", status: "valid" },
    ],
  },
  {
    staffId: "2",
    staffName: "Michael Chen",
    metrics: {
      totalShifts: 35,
      completedShifts: 32,
      cancelledShifts: 3,
      averageRating: 4.5,
      punctualityScore: 92,
      attendanceRate: 91.4,
      lastShiftDate: "2025-10-22",
    },
    recentRatings: [
      { date: "2025-10-19", rating: 4, comment: "Reliable worker" },
      { date: "2025-10-16", rating: 5, comment: "Great attitude" },
      { date: "2025-10-12", rating: 4, comment: "Solid performance" },
    ],
    certifications: [
      { name: "Customer Service", issueDate: "2024-02-01", expiryDate: "2026-02-01", status: "valid" },
    ],
  },
];

// Dashboard Statistics
export interface DashboardStats {
  overview: {
    totalStaff: number;
    activeShifts: number;
    pendingRequests: number;
    completionRate: number;
    averageRating: number;
  };
  financials: {
    totalRevenue: number;
    pendingPayments: number;
    paidThisMonth: number;
    projectedRevenue: number;
  };
  trends: {
    date: string;
    shifts: number;
    revenue: number;
    utilization: number;
  }[];
  topPerformers: {
    staffId: string;
    name: string;
    rating: number;
    completedShifts: number;
  }[];
  upcomingEvents: {
    id: string;
    name: string;
    date: string;
    location: string;
    staffRequired: number;
    staffAssigned: number;
  }[];
}

export const mockDashboardStats: DashboardStats = {
  overview: {
    totalStaff: 20,
    activeShifts: 5,
    pendingRequests: 3,
    completionRate: 94.5,
    averageRating: 4.6,
  },
  financials: {
    totalRevenue: 125800,
    pendingPayments: 40800,
    paidThisMonth: 85000,
    projectedRevenue: 145000,
  },
  trends: [
    { date: "2025-10-15", shifts: 24, revenue: 4800, utilization: 85 },
    { date: "2025-10-16", shifts: 28, revenue: 5600, utilization: 90 },
    { date: "2025-10-17", shifts: 22, revenue: 4400, utilization: 78 },
    { date: "2025-10-18", shifts: 30, revenue: 6000, utilization: 88 },
    { date: "2025-10-19", shifts: 26, revenue: 5200, utilization: 82 },
    { date: "2025-10-20", shifts: 25, revenue: 5000, utilization: 80 },
    { date: "2025-10-21", shifts: 27, revenue: 5400, utilization: 86 },
  ],
  topPerformers: [
    { staffId: "3", name: "Emily Rodriguez", rating: 4.9, completedShifts: 58 },
    { staffId: "13", name: "Sophie Garcia", rating: 4.9, completedShifts: 61 },
    { staffId: "1", name: "Sarah Johnson", rating: 4.8, completedShifts: 45 },
    { staffId: "7", name: "Anna Smith", rating: 4.9, completedShifts: 52 },
    { staffId: "11", name: "Amanda White", rating: 4.8, completedShifts: 47 },
  ],
  upcomingEvents: [
    { id: "e1", name: "Annual Conference", date: "2025-10-20", location: "Downtown Office", staffRequired: 12, staffAssigned: 10 },
    { id: "e2", name: "Product Launch", date: "2025-10-25", location: "West Branch", staffRequired: 15, staffAssigned: 15 },
    { id: "e4", name: "Corporate Gala", date: "2025-10-28", location: "South Convention Center", staffRequired: 20, staffAssigned: 18 },
    { id: "e5", name: "Trade Show", date: "2025-11-02", location: "Central Park Plaza", staffRequired: 25, staffAssigned: 12 },
  ],
};

// Staff Skills & Certifications Database
export interface SkillCategory {
  id: string;
  name: string;
  skills: string[];
}

export const mockSkillCategories: SkillCategory[] = [
  {
    id: "customer-service",
    name: "Customer Service",
    skills: ["Communication", "Problem Solving", "Conflict Resolution", "Active Listening", "Empathy"],
  },
  {
    id: "technical",
    name: "Technical Skills",
    skills: ["Forklift Operation", "Point of Sale Systems", "Inventory Management", "Equipment Operation"],
  },
  {
    id: "hospitality",
    name: "Hospitality",
    skills: ["Food Service", "Beverage Service", "Event Setup", "VIP Handling", "Catering"],
  },
  {
    id: "safety",
    name: "Safety & Security",
    skills: ["First Aid", "CPR", "Fire Safety", "Emergency Response", "Crowd Control", "Security Protocols"],
  },
  {
    id: "soft-skills",
    name: "Soft Skills",
    skills: ["Teamwork", "Leadership", "Time Management", "Adaptability", "Reliability", "Professionalism"],
  },
];

// Certification Requirements by Position
export interface CertificationRequirement {
  position: string;
  required: string[];
  preferred: string[];
}

export const mockCertificationRequirements: CertificationRequirement[] = [
  {
    position: "Security Guard",
    required: ["Security License", "First Aid"],
    preferred: ["Crowd Control Certification"],
  },
  {
    position: "Server",
    required: ["Food Handler Certificate"],
    preferred: ["Alcohol Service Certification"],
  },
  {
    position: "Barman",
    required: ["Food Handler Certificate", "Alcohol Service Certification"],
    preferred: ["Mixology Certificate"],
  },
  {
    position: "Registered Nurse",
    required: ["RN License", "BLS Certification"],
    preferred: ["ACLS Certification", "Specialty Certifications"],
  },
  {
    position: "Driver",
    required: ["Valid Driver's License", "Clean Driving Record"],
    preferred: ["Defensive Driving Certificate"],
  },
];

// System Settings & Configuration
export interface SystemSettings {
  general: {
    companyName: string;
    timezone: string;
    currency: string;
    dateFormat: string;
    language: string;
  };
  notifications: {
    emailEnabled: boolean;
    smsEnabled: boolean;
    pushEnabled: boolean;
    reminderHours: number;
  };
  scheduling: {
    minAdvanceBooking: number;
    maxAdvanceBooking: number;
    allowOverbooking: boolean;
    autoConfirmBookings: boolean;
  };
  payment: {
    defaultPaymentTerms: number;
    lateFeePercentage: number;
    paymentMethods: string[];
  };
}

export const mockSystemSettings: SystemSettings = {
  general: {
    companyName: "Do Connect",
    timezone: "Asia/Singapore",
    currency: "SGD",
    dateFormat: "DD/MM/YYYY",
    language: "English",
  },
  notifications: {
    emailEnabled: true,
    smsEnabled: true,
    pushEnabled: true,
    reminderHours: 24,
  },
  scheduling: {
    minAdvanceBooking: 24,
    maxAdvanceBooking: 90,
    allowOverbooking: false,
    autoConfirmBookings: false,
  },
  payment: {
    defaultPaymentTerms: 30,
    lateFeePercentage: 2.5,
    paymentMethods: ["Bank Transfer", "PayNow", "Credit Card", "Cash"],
  },
};
