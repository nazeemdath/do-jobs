import React, { createContext, useContext, useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import {
  User,
  Profile,
  Session,
  AuthContextType,
  SignUpData,
  DemoSession,
  ReferralSource,
} from "@/types/auth";
import { authService } from "@/services/authService";
import { storage } from "@/lib/storage";
import { generateDemoSessionId, generateDemoSessionExpiry } from "@/lib/auth";
import { toast } from "sonner";

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [user, setUser] = useState<User | null>(null);
  const [profile, setProfile] = useState<Profile | null>(null);
  const [session, setSession] = useState<Session | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isDemo, setIsDemo] = useState(false);
  const navigate = useNavigate();

  // Initialize auth state on mount
  useEffect(() => {
    const initAuth = () => {
      // Check for regular session first
      const storedSession = storage.getSession();
      if (storedSession) {
        setSession(storedSession);
        setUser(storedSession.user);
        setProfile(storedSession.profile);
        setIsDemo(false);
        setIsLoading(false);
        return;
      }

      // Check for demo session
      const demoSession = storage.getDemoSession();
      if (demoSession) {
        setIsDemo(true);
        setIsLoading(false);
        return;
      }

      setIsLoading(false);
    };

    initAuth();
  }, []);

  const signIn = async (
    email: string,
    password: string,
    rememberMe: boolean = false
  ) => {
    try {
      const newSession = await authService.signIn(email, password, rememberMe);
      
      // Save session
      storage.saveSession(newSession, rememberMe);
      
      // Update state
      setSession(newSession);
      setUser(newSession.user);
      setProfile(newSession.profile);
      setIsDemo(false);

      // Clear demo session if exists
      storage.clearDemoSession();

      toast.success(`Welcome back, ${newSession.profile.fullName}!`);

      // Redirect based on onboarding status
      if (!newSession.profile.onboardingCompleted) {
        navigate("/onboarding");
      } else {
        navigate("/");
      }
    } catch (error) {
      if (error instanceof Error) {
        toast.error(error.message);
      } else {
        toast.error("Failed to sign in. Please try again.");
      }
      throw error;
    }
  };

  const signUp = async (data: SignUpData) => {
    try {
      const newSession = await authService.signUp(data);
      
      // Save session
      storage.saveSession(newSession, false);
      
      // Update state
      setSession(newSession);
      setUser(newSession.user);
      setProfile(newSession.profile);
      setIsDemo(false);

      // Clear demo session if exists
      storage.clearDemoSession();

      toast.success("Account created successfully!");

      // Always redirect to onboarding for new users
      navigate("/onboarding");
    } catch (error) {
      if (error instanceof Error) {
        toast.error(error.message);
      } else {
        toast.error("Failed to create account. Please try again.");
      }
      throw error;
    }
  };

  const signOut = async () => {
    try {
      // Clear storage
      storage.clearAll();
      
      // Clear state
      setSession(null);
      setUser(null);
      setProfile(null);
      setIsDemo(false);

      toast.success("Signed out successfully");
      navigate("/auth");
    } catch (error) {
      toast.error("Failed to sign out");
      throw error;
    }
  };

  const startDemoSession = () => {
    const demoSession: DemoSession = {
      id: generateDemoSessionId(),
      createdAt: new Date().toISOString(),
      expiresAt: generateDemoSessionExpiry(),
      pagesViewed: 0,
      actionsAttempted: 0,
    };

    storage.saveDemoSession(demoSession);
    setIsDemo(true);

    toast.success("Demo mode activated! Explore the platform.");
    navigate("/");
  };

  const updateProfile = async (data: Partial<Profile>) => {
    if (!user) {
      throw new Error("No user logged in");
    }

    try {
      const updatedProfile = await authService.updateProfile(user.id, data);
      
      // Update state
      setProfile(updatedProfile);
      
      // Update session in storage
      if (session) {
        const updatedSession = { ...session, profile: updatedProfile };
        storage.saveSession(updatedSession, true);
        setSession(updatedSession);
      }

      toast.success("Profile updated successfully");
    } catch (error) {
      if (error instanceof Error) {
        toast.error(error.message);
      } else {
        toast.error("Failed to update profile");
      }
      throw error;
    }
  };

  const completeOnboarding = async (referralSource?: ReferralSource, referralCode?: string) => {
    if (!user) {
      throw new Error("No user logged in");
    }

    try {
      // First update profile with referral info if provided
      if (referralSource) {
        await authService.updateProfile(user.id, {
          referralSource,
          referralCode: referralSource === "referral" ? referralCode : undefined,
        });
      }
      
      // Then complete onboarding
      await authService.completeOnboarding(user.id);
      
      // Update profile state
      if (profile) {
        const updatedProfile = { 
          ...profile, 
          onboardingCompleted: true,
          referralSource,
          referralCode: referralSource === "referral" ? referralCode : undefined,
        };
        setProfile(updatedProfile);
        
        // Update session
        if (session) {
          const updatedSession = { ...session, profile: updatedProfile };
          storage.saveSession(updatedSession, true);
          setSession(updatedSession);
        }
      }

      toast.success("Onboarding completed!");
      navigate("/");
    } catch (error) {
      if (error instanceof Error) {
        toast.error(error.message);
      } else {
        toast.error("Failed to complete onboarding");
      }
      throw error;
    }
  };

  const value: AuthContextType = {
    user,
    profile,
    session,
    isLoading,
    isDemo,
    isAuthenticated: !!user && !isDemo,
    signIn,
    signUp,
    signOut,
    startDemoSession,
    updateProfile,
    completeOnboarding,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
};
