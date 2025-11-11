export type ServiceCategory = 
  | 'cleaning' 
  | 'pest-control' 
  | 'maintenance' 
  | 'security' 
  | 'landscaping' 
  | 'hvac' 
  | 'plumbing' 
  | 'electrical' 
  | 'other';

export interface Assignment {
  id: string;
  title: string;
  clientName: string;
  location: string;
  category: ServiceCategory;
  description: string;
  payAmount: number;
  payType: 'fixed' | 'hourly' | 'per_unit';
  startDate: string;
  endDate?: string;
  duration: string;
  requirements: string[];
  urgent: boolean;
  status: 'open' | 'assigned' | 'in_progress' | 'completed';
  imageUrl: string;
  vacancies: number;
  totalContracts: number;
  contractValue: number;
  mrt?: string[];
  mapLocation?: {
    lat: number;
    lng: number;
  };
}
