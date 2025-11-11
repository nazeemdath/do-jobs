// Mock data for the Do Connect app

export interface StaffMember {
  id: string;
  name: string;
  email: string;
  phone: string;
  avatar?: string;
  rating: number;
  completedShifts: number;
  tags: ("favourite" | "regular" | "priority" | "banned")[];
  position?: string;
  inBanList?: boolean;
  groupIds?: string[];
}

export interface ReplacementInfo {
  originalDoerId: string;
  originalDoerName: string;
  replacementDoerId: string;
  replacementDoerName: string;
  replacementReason: string;
  replacementDate: string;
  replacementTime: string;
  requestedBy: string;
  approvedBy?: string;
  approvalDate?: string;
  replacementStatus: "pending" | "approved" | "rejected";
  notes?: string;
}

export interface Shift {
  id: string;
  staffId: string;
  staffName: string;
  date: string;
  startTime: string;
  endTime: string;
  location: string;
  status: "no-response" | "accepted" | "waiting-list" | "confirmed" | "cancelled" | "replaced" | "on-the-way" | "late" | "nearby" | "reported" | "working" | "completed" | "absent";
  checkIn?: string;
  checkOut?: string;
  gender?: "M" | "F";
  notes?: string;
  station?: string;
  manager?: string;
  event?: string;
  shiftType?: "Morning" | "Evening" | "Night";
  breakTime?: string;
  actualShiftTime?: string;
  signInTime?: string;
  signOutTime?: string;
  attendanceStatus?: "Processing" | "Signed Off" | "Completed" | "Locked";
  totalHours?: number;
  attitudeRating?: number;
  knowledgeRating?: number;
  attireRating?: number;
  ratingComment?: string;
  position?: string;
  replacementInfo?: ReplacementInfo;
  wasReplaced?: boolean;
  isReplacement?: boolean;
}

export interface Position {
  id: string;
  name: string;
}

export interface Feedback {
  id: string;
  category: "staff" | "location" | "event" | "station" | "environment" | "transport" | "canteen";
  rating: number;
  comment: string;
  date: string;
  shiftId?: string;
}

export interface Invoice {
  id: string;
  invoiceNumber: string;
  period: string;
  amount: number;
  staffCount: number;
  totalHours: number;
  status: "paid" | "pending" | "overdue";
  submittedDate: string;
  dueDate: string;
  receivedDate?: string;
}

export interface ChatMessage {
  id: string;
  sender: "user" | "staff" | "ai";
  message: string;
  timestamp: string;
  staffName?: string;
}

export interface Location {
  id: string;
  name: string;
}

export interface Station {
  id: string;
  name: string;
  locationId: string;
}

export interface Manager {
  id: string;
  name: string;
  email: string;
}

export interface Event {
  id: string;
  name: string;
  date: string;
  location: string;
}

export interface Group {
  id: string;
  name: string;
  staffIds: string[];
}

export interface AvailabilitySlot {
  date: string;
  available: boolean;
  times?: string[];
}

export interface SlotRequest {
  id: string;
  date: string;
  startTime: string;
  endTime: string;
  location: string;
  position: string;
  requestedStaffCount: number;
  assignedGroups: string[];
  assignedStaff: string[];
  notes?: string;
  station?: string;
  manager?: string;
}

export const mockStaff: StaffMember[] = [
  {
    id: "1",
    name: "Sarah Johnson",
    email: "sarah.j@email.com",
    phone: "+1 234 567 8901",
    rating: 4.8,
    completedShifts: 45,
    tags: ["favourite", "priority"],
    position: "Security Guard",
    groupIds: ["g1", "g3"],
  },
  {
    id: "2",
    name: "Michael Chen",
    email: "m.chen@email.com",
    phone: "+1 234 567 8902",
    rating: 4.5,
    completedShifts: 32,
    tags: ["regular"],
    position: "Receptionist",
    groupIds: ["g1"],
  },
  {
    id: "3",
    name: "Emily Rodriguez",
    email: "emily.r@email.com",
    phone: "+1 234 567 8903",
    rating: 4.9,
    completedShifts: 58,
    tags: ["favourite", "regular"],
    position: "VIP Host",
    groupIds: ["g1", "g3"],
  },
  {
    id: "4",
    name: "James Wilson",
    email: "james.w@email.com",
    phone: "+1 234 567 8904",
    rating: 4.2,
    completedShifts: 23,
    tags: [],
    position: "Event Coordinator",
    groupIds: ["g2"],
  },
  {
    id: "5",
    name: "Lisa Anderson",
    email: "lisa.a@email.com",
    phone: "+1 234 567 8905",
    rating: 4.7,
    completedShifts: 41,
    tags: ["regular"],
    position: "Parking Attendant",
    groupIds: ["g2", "g3"],
  },
  {
    id: "6",
    name: "David Park",
    email: "d.park@email.com",
    phone: "+1 234 567 8906",
    rating: 4.6,
    completedShifts: 35,
    tags: [],
    position: "Crowd Control",
    groupIds: ["g3"],
  },
  {
    id: "7",
    name: "Anna Smith",
    email: "a.smith@email.com",
    phone: "+1 234 567 8907",
    rating: 4.9,
    completedShifts: 52,
    tags: ["favourite"],
    position: "Security Guard",
    groupIds: ["g1", "g2"],
  },
  {
    id: "8",
    name: "Robert Taylor",
    email: "r.taylor@email.com",
    phone: "+1 234 567 8908",
    rating: 4.4,
    completedShifts: 28,
    tags: ["regular"],
    position: "Server",
    groupIds: ["g2"],
  },
  {
    id: "9",
    name: "Jessica Brown",
    email: "j.brown@email.com",
    phone: "+1 234 567 8909",
    rating: 4.7,
    completedShifts: 39,
    tags: ["favourite"],
    position: "Barman",
    groupIds: ["g1", "g3"],
  },
  {
    id: "10",
    name: "Christopher Lee",
    email: "c.lee@email.com",
    phone: "+1 234 567 8910",
    rating: 4.3,
    completedShifts: 21,
    tags: [],
    position: "Concierge",
    groupIds: ["g2"],
  },
  {
    id: "11",
    name: "Amanda White",
    email: "a.white@email.com",
    phone: "+1 234 567 8911",
    rating: 4.8,
    completedShifts: 47,
    tags: ["favourite", "priority"],
    position: "Retail Helper",
    groupIds: ["g1"],
  },
  {
    id: "12",
    name: "Daniel Martinez",
    email: "d.martinez@email.com",
    phone: "+1 234 567 8912",
    rating: 4.6,
    completedShifts: 33,
    tags: ["regular"],
    position: "Driver",
    groupIds: ["g3"],
  },
  {
    id: "13",
    name: "Sophie Garcia",
    email: "s.garcia@email.com",
    phone: "+1 234 567 8913",
    rating: 4.9,
    completedShifts: 61,
    tags: ["favourite", "regular"],
    position: "VIP Host",
    groupIds: ["g1", "g2"],
  },
  {
    id: "14",
    name: "Matthew Harris",
    email: "m.harris@email.com",
    phone: "+1 234 567 8914",
    rating: 4.1,
    completedShifts: 19,
    tags: [],
    position: "Plumber",
    groupIds: ["g2"],
  },
  {
    id: "15",
    name: "Olivia Clark",
    email: "o.clark@email.com",
    phone: "+1 234 567 8915",
    rating: 4.7,
    completedShifts: 44,
    tags: ["regular"],
    position: "Electrician",
    groupIds: ["g3"],
  },
  {
    id: "16",
    name: "William Lewis",
    email: "w.lewis@email.com",
    phone: "+1 234 567 8916",
    rating: 4.5,
    completedShifts: 30,
    tags: ["regular"],
    position: "Security Guard",
    groupIds: ["g1", "g3"],
  },
  {
    id: "17",
    name: "Emma Walker",
    email: "e.walker@email.com",
    phone: "+1 234 567 8917",
    rating: 4.8,
    completedShifts: 49,
    tags: ["favourite"],
    position: "Receptionist",
    groupIds: ["g2"],
  },
  {
    id: "18",
    name: "Noah Hall",
    email: "n.hall@email.com",
    phone: "+1 234 567 8918",
    rating: 4.4,
    completedShifts: 26,
    tags: [],
    position: "Event Coordinator",
    groupIds: ["g1"],
  },
  {
    id: "19",
    name: "Ava Allen",
    email: "a.allen@email.com",
    phone: "+1 234 567 8919",
    rating: 4.6,
    completedShifts: 36,
    tags: ["regular"],
    position: "Parking Attendant",
    groupIds: ["g2", "g3"],
  },
  {
    id: "20",
    name: "Ethan Young",
    email: "e.young@email.com",
    phone: "+1 234 567 8920",
    rating: 4.7,
    completedShifts: 42,
    tags: ["favourite"],
    position: "Crowd Control",
    groupIds: ["g3"],
  },
];

