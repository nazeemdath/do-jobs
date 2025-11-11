# Mock Data Documentation

This document provides an overview of all available mock data in the Do Connect application.

## Available Mock Data Files

### 1. `mockData.ts` - Core Application Data

#### Staff & Personnel
- **mockStaff** (20 staff members): Complete staff profiles with ratings, positions, and group assignments
- **mockUserProfile**: Detailed user profile with certifications, skills, and bank details

#### Scheduling & Shifts
- **mockShifts** (30+ shifts): Shifts across different dates and statuses (completed, working, confirmed, etc.)
- **mockSlotRequests**: Slot/shift request templates
- **getStaffAvailability()**: Generate 14-day availability data for any staff member

#### Locations & Organization
- **mockLocations** (8 locations): Different office/venue locations
- **mockStations** (9 stations): Stations within locations
- **mockManagers** (5 managers): Manager contact information
- **mockEvents** (10 events): Upcoming and past events
- **mockGroups** (5 groups): Staff team groupings

#### Positions & Roles
- **mockPositions** (9 positions): Security Guard, Server, Barman, Concierge, Driver, etc.

#### Financial
- **mockInvoices** (9 invoices): Mix of paid and pending invoices
- **mockAnalytics**: 7-day analytics data (shifts, revenue, utilization)

#### Feedback & Communication
- **mockFeedback** (15 feedback items): Staff, location, and event feedback
- **mockChatMessages**: AI and staff chat messages

#### Inventory
- **mockInventory** (5 items): Equipment, supplies, uniforms, safety gear with stock levels

#### Transport
- **mockTransport** (3 transports): Transport arrangements with pickup/dropoff details

#### Notifications
- **mockNotifications** (5 notifications): Various notification types

#### Templates
- **mockAssignmentTemplates** (3 templates): Reusable assignment configurations

#### Utilities
- **getDashboardStats()**: Calculate real-time dashboard statistics
- **generateDateRange()**: Generate date ranges for calendars

---

### 2. `jobMockData.ts` - Job Marketplace Data

#### Part-Time Jobs
- **mockJobs** (5 jobs): Part-time job listings with details, requirements, and match scores
- **jobCategories** (8 categories): Events, Healthcare, Logistics, Retail, Delivery, Construction, Cleaning, Security

#### Applications & Bookings
- **mockApplications** (2 applications): Job application tracking
- **mockBookings** (3 bookings): Confirmed job bookings
- **mockCompletedJobs** (4 jobs): Job history

#### Financial
- **mockTransactions** (4 transactions): Incoming/outgoing payments
- **mockAvailability**: Daily availability calendar

#### Location Data
- **mrtStations** (100+ stations): Complete list of Singapore MRT stations
- **employers** (5 companies): Employer names

#### Interviews
- **mockInterviews** (3 interviews): Scheduled, completed, and cancelled interviews with feedback

#### Talent Management
- **mockTalentPool** (3 profiles): Candidate profiles with skills, ratings, and availability
- **mockEmployerProfile**: Complete employer branding profile

#### Communication
- **mockMessageTemplates** (3 templates): Invitation, confirmation, and reminder templates
- **mockJobTemplates** (3 templates): Reusable job posting templates

---

### 3. `fullTimeJobMockData.ts` - Full-Time Employment Data

#### Job Listings
- **mockFullTimeJobs** (5 jobs): Full-time positions with comprehensive details
  - Senior Event Manager
  - Operations Manager
  - Registered Nurse
  - HR Business Partner
  - IT Support Specialist

#### Applications
- **mockJobApplications** (3 applications): Application tracking across different stages
- **mockSavedJobs** (2 saved): Bookmarked job listings

---

### 4. `additionalMockData.ts` - Advanced Features

#### AI Features
- **mockAIChatSessions** (2 sessions): Complete chat history with AI assistant
  - Staff scheduling conversations
  - Invoice queries

#### Demo Management
- **mockDemoRequests** (3 requests): Demo request pipeline with status tracking

#### Performance Metrics
- **mockStaffPerformance** (2 profiles): Detailed performance analytics
  - Shift completion rates
  - Punctuality scores
  - Recent ratings and feedback
  - Certification tracking

#### Dashboard
- **mockDashboardStats**: Comprehensive dashboard data
  - Overview metrics (total staff, active shifts, completion rate)
  - Financial summary (revenue, pending payments)
  - 7-day trends
  - Top performers leaderboard
  - Upcoming events pipeline

