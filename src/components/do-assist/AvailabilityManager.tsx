import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Clock, ChevronLeft, ChevronRight, MapPin, Plus, Edit2, Trash2 } from "lucide-react";
import { format, addDays, startOfWeek, isSameDay } from "date-fns";
import { toast } from "sonner";

interface TimeSlot {
  id: string;
  location?: string;
  startTime: string;
  endTime: string;
  type: "scheduled" | "available";
}

interface DaySlots {
  [date: string]: TimeSlot[];
}

const mockLocations = [
  "Central Mall - Downtown",
  "East Side Plaza",
  "Westfield Shopping Center",
  "North Point Office",
  "South Bay Warehouse",
  "City Center",
  "Harbor View Complex"
];

export default function AvailabilityManager() {
  const [currentWeek, setCurrentWeek] = useState(new Date());
  const [selectedDay, setSelectedDay] = useState(new Date());
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);
  const [editingSlot, setEditingSlot] = useState<{ date: string; slot: TimeSlot } | null>(null);
  const [newSlot, setNewSlot] = useState({
    startTime: "",
    endTime: "",
    type: "available" as "scheduled" | "available",
    location: ""
  });
  
  // Comprehensive mock data for scheduled slots and availability
  const generateMockData = (): DaySlots => {
    const data: DaySlots = {};
    const today = new Date();
    
    // Generate data for next 30 days
    for (let i = 0; i < 30; i++) {
      const date = addDays(today, i);
      const dateKey = format(date, "yyyy-MM-dd");
      const dayOfWeek = date.getDay();
      
      // Skip some days to show unavailable status
      if (i % 5 === 4) continue; // Every 5th day is unavailable
      
      const slots: TimeSlot[] = [];
      
      // Weekdays - more scheduled shifts
      if (dayOfWeek >= 1 && dayOfWeek <= 5) {
        if (i % 3 === 0) {
          slots.push({
            id: `${dateKey}-1`,
            location: mockLocations[i % mockLocations.length],
            startTime: "9:00 AM",
            endTime: "5:00 PM",
            type: "scheduled"
          });
        } else if (i % 3 === 1) {
          slots.push({
            id: `${dateKey}-1`,
            location: mockLocations[(i + 1) % mockLocations.length],
            startTime: "6:00 AM",
            endTime: "2:00 PM",
            type: "scheduled"
          });
          slots.push({
            id: `${dateKey}-2`,
            type: "available",
            startTime: "",
            endTime: ""
          });
        } else {
          slots.push({
            id: `${dateKey}-1`,
            type: "available",
            startTime: "",
            endTime: ""
          });
        }
      } 
      // Weekends - mix of available and scheduled
      else {
        if (i % 2 === 0) {
          slots.push({
            id: `${dateKey}-1`,
            type: "available",
            startTime: "",
            endTime: ""
          });
        } else {
          slots.push({
            id: `${dateKey}-1`,
            location: mockLocations[(i + 2) % mockLocations.length],
            startTime: "10:00 AM",
            endTime: "6:00 PM",
            type: "scheduled"
          });
        }
      }
      
      data[dateKey] = slots;
    }
    
    return data;
  };

  const [daySlots, setDaySlots] = useState<DaySlots>(generateMockData());

  // Generate week dates starting from Monday
  const weekStart = startOfWeek(currentWeek, { weekStartsOn: 1 });
  const weekDays = Array.from({ length: 7 }, (_, i) => addDays(weekStart, i));

  const handlePrevWeek = () => {
    setCurrentWeek(addDays(currentWeek, -7));
  };

  const handleNextWeek = () => {
    setCurrentWeek(addDays(currentWeek, 7));
  };

  const handleSave = () => {
    toast.success("Availability saved successfully!");
  };

  const handleAddSlot = () => {
    const dateKey = format(selectedDay, "yyyy-MM-dd");
    const newId = `${dateKey}-${Date.now()}`;
    
    const slot: TimeSlot = {
      id: newId,
      startTime: newSlot.startTime,
      endTime: newSlot.endTime,
      type: newSlot.type,
      ...(newSlot.type === "scheduled" && { location: newSlot.location })
    };

    setDaySlots(prev => ({
      ...prev,
      [dateKey]: [...(prev[dateKey] || []), slot]
    }));

    setIsAddDialogOpen(false);
    setNewSlot({ startTime: "", endTime: "", type: "available", location: "" });
    toast.success("Slot added successfully!");
  };

  const handleEditSlot = () => {
    if (!editingSlot) return;

    const updatedSlot: TimeSlot = {
      ...editingSlot.slot,
      startTime: newSlot.startTime,
      endTime: newSlot.endTime,
      type: newSlot.type,
      ...(newSlot.type === "scheduled" && { location: newSlot.location })
    };

    setDaySlots(prev => ({
      ...prev,
      [editingSlot.date]: prev[editingSlot.date].map(s => 
        s.id === editingSlot.slot.id ? updatedSlot : s
      )
    }));

    setIsEditDialogOpen(false);
    setEditingSlot(null);
    setNewSlot({ startTime: "", endTime: "", type: "available", location: "" });
    toast.success("Slot updated successfully!");
  };

  const handleDeleteSlot = (date: string, slotId: string) => {
    setDaySlots(prev => ({
      ...prev,
      [date]: prev[date].filter(s => s.id !== slotId)
    }));
    toast.success("Slot deleted successfully!");
  };

  const openAddDialog = () => {
    setNewSlot({ startTime: "", endTime: "", type: "available", location: "" });
    setIsAddDialogOpen(true);
  };

  const openEditDialog = (date: string, slot: TimeSlot) => {
    setEditingSlot({ date, slot });
    setNewSlot({
      startTime: slot.startTime,
      endTime: slot.endTime,
      type: slot.type,
      location: slot.location || ""
    });
    setIsEditDialogOpen(true);
  };

  const getAvailabilityStatus = (date: Date): "available" | "limited" | "unavailable" => {
    const dateKey = format(date, "yyyy-MM-dd");
    const slots = daySlots[dateKey];
    if (!slots || slots.length === 0) return "unavailable";
    if (slots.every(s => s.type === "available")) return "available";
    if (slots.some(s => s.type === "available")) return "limited";
    return "limited";
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "available": return "bg-emerald-500";
      case "limited": return "bg-red-500";
      case "unavailable": return "bg-gray-300";
      default: return "bg-gray-300";
    }
  };

  return (
    <div className="space-y-6">
      {/* Header with Month and Navigation */}
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-primary">
          {format(currentWeek, "MMMM yyyy")}
        </h2>
        <div className="flex items-center gap-2">
          <Button variant="ghost" size="icon" onClick={handlePrevWeek}>
            <ChevronLeft className="h-5 w-5" />
          </Button>
          <Button variant="outline" size="sm" onClick={() => setCurrentWeek(new Date())}>
            Next 7
          </Button>
          <Button variant="ghost" size="icon" onClick={handleNextWeek}>
            <ChevronRight className="h-5 w-5" />
          </Button>
        </div>
      </div>

      {/* Availability Legend */}
      <div className="flex items-center justify-center gap-6 text-sm">
        <div className="flex items-center gap-2">
          <div className="w-8 h-1 bg-emerald-500 rounded" />
          <span className="text-muted-foreground">Available</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-8 h-1 bg-red-500 rounded" />
          <span className="text-muted-foreground">Limited</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-8 h-1 bg-gray-300 rounded" />
          <span className="text-muted-foreground">Unavailable</span>
        </div>
      </div>

      {/* Week Calendar Grid */}
      <div className="grid grid-cols-7 gap-2">
        {weekDays.map((day) => {
          const isSelected = isSameDay(day, selectedDay);
          const dateKey = format(day, "yyyy-MM-dd");
          const slots = daySlots[dateKey] || [];
          const status = getAvailabilityStatus(day);

          return (
            <div key={day.toString()} className="space-y-2">
              {/* Day Header */}
              <button
                onClick={() => setSelectedDay(day)}
                className={`w-full rounded-lg p-3 text-center transition-all ${
                  isSelected
                    ? "bg-orange-500 text-white shadow-lg"
                    : "bg-card hover:bg-muted border border-border"
                }`}
              >
                <div className="text-xs font-medium uppercase">
                  {format(day, "EEE")}
                </div>
                <div className="text-2xl font-bold mt-1">
                  {format(day, "d")}
                </div>
              </button>

              {/* Availability Indicator */}
              <div className={`h-1 rounded ${getStatusColor(status)}`} />

              {/* Time Slots for this day */}
              <div className="space-y-2">
                {slots.length === 0 && (
                  <Button
                    variant="outline"
                    size="sm"
                    className="w-full"
                    onClick={() => {
                      setSelectedDay(day);
                      openAddDialog();
                    }}
                  >
                    <Plus className="h-3 w-3 mr-1" />
                    Add Slot
                  </Button>
                )}
                {slots.map((slot) => (
                  <Card
                    key={slot.id}
                    className={`overflow-hidden transition-all hover:shadow-md group ${
                      slot.type === "scheduled"
                        ? "bg-orange-50 border-orange-200"
                        : "bg-emerald-50 border-emerald-200"
                    }`}
                  >
                    <CardContent className="p-3 relative">
                      {slot.type === "scheduled" ? (
                        <div className="space-y-1">
                          <div className="flex items-center gap-1 text-xs font-medium text-orange-700">
                            <MapPin className="h-3 w-3" />
                            <span className="line-clamp-1">{slot.location}</span>
                          </div>
                          <div className="flex items-center gap-1 text-xs text-orange-600">
                            <Clock className="h-3 w-3" />
                            {slot.startTime} - {slot.endTime}
                          </div>
                        </div>
                      ) : (
                        <Badge variant="outline" className="w-full justify-center bg-emerald-500/10 border-emerald-500/20 text-emerald-700 text-xs">
                          Available
                        </Badge>
                      )}
                      
                      {/* Edit and Delete buttons - show on hover */}
                      <div className="absolute top-1 right-1 opacity-0 group-hover:opacity-100 transition-opacity flex gap-1">
                        <Button
                          variant="ghost"
                          size="icon"
                          className="h-6 w-6"
                          onClick={() => openEditDialog(dateKey, slot)}
                        >
                          <Edit2 className="h-3 w-3" />
                        </Button>
                        <Button
                          variant="ghost"
                          size="icon"
                          className="h-6 w-6 text-destructive"
                          onClick={() => handleDeleteSlot(dateKey, slot.id)}
                        >
                          <Trash2 className="h-3 w-3" />
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          );
        })}
      </div>

      {/* Action Buttons */}
      <div className="flex justify-center gap-4 pt-4">
        <Button 
          variant="outline" 
          size="lg" 
          onClick={openAddDialog}
          className="max-w-xs"
        >
          <Plus className="h-4 w-4 mr-2" />
          Add Slot to Selected Day
        </Button>
        <Button size="lg" onClick={handleSave} className="max-w-xs">
          Save Availability
        </Button>
      </div>

      {/* Add Slot Dialog */}
      <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Add Availability Slot - {format(selectedDay, "MMM d, yyyy")}</DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <div>
              <Label>Slot Type</Label>
              <Select 
                value={newSlot.type} 
                onValueChange={(value: "scheduled" | "available") => setNewSlot(prev => ({ ...prev, type: value }))}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="available">Available</SelectItem>
                  <SelectItem value="scheduled">Scheduled</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {newSlot.type === "scheduled" && (
              <>
                <div>
                  <Label>Location</Label>
                  <Select 
                    value={newSlot.location} 
                    onValueChange={(value) => setNewSlot(prev => ({ ...prev, location: value }))}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select location" />
                    </SelectTrigger>
                    <SelectContent>
                      {mockLocations.map(loc => (
                        <SelectItem key={loc} value={loc}>{loc}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label>Start Time</Label>
                    <Input 
                      type="time" 
                      value={newSlot.startTime}
                      onChange={(e) => setNewSlot(prev => ({ ...prev, startTime: e.target.value }))}
                    />
                  </div>
                  <div>
                    <Label>End Time</Label>
                    <Input 
                      type="time"
                      value={newSlot.endTime}
                      onChange={(e) => setNewSlot(prev => ({ ...prev, endTime: e.target.value }))}
                    />
                  </div>
                </div>
              </>
            )}
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsAddDialogOpen(false)}>Cancel</Button>
            <Button onClick={handleAddSlot}>Add Slot</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Edit Slot Dialog */}
      <Dialog open={isEditDialogOpen} onOpenChange={setIsEditDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Edit Availability Slot</DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <div>
              <Label>Slot Type</Label>
              <Select 
                value={newSlot.type} 
                onValueChange={(value: "scheduled" | "available") => setNewSlot(prev => ({ ...prev, type: value }))}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="available">Available</SelectItem>
                  <SelectItem value="scheduled">Scheduled</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {newSlot.type === "scheduled" && (
              <>
                <div>
                  <Label>Location</Label>
                  <Select 
                    value={newSlot.location} 
                    onValueChange={(value) => setNewSlot(prev => ({ ...prev, location: value }))}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select location" />
                    </SelectTrigger>
                    <SelectContent>
                      {mockLocations.map(loc => (
                        <SelectItem key={loc} value={loc}>{loc}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label>Start Time</Label>
                    <Input 
                      type="time" 
                      value={newSlot.startTime}
                      onChange={(e) => setNewSlot(prev => ({ ...prev, startTime: e.target.value }))}
                    />
                  </div>
                  <div>
                    <Label>End Time</Label>
                    <Input 
                      type="time"
                      value={newSlot.endTime}
                      onChange={(e) => setNewSlot(prev => ({ ...prev, endTime: e.target.value }))}
                    />
                  </div>
                </div>
              </>
            )}
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsEditDialogOpen(false)}>Cancel</Button>
            <Button onClick={handleEditSlot}>Save Changes</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
