export const mockJobs = [
  {
    id: "j1",
    title: "Event Server",
    company: "Grand Hotel Conference Center",
    category: "Events & Hospitality",
    type: "Part Time",
    location: "Downtown Convention Center",
    salary: "$25/hr",
    duration: "4 hours",
    date: "2025-10-28",
    time: "6:00 PM - 10:00 PM",
    description: "Serve guests at corporate gala event. Professional attire required.",
    requirements: ["Food Handler Certificate", "2+ years experience", "Professional attire"],
    slots: 12,
    filled: 8,
    matchScore: 95,
    distance: "2.3 km",
    featured: true,
    urgent: false,
    attire: "Black vest, white shirt, black pants (uniform vest provided)",
    postedDate: "2025-10-20",
    region: "Central",
    nearestMrt: "City Hall",
    department: "F&B Service",
  },
  {
    id: "j2",
    title: "Warehouse Associate",
    company: "QuickShip Logistics",
    category: "Logistics & Warehouse",
    type: "Full Time",
    location: "Industrial Park North",
    salary: "$22/hr",
    duration: "8 hours",
    date: "2025-10-25",
    time: "7:00 AM - 3:00 PM",
    description: "Loading, unloading, and organizing inventory. Forklift certification preferred.",
    requirements: ["Physical fitness", "Team player", "Forklift cert (preferred)"],
    slots: 5,
    filled: 5,
    matchScore: 88,
    distance: "5.1 km",
    featured: false,
    urgent: true,
    attire: "Safety shoes, comfortable work clothes (safety vest provided)",
    postedDate: "2025-10-18",
    region: "North",
    nearestMrt: "Woodlands",
    department: "Warehouse Operations",
  },
  {
    id: "j3",
    title: "Registered Nurse",
    company: "City General Hospital",
    category: "Healthcare",
    type: "Full Time",
    location: "Medical District",
    salary: "$45/hr",
    duration: "12 hours",
    date: "2025-10-26",
    time: "7:00 AM - 7:00 PM",
    description: "Provide patient care in emergency department. RN license required.",
    requirements: ["RN License", "BLS Certified", "3+ years experience"],
    slots: 3,
    filled: 2,
    matchScore: 92,
    distance: "3.7 km",
    featured: true,
    urgent: false,
    attire: "Medical scrubs (provided by hospital)",
    postedDate: "2025-10-19",
    region: "Central",
    nearestMrt: "Outram Park",
    department: "Emergency Services",
  },
  {
    id: "j4",
    title: "Delivery Driver",
    company: "FastTrack Couriers",
    category: "Delivery & Transport",
    type: "Part Time",
    location: "City Wide",
    salary: "$20/hr",
    duration: "6 hours",
    date: "2025-10-24",
    time: "11:00 AM - 5:00 PM",
    description: "Deliver packages to residential and commercial addresses.",
    requirements: ["Valid driver's license", "Clean driving record", "Own vehicle"],
    slots: 15,
    filled: 10,
    matchScore: 78,
    distance: "1.2 km",
    featured: false,
    urgent: false,
    attire: "Casual comfortable clothing, closed-toe shoes",
    postedDate: "2025-10-21",
    region: "East",
    nearestMrt: "Bedok",
    department: "Delivery Operations",
  },
  {
    id: "j5",
    title: "Construction Laborer",
    company: "BuildRight Construction",
    category: "Construction & Trades",
    type: "Full Time",
    location: "West End Development",
    salary: "$28/hr",
    duration: "8 hours",
    date: "2025-10-27",
    time: "6:00 AM - 2:00 PM",
    description: "General construction labor including material handling and site cleanup.",
    requirements: ["Safety boots", "Physical fitness", "Reliable transportation"],
    slots: 20,
    filled: 18,
    matchScore: 85,
    distance: "8.5 km",
    featured: false,
    urgent: true,
    attire: "Steel-toe boots, hard hat, high-visibility vest (PPE provided)",
    postedDate: "2025-10-17",
    region: "West",
    nearestMrt: "Jurong East",
    department: "Construction",
  },
];

