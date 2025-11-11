// Mock authentication utilities

export const generateToken = (userId: string): string => {
  // In a real app, this would be a JWT
  return `mock_token_${userId}_${Date.now()}`;
};

export const generateSessionExpiry = (rememberMe: boolean = false): string => {
  const now = new Date();
  // Remember me: 7 days, otherwise 24 hours
  const expiryHours = rememberMe ? 24 * 7 : 24;
  now.setHours(now.getHours() + expiryHours);
  return now.toISOString();
};

export const generateDemoSessionExpiry = (): string => {
  const now = new Date();
  now.setHours(now.getHours() + 24); // 24 hours for demo
  return now.toISOString();
};

export const hashPassword = (password: string): string => {
  // Mock hashing - in real app use bcrypt
  return `hashed_${password}`;
};

export const comparePassword = (password: string, hashedPassword: string): boolean => {
  // Mock comparison
  return `hashed_${password}` === hashedPassword;
};

export const sanitizeEmail = (email: string): string => {
  return email.toLowerCase().trim();
};

export const generateUserId = (): string => {
  return `user-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
};

export const generateDemoSessionId = (): string => {
  return `demo-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
};

// Password strength calculator
export const calculatePasswordStrength = (password: string): {
  score: number;
  feedback: string[];
} => {
  let score = 0;
  const feedback: string[] = [];

  if (password.length >= 8) {
    score++;
  } else {
    feedback.push("At least 8 characters");
  }

  if (/[A-Z]/.test(password)) {
    score++;
  } else {
    feedback.push("One uppercase letter");
  }

  if (/[a-z]/.test(password)) {
    score++;
  } else {
    feedback.push("One lowercase letter");
  }

  if (/[0-9]/.test(password)) {
    score++;
  } else {
    feedback.push("One number");
  }

  if (/[^A-Za-z0-9]/.test(password)) {
    score++;
  } else {
    feedback.push("One special character");
  }

  return { score, feedback };
};

// Check if email format is valid
export const isValidEmail = (email: string): boolean => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};
