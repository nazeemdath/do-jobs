import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Calendar as CalendarIcon, CheckCircle, Circle, Clock } from "lucide-react";

export default function AvailabilityCalendar() {
  const [selectedDates, setSelectedDates] = useState<Set<string>>(new Set(["2025-10-24", "2025-10-25"]));
  const [selectedTimeSlots, setSelectedTimeSlots] = useState<Record<string, string[]>>({
    "2025-10-24": ["morning", "afternoon"],
    "2025-10-25": ["afternoon", "evening"],
  });

  const timeSlots = [
    { id: "morning", label: "Morning", time: "6AM - 12PM" },
    { id: "afternoon", label: "Afternoon", time: "12PM - 6PM" },
    { id: "evening", label: "Evening", time: "6PM - 12AM" },
  ];

  // Generate dates for next 14 days
  const dates = Array.from({ length: 14 }, (_, i) => {
    const date = new Date();
    date.setDate(date.getDate() + i);
    return date.toISOString().split("T")[0];
  });

  const toggleDate = (date: string) => {
    const newSelected = new Set(selectedDates);
    if (newSelected.has(date)) {
      newSelected.delete(date);
      const newSlots = { ...selectedTimeSlots };
      delete newSlots[date];
      setSelectedTimeSlots(newSlots);
    } else {
      newSelected.add(date);
    }
    setSelectedDates(newSelected);
  };

  const toggleTimeSlot = (date: string, slotId: string) => {
    if (!selectedDates.has(date)) return;

    const currentSlots = selectedTimeSlots[date] || [];
    const newSlots = currentSlots.includes(slotId)
      ? currentSlots.filter((s) => s !== slotId)
      : [...currentSlots, slotId];

    setSelectedTimeSlots({
      ...selectedTimeSlots,
      [date]: newSlots,
    });
  };

  const formatDate = (dateStr: string) => {
    const date = new Date(dateStr);
    return {
      day: date.getDate(),
      weekday: date.toLocaleDateString("en-US", { weekday: "short" }),
      month: date.toLocaleDateString("en-US", { month: "short" }),
    };
  };

  return (
    <div className="space-y-4">
      {/* Header Stats */}
      <Card className="bg-gradient-to-br from-purple-500/10 via-purple-500/5 to-background border-purple-200">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <CalendarIcon className="h-5 w-5 text-purple-600" />
            Set Your Availability
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-3 gap-3">
            <div className="text-center">
              <p className="text-2xl font-bold text-purple-600">{selectedDates.size}</p>
              <p className="text-xs text-muted-foreground">Days Available</p>
            </div>
            <div className="text-center">
              <p className="text-2xl font-bold text-purple-600">
                {Object.values(selectedTimeSlots).flat().length}
              </p>
              <p className="text-xs text-muted-foreground">Time Slots</p>
            </div>
            <div className="text-center">
              <p className="text-2xl font-bold text-purple-600">5</p>
              <p className="text-xs text-muted-foreground">Matches</p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Calendar Grid */}
      <div className="grid grid-cols-2 gap-3">
        {dates.map((date) => {
          const { day, weekday, month } = formatDate(date);
          const isSelected = selectedDates.has(date);
          const slots = selectedTimeSlots[date] || [];

          return (
            <Card
              key={date}
                className={`cursor-pointer transition-all hover-scale ${
                isSelected
                  ? "bg-purple-500/10 border-purple-500/30 shadow-md"
                  : "bg-card/50 backdrop-blur-sm border-border/50"
              }`}
              onClick={() => toggleDate(date)}
            >
              <CardContent className="p-4">
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <p className="text-2xl font-bold">{day}</p>
                    <p className="text-xs text-muted-foreground">
                      {weekday}, {month}
                    </p>
                  </div>
                  {isSelected ? (
                    <CheckCircle className="h-5 w-5 text-purple-600" />
                  ) : (
                    <Circle className="h-5 w-5 text-muted-foreground" />
                  )}
                </div>

                {isSelected && (
                  <div className="space-y-1" onClick={(e) => e.stopPropagation()}>
                    {timeSlots.map((slot) => (
                      <button
                        key={slot.id}
                        onClick={() => toggleTimeSlot(date, slot.id)}
                        className={`w-full text-left px-2 py-1.5 rounded text-xs transition-colors ${
                          slots.includes(slot.id)
                            ? "bg-purple-500/20 text-purple-700 font-medium"
                            : "bg-muted/50 text-muted-foreground hover:bg-muted"
                        }`}
                      >
                        <div className="flex items-center gap-1">
                          <Clock className="h-3 w-3" />
                          <span>{slot.label}</span>
                        </div>
                      </button>
                    ))}
                  </div>
                )}

                {isSelected && slots.length > 0 && (
                  <Badge
                    variant="outline"
                    className="mt-2 w-full justify-center bg-purple-500/10 border-purple-500/20 text-purple-700"
                  >
                    {slots.length} slot{slots.length > 1 ? "s" : ""} selected
                  </Badge>
                )}
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Save Button */}
      <Button className="w-full" size="lg">
        Save Availability
      </Button>
    </div>
  );
}