// Singapore MRT Stations
export const mrtStations = [
  "Jurong East", "Bukit Batok", "Bukit Gombak", "Choa Chu Kang", "Yew Tee", "Kranji", "Marsiling", "Woodlands",
  "Admiralty", "Sembawang", "Canberra", "Yishun", "Khatib", "Yio Chu Kang", "Ang Mo Kio", "Bishan",
  "Braddell", "Toa Payoh", "Novena", "Newton", "Orchard", "Somerset", "Dhoby Ghaut", "City Hall",
  "Raffles Place", "Marina Bay", "Marina South Pier", "Pasir Ris", "Tampines", "Simei", "Tanah Merah",
  "Bedok", "Kembangan", "Eunos", "Paya Lebar", "Aljunied", "Kallang", "Lavender", "Bugis", "Tanjong Pagar",
  "Outram Park", "Tiong Bahru", "Redhill", "Queenstown", "Commonwealth", "Buona Vista", "Dover", "Clementi",
  "Chinese Garden", "Lakeside", "Boon Lay", "Pioneer", "Joo Koon", "Gul Circle", "Tuas Crescent", "Tuas West Road",
  "Tuas Link", "HarbourFront", "Chinatown", "Clarke Quay", "Little India", "Farrer Park", "Boon Keng", "Potong Pasir",
  "Woodleigh", "Serangoon", "Lorong Chuan", "Bartley", "Tai Seng", "MacPherson", "Dakota", "Mountbatten", "Stadium",
  "Nicoll Highway", "Promenade", "Esplanade", "Bras Basah", "Bencoolen", "Jalan Besar", "Bendemeer", "Geylang Bahru",
  "Mattar", "Ubi", "Kaki Bukit", "Bedok North", "Bedok Reservoir", "Tampines West", "Tampines East", "Upper Changi",
  "Expo", "Changi Airport", "Botanic Gardens", "Farrer Road", "Holland Village", "one-north", "Kent Ridge", "Haw Par Villa",
  "Pasir Panjang", "Labrador Park", "Telok Blangah", "Bayfront", "Bukit Panjang", "Cashew", "Hillview", "Beauty World",
  "King Albert Park", "Sixth Avenue", "Tan Kah Kee", "Stevens", "Napier", "Orchard Boulevard", "Great World", "Fort Canning",
  "Rochor", "Havelock", "Maxwell", "Shenton Way", "Marymount", "Caldecott", "Mountbatten", "Telok Ayer", "Prince Edward Road"
];

// Employers
export const employers = [
  "Grand Hotel Conference Center",
  "QuickShip Logistics",
  "City General Hospital",
  "FastTrack Couriers",
  "BuildRight Construction"
];

export const mockApplications = [
  {
    id: "a1",
    jobId: "j1",
    jobTitle: "Event Server",
    company: "Grand Hotel Conference Center",
    status: "pending",
    appliedDate: "2025-10-22",
    date: "2025-10-28",
  },
  {
    id: "a2",
    jobId: "j3",
    jobTitle: "Registered Nurse",
    company: "City General Hospital",
    status: "accepted",
    appliedDate: "2025-10-20",
    date: "2025-10-26",
  },
];

export const mockBookings = [
  {
    id: "b1",
    jobTitle: "Retail Sales Associate",
    company: "Fashion District Store",
    date: "2025-10-24",
    time: "9:00 AM - 5:00 PM",
    location: "Shopping Mall East",
    status: "confirmed",
    checkIn: null,
    checkOut: null,
    earnings: "$160",
  },
  {
    id: "b2",
    jobTitle: "Event Staff",
    company: "Premier Events Co",
    date: "2025-10-25",
    time: "2:00 PM - 10:00 PM",
    location: "Convention Center",
    status: "confirmed",
    checkIn: null,
    checkOut: null,
    earnings: "$200",
  },
  {
    id: "b3",
    jobTitle: "Warehouse Associate",
    company: "QuickShip Logistics",
    date: "2025-10-26",
    time: "7:00 AM - 3:00 PM",
    location: "Industrial Park North",
    status: "confirmed",
    checkIn: null,
    checkOut: null,
    earnings: "$176",
  },
];