export const mockLocations: Location[] = [
  { id: "loc1", name: "Downtown Office" },
  { id: "loc2", name: "West Branch" },
  { id: "loc3", name: "North Hub" },
  { id: "loc4", name: "East Mall" },
  { id: "loc5", name: "South Convention Center" },
  { id: "loc6", name: "Central Park Plaza" },
  { id: "loc7", name: "Airport Terminal" },
  { id: "loc8", name: "Harbor View Complex" },
];

export const mockStations: Station[] = [
  { id: "st1", name: "Reception", locationId: "loc1" },
  { id: "st2", name: "Security", locationId: "loc1" },
  { id: "st3", name: "Front Desk", locationId: "loc2" },
  { id: "st4", name: "Loading Bay", locationId: "loc3" },
  { id: "st5", name: "VIP Lounge", locationId: "loc4" },
  { id: "st6", name: "Main Entrance", locationId: "loc5" },
  { id: "st7", name: "Parking Zone A", locationId: "loc6" },
  { id: "st8", name: "Gate Control", locationId: "loc7" },
  { id: "st9", name: "Information Desk", locationId: "loc8" },
];

export const mockManagers: Manager[] = [
  { id: "m1", name: "Robert Williams", email: "r.williams@email.com" },
  { id: "m2", name: "Jennifer Davis", email: "j.davis@email.com" },
  { id: "m3", name: "Thomas Brown", email: "t.brown@email.com" },
  { id: "m4", name: "Patricia Miller", email: "p.miller@email.com" },
  { id: "m5", name: "Richard Wilson", email: "r.wilson@email.com" },
];

export const mockEvents: Event[] = [
  { id: "e1", name: "Annual Conference", date: "2025-10-20", location: "Downtown Office" },
  { id: "e2", name: "Product Launch", date: "2025-10-25", location: "West Branch" },
  { id: "e3", name: "Team Building", date: "2025-11-05", location: "North Hub" },
  { id: "e4", name: "Corporate Gala", date: "2025-10-28", location: "South Convention Center" },
  { id: "e5", name: "Trade Show", date: "2025-11-02", location: "Central Park Plaza" },
  { id: "e6", name: "VIP Reception", date: "2025-11-08", location: "Harbor View Complex" },
  { id: "e7", name: "Holiday Party", date: "2025-12-15", location: "East Mall" },
  { id: "e8", name: "New Year Celebration", date: "2025-12-31", location: "South Convention Center" },
  { id: "e9", name: "Music Festival", date: "2025-11-12", location: "Central Park Plaza" },
  { id: "e10", name: "Business Summit", date: "2025-11-18", location: "Airport Terminal" },
];

export const mockGroups: Group[] = [
  { id: "g1", name: "Morning Team", staffIds: ["1", "2", "3", "11", "13", "16"] },
  { id: "g2", name: "Evening Team", staffIds: ["4", "5", "8", "10", "14", "17"] },
  { id: "g3", name: "Weekend Warriors", staffIds: ["1", "3", "5", "6", "9", "12", "15", "19", "20"] },
  { id: "g4", name: "Night Shift", staffIds: ["7", "16", "18"] },
  { id: "g5", name: "Event Specialists", staffIds: ["3", "4", "9", "13", "18"] },
];

export const mockPositions: Position[] = [
  { id: "server", name: "Server" },
  { id: "barman", name: "Barman" },
  { id: "concierge", name: "Concierge" },
  { id: "retail-helper", name: "Retail Helper" },
  { id: "driver", name: "Driver" },
  { id: "plumber", name: "Plumber" },
  { id: "electrician", name: "Electrician" },
  { id: "security-guard", name: "Security Guard" },
  { id: "receptionist", name: "Receptionist" },
];

export const mockFeedback: Feedback[] = [
  { id: "1", category: "staff", rating: 4, comment: "Professional and punctual", date: "2025-10-10", shiftId: "s1" },
  { id: "2", category: "location", rating: 5, comment: "Great venue, well organized", date: "2025-10-10", shiftId: "s1" },
  { id: "3", category: "environment", rating: 3, comment: "Could be cleaner", date: "2025-10-09", shiftId: "s2" },
  { id: "4", category: "transport", rating: 4, comment: "Good transport options provided", date: "2025-10-08", shiftId: "s3" },
  { id: "5", category: "canteen", rating: 5, comment: "Excellent food quality", date: "2025-10-08", shiftId: "s3" },
  { id: "6", category: "station", rating: 4, comment: "Well-equipped station", date: "2025-10-07", shiftId: "s4" },
  { id: "7", category: "event", rating: 5, comment: "Smooth event execution", date: "2025-10-07", shiftId: "s4" },
  { id: "8", category: "staff", rating: 5, comment: "Exceeded expectations", date: "2025-10-15", shiftId: "s5" },
  { id: "9", category: "location", rating: 4, comment: "Easy to find and access", date: "2025-10-14", shiftId: "s6" },
  { id: "10", category: "environment", rating: 5, comment: "Very comfortable working conditions", date: "2025-10-13", shiftId: "s7" },
  { id: "11", category: "transport", rating: 3, comment: "Limited parking available", date: "2025-10-12", shiftId: "s8" },
  { id: "12", category: "canteen", rating: 4, comment: "Good variety of options", date: "2025-10-11", shiftId: "s9" },
  { id: "13", category: "station", rating: 5, comment: "Modern facilities", date: "2025-10-10", shiftId: "s10" },
  { id: "14", category: "event", rating: 4, comment: "Well-coordinated event", date: "2025-10-09", shiftId: "s11" },
  { id: "15", category: "staff", rating: 3, comment: "Good but needs improvement in communication", date: "2025-10-08", shiftId: "s12" },
];

