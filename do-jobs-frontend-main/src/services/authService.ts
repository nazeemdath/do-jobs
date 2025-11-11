import { mockUsers, mockAccessCodes, MockUser } from "@/data/mockAuth";
import {
  User,
  Profile,
  Session,
  AccessCode,
  SignUpData,
  ServiceProviderDetails,
  JobSeekerDetails,
} from "@/types/auth";
import {
  generateToken,
  generateSessionExpiry,
  sanitizeEmail,
  generateUserId,
} from "@/lib/auth";
import { storage } from "@/lib/storage";

// Store registered users in memory (in addition to localStorage)
let registeredUsers: MockUser[] = [...mockUsers];

export const authService = {
  // Sign In
  signIn: async (
    email: string,
    password: string,
    rememberMe: boolean = false
  ): Promise<Session> => {
    // Simulate API delay
    await new Promise((resolve) => setTimeout(resolve, 500));

    const sanitizedEmail = sanitizeEmail(email);

    // Find user in registered users
    const user = registeredUsers.find((u) => u.email === sanitizedEmail);

    if (!user) {
      throw new Error("Invalid email or password");
    }

    if (user.password !== password) {
      throw new Error("Invalid email or password");
    }

    // Create session
    const session: Session = {
      user: {
        id: user.id,
        email: user.email,
        accountType: user.accountType,
        role: user.role,
        createdAt: user.profile.createdAt,
      },
      profile: {
        id: user.id,
        userId: user.id,
        ...user.profile,
      },
      serviceProviderDetails: user.serviceProviderDetails
        ? { userId: user.id, ...user.serviceProviderDetails }
        : undefined,
      jobSeekerDetails: user.jobSeekerDetails
        ? { userId: user.id, ...user.jobSeekerDetails }
        : undefined,
      token: generateToken(user.id),
      expiresAt: generateSessionExpiry(rememberMe),
      isDemo: false,
    };

    return session;
  },

  // Sign Up
  signUp: async (data: SignUpData): Promise<Session> => {
    // Simulate API delay
    await new Promise((resolve) => setTimeout(resolve, 800));

    const sanitizedEmail = sanitizeEmail(data.email);

    // Check if email already exists
    if (registeredUsers.some((u) => u.email === sanitizedEmail)) {
      throw new Error("Email already exists");
    }

    // Validate access code if provided
    if (data.accessCode) {
      const codeValidation = await authService.validateAccessCode(
        data.accessCode,
        data.accountType
      );
      if (!codeValidation.isValid) {
        throw new Error("Invalid access code");
      }
    }

    // Create new user
    const userId = generateUserId();
    const now = new Date().toISOString();

    const newUser: MockUser = {
      id: userId,
      email: sanitizedEmail,
      password: data.password,
      accountType: data.accountType,
      role: data.accountType === "personal" ? "job_seeker" : "service_provider",
      profile: {
        fullName: data.fullName || data.companyName || "",
        phone: data.phone,
        accountType: data.accountType,
        emailVerified: !!data.accessCode, // Auto-verify if using access code
        phoneVerified: false,
        onboardingCompleted: false,
        createdAt: now,
        updatedAt: now,
      },
    };

    // Add account-specific details
    if (data.accountType === "service" && data.companyName) {
      newUser.serviceProviderDetails = {
        companyName: data.companyName,
        verified: false,
      };
    }

    if (data.accountType === "personal") {
      newUser.jobSeekerDetails = {
        nricVerified: false,
        skills: [],
        jobTypesPreference: [],
        preferredCategories: [],
      };
    }

    // Add to registered users
    registeredUsers.push(newUser);

    // Create session
    const session: Session = {
      user: {
        id: newUser.id,
        email: newUser.email,
        accountType: newUser.accountType,
        role: newUser.role,
        createdAt: newUser.profile.createdAt,
      },
      profile: {
        id: newUser.id,
        userId: newUser.id,
        ...newUser.profile,
      },
      serviceProviderDetails: newUser.serviceProviderDetails
        ? { userId: newUser.id, ...newUser.serviceProviderDetails }
        : undefined,
      jobSeekerDetails: newUser.jobSeekerDetails
        ? { userId: newUser.id, ...newUser.jobSeekerDetails }
        : undefined,
      token: generateToken(newUser.id),
      expiresAt: generateSessionExpiry(false),
      isDemo: false,
    };

    return session;
  },

  // Validate Access Code
  validateAccessCode: async (
    code: string,
    accountType: "personal" | "service"
  ): Promise<{ isValid: boolean; message?: string }> => {
    // Simulate API delay
    await new Promise((resolve) => setTimeout(resolve, 300));

    const accessCode = mockAccessCodes.find(
      (ac) => ac.code === code.toUpperCase() && ac.isActive
    );

    if (!accessCode) {
      return { isValid: false, message: "Invalid access code" };
    }

    if (accessCode.accountType !== accountType) {
      return {
        isValid: false,
        message: `This code is for ${accessCode.accountType} accounts only`,
      };
    }

    if (accessCode.usesCount >= accessCode.maxUses) {
      return { isValid: false, message: "Access code has reached maximum uses" };
    }

    if (accessCode.expiresAt && new Date(accessCode.expiresAt) < new Date()) {
      return { isValid: false, message: "Access code has expired" };
    }

    return { isValid: true };
  },

  // Check Email Availability
  checkEmailAvailability: async (email: string): Promise<boolean> => {
    // Simulate API delay
    await new Promise((resolve) => setTimeout(resolve, 200));

    const sanitizedEmail = sanitizeEmail(email);
    return !registeredUsers.some((u) => u.email === sanitizedEmail);
  },

  // Update Profile
  updateProfile: async (
    userId: string,
    updates: Partial<Profile>
  ): Promise<Profile> => {
    // Simulate API delay
    await new Promise((resolve) => setTimeout(resolve, 400));

    const userIndex = registeredUsers.findIndex((u) => u.id === userId);
    if (userIndex === -1) {
      throw new Error("User not found");
    }

    registeredUsers[userIndex].profile = {
      ...registeredUsers[userIndex].profile,
      ...updates,
      updatedAt: new Date().toISOString(),
    };

    return {
      id: userId,
      userId,
      ...registeredUsers[userIndex].profile,
    };
  },

  // Complete Onboarding
  completeOnboarding: async (userId: string): Promise<void> => {
    // Simulate API delay
    await new Promise((resolve) => setTimeout(resolve, 300));

    const userIndex = registeredUsers.findIndex((u) => u.id === userId);
    if (userIndex === -1) {
      throw new Error("User not found");
    }

    registeredUsers[userIndex].profile.onboardingCompleted = true;
    registeredUsers[userIndex].profile.updatedAt = new Date().toISOString();
  },

  // Get current user (from storage or demo)
  getCurrentUser: (): Session | null => {
    return storage.getSession();
  },
};