export const mockCompletedJobs = [
  {
    id: "c1",
    jobTitle: "Event Server",
    company: "Grand Hotel Conference Center",
    date: "2025-10-20",
    time: "6:00 PM - 10:00 PM",
    location: "Downtown Convention Center",
    status: "completed",
    earnings: "$100",
  },
  {
    id: "c2",
    jobTitle: "Delivery Driver",
    company: "FastTrack Couriers",
    date: "2025-10-18",
    time: "11:00 AM - 5:00 PM",
    location: "City Wide",
    status: "completed",
    earnings: "$120",
  },
  {
    id: "c3",
    jobTitle: "Security Guard",
    company: "SecureNow Services",
    date: "2025-10-15",
    time: "10:00 PM - 6:00 AM",
    location: "Business District",
    status: "completed",
    earnings: "$240",
  },
  {
    id: "c4",
    jobTitle: "Cleaning Staff",
    company: "SparkleClean Co",
    date: "2025-10-12",
    time: "7:00 AM - 3:00 PM",
    location: "Office Tower Central",
    status: "completed",
    earnings: "$144",
  },
];

export const mockTransactions = [
  {
    id: "t1",
    type: "incoming",
    amount: 180,
    description: "Event Server - Grand Hotel",
    date: "2025-10-20",
    status: "completed",
  },
  {
    id: "t2",
    type: "incoming",
    amount: 220,
    description: "Warehouse Shift - QuickShip",
    date: "2025-10-18",
    status: "completed",
  },
  {
    id: "t3",
    type: "outgoing",
    amount: 300,
    description: "Payout to Bank Account",
    date: "2025-10-17",
    status: "completed",
  },
  {
    id: "t4",
    type: "incoming",
    amount: 160,
    description: "Retail Sales - Fashion District",
    date: "2025-10-15",
    status: "pending",
  },
];

export const mockAvailability = [
  {
    date: "2025-10-24",
    available: true,
    timeSlots: ["morning", "afternoon"],
  },
  {
    date: "2025-10-25",
    available: true,
    timeSlots: ["afternoon", "evening"],
  },
  {
    date: "2025-10-26",
    available: false,
    timeSlots: [],
  },
];

export const jobCategories = [
  { id: "events", name: "Events & Hospitality", icon: "🎉" },
  { id: "healthcare", name: "Healthcare", icon: "🏥" },
  { id: "logistics", name: "Logistics & Warehouse", icon: "📦" },
  { id: "retail", name: "Retail & Sales", icon: "🛍️" },
  { id: "delivery", name: "Delivery & Transport", icon: "🚚" },
  { id: "construction", name: "Construction & Trades", icon: "🏗️" },
  { id: "cleaning", name: "Cleaning & Maintenance", icon: "🧹" },
  { id: "security", name: "Security", icon: "🛡️" },
];

// Interview Management
export interface Interview {
  id: string;
  candidateName: string;
  candidateEmail: string;
  position: string;
  jobId: string;
  date: string;
  time: string;
  type: "Video Call" | "In-Person" | "Phone";
  status: "scheduled" | "completed" | "cancelled" | "rescheduled";
  interviewers: string[];
  location?: string;
  meetingLink?: string;
  notes?: string;
  feedback?: {
    rating: number;
    comments: string;
    recommendation: "hire" | "reject" | "second-interview";
  };
}