export const mockShifts: Shift[] = [
  // Replacement example - Anna Smith replacing Sarah Johnson
  {
    id: "s1",
    staffId: "7",
    staffName: "Anna Smith",
    date: "2025-11-05",
    startTime: "09:00",
    endTime: "17:00",
    location: "Downtown Office",
    status: "working",
    checkIn: "08:55",
    gender: "F",
    notes: "Replacement - covering for Sarah",
    station: "Reception",
    manager: "Robert Williams",
    event: "Annual Conference",
    shiftType: "Morning",
    actualShiftTime: "09:00 - 17:00",
    signInTime: "08:55",
    breakTime: "00:30",
    attendanceStatus: "Processing",
    totalHours: 8,
    position: "Security Guard",
    isReplacement: true,
    replacementInfo: {
      originalDoerId: "1",
      originalDoerName: "Sarah Johnson",
      replacementDoerId: "7",
      replacementDoerName: "Anna Smith",
      replacementReason: "Emergency - family matter",
      replacementDate: "2025-11-04",
      replacementTime: "14:30",
      requestedBy: "Sarah Johnson",
      approvedBy: "Admin User",
      approvalDate: "2025-11-04T14:45:00",
      replacementStatus: "approved",
      notes: "Sarah called in with family emergency. Anna was available and approved immediately."
    }
  },
  {
    id: "s2",
    staffId: "2",
    staffName: "Michael Chen",
    date: "2025-11-05",
    startTime: "10:00",
    endTime: "18:00",
    location: "West Branch",
    status: "confirmed",
    gender: "M",
    notes: "Reliable, on time",
    station: "Front Desk",
    manager: "Jennifer Davis",
    shiftType: "Morning",
    position: "Receptionist",
  },
  {
    id: "s3",
    staffId: "3",
    staffName: "Emily Rodriguez",
    date: "2025-11-05",
    startTime: "08:00",
    endTime: "16:00",
    location: "Downtown Office",
    status: "working",
    checkIn: "07:58",
    gender: "F",
    notes: "Great with customers",
    station: "Security",
    manager: "Robert Williams",
    event: "Annual Conference",
    shiftType: "Morning",
    actualShiftTime: "08:00 - 16:00",
    signInTime: "07:58",
    breakTime: "00:45",
    attendanceStatus: "Processing",
    totalHours: 8,
    position: "VIP Host",
  },
  {
    id: "s4",
    staffId: "4",
    staffName: "James Wilson",
    date: "2025-11-05",
    startTime: "14:00",
    endTime: "22:00",
    location: "North Hub",
    status: "on-the-way",
    gender: "M",
    station: "Loading Bay",
    manager: "Thomas Brown",
    shiftType: "Evening",
    position: "Event Coordinator",
  },
  {
    id: "s5",
    staffId: "9",
    staffName: "Jessica Brown",
    date: "2025-11-06",
    startTime: "18:00",
    endTime: "02:00",
    location: "East Mall",
    status: "confirmed",
    gender: "F",
    station: "VIP Lounge",
    manager: "Patricia Miller",
    shiftType: "Evening",
    position: "Barman",
  },
  
  // Replacement example 2 - Michael Chen was replaced by Emily Rodriguez (completed yesterday)
  {
    id: "s5b",
    staffId: "2",
    staffName: "Michael Chen",
    date: "2025-11-04",
    startTime: "14:00",
    endTime: "22:00",
    location: "South Convention Center",
    status: "replaced",
    gender: "M",
    notes: "Shift was replaced due to sickness",
    station: "Main Entrance",
    manager: "Thomas Brown",
    shiftType: "Evening",
    position: "Receptionist",
    wasReplaced: true,
    replacementInfo: {
      originalDoerId: "2",
      originalDoerName: "Michael Chen",
      replacementDoerId: "3",
      replacementDoerName: "Emily Rodriguez",
      replacementReason: "Sickness",
      replacementDate: "2025-10-21",
      replacementTime: "09:15",
      requestedBy: "Michael Chen",
      approvedBy: "Manager Jennifer",
      approvalDate: "2025-10-21T10:00:00",
      replacementStatus: "approved",
      notes: "Michael reported flu symptoms. Emily confirmed availability for the shift."
    }
  },
  
  // Yesterday (Nov 4)
  {
    id: "s6",
    staffId: "1",
    staffName: "Sarah Johnson",
    date: "2025-11-04",
    startTime: "09:00",
    endTime: "17:00",
    location: "Downtown Office",
    status: "completed",
    checkIn: "08:57",
    checkOut: "17:02",
    gender: "F",
    station: "Reception",
    manager: "Robert Williams",
    shiftType: "Morning",
    actualShiftTime: "09:00 - 17:00",
    signInTime: "08:57",
    signOutTime: "17:02",
    breakTime: "01:00",
    attendanceStatus: "Completed",
    totalHours: 8,
    attitudeRating: 5,
    knowledgeRating: 5,
    ratingComment: "Excellent performance",
    position: "Security Guard",
  },
  {
    id: "s7",
    staffId: "5",
    staffName: "Lisa Anderson",
    date: "2025-11-04",
    startTime: "12:00",
    endTime: "20:00",
    location: "East Mall",
    status: "completed",
    checkIn: "11:55",
    checkOut: "20:05",
    gender: "F",
    shiftType: "Evening",
    actualShiftTime: "12:00 - 20:00",
    signInTime: "11:55",
    signOutTime: "20:05",
    breakTime: "00:30",
    attendanceStatus: "Signed Off",
    totalHours: 8,
    attitudeRating: 4,
    knowledgeRating: 4,
    position: "Parking Attendant",
  },
  {
    id: "s8",
    staffId: "8",
    staffName: "Robert Taylor",
    date: "2025-11-04",
    startTime: "10:00",
    endTime: "18:00",
    location: "South Convention Center",
    status: "completed",
    checkIn: "09:58",
    checkOut: "18:10",
    gender: "M",
    station: "Main Entrance",
    manager: "Thomas Brown",
    shiftType: "Morning",
    actualShiftTime: "10:00 - 18:00",
    signInTime: "09:58",
    signOutTime: "18:10",
    breakTime: "00:45",
    attendanceStatus: "Completed",
    totalHours: 8,
    attitudeRating: 5,
    knowledgeRating: 4,
    position: "Server",
  },

  // Nov 3
  {
    id: "s9",
    staffId: "6",
    staffName: "David Park",
    date: "2025-11-03",
    startTime: "09:00",
    endTime: "17:00",
    location: "Downtown Office",
    status: "completed",
    checkIn: "09:03",
    checkOut: "17:00",
    gender: "M",
    station: "Reception",
    manager: "Robert Williams",
    event: "Annual Conference",
    shiftType: "Morning",
    actualShiftTime: "09:00 - 17:00",
    signInTime: "09:03",
    signOutTime: "17:00",
    breakTime: "00:30",
    attendanceStatus: "Locked",
    totalHours: 8,
    attitudeRating: 4,
    knowledgeRating: 4,
    position: "Crowd Control",
  },
  {
    id: "s10",
    staffId: "7",
    staffName: "Anna Smith",
    date: "2025-11-03",
    startTime: "14:00",
    endTime: "22:00",
    location: "West Branch",
    status: "completed",
    checkIn: "13:55",
    checkOut: "22:05",
    gender: "F",
    station: "Front Desk",
    manager: "Jennifer Davis",
    shiftType: "Evening",
    actualShiftTime: "14:00 - 22:00",
    signInTime: "13:55",
    signOutTime: "22:05",
    breakTime: "00:30",
    attendanceStatus: "Signed Off",
    totalHours: 8,
    attitudeRating: 5,
    knowledgeRating: 5,
    position: "Security Guard",
  },
  {
    id: "s11",
    staffId: "11",
    staffName: "Amanda White",
    date: "2025-11-03",
    startTime: "08:00",
    endTime: "16:00",
    location: "East Mall",
    status: "completed",
    checkIn: "07:55",
    checkOut: "16:00",
    gender: "F",
    station: "VIP Lounge",
    manager: "Patricia Miller",
    shiftType: "Morning",
    actualShiftTime: "08:00 - 16:00",
    signInTime: "07:55",
    signOutTime: "16:00",
    breakTime: "00:30",
    attendanceStatus: "Completed",
    totalHours: 8,
    attitudeRating: 5,
    knowledgeRating: 5,
    position: "Retail Helper",
  },

  // Nov 2
  {
    id: "s12",
    staffId: "2",
    staffName: "Michael Chen",
    date: "2025-11-02",
    startTime: "22:00",
    endTime: "06:00",
    location: "North Hub",
    status: "completed",
    checkIn: "21:55",
    checkOut: "06:10",
    gender: "M",
    station: "Security",
    manager: "Thomas Brown",
    shiftType: "Night",
    actualShiftTime: "22:00 - 06:00",
    signInTime: "21:55",
    signOutTime: "06:10",
    breakTime: "00:30",
    attendanceStatus: "Completed",
    totalHours: 8,
    attitudeRating: 4,
    knowledgeRating: 4,
    position: "Receptionist",
  },
  {
    id: "s13",
    staffId: "13",
    staffName: "Sophie Garcia",
    date: "2025-11-02",
    startTime: "09:00",
    endTime: "17:00",
    location: "Central Park Plaza",
    status: "completed",
    checkIn: "08:58",
    checkOut: "17:05",
    gender: "F",
    station: "Parking Zone A",
    manager: "Richard Wilson",
    shiftType: "Morning",
    actualShiftTime: "09:00 - 17:00",
    signInTime: "08:58",
    signOutTime: "17:05",
    breakTime: "00:45",
    attendanceStatus: "Completed",
    totalHours: 8,
    attitudeRating: 5,
    knowledgeRating: 5,
    position: "VIP Host",
  },
  
  // Nov 7
  {
    id: "s14",
    staffId: "12",
    staffName: "Daniel Martinez",
    date: "2025-11-07",
    startTime: "06:00",
    endTime: "14:00",
    location: "Airport Terminal",
    status: "completed",
    checkIn: "05:55",
    checkOut: "14:00",
    gender: "M",
    station: "Gate Control",
    manager: "Richard Wilson",
    shiftType: "Morning",
    actualShiftTime: "06:00 - 14:00",
    signInTime: "05:55",
    signOutTime: "14:00",
    breakTime: "00:30",
    attendanceStatus: "Locked",
    totalHours: 8,
    attitudeRating: 4,
    knowledgeRating: 4,
    position: "Driver",
  },
  {
    id: "s15",
    staffId: "15",
    staffName: "Olivia Clark",
    date: "2025-11-08",
    startTime: "08:00",
    endTime: "16:00",
    location: "Harbor View Complex",
    status: "completed",
    checkIn: "08:02",
    checkOut: "16:00",
    gender: "F",
    station: "Information Desk",
    manager: "Patricia Miller",
    shiftType: "Morning",
    actualShiftTime: "08:00 - 16:00",
    signInTime: "08:02",
    signOutTime: "16:00",
    breakTime: "00:30",
    attendanceStatus: "Signed Off",
    totalHours: 8,
    attitudeRating: 5,
    knowledgeRating: 4,
    position: "Electrician",
  },

  // Oct 17
  {
    id: "s16",
    staffId: "14",
    staffName: "Matthew Harris",
    date: "2025-10-17",
    startTime: "09:00",
    endTime: "17:00",
    location: "Downtown Office",
    status: "completed",
    checkIn: "09:05",
    checkOut: "17:10",
    gender: "M",
    station: "Loading Bay",
    manager: "Robert Williams",
    shiftType: "Morning",
    actualShiftTime: "09:00 - 17:00",
    signInTime: "09:05",
    signOutTime: "17:10",
    breakTime: "00:30",
    attendanceStatus: "Completed",
    totalHours: 8,
    attitudeRating: 3,
    knowledgeRating: 4,
    position: "Plumber",
  },
  {
    id: "s17",
    staffId: "16",
    staffName: "William Lewis",
    date: "2025-10-17",
    startTime: "18:00",
    endTime: "02:00",
    location: "East Mall",
    status: "completed",
    checkIn: "17:58",
    checkOut: "02:05",
    gender: "M",
    station: "VIP Lounge",
    manager: "Patricia Miller",
    shiftType: "Evening",
    actualShiftTime: "18:00 - 02:00",
    signInTime: "17:58",
    signOutTime: "02:05",
    breakTime: "00:30",
    attendanceStatus: "Completed",
    totalHours: 8,
    attitudeRating: 4,
    knowledgeRating: 4,
    position: "Security Guard",
  },

  // Future shifts - Oct 23
  {
    id: "s18",
    staffId: "17",
    staffName: "Emma Walker",
    date: "2025-10-23",
    startTime: "09:00",
    endTime: "17:00",
    location: "West Branch",
    status: "confirmed",
    gender: "F",
    station: "Front Desk",
    manager: "Jennifer Davis",
    shiftType: "Morning",
    position: "Receptionist",
  },
  {
    id: "s19",
    staffId: "18",
    staffName: "Noah Hall",
    date: "2025-10-23",
    startTime: "14:00",
    endTime: "22:00",
    location: "South Convention Center",
    status: "accepted",
    gender: "M",
    station: "Main Entrance",
    manager: "Thomas Brown",
    shiftType: "Evening",
    position: "Event Coordinator",
  },

  // Oct 24
  {
    id: "s20",
    staffId: "19",
    staffName: "Ava Allen",
    date: "2025-10-24",
    startTime: "10:00",
    endTime: "18:00",
    location: "Central Park Plaza",
    status: "waiting-list",
    gender: "F",
    station: "Parking Zone A",
    manager: "Richard Wilson",
    shiftType: "Morning",
    position: "Parking Attendant",
  },
  {
    id: "s21",
    staffId: "20",
    staffName: "Ethan Young",
    date: "2025-10-24",
    startTime: "08:00",
    endTime: "16:00",
    location: "North Hub",
    status: "confirmed",
    gender: "M",
    station: "Loading Bay",
    manager: "Thomas Brown",
    shiftType: "Morning",
    position: "Crowd Control",
  },

  // Oct 25 - Product Launch Event
  {
    id: "s22",
    staffId: "1",
    staffName: "Sarah Johnson",
    date: "2025-10-25",
    startTime: "08:00",
    endTime: "18:00",
    location: "West Branch",
    status: "confirmed",
    gender: "F",
    event: "Product Launch",
    station: "Security",
    manager: "Jennifer Davis",
    shiftType: "Morning",
    position: "Security Guard",
  },
  {
    id: "s23",
    staffId: "3",
    staffName: "Emily Rodriguez",
    date: "2025-10-25",
    startTime: "08:00",
    endTime: "18:00",
    location: "West Branch",
    status: "confirmed",
    gender: "F",
    event: "Product Launch",
    station: "VIP Lounge",
    manager: "Jennifer Davis",
    shiftType: "Morning",
    position: "VIP Host",
  },
  {
    id: "s24",
    staffId: "9",
    staffName: "Jessica Brown",
    date: "2025-10-25",
    startTime: "10:00",
    endTime: "20:00",
    location: "West Branch",
    status: "confirmed",
    gender: "F",
    event: "Product Launch",
    station: "Front Desk",
    manager: "Jennifer Davis",
    shiftType: "Morning",
    position: "Barman",
  },
  {
    id: "s25",
    staffId: "13",
    staffName: "Sophie Garcia",
    date: "2025-10-25",
    startTime: "12:00",
    endTime: "22:00",
    location: "West Branch",
    status: "accepted",
    gender: "F",
    event: "Product Launch",
    station: "Reception",
    manager: "Jennifer Davis",
    shiftType: "Evening",
    position: "VIP Host",
  },

  // Oct 26-27 Weekend
  {
    id: "s26",
    staffId: "6",
    staffName: "David Park",
    date: "2025-10-26",
    startTime: "09:00",
    endTime: "17:00",
    location: "East Mall",
    status: "confirmed",
    gender: "M",
    station: "VIP Lounge",
    manager: "Patricia Miller",
    shiftType: "Morning",
    position: "Crowd Control",
  },
  {
    id: "s27",
    staffId: "12",
    staffName: "Daniel Martinez",
    date: "2025-10-26",
    startTime: "14:00",
    endTime: "22:00",
    location: "Airport Terminal",
    status: "no-response",
    gender: "M",
    station: "Gate Control",
    manager: "Richard Wilson",
    shiftType: "Evening",
    position: "Driver",
  },
  {
    id: "s28",
    staffId: "5",
    staffName: "Lisa Anderson",
    date: "2025-10-27",
    startTime: "10:00",
    endTime: "18:00",
    location: "Central Park Plaza",
    status: "accepted",
    gender: "F",
    station: "Parking Zone A",
    manager: "Richard Wilson",
    shiftType: "Morning",
    position: "Parking Attendant",
  },

  // Oct 28 - Corporate Gala
  {
    id: "s29",
    staffId: "3",
    staffName: "Emily Rodriguez",
    date: "2025-10-28",
    startTime: "17:00",
    endTime: "01:00",
    location: "South Convention Center",
    status: "confirmed",
    gender: "F",
    event: "Corporate Gala",
    station: "VIP Lounge",
    manager: "Thomas Brown",
    shiftType: "Evening",
    position: "VIP Host",
  },
  {
    id: "s30",
    staffId: "8",
    staffName: "Robert Taylor",
    date: "2025-10-28",
    startTime: "16:00",
    endTime: "midnight",
    location: "South Convention Center",
    status: "confirmed",
    gender: "M",
    event: "Corporate Gala",
    station: "Main Entrance",
    manager: "Thomas Brown",
    shiftType: "Evening",
    position: "Server",
  },

  // Nov 9
  {
    id: "s31",
    staffId: "1",
    staffName: "Sarah Johnson",
    date: "2025-11-09",
    startTime: "09:00",
    endTime: "17:00",
    location: "Downtown Office",
    status: "completed",
    checkIn: "08:58",
    checkOut: "17:05",
    gender: "F",
    station: "Reception",
    manager: "Robert Williams",
    shiftType: "Morning",
    actualShiftTime: "09:00 - 17:00",
    signInTime: "08:58",
    signOutTime: "17:05",
    breakTime: "01:00",
    attendanceStatus: "Completed",
    totalHours: 8,
    attitudeRating: 5,
    knowledgeRating: 5,
    ratingComment: "Outstanding performance",
    position: "Security Guard",
  },
  {
    id: "s32",
    staffId: "11",
    staffName: "Amanda White",
    date: "2025-11-09",
    startTime: "10:00",
    endTime: "18:00",
    location: "East Mall",
    status: "completed",
    checkIn: "09:55",
    checkOut: "18:00",
    gender: "F",
    station: "VIP Lounge",
    manager: "Patricia Miller",
    shiftType: "Morning",
    actualShiftTime: "10:00 - 18:00",
    signInTime: "09:55",
    signOutTime: "18:00",
    breakTime: "00:30",
    attendanceStatus: "Signed Off",
    totalHours: 8,
    attitudeRating: 5,
    knowledgeRating: 4,
    position: "Retail Helper",
  },
  {
    id: "s33",
    staffId: "16",
    staffName: "William Lewis",
    date: "2025-11-09",
    startTime: "14:00",
    endTime: "22:00",
    location: "North Hub",
    status: "completed",
    checkIn: "13:57",
    checkOut: "22:03",
    gender: "M",
    station: "Loading Bay",
    manager: "Thomas Brown",
    shiftType: "Evening",
    actualShiftTime: "14:00 - 22:00",
    signInTime: "13:57",
    signOutTime: "22:03",
    breakTime: "00:45",
    attendanceStatus: "Completed",
    totalHours: 8,
    attitudeRating: 4,
    knowledgeRating: 4,
    position: "Security Guard",
  },

  // Nov 10 - TODAY
  {
    id: "s34",
    staffId: "2",
    staffName: "Michael Chen",
    date: "2025-11-10",
    startTime: "08:00",
    endTime: "16:00",
    location: "West Branch",
    status: "working",
    checkIn: "07:55",
    gender: "M",
    station: "Front Desk",
    manager: "Jennifer Davis",
    shiftType: "Morning",
    actualShiftTime: "08:00 - 16:00",
    signInTime: "07:55",
    breakTime: "00:30",
    attendanceStatus: "Processing",
    position: "Receptionist",
  },
  {
    id: "s35",
    staffId: "3",
    staffName: "Emily Rodriguez",
    date: "2025-11-10",
    startTime: "09:00",
    endTime: "17:00",
    location: "Downtown Office",
    status: "working",
    checkIn: "08:58",
    gender: "F",
    station: "Security",
    manager: "Robert Williams",
    shiftType: "Morning",
    actualShiftTime: "09:00 - 17:00",
    signInTime: "08:58",
    breakTime: "00:30",
    attendanceStatus: "Processing",
    position: "VIP Host",
  },
  {
    id: "s36",
    staffId: "7",
    staffName: "Anna Smith",
    date: "2025-11-10",
    startTime: "09:00",
    endTime: "17:00",
    location: "Central Park Plaza",
    status: "working",
    checkIn: "09:02",
    gender: "F",
    station: "Parking Zone A",
    manager: "Richard Wilson",
    shiftType: "Morning",
    actualShiftTime: "09:00 - 17:00",
    signInTime: "09:02",
    breakTime: "00:30",
    attendanceStatus: "Processing",
    position: "Security Guard",
  },
  {
    id: "s37",
    staffId: "13",
    staffName: "Sophie Garcia",
    date: "2025-11-10",
    startTime: "10:00",
    endTime: "18:00",
    location: "East Mall",
    status: "on-the-way",
    gender: "F",
    station: "VIP Lounge",
    manager: "Patricia Miller",
    shiftType: "Morning",
    position: "VIP Host",
  },
  {
    id: "s38",
    staffId: "5",
    staffName: "Lisa Anderson",
    date: "2025-11-10",
    startTime: "14:00",
    endTime: "22:00",
    location: "Airport Terminal",
    status: "confirmed",
    gender: "F",
    station: "Gate Control",
    manager: "Richard Wilson",
    shiftType: "Evening",
    position: "Parking Attendant",
  },
  {
    id: "s39",
    staffId: "9",
    staffName: "Jessica Brown",
    date: "2025-11-10",
    startTime: "18:00",
    endTime: "02:00",
    location: "South Convention Center",
    status: "confirmed",
    gender: "F",
    station: "Main Entrance",
    manager: "Thomas Brown",
    shiftType: "Evening",
    position: "Barman",
  },

  // Nov 11
  {
    id: "s40",
    staffId: "4",
    staffName: "James Wilson",
    date: "2025-11-11",
    startTime: "09:00",
    endTime: "17:00",
    location: "Harbor View Complex",
    status: "confirmed",
    gender: "M",
    station: "Information Desk",
    manager: "Patricia Miller",
    shiftType: "Morning",
    position: "Event Coordinator",
  },
  {
    id: "s41",
    staffId: "6",
    staffName: "David Park",
    date: "2025-11-11",
    startTime: "10:00",
    endTime: "18:00",
    location: "Downtown Office",
    status: "accepted",
    gender: "M",
    station: "Reception",
    manager: "Robert Williams",
    shiftType: "Morning",
    position: "Crowd Control",
  },
  {
    id: "s42",
    staffId: "12",
    staffName: "Daniel Martinez",
    date: "2025-11-11",
    startTime: "08:00",
    endTime: "16:00",
    location: "North Hub",
    status: "confirmed",
    gender: "M",
    station: "Loading Bay",
    manager: "Thomas Brown",
    shiftType: "Morning",
    position: "Driver",
  },

  // Nov 12 - Music Festival
  {
    id: "s43",
    staffId: "1",
    staffName: "Sarah Johnson",
    date: "2025-11-12",
    startTime: "10:00",
    endTime: "22:00",
    location: "Central Park Plaza",
    status: "confirmed",
    gender: "F",
    event: "Music Festival",
    station: "Main Entrance",
    manager: "Richard Wilson",
    shiftType: "Morning",
    position: "Security Guard",
  },
  {
    id: "s44",
    staffId: "3",
    staffName: "Emily Rodriguez",
    date: "2025-11-12",
    startTime: "10:00",
    endTime: "22:00",
    location: "Central Park Plaza",
    status: "confirmed",
    gender: "F",
    event: "Music Festival",
    station: "VIP Lounge",
    manager: "Richard Wilson",
    shiftType: "Morning",
    position: "VIP Host",
  },
  {
    id: "s45",
    staffId: "20",
    staffName: "Ethan Young",
    date: "2025-11-12",
    startTime: "10:00",
    endTime: "22:00",
    location: "Central Park Plaza",
    status: "confirmed",
    gender: "M",
    event: "Music Festival",
    station: "Crowd Control",
    manager: "Richard Wilson",
    shiftType: "Morning",
    position: "Crowd Control",
  },
  {
    id: "s46",
    staffId: "15",
    staffName: "Olivia Clark",
    date: "2025-11-12",
    startTime: "12:00",
    endTime: "midnight",
    location: "Central Park Plaza",
    status: "waiting-list",
    gender: "F",
    event: "Music Festival",
    station: "Parking Zone A",
    manager: "Richard Wilson",
    shiftType: "Evening",
    position: "Electrician",
  },

  // Nov 13
  {
    id: "s47",
    staffId: "17",
    staffName: "Emma Walker",
    date: "2025-11-13",
    startTime: "09:00",
    endTime: "17:00",
    location: "West Branch",
    status: "confirmed",
    gender: "F",
    station: "Front Desk",
    manager: "Jennifer Davis",
    shiftType: "Morning",
    position: "Receptionist",
  },
  {
    id: "s48",
    staffId: "8",
    staffName: "Robert Taylor",
    date: "2025-11-13",
    startTime: "14:00",
    endTime: "22:00",
    location: "East Mall",
    status: "accepted",
    gender: "M",
    station: "VIP Lounge",
    manager: "Patricia Miller",
    shiftType: "Evening",
    position: "Server",
  },

  // Nov 14
  {
    id: "s49",
    staffId: "10",
    staffName: "Christopher Lee",
    date: "2025-11-14",
    startTime: "08:00",
    endTime: "16:00",
    location: "Downtown Office",
    status: "confirmed",
    gender: "M",
    station: "Reception",
    manager: "Robert Williams",
    shiftType: "Morning",
    position: "Concierge",
  },
  {
    id: "s50",
    staffId: "19",
    staffName: "Ava Allen",
    date: "2025-11-14",
    startTime: "10:00",
    endTime: "18:00",
    location: "Airport Terminal",
    status: "confirmed",
    gender: "F",
    station: "Gate Control",
    manager: "Richard Wilson",
    shiftType: "Morning",
    position: "Parking Attendant",
  },

  // Nov 15
  {
    id: "s51",
    staffId: "14",
    staffName: "Matthew Harris",
    date: "2025-11-15",
    startTime: "09:00",
    endTime: "17:00",
    location: "North Hub",
    status: "no-response",
    gender: "M",
    station: "Loading Bay",
    manager: "Thomas Brown",
    shiftType: "Morning",
    position: "Plumber",
  },
  {
    id: "s52",
    staffId: "18",
    staffName: "Noah Hall",
    date: "2025-11-15",
    startTime: "18:00",
    endTime: "02:00",
    location: "South Convention Center",
    status: "confirmed",
    gender: "M",
    station: "Main Entrance",
    manager: "Thomas Brown",
    shiftType: "Evening",
    position: "Event Coordinator",
  },
];

