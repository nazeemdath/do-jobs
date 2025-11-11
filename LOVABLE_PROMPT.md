# 🧠 Context:
We are extending the existing Do Connect front-end prototype (React + Tailwind + shadcn/ui). The foundation is working — now we want to improve usability, interactivity, and UX polish, using mock state only. No backend, no auth logic — just rich UI behavior.

# 🎯 Task:
Make the following enhancements across pages. Prioritize clean structure, mobile responsiveness, and use of modern components (tabs, modals, search, dropdowns, accordions, cards, toasts).

---

## 📍 DASHBOARD

### 🧾 Request Staff Modal

**Add a Position Selector (dropdown)**
- Options: Server, Barman, Concierge, Retail Helper, Driver, Plumber, Electrician

**Filter by Past Staff:**
- Replace with a searchable "Add Staff" input (use combobox or searchable select)

**Filter by Groups:**
- Use searchable dropdown or multi-select input

**Redesign the form layout for better UX:**
- Modern two-column layout (desktop)
- Clear labels and logical grouping
- Submit button with mock toast confirmation

### 🕒 Today's Shift Summary

Show each shift as:
- Shift Time (e.g., 9:00 AM – 1:00 PM)
- Number of Staff Scheduled
- Click to view shift details

### ➕ Add New Tab: Slots

- Add new main tab on the dashboard called "Slots"
- Manage all current slots:
  - View all upcoming shifts by date
  - Edit shift times, positions, assigned staff
  - Option to delete or duplicate slots
- Mock interactions only

### 📊 Transform Dashboard to Analytics Hub

Replace simple dashboard with comprehensive analytics:

**Top-Level KPIs (Cards):**
- ✅ Active Staff Today
- ⏰ Shifts in Progress
- 📦 Total Staff Requested This Week
- 🔁 Rehire Rate (last 30 days)
- 📉 No-Show Rate
- 💸 Unpaid Invoices
- 📈 Total Hours Logged This Month

Each card should:
- Include icon, metric value, delta (+/- %) vs previous period
- Be clickable → opens modal with deeper details

**Shift Heatmap / Calendar:**
- Calendar view showing staff density per day (color-coded)
- Hover shows: Number of shifts, Confirmed vs Canceled, Top-rated staff
- Toggle: Monthly / Weekly / Daily view

**Charts & Trends:**
- Line Chart: Attendance Rate Over Time
- Bar Chart: Staff Confirmed vs Requested by Day
- Pie Chart: Role/Position Distribution

**AI-Powered Insights Module:**
- Current Observations card showing insights like:
  - "80% of your staff today are repeat hires"
  - "3 staff scanned in late at Location A yesterday"
- Smart Suggestions:
  - "Reassign low-rated staff from upcoming shift?"
  - "Manager B is overloaded - suggest reallocation?"
- "Ask AI" button → opens chat modal for analytics queries

**Smart Filters & Actions:**
- Date Range Picker (Today, This Week, This Month, Custom)
- Filter by Location, Manager, Event
- "Generate Report" button (mock CSV/PDF export with toast)

**Additional Modules:**
- Top 5 Most Active Staff This Week
- Recent Shift Alerts / Notifications
- Pending Actions: Invoices to review, Missing scans, Feedback needed

---

## 👥 STAFF STATUS

### 📆 Date & Shift UI

- Use horizontal date selector (Past 3, Today, Next 5, +More)
- Replace generic Morning/Evening/Night with:
  - **Actual shift times** (e.g., "9:00 AM – 1:00 PM", "1:30 PM – 6:00 PM")
  - Tabs should appear **only if shift exists** for that day

### 👀 Per-Shift Staff View

For each shift under a selected date:

**Show:**
- Name
- Gender (icon/tag)
- Assigned Location / Station / Manager / Event
- **Job Status** (color-tagged badges):
  - No Response / Accepted / Waiting List / Confirmed
  - Cancelled / Replaced / OTW / Late / Nearby
  - Reported / Working / Completed
- **Scanned In** (hh:mm)
- **Scanned Out** (hh:mm)

**Buttons:**
- Ping (trigger toast notification)
- Message (open chat modal)

---

## 📝 ATTENDANCE

### 📅 Filters & Display

- **Use shift-based filtering** instead of staff
- Date selector same as above (3 past, today, 5 future, +more)
- Under each date:
  - Show shifts → Under each shift: all staff

### 🧾 Details per staff

**Display:**
- Requested Staff Count
- Confirmed / Cancelled / Waiting
- **Actual Shift Time**
- **Scanned In / Scanned Out**
- **Signed In / Signed Out**
- **Break Time**
- **Total Hours**
- Attendance Status (Processing / Signed Off / Completed / Locked)
- Rating (Attitude, Knowledge) + Feedback
- Assign Location / Station / Manager / Event
- Chat and Feedback Form options

**Global Features:**
- "Download All Attendance" button
- Summary panel: Total Staff Worked, Total Hours, Overall Stats

---

## 👥 GROUPS & USERS

- Add ability to **assign users to groups or ban list** directly from user card or dropdown
- **Remove contact details** from staff view
- Add **Chat button** on all user cards
- **Availability Calendar** stays — continue showing available days/times (mocked)

---

## 🛠️ MANAGE PAGE

- Rename to **"Manage"**
- Show **all current staff working** (based on selected date)
- Add **date filter** at top (same format: 3 past, today, 5 future, +more)
- Under each staff, show:
  - Assigned Event / Location / Station / Manager
  - Option to **send instructions via chat**

---

## 🙍‍♂️ PROFILE PAGE

**Display manager feedback summary for:**
- Staff
- Location
- Event
- Station
- Environment
- Transport Back Home
- Canteen Food

Use card layout or collapsible feedback panels

---

## 🔐 LOGIN (Update)

**Focus login on Manager**

**Inputs:**
- Name
- Position
- Contact Number
- Email

Basic form, no auth logic — use placeholder submit logic

---

# 🧩 Guidelines:

- Use **shadcn/ui components**: Tabs, Combobox, Dialog, Drawer, Card, Toast, Badge, Accordion, Tooltip
- Use **Tailwind CSS** for layout and spacing
- **No backend logic** — use mock data and state
- Prioritize **mobile-first** responsiveness
- Use **toasts or modals** for all form submissions and user actions
- Use **Lucide icons** for gender, chat, rating, etc.

---

# 🚫 Constraints:

- **DO NOT** use Supabase or backend APIs
- **DO NOT** alter core routing or authentication logic
- Maintain current color theme (modern orange SaaS style)

---

# ✅ Goal:
Transform Do Connect into a deeply interactive, front-end rich UI system — where all clicks, forms, filters, and workflows work as expected in a real system, but using mock logic. Make the experience real and fluid for testing and demo purposes.