export const mockInterviews: Interview[] = [
  {
    id: "int1",
    candidateName: "Alex Wong",
    candidateEmail: "alex.wong@email.com",
    position: "Event Server",
    jobId: "j1",
    date: "2025-10-25",
    time: "10:00 AM",
    type: "In-Person",
    status: "scheduled",
    interviewers: ["Sarah Manager", "John Supervisor"],
    location: "Downtown Office - Meeting Room 3",
  },
  {
    id: "int2",
    candidateName: "Michelle Tan",
    candidateEmail: "michelle.tan@email.com",
    position: "Registered Nurse",
    jobId: "j3",
    date: "2025-10-26",
    time: "2:00 PM",
    type: "Video Call",
    status: "scheduled",
    interviewers: ["Dr. Lisa Chen", "HR Manager"],
    meetingLink: "https://zoom.us/j/123456789",
  },
  {
    id: "int3",
    candidateName: "David Kumar",
    candidateEmail: "david.k@email.com",
    position: "Warehouse Associate",
    jobId: "j2",
    date: "2025-10-23",
    time: "3:00 PM",
    type: "Phone",
    status: "completed",
    interviewers: ["Operations Manager"],
    feedback: {
      rating: 4,
      comments: "Strong candidate with relevant experience. Good communication skills.",
      recommendation: "hire",
    },
  },
];

// Employer Branding
export interface EmployerProfile {
  id: string;
  companyName: string;
  logo?: string;
  industry: string;
  size: string;
  founded: string;
  description: string;
  mission: string;
  values: string[];
  benefits: string[];
  culture: string[];
  photos: string[];
  socialMedia: {
    linkedin?: string;
    facebook?: string;
    instagram?: string;
    website?: string;
  };
  rating: number;
  reviews: number;
}

export const mockEmployerProfile: EmployerProfile = {
  id: "emp1",
  companyName: "Grand Hotel Conference Center",
  industry: "Hospitality",
  size: "200-500 employees",
  founded: "2010",
  description: "Premier event and conference venue in Singapore, hosting world-class corporate events, weddings, and social gatherings.",
  mission: "To create unforgettable experiences through exceptional service and attention to detail.",
  values: ["Excellence", "Innovation", "Teamwork", "Integrity", "Customer Focus"],
  benefits: [
    "Competitive salary packages",
    "Medical and dental coverage",
    "Annual performance bonuses",
    "Training and development",
    "Career progression opportunities",
    "Staff meals and discounts",
    "Flexible scheduling",
  ],
  culture: [
    "Collaborative team environment",
    "Recognition and rewards programs",
    "Regular team building activities",
    "Open door policy",
    "Work-life balance",
  ],
  photos: [],
  socialMedia: {
    linkedin: "https://linkedin.com/company/grand-hotel",
    website: "https://grandhotel.com",
  },
  rating: 4.5,
  reviews: 127,
};

// Talent Pool
export interface TalentProfile {
  id: string;
  name: string;
  email: string;
  phone: string;
  avatar?: string;
  position: string;
  experience: string;
  rating: number;
  completedJobs: number;
  skills: string[];
  certifications: string[];
  availability: "available" | "busy" | "unavailable";
  lastActive: string;
  notes?: string;
  tags: string[];
  preferredLocations?: string[];
  salaryExpectation?: string;
}

export const mockTalentPool: TalentProfile[] = [
  {
    id: "tp1",
    name: "Sarah Johnson",
    email: "sarah.j@email.com",
    phone: "+65 9123 4567",
    position: "Event Server",
    experience: "5 years",
    rating: 4.8,
    completedJobs: 45,
    skills: ["Customer Service", "Event Management", "VIP Handling"],
    certifications: ["Food Handler Certificate", "First Aid"],
    availability: "available",
    lastActive: "2025-10-22",
    tags: ["reliable", "experienced", "professional"],
    preferredLocations: ["Central", "East"],
    salaryExpectation: "$25-30/hr",
  },
  {
    id: "tp2",
    name: "Michael Chen",
    email: "m.chen@email.com",
    phone: "+65 9234 5678",
    position: "Warehouse Associate",
    experience: "3 years",
    rating: 4.5,
    completedJobs: 32,
    skills: ["Forklift Operation", "Inventory Management", "Safety Compliance"],
    certifications: ["Forklift License", "Safety Officer"],
    availability: "busy",
    lastActive: "2025-10-21",
    tags: ["hardworking", "punctual"],
    preferredLocations: ["North", "West"],
    salaryExpectation: "$22-26/hr",
  },
  {
    id: "tp3",
    name: "Emily Rodriguez",
    email: "emily.r@email.com",
    phone: "+65 9345 6789",
    position: "Registered Nurse",
    experience: "7 years",
    rating: 4.9,
    completedJobs: 58,
    skills: ["Emergency Care", "Patient Assessment", "Critical Thinking"],
    certifications: ["RN License", "BLS", "ACLS"],
    availability: "available",
    lastActive: "2025-10-22",
    tags: ["expert", "compassionate", "reliable"],
    preferredLocations: ["Central"],
    salaryExpectation: "$45-55/hr",
  },
];