export const mockInvoices: Invoice[] = [
  {
    id: "inv1",
    invoiceNumber: "INV-2025-001",
    period: "Sep 1-7, 2025",
    amount: 11250,
    staffCount: 14,
    totalHours: 298,
    status: "paid",
    submittedDate: "2025-09-08",
    dueDate: "2025-09-15",
    receivedDate: "2025-09-14",
  },
  {
    id: "inv2",
    invoiceNumber: "INV-2025-002",
    period: "Sep 8-14, 2025",
    amount: 15800,
    staffCount: 16,
    totalHours: 422,
    status: "paid",
    submittedDate: "2025-09-15",
    dueDate: "2025-09-22",
    receivedDate: "2025-09-21",
  },
  {
    id: "inv3",
    invoiceNumber: "INV-2025-003",
    period: "Sep 15-21, 2025",
    amount: 18200,
    staffCount: 18,
    totalHours: 486,
    status: "paid",
    submittedDate: "2025-09-22",
    dueDate: "2025-09-29",
    receivedDate: "2025-09-28",
  },
  {
    id: "inv4",
    invoiceNumber: "INV-2025-004",
    period: "Sep 22-28, 2025",
    amount: 16500,
    staffCount: 17,
    totalHours: 440,
    status: "pending",
    submittedDate: "2025-09-29",
    dueDate: "2025-10-06",
  },
  {
    id: "inv5",
    invoiceNumber: "INV-2025-005",
    period: "Sep 29-Oct 5, 2025",
    amount: 19000,
    staffCount: 19,
    totalHours: 507,
    status: "pending",
    submittedDate: "2025-10-06",
    dueDate: "2025-10-13",
  },
  {
    id: "inv6",
    invoiceNumber: "INV-2025-006",
    period: "Oct 6-12, 2025",
    amount: 14700,
    staffCount: 15,
    totalHours: 392,
    status: "overdue",
    submittedDate: "2025-10-13",
    dueDate: "2025-10-20",
  },
  {
    id: "inv7",
    invoiceNumber: "INV-2025-007",
    period: "Oct 13-19, 2025",
    amount: 17800,
    staffCount: 18,
    totalHours: 475,
    status: "pending",
    submittedDate: "2025-10-20",
    dueDate: "2025-10-27",
  },
  {
    id: "inv8",
    invoiceNumber: "INV-2025-008",
    period: "Oct 20-26, 2025",
    amount: 13400,
    staffCount: 14,
    totalHours: 357,
    status: "pending",
    submittedDate: "2025-10-27",
    dueDate: "2025-11-03",
  },
  {
    id: "inv9",
    invoiceNumber: "INV-2025-009",
    period: "Oct 29-Nov 4, 2025",
    amount: 12900,
    staffCount: 16,
    totalHours: 344,
    status: "pending",
    submittedDate: "2025-11-05",
    dueDate: "2025-11-12",
  },
];

