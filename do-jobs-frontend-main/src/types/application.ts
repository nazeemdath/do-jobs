export type ApplicationStatus = 
  | 'applied' 
  | 'under_review' 
  | 'interview_scheduled' 
  | 'interviewed'
  | 'offer_received' 
  | 'accepted' 
  | 'rejected' 
  | 'withdrawn';

export interface JobApplication {
  id: string;
  jobId: string;
  jobTitle: string;
  employer: string;
  location: string;
  salary: number;
  salaryType: 'hourly' | 'fixed';
  appliedDate: string;
  status: ApplicationStatus;
  lastUpdated: string;
  interviewDate?: string;
  notes?: string;
  nextStep?: string;
}
