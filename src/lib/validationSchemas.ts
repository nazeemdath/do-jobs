import { z } from "zod";

/**
 * Validation Schemas using Zod
 * Centralized form validation schemas for consistent validation across the app
 */

// Staff/DOER Request Schema
export const staffRequestSchema = z.object({
  position: z.string().min(1, "Position is required"),
  location: z.string().min(1, "Location is required"),
  date: z.string().min(1, "Date is required"),
  startTime: z.string().min(1, "Start time is required"),
  endTime: z.string().min(1, "End time is required").refine(
    (val) => val !== undefined,
    "End time must be after start time"
  ),
  staffCount: z.coerce.number().min(1, "At least 1 staff member required").max(50, "Maximum 50 staff members"),
  notes: z.string().optional(),
  selectedStaff: z.array(z.string()).optional(),
  selectedGroups: z.array(z.string()).optional(),
});

export type StaffRequestFormData = z.infer<typeof staffRequestSchema>;

// Team Request Schema
export const teamRequestSchema = z.object({
  service: z.string().min(1, "Service type is required"),
  location: z.string().min(1, "Location is required"),
  date: z.string().min(1, "Date is required"),
  startTime: z.string().min(1, "Start time is required"),
  endTime: z.string().min(1, "End time is required"),
  teamSize: z.coerce.number().min(1, "At least 1 team member required").max(50, "Maximum 50 team members"),
  notes: z.string().optional(),
  selectedStaff: z.array(z.string()).optional(),
  selectedGroups: z.array(z.string()).optional(),
});

export type TeamRequestFormData = z.infer<typeof teamRequestSchema>;

// Login Schema
export const loginSchema = z.object({
  email: z.string().email("Invalid email address"),
  password: z.string().min(6, "Password must be at least 6 characters"),
});

export type LoginFormData = z.infer<typeof loginSchema>;

// Sign Up Schema
export const signUpSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Invalid email address"),
  password: z.string().min(8, "Password must be at least 8 characters"),
  confirmPassword: z.string(),
  phone: z.string().optional(),
  company: z.string().optional(),
}).refine((data) => data.password === data.confirmPassword, {
  message: "Passwords don't match",
  path: ["confirmPassword"],
});

export type SignUpFormData = z.infer<typeof signUpSchema>;

// Profile Update Schema
export const profileUpdateSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Invalid email address"),
  phone: z.string().optional(),
  company: z.string().optional(),
  address: z.string().optional(),
});

export type ProfileUpdateFormData = z.infer<typeof profileUpdateSchema>;

// Rating Schema
export const ratingSchema = z.object({
  attitude: z.number().min(1).max(5),
  knowledge: z.number().min(1).max(5),
  comment: z.string().max(500, "Comment must be less than 500 characters").optional(),
});

export type RatingFormData = z.infer<typeof ratingSchema>;

// Contact/Message Schema
export const contactSchema = z.object({
  message: z.string().min(1, "Message is required").max(1000, "Message must be less than 1000 characters"),
});

export type ContactFormData = z.infer<typeof contactSchema>;