export const mockChatMessages: ChatMessage[] = [
  {
    id: "c1",
    sender: "staff",
    staffName: "Sarah Johnson",
    message: "I'm running 5 minutes late, traffic is heavy",
    timestamp: "08:50",
  },
  {
    id: "c2",
    sender: "ai",
    message: "Thanks for the update, Sarah. I've notified the manager. Please check in as soon as you arrive.",
    timestamp: "08:51",
  },
  {
    id: "c3",
    sender: "staff",
    staffName: "Michael Chen",
    message: "Where is my shift today?",
    timestamp: "09:15",
  },
  {
    id: "c4",
    sender: "ai",
    message: "Hi Michael! Your shift today is at West Branch, 10:00 AM - 6:00 PM. Location: 123 West St.",
    timestamp: "09:15",
  },
];

export const getStaffAvailability = (staffId: string): AvailabilitySlot[] => {
  const today = new Date();
  const slots: AvailabilitySlot[] = [];
  
  for (let i = 0; i < 14; i++) {
    const date = new Date(today);
    date.setDate(date.getDate() + i);
    const dateStr = date.toISOString().split('T')[0];
    
    // Mock availability pattern
    const isAvailable = Math.random() > 0.3;
    slots.push({
      date: dateStr,
      available: isAvailable,
      times: isAvailable ? ["09:00-17:00", "14:00-22:00"] : undefined,
    });
  }
  
  return slots;
};

