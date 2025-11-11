export type TierName = 'Bronze' | 'Silver' | 'Gold' | 'Platinum';

export type PointsActivityType = 
  | 'shift_complete' 
  | 'perfect_attendance' 
  | 'job_seeker_feedback'
  | 'good_feedback_received'
  | 'referral' 
  | 'streak'
  | 'first_shift';

export interface PointsActivity {
  id: string;
  type: PointsActivityType;
  points: number;
  description: string;
  date: string;
  relatedJob?: string;
  employerName?: string;
  breakdown?: {
    reason: string;
    points: number;
  }[];
}

export interface RewardTier {
  name: TierName;
  minPoints: number;
  maxPoints: number;
  color: string;
  gradient: string;
  bgGradient: string;
  icon: string;
  benefits: string[];
  multiplier: number;
}

export interface UserRewardStatus {
  currentPoints: number;
  lifetimePoints: number;
  monthlyPoints: number;
  currentTier: TierName;
  nextTier: TierName | null;
  pointsToNextTier: number;
  tierProgress: number;
  activities: PointsActivity[];
}
