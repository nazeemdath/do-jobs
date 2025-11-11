import { Session, DemoSession } from "@/types/auth";

const STORAGE_KEYS = {
  SESSION: "do_jobs_session",
  DEMO_SESSION: "do_jobs_demo_session",
  REMEMBER_ME: "do_jobs_remember_me",
  INTRO_COMPLETED: "do_jobs_intro_completed",
} as const;

export const storage = {
  // Session Management
  saveSession: (session: Session, rememberMe: boolean = false) => {
    localStorage.setItem(STORAGE_KEYS.SESSION, JSON.stringify(session));
    localStorage.setItem(STORAGE_KEYS.REMEMBER_ME, String(rememberMe));
  },

  getSession: (): Session | null => {
    const sessionData = localStorage.getItem(STORAGE_KEYS.SESSION);
    if (!sessionData) return null;

    try {
      const session: Session = JSON.parse(sessionData);
      
      // Check if session has expired
      if (new Date(session.expiresAt) < new Date()) {
        storage.clearSession();
        return null;
      }

      return session;
    } catch (error) {
      console.error("Error parsing session:", error);
      return null;
    }
  },

  clearSession: () => {
    localStorage.removeItem(STORAGE_KEYS.SESSION);
    localStorage.removeItem(STORAGE_KEYS.REMEMBER_ME);
  },

  // Demo Session Management
  saveDemoSession: (demoSession: DemoSession) => {
    localStorage.setItem(STORAGE_KEYS.DEMO_SESSION, JSON.stringify(demoSession));
  },

  getDemoSession: (): DemoSession | null => {
    const demoData = localStorage.getItem(STORAGE_KEYS.DEMO_SESSION);
    if (!demoData) return null;

    try {
      const demoSession: DemoSession = JSON.parse(demoData);
      
      // Check if demo session has expired (24 hours)
      if (new Date(demoSession.expiresAt) < new Date()) {
        storage.clearDemoSession();
        return null;
      }

      return demoSession;
    } catch (error) {
      console.error("Error parsing demo session:", error);
      return null;
    }
  },

  updateDemoSession: (updates: Partial<DemoSession>) => {
    const demoSession = storage.getDemoSession();
    if (demoSession) {
      const updatedSession = { ...demoSession, ...updates };
      storage.saveDemoSession(updatedSession);
    }
  },

  clearDemoSession: () => {
    localStorage.removeItem(STORAGE_KEYS.DEMO_SESSION);
  },

  // Intro Management
  hasSeenIntro: (): boolean => {
    return localStorage.getItem(STORAGE_KEYS.INTRO_COMPLETED) === "true";
  },

  markIntroCompleted: () => {
    localStorage.setItem(STORAGE_KEYS.INTRO_COMPLETED, "true");
  },

  resetIntro: () => {
    localStorage.removeItem(STORAGE_KEYS.INTRO_COMPLETED);
  },

  // Clear all auth data
  clearAll: () => {
    storage.clearSession();
    storage.clearDemoSession();
  },
};