export const getDashboardStats = () => {
  const today = new Date().toISOString().split('T')[0];
  const todayShifts = mockShifts.filter((s) => s.date === today);
  const completedShifts = mockShifts.filter((s) => s.status === "completed");
  
  return {
    activeStaff: todayShifts.filter((s) => s.status === "working" || s.status === "reported").length,
    pendingRequests: 3,
    todayShifts: todayShifts.length,
    dueInvoices: mockInvoices.filter((i) => i.status === "pending").length,
    totalStaff: mockStaff.length,
    shiftsInProgress: todayShifts.filter((s) => s.status === "working").length,
    totalRequestedThisWeek: 42,
    rehireRate: 75,
    noShowRate: 8,
    unpaidInvoices: 2,
    totalHoursThisMonth: 2450,
    completedThisWeek: completedShifts.length,
    confirmedVsRequested: { confirmed: 38, requested: 42 },
  };
};

export const generateDateRange = (daysBack: number, daysForward: number): string[] => {
  const today = new Date();
  const dates: string[] = [];
  
  for (let i = -daysBack; i <= daysForward; i++) {
    const date = new Date(today);
    date.setDate(date.getDate() + i);
    dates.push(date.toISOString().split('T')[0]);
  }
  
  return dates;
};

// Transport Details
export interface Transport {
  id: string;
  staffId: string;
  staffName: string;
  date: string;
  pickupLocation: string;
  pickupTime: string;
  dropoffLocation: string;
  dropoffTime: string;
  vehicleType: "Shuttle" | "Taxi" | "Private Car";
  driver: string;
  vehicleNumber: string;
  status: "scheduled" | "in-transit" | "completed" | "cancelled";
  passengers?: number;
  notes?: string;
}

export const mockTransport: Transport[] = [
  {
    id: "t1",
    staffId: "1",
    staffName: "Sarah Johnson",
    date: "2025-10-22",
    pickupLocation: "Yishun MRT",
    pickupTime: "08:00",
    dropoffLocation: "Downtown Office",
    dropoffTime: "08:30",
    vehicleType: "Shuttle",
    driver: "John Driver",
    vehicleNumber: "SGX1234A",
    status: "completed",
    passengers: 4,
  },
  {
    id: "t2",
    staffId: "2",
    staffName: "Michael Chen",
    date: "2025-10-22",
    pickupLocation: "Tampines Hub",
    pickupTime: "09:15",
    dropoffLocation: "West Branch",
    dropoffTime: "09:50",
    vehicleType: "Taxi",
    driver: "Mary Tan",
    vehicleNumber: "SHB5678Z",
    status: "in-transit",
    passengers: 1,
  },
  {
    id: "t3",
    staffId: "4",
    staffName: "James Wilson",
    date: "2025-10-22",
    pickupLocation: "Jurong East",
    pickupTime: "13:30",
    dropoffLocation: "North Hub",
    dropoffTime: "14:00",
    vehicleType: "Private Car",
    driver: "David Lee",
    vehicleNumber: "SKL9012B",
    status: "scheduled",
    passengers: 2,
    notes: "VIP transport",
  },
];

