import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Clock, CheckCircle2, XCircle } from "lucide-react";
import { format, addDays, startOfWeek } from "date-fns";

// Mock staff availability data
const mockStaffAvailability = [
  {
    id: 1,
    name: "John Smith",
    role: "Security Officer",
    email: "john.smith@example.com",
    preferredShifts: ["Morning", "Afternoon"],
    weeklyAvailability: [
      { day: "Monday", available: true, hours: "9 AM - 5 PM" },
      { day: "Tuesday", available: true, hours: "9 AM - 5 PM" },
      { day: "Wednesday", available: true, hours: "9 AM - 5 PM" },
      { day: "Thursday", available: false, hours: "" },
      { day: "Friday", available: true, hours: "9 AM - 5 PM" },
      { day: "Saturday", available: true, hours: "Any" },
      { day: "Sunday", available: false, hours: "" },
    ],
  },
  {
    id: 2,
    name: "Sarah Johnson",
    role: "Security Supervisor",
    email: "sarah.j@example.com",
    preferredShifts: ["Morning"],
    weeklyAvailability: [
      { day: "Monday", available: false, hours: "" },
      { day: "Tuesday", available: true, hours: "6 AM - 2 PM" },
      { day: "Wednesday", available: true, hours: "6 AM - 2 PM" },
      { day: "Thursday", available: true, hours: "6 AM - 2 PM" },
      { day: "Friday", available: true, hours: "6 AM - 2 PM" },
      { day: "Saturday", available: true, hours: "6 AM - 2 PM" },
      { day: "Sunday", available: false, hours: "" },
    ],
  },
  {
    id: 3,
    name: "Mike Wilson",
    role: "Security Officer",
    email: "mike.w@example.com",
    preferredShifts: ["Night"],
    weeklyAvailability: [
      { day: "Monday", available: true, hours: "10 PM - 6 AM" },
      { day: "Tuesday", available: false, hours: "" },
      { day: "Wednesday", available: true, hours: "10 PM - 6 AM" },
      { day: "Thursday", available: true, hours: "10 PM - 6 AM" },
      { day: "Friday", available: true, hours: "10 PM - 6 AM" },
      { day: "Saturday", available: false, hours: "" },
      { day: "Sunday", available: true, hours: "10 PM - 6 AM" },
    ],
  },
  {
    id: 4,
    name: "Emily Davis",
    role: "Security Officer",
    email: "emily.d@example.com",
    preferredShifts: ["Afternoon", "Night"],
    weeklyAvailability: [
      { day: "Monday", available: false, hours: "" },
      { day: "Tuesday", available: true, hours: "2 PM - 10 PM" },
      { day: "Wednesday", available: true, hours: "2 PM - 10 PM" },
      { day: "Thursday", available: true, hours: "2 PM - 10 PM" },
      { day: "Friday", available: true, hours: "2 PM - 10 PM" },
      { day: "Saturday", available: true, hours: "Any" },
      { day: "Sunday", available: true, hours: "Any" },
    ],
  },
];

export default function StaffAvailabilityView() {
  const weekStart = startOfWeek(new Date(), { weekStartsOn: 1 });
  const weekDays = Array.from({ length: 7 }, (_, i) => addDays(weekStart, i));

  return (
    <div className="space-y-6">
      {/* Overview Stats */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card className="p-4">
          <div className="text-sm text-muted-foreground">Total DOER</div>
          <div className="text-2xl font-bold">{mockStaffAvailability.length}</div>
        </Card>
        <Card className="p-4">
          <div className="text-sm text-muted-foreground">Available Today</div>
          <div className="text-2xl font-bold text-green-600 dark:text-green-400">
            {mockStaffAvailability.filter(s => s.weeklyAvailability[new Date().getDay()].available).length}
          </div>
        </Card>
        <Card className="p-4">
          <div className="text-sm text-muted-foreground">Morning Shift</div>
          <div className="text-2xl font-bold">
            {mockStaffAvailability.filter(s => s.preferredShifts.includes("Morning")).length}
          </div>
        </Card>
        <Card className="p-4">
          <div className="text-sm text-muted-foreground">Night Shift</div>
          <div className="text-2xl font-bold">
            {mockStaffAvailability.filter(s => s.preferredShifts.includes("Night")).length}
          </div>
        </Card>
      </div>

      {/* Staff Availability List */}
      <div className="space-y-4">
        <h3 className="text-lg font-semibold">Weekly DOER Availability</h3>
        {mockStaffAvailability.map((staff) => (
          <Card key={staff.id} className="p-4">
            <div className="flex items-start gap-4">
              <Avatar className="h-12 w-12">
                <AvatarFallback>{staff.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
              </Avatar>
              <div className="flex-1 space-y-3">
                <div>
                  <div className="flex items-center gap-2">
                    <h4 className="font-semibold">{staff.name}</h4>
                    <Badge variant="outline">{staff.role}</Badge>
                  </div>
                  <p className="text-sm text-muted-foreground">{staff.email}</p>
                </div>

                {/* Preferred Shifts */}
                <div className="flex items-center gap-2">
                  <Clock className="h-4 w-4 text-muted-foreground" />
                  <span className="text-sm text-muted-foreground">Prefers:</span>
                  <div className="flex gap-1">
                    {staff.preferredShifts.map((shift) => (
                      <Badge key={shift} variant="secondary" className="text-xs">
                        {shift}
                      </Badge>
                    ))}
                  </div>
                </div>

                {/* Weekly Availability Grid */}
                <div className="grid grid-cols-7 gap-2">
                  {staff.weeklyAvailability.map((day, idx) => (
                    <div
                      key={day.day}
                      className={`p-2 rounded-lg border text-center ${
                        day.available
                          ? "bg-green-500/10 border-green-500/30"
                          : "bg-red-500/10 border-red-500/30"
                      }`}
                    >
                      <div className="text-xs font-medium mb-1">
                        {format(weekDays[idx], "EEE")}
                      </div>
                      <div className="flex justify-center mb-1">
                        {day.available ? (
                          <CheckCircle2 className="h-4 w-4 text-green-600 dark:text-green-400" />
                        ) : (
                          <XCircle className="h-4 w-4 text-red-600 dark:text-red-400" />
                        )}
                      </div>
                      {day.available && (
                        <div className="text-[10px] text-muted-foreground">
                          {day.hours}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
