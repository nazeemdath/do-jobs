import { useState } from "react";
import { Plus, Calendar, Clock, Users, MapPin, ChevronLeft, ChevronRight, Sparkles, X, User2, Bell, MessageCircle, CheckCircle, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import { Command, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList } from "@/components/ui/command";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { useToast } from "@/hooks/use-toast";
import { mockShifts, mockLocations, mockStaff, mockGroups, mockSlotRequests, generateDateRange } from "@/lib/mockData";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";

const positions = [
  "Server",
  "Barman",
  "Concierge",
  "Retail Helper",
  "Driver",
  "Plumber",
  "Electrician",
];

const services = [
  "Cleaning",
  "Event Management",
  "Catering",
  "Security",
  "Maintenance",
];

export default function Slots() {
  const { toast } = useToast();
  const [requestModalOpen, setRequestModalOpen] = useState(false);
  const [requestType, setRequestType] = useState<string>("staff");
  const [selectedPosition, setSelectedPosition] = useState<string>("");
  const [selectedService, setSelectedService] = useState<string>("");
  const [selectedLocation, setSelectedLocation] = useState<string>("");
  const [selectedDate, setSelectedDate] = useState<string>("");
  const [startTime, setStartTime] = useState<string>("");
  const [endTime, setEndTime] = useState<string>("");
  const [staffCount, setStaffCount] = useState<string>("1");
  const [notes, setNotes] = useState<string>("");
  const [teamDescription, setTeamDescription] = useState<string>("");
  const [aiSuggestion, setAiSuggestion] = useState<string>("");
  const [isGeneratingAi, setIsGeneratingAi] = useState(false);
  const [filterPastStaff, setFilterPastStaff] = useState<string>("");
  const [filterGroup, setFilterGroup] = useState<string>("");
  const [selectedDateIndex, setSelectedDateIndex] = useState(3);
  const [showMoreDates, setShowMoreDates] = useState(false);
  const [selectedStaff, setSelectedStaff] = useState<string[]>([]);
  const [selectedGroups, setSelectedGroups] = useState<string[]>([]);
  const [staffSearchOpen, setStaffSearchOpen] = useState(false);
  const [groupSearchOpen, setGroupSearchOpen] = useState(false);
  const [slotDetailsOpen, setSlotDetailsOpen] = useState(false);
  const [selectedSlot, setSelectedSlot] = useState<any>(null);
  const [editMode, setEditMode] = useState(false);
  const [editRequestedCount, setEditRequestedCount] = useState<string>("");
  const [editSelectedGroups, setEditSelectedGroups] = useState<string[]>([]);
  const [editSelectedStaff, setEditSelectedStaff] = useState<string[]>([]);
  const [groupSearchTerm, setGroupSearchTerm] = useState("");
  const [staffSearchTerm, setStaffSearchTerm] = useState("");
  const [sendInvitation, setSendInvitation] = useState(false);

  const dateRange = generateDateRange(3, showMoreDates ? 10 : 5);
  const selectedFilterDate = dateRange[selectedDateIndex];

  const formatDate = (dateStr: string) => {
    const date = new Date(dateStr);
    const today = new Date();
    const yesterday = new Date(today);
    yesterday.setDate(yesterday.getDate() - 1);
    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);

    if (dateStr === today.toISOString().split('T')[0]) return "Today";
    if (dateStr === yesterday.toISOString().split('T')[0]) return "Yesterday";
    if (dateStr === tomorrow.toISOString().split('T')[0]) return "Tomorrow";
    
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
  };

  const handleGenerateAiSuggestion = async () => {
    if (!teamDescription.trim()) {
      toast({
        title: "Description Required",
        description: "Please enter a description for AI suggestions",
        variant: "destructive",
      });
      return;
    }

    setIsGeneratingAi(true);
    // Simulate AI generation
    setTimeout(() => {
      setAiSuggestion(`Based on your request for "${teamDescription}", we recommend:\n\n• Service Type: ${selectedService || 'Various services'}\n• Estimated Duration: 4-6 hours\n• Team Size: 5-8 people\n• Special Requirements: Coordination with venue management`);
      setIsGeneratingAi(false);
      toast({
        title: "AI Suggestion Generated",
        description: "Review the suggestions below",
      });
    }, 2000);
  };

  const handleRequestStaff = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (requestType === "staff") {
      if (!selectedPosition || !selectedLocation || !selectedDate || !startTime || !endTime) {
        toast({
          title: "Missing Information",
          description: "Please fill in all required fields",
          variant: "destructive",
        });
        return;
      }

      const invitationMessage = sendInvitation && (selectedStaff.length > 0 || selectedGroups.length > 0) 
        ? ` Invitations will be sent to ${selectedStaff.length} DOER(s) and ${selectedGroups.length} group(s).`
        : "";
      
      toast({
        title: "Staff Request Submitted",
        description: `Requesting ${staffCount} ${selectedPosition}(s) for ${selectedDate}.${invitationMessage}`,
      });
    } else {
      if (!selectedService || !selectedLocation || !selectedDate || !startTime || !endTime) {
        toast({
          title: "Missing Information",
          description: "Please fill in all required fields",
          variant: "destructive",
        });
        return;
      }

      const invitationMessage = sendInvitation && (selectedStaff.length > 0 || selectedGroups.length > 0) 
        ? ` Invitations will be sent to ${selectedStaff.length} DOER(s) and ${selectedGroups.length} group(s).`
        : "";

      toast({
        title: "Team Request Submitted",
        description: `Requesting ${selectedService} team for ${selectedDate}.${invitationMessage}`,
      });
    }
    
    // Reset form
    setRequestModalOpen(false);
    setRequestType("staff");
    setSelectedPosition("");
    setSelectedService("");
    setSelectedLocation("");
    setSelectedDate("");
    setStartTime("");
    setEndTime("");
    setStaffCount("1");
    setNotes("");
    setTeamDescription("");
    setAiSuggestion("");
    setFilterPastStaff("");
    setFilterGroup("");
    setSelectedStaff([]);
    setSelectedGroups([]);
    setSendInvitation(false);
  };

  const toggleStaff = (staffId: string) => {
    setSelectedStaff(prev =>
      prev.includes(staffId) ? prev.filter(id => id !== staffId) : [...prev, staffId]
    );
  };

  const toggleGroup = (groupId: string) => {
    setSelectedGroups(prev =>
      prev.includes(groupId) ? prev.filter(id => id !== groupId) : [...prev, groupId]
    );
  };

  const removeStaff = (staffId: string) => {
    setSelectedStaff(prev => prev.filter(id => id !== staffId));
  };

  const removeGroup = (groupId: string) => {
    setSelectedGroups(prev => prev.filter(id => id !== groupId));
  };

  // Filter shifts by selected date
  const shiftsForSelectedDate = mockShifts
    .filter(s => s.date === selectedFilterDate)
    .sort((a, b) => a.startTime.localeCompare(b.startTime));

  // Get slot requests for the selected date
  const slotRequestsForDate = mockSlotRequests.filter(r => r.date === selectedFilterDate);

  // Group shifts by their slot request
  const groupedSlots = slotRequestsForDate.map(request => {
    const matchingShifts = shiftsForSelectedDate.filter(
      shift => 
        shift.startTime === request.startTime && 
        shift.endTime === request.endTime && 
        shift.location === request.location
    );
    
    return {
      ...request,
      shifts: matchingShifts,
      bookedCount: matchingShifts.length,
    };
  });

  const slots = groupedSlots;

  const handleSlotClick = (slot: any) => {
    setSelectedSlot(slot);
    setSlotDetailsOpen(true);
    setEditMode(false);
    setEditRequestedCount(slot.requestedStaffCount.toString());
    setEditSelectedGroups([...slot.assignedGroups]);
    setEditSelectedStaff([...slot.assignedStaff]);
  };

  const handleEditSlot = () => {
    setEditMode(true);
  };

  const handleSaveSlot = () => {
    toast({
      title: "Slot Updated",
      description: `Updated slot requirements: ${editRequestedCount} staff requested`,
    });
    setEditMode(false);
    setSlotDetailsOpen(false);
  };

  const handleCancelEdit = () => {
    setEditMode(false);
    setEditRequestedCount(selectedSlot.requestedStaffCount.toString());
    setEditSelectedGroups([...selectedSlot.assignedGroups]);
    setEditSelectedStaff([...selectedSlot.assignedStaff]);
    setGroupSearchTerm("");
    setStaffSearchTerm("");
  };

  const toggleEditGroup = (groupId: string) => {
    setEditSelectedGroups(prev =>
      prev.includes(groupId) ? prev.filter(id => id !== groupId) : [...prev, groupId]
    );
  };

  const toggleEditStaff = (staffId: string) => {
    setEditSelectedStaff(prev =>
      prev.includes(staffId) ? prev.filter(id => id !== staffId) : [...prev, staffId]
    );
  };

  const getStatusBadgeColor = (status: string) => {
    const colors: Record<string, string> = {
      "no-response": "bg-gray-400 text-white",
      "accepted": "bg-blue-500 text-white",
      "waiting-list": "bg-yellow-500 text-white",
      "confirmed": "bg-primary text-white",
      "cancelled": "bg-red-500 text-white",
      "replaced": "bg-purple-500 text-white",
      "on-the-way": "bg-cyan-500 text-white",
      "late": "bg-orange-500 text-white",
      "nearby": "bg-teal-500 text-white",
      "reported": "bg-indigo-500 text-white",
      "working": "bg-success text-white",
      "completed": "bg-green-700 text-white",
      "absent": "bg-destructive text-white",
    };
    return colors[status] || "bg-muted";
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Slots Management</h1>
          <p className="text-muted-foreground">Manage all current and upcoming shift slots</p>
        </div>
        <Button onClick={() => setRequestModalOpen(true)}>
          <Plus className="mr-2 h-4 w-4" />
          Request
        </Button>
      </div>

      {/* Date Filter */}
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

      {/* Slots for Selected Date */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg flex items-center gap-2">
            <Calendar className="h-5 w-5 text-primary" />
            {new Date(selectedFilterDate).toLocaleDateString('en-US', { 
              weekday: 'long', 
              year: 'numeric', 
              month: 'long', 
              day: 'numeric' 
            })}
          </CardTitle>
        </CardHeader>
        <CardContent>
          {slots.length > 0 ? (
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {slots.map((slot, index) => (
                <Card 
                  key={index} 
                  className="group cursor-pointer transition-all duration-300 hover:shadow-xl hover:scale-[1.02] hover:border-primary/50"
                  onClick={() => handleSlotClick(slot)}
                >
                  <CardContent className="p-5 space-y-3">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <Clock className="h-5 w-5 text-primary" />
                        <span className="font-bold text-lg">{slot.startTime} - {slot.endTime}</span>
                      </div>
                      <Badge variant="outline" className="px-3 py-1">{slot.position}</Badge>
                    </div>
                    
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <MapPin className="h-4 w-4" />
                      <span className="font-medium">{slot.location}</span>
                    </div>
                    
                    <div className="space-y-2">
                      <div className="flex items-center justify-between p-3 rounded-lg bg-primary/10 border border-primary/20">
                        <div className="flex items-center gap-2">
                          <Users className="h-5 w-5 text-primary" />
                          <span className="font-bold text-lg text-primary">{slot.bookedCount}/{slot.requestedStaffCount}</span>
                        </div>
                        <span className="text-sm font-medium text-primary">
                          Staff
                        </span>
                      </div>
                      
                      {slot.assignedGroups.length > 0 && (
                        <div className="flex items-center gap-2 text-xs text-muted-foreground">
                          <span className="font-medium">Groups:</span>
                          <span>{slot.assignedGroups.length}</span>
                        </div>
                      )}
                      
                      {slot.assignedStaff.length > 0 && (
                        <div className="flex items-center gap-2 text-xs text-muted-foreground">
                          <span className="font-medium">Direct Staff:</span>
                          <span>{slot.assignedStaff.length}</span>
                        </div>
                      )}
                    </div>

                    <div className="pt-2">
                      <Button variant="outline" size="sm" className="w-full">
                        View Details
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          ) : (
            <div className="py-10 text-center text-muted-foreground">
              No slots scheduled for this date
            </div>
          )}
        </CardContent>
      </Card>

      {/* Slot Details Dialog */}
      <Dialog open={slotDetailsOpen} onOpenChange={setSlotDetailsOpen}>
        <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="text-2xl font-bold">Slot Booking Details</DialogTitle>
            <DialogDescription>
              {editMode ? "Edit slot requirements" : "View and manage staff bookings"}
            </DialogDescription>
          </DialogHeader>
          
          {selectedSlot && (
            <div className="space-y-6">
              {/* Slot Info Card */}
              <Card className="border-2 bg-primary/5">
                <CardContent className="pt-6 space-y-4">
                  <div className="grid gap-4 md:grid-cols-4">
                    <div className="flex items-center gap-3 p-3 rounded-lg bg-background">
                      <Clock className="h-6 w-6 text-primary" />
                      <div>
                        <span className="text-xs text-muted-foreground">Time Slot</span>
                        <p className="font-bold text-lg">{selectedSlot.startTime} - {selectedSlot.endTime}</p>
                      </div>
                    </div>
                    
                    <div className="flex items-center gap-3 p-3 rounded-lg bg-background">
                      <MapPin className="h-6 w-6 text-primary" />
                      <div>
                        <span className="text-xs text-muted-foreground">Location</span>
                        <p className="font-bold">{selectedSlot.location}</p>
                      </div>
                    </div>

                    <div className="flex items-center gap-3 p-3 rounded-lg bg-background">
                      <Users className="h-6 w-6 text-primary" />
                      <div>
                        <span className="text-xs text-muted-foreground">Requested</span>
                        {editMode ? (
                          <Input
                            type="number"
                            min="1"
                            value={editRequestedCount}
                            onChange={(e) => setEditRequestedCount(e.target.value)}
                            className="h-8 mt-1"
                          />
                        ) : (
                          <p className="font-bold text-lg">{selectedSlot.requestedStaffCount} Staff</p>
                        )}
                      </div>
                    </div>

                    <div className="flex items-center gap-3 p-3 rounded-lg bg-background">
                      <CheckCircle className="h-6 w-6 text-success" />
                      <div>
                        <span className="text-xs text-muted-foreground">Booked</span>
                        <p className="font-bold text-lg">{selectedSlot.bookedCount}/{selectedSlot.requestedStaffCount}</p>
                      </div>
                    </div>
                  </div>

                  {selectedSlot.notes && (
                    <div className="p-3 rounded-lg bg-background border-l-4 border-primary">
                      <span className="text-xs text-muted-foreground">Notes:</span>
                      <p className="text-sm mt-1">{selectedSlot.notes}</p>
                    </div>
                  )}
                </CardContent>
              </Card>

              {/* Assigned Groups and Staff */}
              <div className="grid gap-4 md:grid-cols-2">
                <Card className="border-2">
                  <CardHeader>
                    <CardTitle className="text-base">Assigned Groups</CardTitle>
                  </CardHeader>
                  <CardContent>
                    {editMode ? (
                      <div className="space-y-2">
                        <Input
                          placeholder="Search groups..."
                          value={groupSearchTerm}
                          onChange={(e) => setGroupSearchTerm(e.target.value)}
                          className="mb-2"
                        />
                        <div className="space-y-2 max-h-48 overflow-y-auto">
                          {mockGroups
                            .filter(group => 
                              group.name.toLowerCase().includes(groupSearchTerm.toLowerCase())
                            )
                            .map((group) => (
                              <div key={group.id} className="flex items-center gap-2">
                                <input
                                  type="checkbox"
                                  checked={editSelectedGroups.includes(group.id)}
                                  onChange={() => toggleEditGroup(group.id)}
                                  className="h-4 w-4"
                                />
                                <Label className="cursor-pointer flex-1">
                                  {group.name} ({group.staffIds.length} members)
                                </Label>
                              </div>
                            ))}
                        </div>
                      </div>
                    ) : selectedSlot.assignedGroups.length > 0 ? (
                      <div className="space-y-2">
                        {selectedSlot.assignedGroups.map((groupId: string) => {
                          const group = mockGroups.find(g => g.id === groupId);
                          return group ? (
                            <Badge key={groupId} variant="secondary" className="mr-2">
                              {group.name}
                            </Badge>
                          ) : null;
                        })}
                      </div>
                    ) : (
                      <p className="text-sm text-muted-foreground">No groups assigned</p>
                    )}
                  </CardContent>
                </Card>

                <Card className="border-2">
                  <CardHeader>
                    <CardTitle className="text-base">Directly Assigned Staff</CardTitle>
                  </CardHeader>
                  <CardContent>
                    {editMode ? (
                      <div className="space-y-2">
                        <Input
                          placeholder="Search staff..."
                          value={staffSearchTerm}
                          onChange={(e) => setStaffSearchTerm(e.target.value)}
                          className="mb-2"
                        />
                        <div className="space-y-2 max-h-48 overflow-y-auto">
                          {mockStaff
                            .filter(staff => 
                              staff.name.toLowerCase().includes(staffSearchTerm.toLowerCase()) ||
                              staff.position.toLowerCase().includes(staffSearchTerm.toLowerCase())
                            )
                            .map((staff) => (
                              <div key={staff.id} className="flex items-center gap-2">
                                <input
                                  type="checkbox"
                                  checked={editSelectedStaff.includes(staff.id)}
                                  onChange={() => toggleEditStaff(staff.id)}
                                  className="h-4 w-4"
                                />
                                <Label className="cursor-pointer flex-1">
                                  {staff.name} - {staff.position}
                                </Label>
                              </div>
                            ))}
                        </div>
                      </div>
                    ) : selectedSlot.assignedStaff.length > 0 ? (
                      <div className="space-y-2">
                        {selectedSlot.assignedStaff.map((staffId: string) => {
                          const staff = mockStaff.find(s => s.id === staffId);
                          return staff ? (
                            <div key={staffId} className="flex items-center gap-2 text-sm">
                              <User2 className="h-4 w-4 text-primary" />
                              <span>{staff.name}</span>
                            </div>
                          ) : null;
                        })}
                      </div>
                    ) : (
                      <p className="text-sm text-muted-foreground">No staff directly assigned</p>
                    )}
                  </CardContent>
                </Card>
              </div>

              {/* Edit Actions */}
              {editMode ? (
                <div className="flex gap-3 justify-end">
                  <Button variant="outline" onClick={handleCancelEdit} className="flex-1">
                    Cancel
                  </Button>
                  <Button onClick={handleSaveSlot} className="flex-1">
                    Save Changes
                  </Button>
                </div>
              ) : (
                <Button onClick={handleEditSlot} className="w-full">
                  Edit Slot Requirements
                </Button>
              )}

              {/* Booked Staff List */}
              <div className="space-y-3 pt-4 border-t">
                <h3 className="text-lg font-bold">Booked Staff Members ({selectedSlot.bookedCount})</h3>
                {selectedSlot.shifts.length > 0 ? (
                  <div className="grid gap-4 md:grid-cols-2">
                    {selectedSlot.shifts.map((shift: any) => (
                      <Card key={shift.id} className="border-2 hover:shadow-lg transition-all">
                        <CardContent className="p-4 space-y-3">
                          <div className="flex items-start justify-between gap-3">
                            <div className="flex items-center gap-3">
                              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-primary/20 to-primary/10">
                                <User2 className="h-6 w-6 text-primary" />
                              </div>
                              <div>
                                <h4 className="font-bold">{shift.staffName}</h4>
                                <p className="text-sm text-muted-foreground">
                                  {shift.gender === "M" ? "Male" : "Female"} • {shift.position || "General"}
                                </p>
                              </div>
                            </div>
                            <Badge className={`${getStatusBadgeColor(shift.status)} px-2 py-1 text-xs font-semibold`}>
                              {shift.status.replace(/-/g, ' ')}
                            </Badge>
                          </div>

                          {shift.station && (
                            <div className="flex items-center gap-2 text-sm p-2 rounded-lg bg-muted/50">
                              <span className="text-muted-foreground">Station:</span>
                              <span className="font-medium">{shift.station}</span>
                            </div>
                          )}

                          {shift.checkIn && (
                            <div className="flex items-center gap-2 p-2 rounded-lg bg-success/10 border border-success/20">
                              <CheckCircle className="h-4 w-4 text-success" />
                              <span className="text-sm font-medium text-success">Checked In: {shift.checkIn}</span>
                            </div>
                          )}

                          {shift.notes && (
                            <div className="p-2 rounded-lg bg-accent/50 text-sm italic border-l-2 border-primary">
                              {shift.notes}
                            </div>
                          )}

                          <div className="flex gap-2 pt-2">
                            <Button 
                              size="sm" 
                              variant="outline" 
                              className="flex-1"
                              onClick={(e) => {
                                e.stopPropagation();
                                toast({
                                  title: "Notification Sent",
                                  description: `Ping sent to ${shift.staffName}`,
                                });
                              }}
                            >
                              <Bell className="mr-1 h-3 w-3" />
                              Ping
                            </Button>
                            <Button 
                              size="sm" 
                              variant="outline" 
                              className="flex-1"
                              onClick={(e) => {
                                e.stopPropagation();
                                toast({
                                  title: "Opening Chat",
                                  description: `Starting conversation with ${shift.staffName}`,
                                });
                              }}
                            >
                              <MessageCircle className="mr-1 h-3 w-3" />
                              Chat
                            </Button>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                ) : (
                  <Card className="border-2 border-dashed">
                    <CardContent className="py-8 text-center">
                      <Users className="h-12 w-12 mx-auto text-muted-foreground mb-3 opacity-50" />
                      <p className="text-muted-foreground">No staff booked yet</p>
                    </CardContent>
                  </Card>
                )}
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>

      {/* Request Modal */}
      <Dialog open={requestModalOpen} onOpenChange={setRequestModalOpen}>
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Request Staff</DialogTitle>
            <DialogDescription>
              Fill in the details to request DOER or team services
            </DialogDescription>
          </DialogHeader>
          
          <form onSubmit={handleRequestStaff} className="space-y-6">
            <Tabs value={requestType} onValueChange={setRequestType} className="w-full">
              <TabsList className="grid w-full grid-cols-2 h-12">
                <TabsTrigger value="staff" className="text-base">DOER</TabsTrigger>
                <TabsTrigger value="team" className="text-base">Team</TabsTrigger>
              </TabsList>

              <TabsContent value="staff" className="space-y-6 mt-6">
                <div className="grid gap-6 md:grid-cols-2">
                  <div className="space-y-2">
                    <Label htmlFor="position">
                      Service Type <span className="text-destructive">*</span>
                    </Label>
                    <Select value={selectedPosition} onValueChange={setSelectedPosition} required>
                      <SelectTrigger id="position">
                        <SelectValue placeholder="Select service" />
                      </SelectTrigger>
                      <SelectContent>
                        {positions.map(position => (
                          <SelectItem key={position} value={position.toLowerCase()}>
                            {position}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="location">
                      Location <span className="text-destructive">*</span>
                    </Label>
                    <Select value={selectedLocation} onValueChange={setSelectedLocation} required>
                      <SelectTrigger id="location">
                        <SelectValue placeholder="Select location" />
                      </SelectTrigger>
                      <SelectContent>
                        {mockLocations.map(location => (
                          <SelectItem key={location.id} value={location.id}>
                            {location.name}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="date">
                      Date <span className="text-destructive">*</span>
                    </Label>
                    <Input
                      id="date"
                      type="date"
                      value={selectedDate}
                      onChange={(e) => setSelectedDate(e.target.value)}
                      required
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="staffCount">
                      Team Size <span className="text-destructive">*</span>
                    </Label>
                    <Input
                      id="staffCount"
                      type="number"
                      min="1"
                      max="50"
                      value={staffCount}
                      onChange={(e) => setStaffCount(e.target.value)}
                      required
                      placeholder="1"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="startTime">
                      Start Time <span className="text-destructive">*</span>
                    </Label>
                    <Input
                      id="startTime"
                      type="time"
                      value={startTime}
                      onChange={(e) => setStartTime(e.target.value)}
                      required
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="endTime">
                      End Time <span className="text-destructive">*</span>
                    </Label>
                    <Input
                      id="endTime"
                      type="time"
                      value={endTime}
                      onChange={(e) => setEndTime(e.target.value)}
                      required
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="notes">Things to Note</Label>
                  <Textarea
                    id="notes"
                    placeholder="Add any special requirements or notes..."
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    rows={3}
                  />
                </div>

                <Separator />

                <div className="space-y-4">
                  <h4 className="text-sm font-semibold">DOER Selection (Optional)</h4>
                  
                  <div className="space-y-2">
                    <Label>Add Specific DOER</Label>
                    <Popover open={staffSearchOpen} onOpenChange={setStaffSearchOpen}>
                      <PopoverTrigger asChild>
                        <Button variant="outline" className="w-full justify-start text-muted-foreground">
                          <User2 className="mr-2 h-4 w-4" />
                          Search and add DOER...
                        </Button>
                      </PopoverTrigger>
                      <PopoverContent className="w-full p-0" align="start">
                        <Command>
                          <CommandInput placeholder="Search DOER..." />
                          <CommandList>
                            <CommandEmpty>No DOER found.</CommandEmpty>
                            <CommandGroup>
                              {mockStaff.map((staff) => (
                                <CommandItem
                                  key={staff.id}
                                  onSelect={() => {
                                    toggleStaff(staff.id);
                                    setStaffSearchOpen(false);
                                  }}
                                >
                                  {staff.name} - {staff.position || "No position"}
                                </CommandItem>
                              ))}
                            </CommandGroup>
                          </CommandList>
                        </Command>
                      </PopoverContent>
                    </Popover>
                    
                    {selectedStaff.length > 0 && (
                      <div className="flex flex-wrap gap-2 mt-2">
                        {selectedStaff.map((staffId) => {
                          const staff = mockStaff.find((s) => s.id === staffId);
                          return staff ? (
                            <Badge key={staffId} variant="secondary" className="gap-1">
                              {staff.name}
                              <X
                                className="h-3 w-3 cursor-pointer hover:text-destructive"
                                onClick={() => removeStaff(staffId)}
                              />
                            </Badge>
                          ) : null;
                        })}
                      </div>
                    )}
                  </div>

                  <div className="space-y-2">
                    <Label>Filter by Groups</Label>
                    <Popover open={groupSearchOpen} onOpenChange={setGroupSearchOpen}>
                      <PopoverTrigger asChild>
                        <Button variant="outline" className="w-full justify-start text-muted-foreground">
                          <Users className="mr-2 h-4 w-4" />
                          Search and add groups...
                        </Button>
                      </PopoverTrigger>
                      <PopoverContent className="w-full p-0" align="start">
                        <Command>
                          <CommandInput placeholder="Search groups..." />
                          <CommandList>
                            <CommandEmpty>No groups found.</CommandEmpty>
                            <CommandGroup>
                              {mockGroups.map((group) => (
                                <CommandItem
                                  key={group.id}
                                  onSelect={() => {
                                    toggleGroup(group.id);
                                    setGroupSearchOpen(false);
                                  }}
                                >
                                  {group.name} ({group.staffIds.length} members)
                                </CommandItem>
                              ))}
                            </CommandGroup>
                          </CommandList>
                        </Command>
                      </PopoverContent>
                    </Popover>
                    
                    {selectedGroups.length > 0 && (
                      <div className="flex flex-wrap gap-2 mt-2">
                        {selectedGroups.map((groupId) => {
                          const group = mockGroups.find((g) => g.id === groupId);
                          return group ? (
                            <Badge key={groupId} variant="secondary" className="gap-1">
                              {group.name}
                              <X
                                className="h-3 w-3 cursor-pointer hover:text-destructive"
                                onClick={() => removeGroup(groupId)}
                              />
                            </Badge>
                          ) : null;
                        })}
                      </div>
                    )}
                  </div>

                  {(selectedStaff.length > 0 || selectedGroups.length > 0) && (
                    <div className="flex items-start space-x-3 p-4 rounded-lg bg-primary/5 border border-primary/20">
                      <Checkbox 
                        id="send-invitation-staff" 
                        checked={sendInvitation}
                        onCheckedChange={(checked) => setSendInvitation(checked === true)}
                      />
                      <div className="flex-1">
                        <Label 
                          htmlFor="send-invitation-staff" 
                          className="text-sm font-semibold cursor-pointer flex items-center gap-2"
                        >
                          <Send className="h-4 w-4 text-primary" />
                          Send invitation to selected DOER
                        </Label>
                        <p className="text-xs text-muted-foreground mt-1">
                          Notify {selectedStaff.length} individual DOER(s) and {selectedGroups.length} group(s) about this opportunity
                        </p>
                      </div>
                    </div>
                  )}
                </div>
              </TabsContent>

              <TabsContent value="team" className="space-y-6 mt-6">
                <div className="grid gap-6 md:grid-cols-2">
                  <div className="space-y-2">
                    <Label htmlFor="service">
                      Service Type <span className="text-destructive">*</span>
                    </Label>
                    <Select value={selectedService} onValueChange={setSelectedService} required>
                      <SelectTrigger id="service">
                        <SelectValue placeholder="Select service" />
                      </SelectTrigger>
                      <SelectContent>
                        {services.map(service => (
                          <SelectItem key={service} value={service.toLowerCase()}>
                            {service}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="teamLocation">
                      Location <span className="text-destructive">*</span>
                    </Label>
                    <Select value={selectedLocation} onValueChange={setSelectedLocation} required>
                      <SelectTrigger id="teamLocation">
                        <SelectValue placeholder="Select location" />
                      </SelectTrigger>
                      <SelectContent>
                        {mockLocations.map(location => (
                          <SelectItem key={location.id} value={location.id}>
                            {location.name}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="teamDate">
                      Date <span className="text-destructive">*</span>
                    </Label>
                    <Input
                      id="teamDate"
                      type="date"
                      value={selectedDate}
                      onChange={(e) => setSelectedDate(e.target.value)}
                      required
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="teamSize">
                      Team Size <span className="text-destructive">*</span>
                    </Label>
                    <Input
                      id="teamSize"
                      type="number"
                      min="1"
                      max="50"
                      value={staffCount}
                      onChange={(e) => setStaffCount(e.target.value)}
                      required
                      placeholder="1"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="teamStartTime">
                      Start Time <span className="text-destructive">*</span>
                    </Label>
                    <Input
                      id="teamStartTime"
                      type="time"
                      value={startTime}
                      onChange={(e) => setStartTime(e.target.value)}
                      required
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="teamEndTime">
                      End Time <span className="text-destructive">*</span>
                    </Label>
                    <Input
                      id="teamEndTime"
                      type="time"
                      value={endTime}
                      onChange={(e) => setEndTime(e.target.value)}
                      required
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="teamNotes">Things to Note</Label>
                  <Textarea
                    id="teamNotes"
                    placeholder="Add any special requirements or notes..."
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    rows={3}
                  />
                </div>

                <Separator />

                <div className="space-y-4">
                  <h4 className="text-sm font-semibold">DOER Selection (Optional)</h4>
                  
                  <div className="space-y-2">
                    <Label>Add Specific DOER</Label>
                    <Popover open={staffSearchOpen} onOpenChange={setStaffSearchOpen}>
                      <PopoverTrigger asChild>
                        <Button variant="outline" className="w-full justify-start text-muted-foreground">
                          <User2 className="mr-2 h-4 w-4" />
                          Search and add DOER...
                        </Button>
                      </PopoverTrigger>
                      <PopoverContent className="w-full p-0" align="start">
                        <Command>
                          <CommandInput placeholder="Search DOER..." />
                          <CommandList>
                            <CommandEmpty>No DOER found.</CommandEmpty>
                            <CommandGroup>
                              {mockStaff.map((staff) => (
                                <CommandItem
                                  key={staff.id}
                                  onSelect={() => {
                                    toggleStaff(staff.id);
                                    setStaffSearchOpen(false);
                                  }}
                                >
                                  {staff.name} - {staff.position || "No position"}
                                </CommandItem>
                              ))}
                            </CommandGroup>
                          </CommandList>
                        </Command>
                      </PopoverContent>
                    </Popover>
                    
                    {selectedStaff.length > 0 && (
                      <div className="flex flex-wrap gap-2 mt-2">
                        {selectedStaff.map((staffId) => {
                          const staff = mockStaff.find((s) => s.id === staffId);
                          return staff ? (
                            <Badge key={staffId} variant="secondary" className="gap-1">
                              {staff.name}
                              <X
                                className="h-3 w-3 cursor-pointer hover:text-destructive"
                                onClick={() => removeStaff(staffId)}
                              />
                            </Badge>
                          ) : null;
                        })}
                      </div>
                    )}
                  </div>

                  <div className="space-y-2">
                    <Label>Filter by Groups</Label>
                    <Popover open={groupSearchOpen} onOpenChange={setGroupSearchOpen}>
                      <PopoverTrigger asChild>
                        <Button variant="outline" className="w-full justify-start text-muted-foreground">
                          <Users className="mr-2 h-4 w-4" />
                          Search and add groups...
                        </Button>
                      </PopoverTrigger>
                      <PopoverContent className="w-full p-0" align="start">
                        <Command>
                          <CommandInput placeholder="Search groups..." />
                          <CommandList>
                            <CommandEmpty>No groups found.</CommandEmpty>
                            <CommandGroup>
                              {mockGroups.map((group) => (
                                <CommandItem
                                  key={group.id}
                                  onSelect={() => {
                                    toggleGroup(group.id);
                                    setGroupSearchOpen(false);
                                  }}
                                >
                                  {group.name} ({group.staffIds.length} members)
                                </CommandItem>
                              ))}
                            </CommandGroup>
                          </CommandList>
                        </Command>
                      </PopoverContent>
                    </Popover>
                    
                    {selectedGroups.length > 0 && (
                      <div className="flex flex-wrap gap-2 mt-2">
                        {selectedGroups.map((groupId) => {
                          const group = mockGroups.find((g) => g.id === groupId);
                          return group ? (
                            <Badge key={groupId} variant="secondary" className="gap-1">
                              {group.name}
                              <X
                                className="h-3 w-3 cursor-pointer hover:text-destructive"
                                onClick={() => removeGroup(groupId)}
                              />
                            </Badge>
                          ) : null;
                        })}
                      </div>
                    )}
                  </div>

                  {(selectedStaff.length > 0 || selectedGroups.length > 0) && (
                    <div className="flex items-start space-x-3 p-4 rounded-lg bg-primary/5 border border-primary/20">
                      <Checkbox 
                        id="send-invitation-team" 
                        checked={sendInvitation}
                        onCheckedChange={(checked) => setSendInvitation(checked === true)}
                      />
                      <div className="flex-1">
                        <Label 
                          htmlFor="send-invitation-team" 
                          className="text-sm font-semibold cursor-pointer flex items-center gap-2"
                        >
                          <Send className="h-4 w-4 text-primary" />
                          Send invitation to selected DOER
                        </Label>
                        <p className="text-xs text-muted-foreground mt-1">
                          Notify {selectedStaff.length} individual DOER(s) and {selectedGroups.length} group(s) about this opportunity
                        </p>
                      </div>
                    </div>
                  )}
                </div>
              </TabsContent>

              <div className="flex gap-3 justify-end pt-6 border-t mt-6">
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => setRequestModalOpen(false)}
                  className="flex-1"
                >
                  Cancel
                </Button>
                <Button type="submit" className="flex-1 bg-primary hover:bg-primary-hover">
                  Submit Request
                </Button>
              </div>
            </Tabs>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
}