#### Skills & Certifications
- **mockSkillCategories** (5 categories): Skill taxonomy
  - Customer Service
  - Technical Skills
  - Hospitality
  - Safety & Security
  - Soft Skills

- **mockCertificationRequirements** (5 positions): Required and preferred certifications per role

#### System Configuration
- **mockSystemSettings**: Application-wide settings
  - General settings (timezone, currency, language)
  - Notification preferences
  - Scheduling rules
  - Payment configuration

---

## Usage Examples

### Import Core Data
```typescript
import { 
  mockStaff, 
  mockShifts, 
  mockInvoices,
  getDashboardStats 
} from '@/lib/mockData';
```

### Import Job Data
```typescript
import { 
  mockJobs, 
  mockInterviews,
  mockTalentPool 
} from '@/lib/jobMockData';
```

### Import Full-Time Jobs
```typescript
import { 
  mockFullTimeJobs,
  mockJobApplications 
} from '@/lib/fullTimeJobMockData';
```

### Import Advanced Features
```typescript
import { 
  mockAIChatSessions,
  mockDashboardStats,
  mockStaffPerformance 
} from '@/lib/additionalMockData';
```

---

## Data Relationships

### Staff → Shifts
- Staff members are assigned to shifts via `staffId`
- Each shift contains `staffName` for display

### Staff → Groups
- Staff have `groupIds` array linking to groups
- Groups contain `staffIds` array

### Locations → Stations
- Stations have `locationId` linking to locations

### Shifts → Locations/Stations/Managers/Events
- Optional relationships via ID strings

### Jobs → Applications → Bookings
- Job applications track `jobId`
- Bookings represent confirmed jobs

### Interviews → Jobs
- Interviews link to jobs via `jobId`

---

## Mock Data Statistics

| Category | Count | File |
|----------|-------|------|
| Staff Members | 20 | mockData.ts |
| Shifts | 30+ | mockData.ts |
| Locations | 8 | mockData.ts |
| Stations | 9 | mockData.ts |
| Groups | 5 | mockData.ts |
| Invoices | 9 | mockData.ts |
| Part-Time Jobs | 5 | jobMockData.ts |
| Full-Time Jobs | 5 | fullTimeJobMockData.ts |
| Interviews | 3 | jobMockData.ts |
| Talent Profiles | 3 | jobMockData.ts |
| Message Templates | 3 | jobMockData.ts |
| Job Templates | 3 | jobMockData.ts |
| AI Chat Sessions | 2 | additionalMockData.ts |
| Demo Requests | 3 | additionalMockData.ts |
| MRT Stations | 100+ | jobMockData.ts |

---

## Date Ranges in Mock Data

- **Past Shifts**: Oct 17-21, 2025
- **Current Shifts**: Oct 22, 2025 (Today)
- **Future Shifts**: Oct 23-28, 2025
- **Events**: Oct 20 - Dec 31, 2025
- **Invoices**: Sep 1 - Nov 4, 2025

---

## Status Values Reference

### Shift Status
- `no-response`, `accepted`, `waiting-list`, `confirmed`, `cancelled`, `replaced`
- `on-the-way`, `late`, `nearby`, `reported`, `working`, `completed`, `absent`

### Invoice Status
- `paid`, `pending`, `overdue`

### Job Application Status
- `pending`, `reviewing`, `shortlisted`, `interview`, `offered`, `rejected`

### Interview Status
- `scheduled`, `completed`, `cancelled`, `rescheduled`

### Transport Status
- `scheduled`, `in-transit`, `completed`, `cancelled`

### Inventory Status
- `in-stock`, `low-stock`, `out-of-stock`

---

## Testing Scenarios

The mock data supports testing various scenarios:

1. **Active Shift Management**: Current working shifts with check-in data
2. **Invoice Processing**: Mix of paid and pending invoices
3. **Staff Availability**: Past, present, and future shift assignments
4. **Performance Tracking**: Rating and feedback history
5. **Event Coordination**: Multi-staff event assignments
6. **Job Applications**: Different application stages
7. **Interview Scheduling**: Various interview types and statuses
8. **Transport Logistics**: Scheduled and in-progress transports
9. **Inventory Alerts**: Low stock and out-of-stock items
10. **AI Interactions**: Complete conversation flows

---

## Updating Mock Data

When adding new mock data:
1. Follow existing TypeScript interfaces
2. Maintain date consistency (relative to Oct 22, 2025)
3. Keep relationships intact (IDs must match)
4. Include realistic variety in status values
5. Add comments for complex data structures
6. Update this README with new data types