// Message Templates
export interface MessageTemplate {
  id: string;
  name: string;
  subject: string;
  body: string;
  category: "invitation" | "confirmation" | "reminder" | "cancellation" | "feedback";
  variables: string[];
}

export const mockMessageTemplates: MessageTemplate[] = [
  {
    id: "msg1",
    name: "Job Invitation",
    subject: "New Job Opportunity - {{jobTitle}}",
    body: "Hi {{candidateName}},\n\nWe have a new job opportunity that matches your profile:\n\nPosition: {{jobTitle}}\nLocation: {{location}}\nDate: {{date}}\nTime: {{time}}\nRate: {{rate}}\n\nPlease confirm your availability by {{deadline}}.\n\nBest regards,\n{{companyName}}",
    category: "invitation",
    variables: ["candidateName", "jobTitle", "location", "date", "time", "rate", "deadline", "companyName"],
  },
  {
    id: "msg2",
    name: "Job Confirmation",
    subject: "Job Confirmed - {{jobTitle}}",
    body: "Hi {{candidateName}},\n\nYour job has been confirmed:\n\nPosition: {{jobTitle}}\nLocation: {{location}}\nDate: {{date}}\nTime: {{time}}\n\nPlease arrive 15 minutes early. If you have any questions, please contact us.\n\nThank you,\n{{companyName}}",
    category: "confirmation",
    variables: ["candidateName", "jobTitle", "location", "date", "time", "companyName"],
  },
  {
    id: "msg3",
    name: "Job Reminder",
    subject: "Reminder: Job Tomorrow - {{jobTitle}}",
    body: "Hi {{candidateName}},\n\nThis is a reminder about your upcoming job:\n\nPosition: {{jobTitle}}\nLocation: {{location}}\nDate: {{date}}\nTime: {{time}}\n\nSee you tomorrow!\n\n{{companyName}}",
    category: "reminder",
    variables: ["candidateName", "jobTitle", "location", "date", "time", "companyName"],
  },
];

// Job Templates
export interface JobTemplate {
  id: string;
  name: string;
  title: string;
  category: string;
  description: string;
  requirements: string[];
  duration: string;
  salary: string;
  slots: number;
}

export const mockJobTemplates: JobTemplate[] = [
  {
    id: "jt1",
    name: "Standard Event Server",
    title: "Event Server",
    category: "Events & Hospitality",
    description: "Serve guests at events. Professional attire required.",
    requirements: ["Food Handler Certificate", "2+ years experience", "Professional attire"],
    duration: "4-6 hours",
    salary: "$25/hr",
    slots: 10,
  },
  {
    id: "jt2",
    name: "Warehouse Day Shift",
    title: "Warehouse Associate",
    category: "Logistics & Warehouse",
    description: "Loading, unloading, and organizing inventory.",
    requirements: ["Physical fitness", "Team player", "Forklift cert (preferred)"],
    duration: "8 hours",
    salary: "$22/hr",
    slots: 5,
  },
  {
    id: "jt3",
    name: "Security Guard - Night",
    title: "Security Guard - Night Shift",
    category: "Security",
    description: "Overnight security and monitoring of premises.",
    requirements: ["Security License", "Clean record", "Night shift availability"],
    duration: "12 hours",
    salary: "$28/hr",
    slots: 3,
  },
];