// Notifications
export interface Notification {
  id: string;
  type: "shift" | "payment" | "message" | "alert" | "update";
  title: string;
  message: string;
  timestamp: string;
  read: boolean;
  actionUrl?: string;
  priority: "low" | "medium" | "high";
}

export const mockNotifications: Notification[] = [
  {
    id: "n1",
    type: "shift",
    title: "New Shift Assigned",
    message: "You have been assigned to Downtown Office on Oct 25",
    timestamp: "2025-10-22T10:30:00",
    read: false,
    priority: "high",
  },
  {
    id: "n2",
    type: "payment",
    title: "Payment Received",
    message: "Your payment of $850 has been processed",
    timestamp: "2025-10-22T09:15:00",
    read: false,
    priority: "medium",
  },
  {
    id: "n3",
    type: "message",
    title: "Message from Manager",
    message: "Robert Williams sent you a message",
    timestamp: "2025-10-21T16:45:00",
    read: true,
    priority: "medium",
  },
  {
    id: "n4",
    type: "alert",
    title: "Shift Reminder",
    message: "Your shift starts in 2 hours at West Branch",
    timestamp: "2025-10-22T08:00:00",
    read: true,
    priority: "high",
  },
  {
    id: "n5",
    type: "update",
    title: "Schedule Update",
    message: "Tomorrow's shift location has been changed",
    timestamp: "2025-10-21T14:20:00",
    read: true,
    priority: "low",
  },
];

// User Profile
export interface UserProfile {
  id: string;
  name: string;
  email: string;
  phone: string;
  avatar?: string;
  role: "staff" | "manager" | "admin";
  rating: number;
  completedShifts: number;
  joinDate: string;
  address?: string;
  emergencyContact?: {
    name: string;
    phone: string;
    relationship: string;
  };
  certifications?: string[];
  skills?: string[];
  bankDetails?: {
    accountName: string;
    accountNumber: string;
    bankName: string;
  };
}

export const mockUserProfile: UserProfile = {
  id: "u1",
  name: "Sarah Johnson",
  email: "sarah.j@email.com",
  phone: "+65 9123 4567",
  role: "staff",
  rating: 4.8,
  completedShifts: 45,
  joinDate: "2024-03-15",
  address: "123 Orchard Road, #05-01, Singapore 238858",
  emergencyContact: {
    name: "John Johnson",
    phone: "+65 9234 5678",
    relationship: "Spouse",
  },
  certifications: ["Food Handler Certificate", "First Aid Certified", "Security License"],
  skills: ["Customer Service", "Event Management", "Crowd Control", "VIP Handling"],
  bankDetails: {
    accountName: "Sarah Johnson",
    accountNumber: "1234567890",
    bankName: "DBS Bank",
  },
};

// Inventory Management
export interface InventoryItem {
  id: string;
  name: string;
  category: "Equipment" | "Supplies" | "Uniform" | "Safety";
  quantity: number;
  minThreshold: number;
  location: string;
  lastRestocked: string;
  status: "in-stock" | "low-stock" | "out-of-stock";
  assignedTo?: string[];
}

export const mockInventory: InventoryItem[] = [
  {
    id: "inv1",
    name: "Walkie Talkies",
    category: "Equipment",
    quantity: 25,
    minThreshold: 10,
    location: "Downtown Office",
    lastRestocked: "2025-10-15",
    status: "in-stock",
    assignedTo: ["1", "3", "7"],
  },
  {
    id: "inv2",
    name: "Safety Vests",
    category: "Safety",
    quantity: 8,
    minThreshold: 15,
    location: "West Branch",
    lastRestocked: "2025-10-10",
    status: "low-stock",
  },
  {
    id: "inv3",
    name: "Uniforms - Size M",
    category: "Uniform",
    quantity: 0,
    minThreshold: 5,
    location: "North Hub",
    lastRestocked: "2025-09-28",
    status: "out-of-stock",
  },
  {
    id: "inv4",
    name: "First Aid Kits",
    category: "Safety",
    quantity: 12,
    minThreshold: 8,
    location: "Central Park Plaza",
    lastRestocked: "2025-10-18",
    status: "in-stock",
  },
  {
    id: "inv5",
    name: "Clipboards",
    category: "Supplies",
    quantity: 30,
    minThreshold: 10,
    location: "Downtown Office",
    lastRestocked: "2025-10-12",
    status: "in-stock",
  },
];

// Analytics Data
export interface AnalyticsData {
  date: string;
  shiftsCompleted: number;
  staffUtilization: number;
  averageRating: number;
  revenue: number;
  attendance: number;
}

export const mockAnalytics: AnalyticsData[] = [
  { date: "2025-10-15", shiftsCompleted: 24, staffUtilization: 85, averageRating: 4.6, revenue: 4800, attendance: 92 },
  { date: "2025-10-16", shiftsCompleted: 28, staffUtilization: 90, averageRating: 4.7, revenue: 5600, attendance: 95 },
  { date: "2025-10-17", shiftsCompleted: 22, staffUtilization: 78, averageRating: 4.5, revenue: 4400, attendance: 88 },
  { date: "2025-10-18", shiftsCompleted: 30, staffUtilization: 88, averageRating: 4.8, revenue: 6000, attendance: 94 },
  { date: "2025-10-19", shiftsCompleted: 26, staffUtilization: 82, averageRating: 4.6, revenue: 5200, attendance: 90 },
  { date: "2025-10-20", shiftsCompleted: 25, staffUtilization: 80, averageRating: 4.7, revenue: 5000, attendance: 91 },
  { date: "2025-10-21", shiftsCompleted: 27, staffUtilization: 86, averageRating: 4.6, revenue: 5400, attendance: 93 },
];

// Assignment Templates
export interface AssignmentTemplate {
  id: string;
  name: string;
  description: string;
  positions: { position: string; count: number }[];
  duration: string;
  preferredGroups?: string[];
  requirements?: string[];
}

export const mockAssignmentTemplates: AssignmentTemplate[] = [
  {
    id: "at1",
    name: "Conference Event",
    description: "Standard setup for conference events",
    positions: [
      { position: "Security Guard", count: 4 },
      { position: "Receptionist", count: 2 },
      { position: "VIP Host", count: 2 },
    ],
    duration: "8 hours",
    preferredGroups: ["g1", "g3"],
    requirements: ["Professional attire", "Customer service experience"],
  },
  {
    id: "at2",
    name: "Night Shift Coverage",
    description: "Overnight security and monitoring",
    positions: [
      { position: "Security Guard", count: 6 },
      { position: "Concierge", count: 1 },
    ],
    duration: "12 hours",
    preferredGroups: ["g4"],
    requirements: ["Security license", "Night shift experience"],
  },
  {
    id: "at3",
    name: "VIP Event",
    description: "High-profile event with VIP guests",
    positions: [
      { position: "VIP Host", count: 4 },
      { position: "Security Guard", count: 3 },
      { position: "Barman", count: 2 },
      { position: "Server", count: 4 },
    ],
    duration: "6 hours",
    preferredGroups: ["g5"],
    requirements: ["Formal attire", "VIP handling experience", "Excellent communication"],
  },
];

