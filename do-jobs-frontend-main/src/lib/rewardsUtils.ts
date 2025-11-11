import { RewardTier, TierName } from "@/types/rewards";

export const POINTS_EARNING = {
  completeShift: 10,
  perfectAttendance: 5,
  jobSeekerFeedback: 5,
  goodFeedbackReceived: 5,
  referFriend: 50,
  monthlyStreak: 20,
  firstShift: 25,
};

export const REWARD_TIERS: RewardTier[] = [
  {
    name: 'Bronze',
    minPoints: 0,
    maxPoints: 999,
    color: '#CD7F32',
    gradient: 'from-amber-700 to-orange-800',
    bgGradient: 'from-amber-50 to-orange-50',
    icon: '🥉',
    benefits: [
      'Base earning rate',
      'Access to standard jobs',
      'Weekly payout'
    ],
    multiplier: 1.0
  },
  {
    name: 'Silver',
    minPoints: 1000,
    maxPoints: 4999,
    color: '#C0C0C0',
    gradient: 'from-gray-400 to-gray-600',
    bgGradient: 'from-gray-50 to-slate-50',
    icon: '🥈',
    benefits: [
      '1.2x points multiplier',
      'Priority job notifications',
      'Twice-weekly payout option',
      'Exclusive Silver tier jobs'
    ],
    multiplier: 1.2
  },
  {
    name: 'Gold',
    minPoints: 5000,
    maxPoints: 14999,
    color: '#FFD700',
    gradient: 'from-yellow-400 to-amber-500',
    bgGradient: 'from-yellow-50 to-amber-50',
    icon: '🥇',
    benefits: [
      '1.5x points multiplier',
      'First access to hot shifts',
      'Daily payout option',
      'Free job insurance',
      'Exclusive Gold tier jobs',
      '$50 quarterly bonus'
    ],
    multiplier: 1.5
  },
  {
    name: 'Platinum',
    minPoints: 15000,
    maxPoints: Infinity,
    color: '#E5E4E2',
    gradient: 'from-slate-300 to-indigo-400',
    bgGradient: 'from-slate-50 to-indigo-50',
    icon: '👑',
    benefits: [
      '2x points multiplier',
      'Guaranteed job placement',
      'Instant daily payout',
      'Premium insurance',
      'Dedicated account manager',
      'VIP customer support',
      '$100 quarterly bonus',
      'Annual appreciation gift'
    ],
    multiplier: 2.0
  }
];

export const calculateTier = (points: number): RewardTier => {
  return REWARD_TIERS.find(tier => 
    points >= tier.minPoints && points <= tier.maxPoints
  ) || REWARD_TIERS[0];
};

export const calculatePointsWithMultiplier = (
  basePoints: number,
  tierName: TierName
): number => {
  const tier = REWARD_TIERS.find(t => t.name === tierName);
  return Math.floor(basePoints * (tier?.multiplier || 1.0));
};

export const getNextTier = (currentTier: TierName): RewardTier | null => {
  const currentIndex = REWARD_TIERS.findIndex(t => t.name === currentTier);
  return currentIndex < REWARD_TIERS.length - 1 
    ? REWARD_TIERS[currentIndex + 1] 
    : null;
};

export const getTierProgress = (points: number): number => {
  const tier = calculateTier(points);
  if (tier.maxPoints === Infinity) return 100;
  
  const range = tier.maxPoints - tier.minPoints;
  const progress = points - tier.minPoints;
  return Math.round((progress / range) * 100);
};
