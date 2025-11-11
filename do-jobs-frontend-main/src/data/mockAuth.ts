import { User, Profile, ServiceProviderDetails, JobSeekerDetails, AccessCode } from "@/types/auth";

export interface MockUser {
  id: string;
  email: string;
  password: string;
  accountType: "personal" | "service";
  role: "job_seeker" | "service_provider" | "admin";
  profile: Omit<Profile, "id" | "userId">;
  serviceProviderDetails?: Omit<ServiceProviderDetails, "userId">;
  jobSeekerDetails?: Omit<JobSeekerDetails, "userId">;
}

export const mockUsers: MockUser[] = [
  {
    id: "user-1",
    email: "john.seeker@example.com",
    password: "password123",
    accountType: "personal",
    role: "job_seeker",
    profile: {
      fullName: "John Doe",
      phone: "+65 9123 4567",
      accountType: "personal",
      emailVerified: true,
      phoneVerified: false,
      onboardingCompleted: true,
      createdAt: "2024-01-15T08:00:00Z",
      updatedAt: "2024-01-15T08:00:00Z",
      rewardPoints: {
        current: 3450,
        lifetime: 12450,
        monthlyPoints: 280,
        tier: 'Gold'
      }
    },
    jobSeekerDetails: {
      nricType: "NRIC",
      nricNumber: "S1234567A",
      nricVerified: true,
      address: "123 Orchard Road",
      postalCode: "238858",
      emergencyContactName: "Jane Doe",
      emergencyContactPhone: "+65 9876 5432",
      skills: ["Customer Service", "Food Handling", "Cash Register"],
      experienceYears: 2,
      educationLevel: "Diploma",
      availability: "Weekends",
      jobTypesPreference: ["part-time", "full-time"],
      preferredCategories: ["food-beverage", "retail"],
    },
  },
  {
    id: "user-2",
    email: "acme.services@example.com",
    password: "password123",
    accountType: "service",
    role: "service_provider",
    profile: {
      fullName: "Sarah Chen",
      phone: "+65 8234 5678",
      accountType: "service",
      emailVerified: true,
      phoneVerified: true,
      onboardingCompleted: true,
      createdAt: "2023-11-20T10:00:00Z",
      updatedAt: "2023-11-20T10:00:00Z",
    },
    serviceProviderDetails: {
      companyName: "Acme Services Pte Ltd",
      businessRegistration: "202301234A",
      companySize: "50-100",
      industry: "Retail",
      website: "https://acme-services.com",
      description: "Leading retail services provider in Singapore",
      verified: true,
      verificationDate: "2023-12-01T00:00:00Z",
    },
  },
  {
    id: "user-3",
    email: "new.user@example.com",
    password: "password123",
    accountType: "personal",
    role: "job_seeker",
    profile: {
      fullName: "Alex Tan",
      phone: "+65 9876 1234",
      accountType: "personal",
      emailVerified: false,
      phoneVerified: false,
      onboardingCompleted: false,
      createdAt: "2024-10-25T12:00:00Z",
      updatedAt: "2024-10-25T12:00:00Z",
    },
    jobSeekerDetails: {
      nricVerified: false,
      skills: [],
      jobTypesPreference: [],
      preferredCategories: [],
    },
  },
];

export const mockAccessCodes: AccessCode[] = [
  {
    code: "DEMO2024",
    accountType: "personal",
    maxUses: 100,
    usesCount: 5,
    isActive: true,
  },
  {
    code: "SERVICE2024",
    accountType: "service",
    maxUses: 50,
    usesCount: 12,
    isActive: true,
  },
  {
    code: "EARLYBIRD",
    accountType: "personal",
    maxUses: 20,
    usesCount: 18,
    isActive: true,
  },
];