export const mockSlotRequests: SlotRequest[] = [
  {
    id: "req1",
    date: "2025-11-05",
    startTime: "09:00",
    endTime: "17:00",
    location: "Downtown Office",
    position: "Security Guard",
    requestedStaffCount: 3,
    assignedGroups: ["g1"],
    assignedStaff: ["1", "3"],
    station: "Reception",
    manager: "Robert Williams",
    notes: "Annual Conference - need experienced staff",
  },
  {
    id: "req2",
    date: "2025-11-05",
    startTime: "10:00",
    endTime: "18:00",
    location: "West Branch",
    position: "Receptionist",
    requestedStaffCount: 2,
    assignedGroups: ["g1"],
    assignedStaff: ["2"],
    station: "Front Desk",
    manager: "Jennifer Davis",
  },
  {
    id: "req3",
    date: "2025-11-05",
    startTime: "14:00",
    endTime: "22:00",
    location: "North Hub",
    position: "Event Coordinator",
    requestedStaffCount: 2,
    assignedGroups: ["g2"],
    assignedStaff: ["4"],
    station: "Loading Bay",
    manager: "Thomas Brown",
  },
  {
    id: "req4",
    date: "2025-11-06",
    startTime: "18:00",
    endTime: "02:00",
    location: "East Mall",
    position: "Barman",
    requestedStaffCount: 1,
    assignedGroups: [],
    assignedStaff: ["9"],
    station: "VIP Lounge",
    manager: "Patricia Miller",
  },
  {
    id: "req5",
    date: "2025-11-06",
    startTime: "09:00",
    endTime: "17:00",
    location: "West Branch",
    position: "Receptionist",
    requestedStaffCount: 2,
    assignedGroups: ["g2"],
    assignedStaff: ["17"],
    station: "Front Desk",
    manager: "Jennifer Davis",
  },
  {
    id: "req6",
    date: "2025-11-07",
    startTime: "14:00",
    endTime: "22:00",
    location: "South Convention Center",
    position: "Event Coordinator",
    requestedStaffCount: 3,
    assignedGroups: ["g5"],
    assignedStaff: ["18"],
    station: "Main Entrance",
    manager: "Thomas Brown",
  },
  {
    id: "req7",
    date: "2025-11-08",
    startTime: "08:00",
    endTime: "18:00",
    location: "West Branch",
    position: "VIP Host",
    requestedStaffCount: 5,
    assignedGroups: ["g1", "g5"],
    assignedStaff: ["1", "3", "9", "13"],
    station: "VIP Lounge",
    manager: "Jennifer Davis",
    notes: "Product Launch - High profile event",
  },
  {
    id: "req8",
    date: "2025-11-09",
    startTime: "16:00",
    endTime: "01:00",
    location: "South Convention Center",
    position: "Server",
    requestedStaffCount: 4,
    assignedGroups: ["g2"],
    assignedStaff: ["3", "8"],
    station: "Main Entrance",
    manager: "Thomas Brown",
    notes: "Corporate Gala - Formal dress code required",
  },
  // Nov 10 - TODAY
  {
    id: "req9",
    date: "2025-11-10",
    startTime: "08:00",
    endTime: "16:00",
    location: "West Branch",
    position: "Receptionist",
    requestedStaffCount: 2,
    assignedGroups: ["g1"],
    assignedStaff: ["2"],
    station: "Front Desk",
    manager: "Jennifer Davis",
    notes: "Regular operations",
  },
  {
    id: "req10",
    date: "2025-11-10",
    startTime: "09:00",
    endTime: "17:00",
    location: "Downtown Office",
    position: "VIP Host",
    requestedStaffCount: 2,
    assignedGroups: ["g1"],
    assignedStaff: ["3"],
    station: "Security",
    manager: "Robert Williams",
  },
  {
    id: "req11",
    date: "2025-11-10",
    startTime: "09:00",
    endTime: "17:00",
    location: "Central Park Plaza",
    position: "Security Guard",
    requestedStaffCount: 3,
    assignedGroups: ["g3"],
    assignedStaff: ["7"],
    station: "Parking Zone A",
    manager: "Richard Wilson",
  },
  {
    id: "req12",
    date: "2025-11-10",
    startTime: "10:00",
    endTime: "18:00",
    location: "East Mall",
    position: "VIP Host",
    requestedStaffCount: 2,
    assignedGroups: ["g5"],
    assignedStaff: ["13"],
    station: "VIP Lounge",
    manager: "Patricia Miller",
  },
  {
    id: "req13",
    date: "2025-11-10",
    startTime: "14:00",
    endTime: "22:00",
    location: "Airport Terminal",
    position: "Parking Attendant",
    requestedStaffCount: 2,
    assignedGroups: ["g2"],
    assignedStaff: ["5"],
    station: "Gate Control",
    manager: "Richard Wilson",
  },
  {
    id: "req14",
    date: "2025-11-10",
    startTime: "18:00",
    endTime: "02:00",
    location: "South Convention Center",
    position: "Barman",
    requestedStaffCount: 3,
    assignedGroups: ["g2"],
    assignedStaff: ["9"],
    station: "Main Entrance",
    manager: "Thomas Brown",
  },
  // Nov 11
  {
    id: "req15",
    date: "2025-11-11",
    startTime: "09:00",
    endTime: "17:00",
    location: "Harbor View Complex",
    position: "Event Coordinator",
    requestedStaffCount: 2,
    assignedGroups: ["g5"],
    assignedStaff: ["4"],
    station: "Information Desk",
    manager: "Patricia Miller",
  },
  {
    id: "req16",
    date: "2025-11-11",
    startTime: "10:00",
    endTime: "18:00",
    location: "Downtown Office",
    position: "Crowd Control",
    requestedStaffCount: 3,
    assignedGroups: ["g3"],
    assignedStaff: ["6"],
    station: "Reception",
    manager: "Robert Williams",
  },
  {
    id: "req17",
    date: "2025-11-11",
    startTime: "08:00",
    endTime: "16:00",
    location: "North Hub",
    position: "Driver",
    requestedStaffCount: 4,
    assignedGroups: ["g2"],
    assignedStaff: ["12"],
    station: "Loading Bay",
    manager: "Thomas Brown",
  },
  // Nov 12 - Music Festival
  {
    id: "req18",
    date: "2025-11-12",
    startTime: "10:00",
    endTime: "22:00",
    location: "Central Park Plaza",
    position: "Security Guard",
    requestedStaffCount: 8,
    assignedGroups: ["g1", "g3"],
    assignedStaff: ["1", "3", "20"],
    station: "Main Entrance",
    manager: "Richard Wilson",
    notes: "Music Festival - Large crowd expected",
  },
  {
    id: "req19",
    date: "2025-11-12",
    startTime: "12:00",
    endTime: "midnight",
    location: "Central Park Plaza",
    position: "Electrician",
    requestedStaffCount: 2,
    assignedGroups: [],
    assignedStaff: ["15"],
    station: "Parking Zone A",
    manager: "Richard Wilson",
    notes: "Music Festival - Technical support",
  },
  // Nov 13
  {
    id: "req20",
    date: "2025-11-13",
    startTime: "09:00",
    endTime: "17:00",
    location: "West Branch",
    position: "Receptionist",
    requestedStaffCount: 3,
    assignedGroups: ["g1"],
    assignedStaff: ["17"],
    station: "Front Desk",
    manager: "Jennifer Davis",
  },
  {
    id: "req21",
    date: "2025-11-13",
    startTime: "14:00",
    endTime: "22:00",
    location: "East Mall",
    position: "Server",
    requestedStaffCount: 4,
    assignedGroups: ["g2"],
    assignedStaff: ["8"],
    station: "VIP Lounge",
    manager: "Patricia Miller",
  },
  // Nov 14
  {
    id: "req22",
    date: "2025-11-14",
    startTime: "08:00",
    endTime: "16:00",
    location: "Downtown Office",
    position: "Concierge",
    requestedStaffCount: 2,
    assignedGroups: ["g1"],
    assignedStaff: ["10"],
    station: "Reception",
    manager: "Robert Williams",
  },
  {
    id: "req23",
    date: "2025-11-14",
    startTime: "10:00",
    endTime: "18:00",
    location: "Airport Terminal",
    position: "Parking Attendant",
    requestedStaffCount: 3,
    assignedGroups: ["g2", "g3"],
    assignedStaff: ["19"],
    station: "Gate Control",
    manager: "Richard Wilson",
  },
  // Nov 15
  {
    id: "req24",
    date: "2025-11-15",
    startTime: "09:00",
    endTime: "17:00",
    location: "North Hub",
    position: "Plumber",
    requestedStaffCount: 2,
    assignedGroups: [],
    assignedStaff: ["14"],
    station: "Loading Bay",
    manager: "Thomas Brown",
    notes: "Maintenance work scheduled",
  },
  {
    id: "req25",
    date: "2025-11-15",
    startTime: "18:00",
    endTime: "02:00",
    location: "South Convention Center",
    position: "Event Coordinator",
    requestedStaffCount: 4,
    assignedGroups: ["g5"],
    assignedStaff: ["18"],
    station: "Main Entrance",
    manager: "Thomas Brown",
  },
];
