export type AccountType = "personal" | "service";
export type AppRole = "job_seeker" | "service_provider" | "admin" | "moderator";
export type ReferralSource = "instagram" | "facebook" | "google" | "friends" | "referral" | "others";

export interface User {
  id: string;
  email: string;
  accountType: AccountType;
  role: AppRole;
  createdAt: string;
}

export interface Profile {
  id: string;
  userId: string;
  fullName: string;
  phone?: string;
  avatarUrl?: string;
  dateOfBirth?: string;
  emailVerified: boolean;
  phoneVerified: boolean;
  onboardingCompleted: boolean;
  referralSource?: ReferralSource;
  referralCode?: string;
  accountType: AccountType;
  createdAt: string;
  updatedAt: string;
  rewardPoints?: {
    current: number;
    lifetime: number;
    monthlyPoints: number;
    tier: 'Bronze' | 'Silver' | 'Gold' | 'Platinum';
  };
}

export interface ServiceProviderDetails {
  userId: string;
  companyName: string;
  businessRegistration?: string;
  companySize?: string;
  industry?: string;
  website?: string;
  description?: string;
  verified: boolean;
  verificationDate?: string;
}

export interface JobSeekerDetails {
  userId: string;
  nricType?: string;
  nricNumber?: string;
  nricVerified: boolean;
  address?: string;
  postalCode?: string;
  emergencyContactName?: string;
  emergencyContactPhone?: string;
  skills: string[];
  experienceYears?: number;
  educationLevel?: string;
  availability?: string;
  jobTypesPreference: string[];
  preferredCategories: string[];
}

export interface Session {
  user: User;
  profile: Profile;
  serviceProviderDetails?: ServiceProviderDetails;
  jobSeekerDetails?: JobSeekerDetails;
  token: string;
  expiresAt: string;
  isDemo: boolean;
}

export interface AccessCode {
  code: string;
  accountType: AccountType;
  maxUses: number;
  usesCount: number;
  expiresAt?: string;
  isActive: boolean;
}

export interface DemoSession {
  id: string;
  createdAt: string;
  expiresAt: string;
  pagesViewed: number;
  actionsAttempted: number;
}

export interface AuthContextType {
  user: User | null;
  profile: Profile | null;
  session: Session | null;
  isLoading: boolean;
  isDemo: boolean;
  isAuthenticated: boolean;
  signIn: (email: string, password: string, rememberMe?: boolean) => Promise<void>;
  signUp: (data: SignUpData) => Promise<void>;
  signOut: () => Promise<void>;
  startDemoSession: () => void;
  updateProfile: (data: Partial<Profile>) => Promise<void>;
  completeOnboarding: (referralSource?: ReferralSource, referralCode?: string) => Promise<void>;
}

export interface SignUpData {
  email: string;
  phone: string;
  password: string;
  confirmPassword?: string;
  accountType: AccountType;
  fullName?: string;
  companyName?: string;
  accessCode?: string;
  agreeToTerms?: boolean;
}
