import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ChevronLeft, ChevronRight, MapPin, Clock } from "lucide-react";
import { format, startOfWeek, addDays, addWeeks, subWeeks, isSameDay } from "date-fns";

// Mock roster data with availability info
const mockRosterData = [
  {
    id: 1,
    staffName: "John Smith",
    role: "Security Officer",
    availability: [0, 1, 2, 4, 5], // Available Mon, Tue, Wed, Fri, Sat
    shifts: [
      { day: 0, location: "Mall A", time: "9:00 AM - 5:00 PM" },
      { day: 2, location: "Mall A", time: "9:00 AM - 5:00 PM" },
    ],
  },
  {
    id: 2,
    staffName: "Sarah Johnson",
    role: "Security Supervisor",
    availability: [1, 2, 3, 4, 5], // Available Tue-Sat
    shifts: [
      { day: 1, location: "Office B", time: "6:00 AM - 2:00 PM" },
      { day: 3, location: "Mall A", time: "6:00 AM - 2:00 PM" },
      { day: 5, location: "Office B", time: "6:00 AM - 2:00 PM" },
    ],
  },
  {
    id: 3,
    staffName: "Mike Wilson",
    role: "Security Officer",
    availability: [0, 2, 3, 4, 6], // Available Mon, Wed, Thu, Fri, Sun
    shifts: [
      { day: 0, location: "Office B", time: "10:00 PM - 6:00 AM" },
      { day: 2, location: "Office B", time: "10:00 PM - 6:00 AM" },
      { day: 4, location: "Mall A", time: "10:00 PM - 6:00 AM" },
    ],
  },
  {
    id: 4,
    staffName: "Emily Davis",
    role: "Security Officer",
    availability: [1, 2, 3, 4, 5, 6], // Available Tue-Sun
    shifts: [], // No shifts assigned yet
  },
  {
    id: 5,
    staffName: "David Brown",
    role: "Security Guard",
    availability: [0, 1, 3, 5, 6], // Available Mon, Tue, Thu, Sat, Sun
    shifts: [
      { day: 1, location: "Mall A", time: "2:00 PM - 10:00 PM" },
      { day: 3, location: "Office B", time: "2:00 PM - 10:00 PM" },
    ],
  },
];

export default function RosterCalendar() {
  const [currentWeek, setCurrentWeek] = useState(new Date());
  const weekStart = startOfWeek(currentWeek, { weekStartsOn: 1 }); // Monday

  const weekDays = Array.from({ length: 7 }, (_, i) => addDays(weekStart, i));

  const nextWeek = () => setCurrentWeek(addWeeks(currentWeek, 1));
  const prevWeek = () => setCurrentWeek(subWeeks(currentWeek, 1));

  return (
    <div className="space-y-4">
      {/* Week Navigation */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Button variant="outline" size="icon" onClick={prevWeek}>
            <ChevronLeft className="h-4 w-4" />
          </Button>
          <Button variant="outline" size="icon" onClick={nextWeek}>
            <ChevronRight className="h-4 w-4" />
          </Button>
        </div>
        <div className="text-lg font-semibold">
          Week of {format(weekStart, "MMM d")} - {format(addDays(weekStart, 6), "MMM d, yyyy")}
        </div>
        <Button
          variant="outline"
          onClick={() => setCurrentWeek(new Date())}
        >
          Today
        </Button>
      </div>

      {/* Calendar Grid */}
      <div className="grid grid-cols-8 gap-2">
        {/* Header Row */}
        <div className="font-semibold text-sm text-muted-foreground">Staff</div>
        {weekDays.map((day, idx) => (
          <div
            key={idx}
            className={`text-center p-2 rounded-lg ${
              isSameDay(day, new Date())
                ? "bg-primary text-primary-foreground font-semibold"
                : "bg-muted"
            }`}
          >
            <div className="text-xs uppercase">{format(day, "EEE")}</div>
            <div className="text-lg font-bold">{format(day, "d")}</div>
          </div>
        ))}

        {/* Roster Rows */}
        {mockRosterData.map((staff) => (
          <>
            <div className="flex flex-col justify-center py-2 border-r border-border">
              <div className="font-medium text-sm">{staff.staffName}</div>
              <div className="text-xs text-muted-foreground">{staff.role}</div>
            </div>
            {weekDays.map((_, dayIdx) => {
              const shift = staff.shifts.find((s) => s.day === dayIdx);
              const isAvailable = staff.availability.includes(dayIdx);
              return (
                <div
                  key={dayIdx}
                  className={`min-h-[80px] p-2 rounded-lg border-2 cursor-pointer transition-colors ${
                    shift
                      ? "bg-primary/10 border-primary/30 hover:bg-primary/20"
                      : isAvailable
                      ? "bg-green-500/10 border-green-500/30 hover:bg-green-500/20"
                      : "bg-muted/30 border-muted"
                  }`}
                >
                  {shift ? (
                    <div className="space-y-1">
                      <Badge variant="secondary" className="text-xs w-full justify-start gap-1">
                        <MapPin className="h-3 w-3" />
                        {shift.location}
                      </Badge>
                      <div className="flex items-center gap-1 text-xs text-muted-foreground">
                        <Clock className="h-3 w-3" />
                        {shift.time}
                      </div>
                    </div>
                  ) : isAvailable ? (
                    <div className="flex items-center justify-center h-full">
                      <Badge variant="outline" className="text-xs bg-green-500/20 text-green-700 dark:text-green-400 border-green-500/30">
                        Available
                      </Badge>
                    </div>
                  ) : null}
                </div>
              );
            })}
          </>
        ))}
      </div>

      {/* Legend */}
      <div className="flex items-center gap-4 pt-4 border-t">
        <div className="flex items-center gap-2">
          <div className="h-4 w-4 rounded bg-primary/10 border-2 border-primary/30"></div>
          <span className="text-sm text-muted-foreground">Assigned Shift</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="h-4 w-4 rounded bg-green-500/10 border-2 border-green-500/30"></div>
          <span className="text-sm text-muted-foreground">Available (No Shift)</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="h-4 w-4 rounded bg-muted/30 border-2 border-muted"></div>
          <span className="text-sm text-muted-foreground">Unavailable</span>
        </div>
      </div>
    </div>
  );
}
