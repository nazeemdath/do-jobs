export interface Shift {
  id: string;
  date: string;
  startTime: string;
  endTime: string;
  payRate: number;
  expectedPay: number;
  vacancies: number;
}

export interface Job {
  id: string;
  title: string;
  employer: string;
  outlet: string;
  category: 'food-beverage' | 'retail' | 'logistics' | 'cleaning' | 'full-time';
  location: string;
  distance?: string;
  mrt: string[];
  salary: number;
  salaryType: 'hourly' | 'fixed';
  totalPay: number;
  platformFee?: number;
  serviceFee?: number;
  jobType: 'full-time' | 'part-time' | 'contract' | 'temporary';
  date: string;
  time: string;
  startTime: string;
  endTime: string;
  duration: string;
  breakTime: string;
  image: string;
  images?: string[];
  description: string;
  dressCode: string;
  attireImages?: string[];
  requirements: string[];
  importantNotes?: string[];
  urgent?: boolean;
  vacancies: number;
  videoGuideUrl?: string;
  mapLocation: {
    lat: number;
    lng: number;
  };
  detailedAddress?: string;
  reportingInstructions?: {
    nearestMRT?: string;
    busStops?: string[];
    landmarks?: string[];
  };
  shifts?: Shift[];
  tags?: string[];
  isRegularShift?: boolean;
  postedBy: string;
}

export interface JobFeedback {
  id: string;
  jobId: string;
  employerId: string;
  employerName: string;
  outletName: string;
  workerName: string;
  workerAvatar?: string;
  rating: number; // 1-5 stars
  comment: string;
  workDate: string;
  position: string;
  verifiedWorker: boolean;
  helpful: number;
  createdAt: string;
  tags?: string[];
}
