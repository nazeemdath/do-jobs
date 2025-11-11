import { PointsActivity } from "@/types/rewards";

export const samplePointsActivities: PointsActivity[] = [
  {
    id: '1',
    type: 'shift_complete',
    points: 25,
    description: 'Perfect shift with excellent two-way feedback',
    date: '2025-11-03',
    relatedJob: 'Retail Associate - Fashion Outlet',
    employerName: 'Fashion Outlet',
    breakdown: [
      { reason: 'Shift completed', points: 10 },
      { reason: 'Perfect attendance', points: 5 },
      { reason: 'Submitted employer feedback', points: 5 },
      { reason: 'Received great rating (5⭐)', points: 5 }
    ]
  },
  {
    id: '2',
    type: 'job_seeker_feedback',
    points: 20,
    description: 'Completed shift and provided employer feedback',
    date: '2025-11-02',
    relatedJob: 'Warehouse Associate - QuickShip',
    employerName: 'QuickShip Logistics',
    breakdown: [
      { reason: 'Shift completed', points: 10 },
      { reason: 'Perfect attendance', points: 5 },
      { reason: 'Submitted employer feedback', points: 5 }
    ]
  },
  {
    id: '3',
    type: 'shift_complete',
    points: 15,
    description: 'Basic shift completion',
    date: '2025-11-01',
    relatedJob: 'Barista - City Cafe',
    employerName: 'City Cafe',
    breakdown: [
      { reason: 'Shift completed', points: 10 },
      { reason: 'Submitted employer feedback', points: 5 }
    ]
  },
  {
    id: '4',
    type: 'good_feedback_received',
    points: 20,
    description: 'Great performance with employer praise',
    date: '2025-10-30',
    relatedJob: 'Event Staff - Premier Events',
    employerName: 'Premier Events',
    breakdown: [
      { reason: 'Shift completed', points: 10 },
      { reason: 'Perfect attendance', points: 5 },
      { reason: 'Received excellent rating (5⭐)', points: 5 }
    ]
  },
  {
    id: '5',
    type: 'referral',
    points: 50,
    description: 'Friend successfully joined and completed first shift',
    date: '2025-10-28',
  }
];
