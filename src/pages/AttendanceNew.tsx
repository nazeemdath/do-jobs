import { useState } from "react";
import { Download, ChevronLeft, ChevronRight, MessageCircle, Star, MapPin, Building2, UserCog, Calendar, Send, QrCode, Filter, ArrowLeftRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { mockShifts, generateDateRange, mockStaff, mockLocations, mockStations, mockManagers, mockEvents } from "@/lib/mockData";
import { useToast } from "@/hooks/use-toast";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import { useLocalStorage } from "@/hooks/useLocalStorage";
import { ReplacementBadge } from "@/components/ReplacementBadge";
import { ReplacementHistory } from "@/components/ReplacementHistory";
import { ReplacementDialog } from "@/components/ReplacementDialog";

interface StaffAssignments {
  locations: Record<string, string>;
  stations: Record<string, string>;
  managers: Record<string, string>;
  events: Record<string, string>;
}

export default function NewAttendance() {
  const { toast } = useToast();
  const [selectedDateIndex, setSelectedDateIndex] = useState(3);
  const [showMoreDates, setShowMoreDates] = useState(false);
  const [expandedShifts, setExpandedShifts] = useState<Set<string>>(new Set());
  const [filterShift, setFilterShift] = useState<string>("all");
  const [ratings, setRatings] = useState<Record<string, { attitude: number; knowledge: number; attire: number; comment: string }>>({});
  const [editedShiftTimes, setEditedShiftTimes] = useState<Record<string, { startTime: string; endTime: string }>>({});
  const [replacementDialogOpen, setReplacementDialogOpen] = useState(false);
  const [selectedShiftForReplacement, setSelectedShiftForReplacement] = useState<typeof mockShifts[0] | null>(null);
  
  // Use custom hook for localStorage persistence
  const [assignments, setAssignments] = useLocalStorage<StaffAssignments>('staffAssignments', {
    locations: {},
    stations: {},
    managers: {},
    events: {},
  });

  const [staffLocations, setStaffLocations] = useState<Record<string, string>>(assignments.locations);
  const [staffStations, setStaffStations] = useState<Record<string, string>>(assignments.stations);
  const [staffManagers, setStaffManagers] = useState<Record<string, string>>(assignments.managers);
  const [staffEvents, setStaffEvents] = useState<Record<string, string>>(assignments.events);
  
  const dateRange = generateDateRange(3, showMoreDates ? 10 : 5);
  const selectedDate = dateRange[selectedDateIndex];

  let shiftsForDate = mockShifts.filter(s => s.date === selectedDate);
  
  // Get unique shift times
  const uniqueShiftTimes = Array.from(
    new Set(shiftsForDate.map(s => `${s.startTime} - ${s.endTime}`))
  );
  
  if (filterShift !== "all") {
    if (filterShift === "replacements") {
      shiftsForDate = shiftsForDate.filter(s => s.wasReplaced || s.isReplacement);
    } else {
      shiftsForDate = shiftsForDate.filter(s => `${s.startTime} - ${s.endTime}` === filterShift);
    }
  }

  const handleRequestReplacement = (shift: typeof mockShifts[0]) => {
    setSelectedShiftForReplacement(shift);
    setReplacementDialogOpen(true);
  };

  const toggleShiftExpanded = (shiftId: string) => {
    const newExpanded = new Set(expandedShifts);
    if (newExpanded.has(shiftId)) {
      newExpanded.delete(shiftId);
    } else {
      newExpanded.add(shiftId);
    }
    setExpandedShifts(newExpanded);
  };

  const handleDownloadAll = () => {
    toast({
      title: "Downloading",
      description: "All attendance records are being exported.",
    });
  };

  const handleSend = () => {
    toast({
      title: "Sending",
      description: "Attendance report will be sent via email.",
    });
  };

  const handleViewQR = () => {
    toast({
      title: "QR Code",
      description: "Opening QR code for attendance tracking.",
    });
  };

  const formatDate = (dateStr: string) => {
    const date = new Date(dateStr);
    const today = new Date();
    if (dateStr === today.toISOString().split('T')[0]) return "Today";
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
  };

  const handleRatingChange = (shiftId: string, type: 'attitude' | 'knowledge' | 'attire', value: number) => {
    setRatings(prev => ({
      ...prev,
      [shiftId]: {
        ...prev[shiftId],
        [type]: value,
        comment: prev[shiftId]?.comment || "",
      }
    }));
  };

  const handleCommentChange = (shiftId: string, comment: string) => {
    setRatings(prev => ({
      ...prev,
      [shiftId]: {
        attitude: prev[shiftId]?.attitude || 0,
        knowledge: prev[shiftId]?.knowledge || 0,
        attire: prev[shiftId]?.attire || 0,
        comment,
      }
    }));
  };

  const handleSaveRating = (shiftId: string, staffName: string) => {
    toast({
      title: "Rating Saved",
      description: `Rating for ${staffName} has been saved successfully.`,
    });
  };

  const handleLocationAssignment = (shiftId: string, staffName: string, locationId: string) => {
    const updated = { ...staffLocations, [shiftId]: locationId };
    setStaffLocations(updated);
    // Sync with localStorage via hook
    setAssignments(prev => ({ ...prev, locations: updated }));
    
    const location = mockLocations.find(loc => loc.id === locationId);
    toast({
      title: "Location Assigned",
      description: `${staffName} has been assigned to ${location?.name}`,
    });
  };

  const handleStationAssignment = (shiftId: string, staffName: string, stationId: string) => {
    const updated = { ...staffStations, [shiftId]: stationId };
    setStaffStations(updated);
    // Sync with localStorage via hook
    setAssignments(prev => ({ ...prev, stations: updated }));
    
    const station = mockStations.find(st => st.id === stationId);
    toast({
      title: "Station Assigned",
      description: `${staffName} has been assigned to ${station?.name}`,
    });
  };

  const handleManagerAssignment = (shiftId: string, staffName: string, managerId: string) => {
    const updated = { ...staffManagers, [shiftId]: managerId };
    setStaffManagers(updated);
    // Sync with localStorage via hook
    setAssignments(prev => ({ ...prev, managers: updated }));
    
    const manager = mockManagers.find(m => m.id === managerId);
    toast({
      title: "Manager Assigned",
      description: `${staffName} has been assigned to ${manager?.name}`,
    });
  };

  const handleEventAssignment = (shiftId: string, staffName: string, eventId: string) => {
    const updated = { ...staffEvents, [shiftId]: eventId };
    setStaffEvents(updated);
    // Sync with localStorage via hook
    setAssignments(prev => ({ ...prev, events: updated }));
    
    const event = mockEvents.find(e => e.id === eventId);
    toast({
      title: "Event Assigned",
      description: `${staffName} has been assigned to ${event?.name}`,
    });
  };

  const handleShiftTimeChange = (shiftId: string, field: 'startTime' | 'endTime', value: string) => {
    setEditedShiftTimes(prev => ({
      ...prev,
      [shiftId]: {
        ...prev[shiftId],
        [field]: value,
      }
    }));
  };

  const handleSaveShiftTime = (shiftId: string, staffName: string) => {
    toast({
      title: "Shift Time Updated",
      description: `Actual shift time for ${staffName} has been saved.`,
    });
  };

  const completedShifts = shiftsForDate.filter(s => s.status === "completed" || s.status === "working");
  const totalHours = completedShifts.reduce((sum, s) => sum + (s.totalHours || 0), 0);
  const confirmedCount = shiftsForDate.filter(s => s.status === "confirmed").length;
  const cancelledCount = shiftsForDate.filter(s => s.status === "cancelled" || s.status === "absent").length;
  const waitingCount = shiftsForDate.filter(s => s.status === "waiting-list" || s.status === "no-response").length;

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Attendance</h1>
          <p className="text-muted-foreground">Track and manage DOER attendance</p>
        </div>
        <div className="flex gap-2">
          <Button onClick={handleDownloadAll} className="bg-primary hover:bg-primary/90">
            <Download className="mr-2 h-4 w-4" />
            Download
          </Button>
          <Button variant="outline" onClick={handleSend} className="border-primary text-primary hover:bg-primary/10">
            <Send className="mr-2 h-4 w-4" />
            Send
          </Button>
          <Button variant="outline" onClick={handleViewQR} className="border-success text-success hover:bg-success/10">
            <QrCode className="mr-2 h-4 w-4" />
            View QR Code
          </Button>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Total DOER Worked</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{completedShifts.length}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Total Hours</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{totalHours}h</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Confirmed</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-primary">{confirmedCount}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Cancelled / Waiting</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-destructive">{cancelledCount} / {waitingCount}</div>
          </CardContent>
        </Card>
      </div>

      {/* Date Selector */}
      <Card>
        <CardContent className="p-4">
          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="icon"
              onClick={() => setSelectedDateIndex(Math.max(0, selectedDateIndex - 1))}
              disabled={selectedDateIndex === 0}
            >
              <ChevronLeft className="h-4 w-4" />
            </Button>
            
            <ScrollArea className="flex-1">
              <div className="flex gap-2">
                {dateRange.map((date, index) => (
                  <Button
                    key={date}
                    variant={selectedDateIndex === index ? "default" : "outline"}
                    onClick={() => setSelectedDateIndex(index)}
                    className="whitespace-nowrap"
                  >
                    {formatDate(date)}
                  </Button>
                ))}
                {!showMoreDates && (
                  <Button variant="outline" onClick={() => setShowMoreDates(true)}>
                    + more
                  </Button>
                )}
              </div>
            </ScrollArea>

            <Button
              variant="outline"
              size="icon"
              onClick={() => setSelectedDateIndex(Math.min(dateRange.length - 1, selectedDateIndex + 1))}
              disabled={selectedDateIndex === dateRange.length - 1}
            >
              <ChevronRight className="h-4 w-4" />
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Filters */}
      <Card>
        <CardContent className="p-4">
          <div className="flex items-center gap-4">
            <Filter className="h-4 w-4 text-muted-foreground" />
            <div className="flex gap-4 flex-1">
              <div className="space-y-1 flex-1">
                <Label className="text-xs">Filter by Shift Time</Label>
                <Select value={filterShift} onValueChange={setFilterShift}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent className="bg-popover">
                    <SelectItem value="all">All Shifts</SelectItem>
                    <SelectItem value="replacements">Replacements Only</SelectItem>
                    {uniqueShiftTimes.map(time => (
                      <SelectItem key={time} value={time}>{time}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Attendance List */}
      <div className="space-y-4">
        {shiftsForDate.length > 0 ? (
          shiftsForDate.map((shift, index) => {
            const isExpanded = expandedShifts.has(shift.id);
            const currentRating = ratings[shift.id] || { attitude: shift.attitudeRating || 0, knowledge: shift.knowledgeRating || 0, attire: shift.attireRating || 0, comment: shift.ratingComment || "" };
            const currentShiftTime = editedShiftTimes[shift.id] || { startTime: shift.startTime, endTime: shift.endTime };
            
            // Determine card background for replacements
            const cardClassName = shift.wasReplaced 
              ? "bg-red-50/50 dark:bg-red-950/10" 
              : shift.isReplacement 
              ? "bg-blue-50/50 dark:bg-blue-950/10" 
              : "";
            
            return (
              <Card key={shift.id} className={cardClassName}>
                <Collapsible open={isExpanded} onOpenChange={() => toggleShiftExpanded(shift.id)}>
                  <CollapsibleTrigger asChild>
                    <CardHeader className="cursor-pointer hover:bg-accent transition-colors">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-4 flex-1">
                          <Badge variant="outline" className="text-sm font-semibold">
                            #{index + 1}
                          </Badge>
                          <div className="flex-1">
                            <div className="flex items-center gap-2 mb-1">
                              <CardTitle className="text-base">{shift.staffName}</CardTitle>
                              {shift.wasReplaced && (
                                <ReplacementBadge type="was-replaced" replacementInfo={shift.replacementInfo} />
                              )}
                              {shift.isReplacement && (
                                <ReplacementBadge type="is-replacement" replacementInfo={shift.replacementInfo} />
                              )}
                            </div>
                            <div className="flex items-center gap-4 mt-2 text-sm text-muted-foreground">
                              <span>Shift: {shift.startTime} - {shift.endTime}</span>
                              <span>Location: {shift.location}</span>
                              {shift.station && <span>Station: {shift.station}</span>}
                            </div>
                          </div>
                        </div>
                        <div className="flex items-center gap-3">
                          {shift.checkIn && (
                            <div className="text-sm">
                              <span className="text-muted-foreground">In: </span>
                              <span className="font-medium text-success">{shift.checkIn}</span>
                            </div>
                          )}
                          {shift.checkOut && (
                            <div className="text-sm">
                              <span className="text-muted-foreground">Out: </span>
                              <span className="font-medium">{shift.checkOut}</span>
                            </div>
                          )}
                          <Badge variant="outline">
                            {shift.attendanceStatus || "Pending"}
                          </Badge>
                        </div>
                      </div>
                    </CardHeader>
                  </CollapsibleTrigger>
                  
                  <CollapsibleContent>
                    <CardContent className="border-t pt-6 space-y-6">
                      <div className="grid gap-6 md:grid-cols-[1fr,1.5fr]">
                        {/* Left Column - Quick Actions & Assignments */}
                        <div className="space-y-4">
                          <div>
                            <Label className="text-sm font-semibold mb-3 block">Quick Actions</Label>
                            <div className="flex gap-2 flex-wrap">
                              <Button 
                                variant="outline" 
                                size="sm"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  toast({
                                    title: "Opening Chat",
                                    description: `Starting conversation with ${shift.staffName}`,
                                  });
                                }}
                              >
                                <MessageCircle className="mr-2 h-4 w-4" />
                                Chat
                              </Button>
                              {!shift.wasReplaced && !shift.isReplacement && (
                                <Button 
                                  variant="outline" 
                                  size="sm"
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    handleRequestReplacement(shift);
                                  }}
                                  className="border-primary text-primary hover:bg-primary/10"
                                >
                                  <ArrowLeftRight className="mr-2 h-4 w-4" />
                                  Request Replacement
                                </Button>
                              )}
                              <Select defaultValue={shift.attendanceStatus || "Processing"}>
                                <SelectTrigger className="w-[140px]">
                                  <SelectValue />
                                </SelectTrigger>
                                <SelectContent className="bg-popover z-50">
                                  <SelectItem value="Processing">Processing</SelectItem>
                                  <SelectItem value="Signed Off">Signed Off</SelectItem>
                                  <SelectItem value="Completed">Completed</SelectItem>
                                  <SelectItem value="Locked">Locked</SelectItem>
                                </SelectContent>
                              </Select>
                            </div>
                          </div>

                          <Separator />

                          {/* Show Replacement History if applicable */}
                          {shift.replacementInfo && (shift.wasReplaced || shift.isReplacement) && (
                            <>
                              <ReplacementHistory replacementInfo={shift.replacementInfo} />
                              <Separator />
                            </>
                          )}

                          <div>
                            <Label className="text-sm font-semibold mb-3 block">Assignments</Label>
                            <div className="space-y-3">
                              <div className="flex items-center gap-2">
                                <MapPin className="h-4 w-4 text-muted-foreground flex-shrink-0" />
                                <Select 
                                  value={staffLocations[shift.id] || shift.location} 
                                  onValueChange={(value) => handleLocationAssignment(shift.id, shift.staffName, value)}
                                >
                                  <SelectTrigger className="flex-1">
                                    <SelectValue placeholder="Assign Location" />
                                  </SelectTrigger>
                                  <SelectContent className="bg-popover z-50">
                                    {mockLocations.map(location => (
                                      <SelectItem key={location.id} value={location.id}>
                                        {location.name}
                                      </SelectItem>
                                    ))}
                                  </SelectContent>
                                </Select>
                              </div>

                              <div className="flex items-center gap-2">
                                <Building2 className="h-4 w-4 text-muted-foreground flex-shrink-0" />
                                <Select 
                                  value={staffStations[shift.id] || shift.station} 
                                  onValueChange={(value) => handleStationAssignment(shift.id, shift.staffName, value)}
                                >
                                  <SelectTrigger className="flex-1">
                                    <SelectValue placeholder="Assign Station" />
                                  </SelectTrigger>
                                  <SelectContent className="bg-popover z-50">
                                    {mockStations.map(station => (
                                      <SelectItem key={station.id} value={station.id}>
                                        {station.name}
                                      </SelectItem>
                                    ))}
                                  </SelectContent>
                                </Select>
                              </div>

                              <div className="flex items-center gap-2">
                                <UserCog className="h-4 w-4 text-muted-foreground flex-shrink-0" />
                                <Select 
                                  value={staffManagers[shift.id] || shift.manager} 
                                  onValueChange={(value) => handleManagerAssignment(shift.id, shift.staffName, value)}
                                >
                                  <SelectTrigger className="flex-1">
                                    <SelectValue placeholder="Assign Manager" />
                                  </SelectTrigger>
                                  <SelectContent className="bg-popover z-50">
                                    {mockManagers.map(manager => (
                                      <SelectItem key={manager.id} value={manager.id}>
                                        {manager.name}
                                      </SelectItem>
                                    ))}
                                  </SelectContent>
                                </Select>
                              </div>

                              <div className="flex items-center gap-2">
                                <Calendar className="h-4 w-4 text-muted-foreground flex-shrink-0" />
                                <Select 
                                  value={staffEvents[shift.id] || shift.event} 
                                  onValueChange={(value) => handleEventAssignment(shift.id, shift.staffName, value)}
                                >
                                  <SelectTrigger className="flex-1">
                                    <SelectValue placeholder="Assign Event" />
                                  </SelectTrigger>
                                  <SelectContent className="bg-popover z-50">
                                    {mockEvents.map(event => (
                                      <SelectItem key={event.id} value={event.id}>
                                        {event.name}
                                      </SelectItem>
                                    ))}
                                  </SelectContent>
                                </Select>
                              </div>
                            </div>
                          </div>
                        </div>

                        {/* Right Column - Time Tracking */}
                        <div className="space-y-3">
                          <Label className="text-sm font-semibold">Time Tracking</Label>
                          
                          {/* 1. Actual Shift Time */}
                          <div className="p-3 rounded-lg bg-muted/50 space-y-2">
                            <Label className="text-xs text-muted-foreground">1. Actual Shift Time</Label>
                            <div className="flex gap-2 items-center">
                              <Input
                                type="time"
                                step="900"
                                value={currentShiftTime.startTime}
                                onChange={(e) => handleShiftTimeChange(shift.id, 'startTime', e.target.value)}
                                className="flex-1"
                              />
                              <span className="text-muted-foreground">-</span>
                              <Input
                                type="time"
                                step="900"
                                value={currentShiftTime.endTime}
                                onChange={(e) => handleShiftTimeChange(shift.id, 'endTime', e.target.value)}
                                className="flex-1"
                              />
                              <Button 
                                size="sm" 
                                variant="outline"
                                onClick={() => handleSaveShiftTime(shift.id, shift.staffName)}
                              >
                                Save
                              </Button>
                            </div>
                          </div>

                          {/* 2. QR Scan Times */}
                          <div className="p-3 rounded-lg bg-muted/50 space-y-1">
                            <Label className="text-xs text-muted-foreground">2. QR Scan Time</Label>
                            <div className="flex gap-4 text-sm">
                              <div>
                                <span className="text-muted-foreground">Scan In: </span>
                                <span className="font-medium text-success">{shift.checkIn || "Not scanned"}</span>
                              </div>
                              <div>
                                <span className="text-muted-foreground">Scan Out: </span>
                                <span className="font-medium">{shift.checkOut || "Not scanned"}</span>
                              </div>
                            </div>
                          </div>

                          {/* 3. Backend Sign In/Out Time */}
                          <div className="p-3 rounded-lg bg-muted/50 space-y-2">
                            <Label className="text-xs text-muted-foreground">3. Sign In/Out Time (Backend)</Label>
                            <div className="flex gap-4 text-sm">
                              <div>
                                <span className="text-muted-foreground">Sign In: </span>
                                <span className="font-medium">{shift.signInTime || "Not signed in"}</span>
                              </div>
                              <div>
                                <span className="text-muted-foreground">Sign Out: </span>
                                <span className="font-medium">{shift.signOutTime || "Not signed out"}</span>
                              </div>
                            </div>
                            <div className="text-sm">
                              <span className="text-muted-foreground">Break Time: </span>
                              <span className="font-medium">{shift.breakTime || "No break"}</span>
                            </div>
                          </div>

                          {/* Total Hours - based on sign in/out */}
                          <div className="p-3 rounded-lg bg-primary/10 border border-primary/20">
                            <div className="flex items-center justify-between">
                              <Label className="text-xs font-medium">Total Hours Worked</Label>
                              <span className="text-lg font-bold text-primary">{shift.totalHours || 0}h</span>
                            </div>
                            <p className="text-xs text-muted-foreground mt-1">Calculated from Sign In/Out time minus break</p>
                          </div>
                        </div>
                      </div>

                      <Separator />

                       {/* Rate Staff Performance - Moved to Bottom */}
                      <div className="space-y-4">
                        <Label className="text-sm font-semibold">Rate DOER Performance</Label>
                        <div className="grid gap-4 md:grid-cols-3">
                          <div className="space-y-2">
                            <Label htmlFor={`attitude-${shift.id}`} className="text-xs">Attitude (1-5)</Label>
                            <div className="flex gap-1">
                              {[1, 2, 3, 4, 5].map(rating => (
                                <button
                                  key={rating}
                                  type="button"
                                  onClick={() => handleRatingChange(shift.id, 'attitude', rating)}
                                  className="transition-colors"
                                >
                                  <Star 
                                    className={`h-5 w-5 ${rating <= currentRating.attitude ? 'fill-primary text-primary' : 'text-muted-foreground'}`}
                                  />
                                </button>
                              ))}
                            </div>
                          </div>
                          <div className="space-y-2">
                            <Label htmlFor={`knowledge-${shift.id}`} className="text-xs">Knowledge (1-5)</Label>
                            <div className="flex gap-1">
                              {[1, 2, 3, 4, 5].map(rating => (
                                <button
                                  key={rating}
                                  type="button"
                                  onClick={() => handleRatingChange(shift.id, 'knowledge', rating)}
                                  className="transition-colors"
                                >
                                  <Star 
                                    className={`h-5 w-5 ${rating <= currentRating.knowledge ? 'fill-primary text-primary' : 'text-muted-foreground'}`}
                                  />
                                </button>
                              ))}
                            </div>
                          </div>
                          <div className="space-y-2">
                            <Label htmlFor={`attire-${shift.id}`} className="text-xs">Attire (1-5)</Label>
                            <div className="flex gap-1">
                              {[1, 2, 3, 4, 5].map(rating => (
                                <button
                                  key={rating}
                                  type="button"
                                  onClick={() => handleRatingChange(shift.id, 'attire', rating)}
                                  className="transition-colors"
                                >
                                  <Star 
                                    className={`h-5 w-5 ${rating <= currentRating.attire ? 'fill-primary text-primary' : 'text-muted-foreground'}`}
                                  />
                                </button>
                              ))}
                            </div>
                          </div>
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor={`comment-${shift.id}`} className="text-xs">Comments</Label>
                          <Textarea
                            id={`comment-${shift.id}`}
                            placeholder="Add performance notes..."
                            value={currentRating.comment}
                            onChange={(e) => handleCommentChange(shift.id, e.target.value)}
                            rows={2}
                          />
                        </div>
                        <Button 
                          size="sm"
                          onClick={() => handleSaveRating(shift.id, shift.staffName)}
                          className="w-full md:w-auto"
                        >
                          Save Rating
                        </Button>
                      </div>
                    </CardContent>
                  </CollapsibleContent>
                </Collapsible>
              </Card>
            );
          })
        ) : (
          <Card>
            <CardContent className="py-10 text-center text-muted-foreground">
              No attendance records for this date
            </CardContent>
          </Card>
        )}
      </div>

      {/* Replacement Dialog */}
      {selectedShiftForReplacement && (
        <ReplacementDialog
          open={replacementDialogOpen}
          onOpenChange={setReplacementDialogOpen}
          shift={selectedShiftForReplacement}
        />
      )}
    </div>
  );
}
