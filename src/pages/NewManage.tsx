import { useState } from "react";
import { Plus, MapPin, Calendar, MessageCircle, Building2, UserCircle, Users, ChevronLeft, ChevronRight, UserPlus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { mockLocations, mockStations, mockManagers, mockEvents, mockShifts, generateDateRange } from "@/lib/mockData";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useToast } from "@/hooks/use-toast";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";
import { ScrollArea } from "@/components/ui/scroll-area";
import { useLocalStorage } from "@/hooks/useLocalStorage";

interface StaffAssignments {
  locations: Record<string, string>;
  stations: Record<string, string>;
  managers: Record<string, string>;
  events: Record<string, string>;
}

export default function NewManage() {
  const { toast } = useToast();
  const [addDialogOpen, setAddDialogOpen] = useState(false);
  const [selectedTab, setSelectedTab] = useState("locations");
  const [chatDialogOpen, setChatDialogOpen] = useState(false);
  const [selectedItem, setSelectedItem] = useState<any>(null);
  const [assignDialogOpen, setAssignDialogOpen] = useState(false);
  const [assigningTo, setAssigningTo] = useState<any>(null);
  const [selectedShiftForAssign, setSelectedShiftForAssign] = useState<string>("");
  const [selectedDateIndex, setSelectedDateIndex] = useState(3);
  const [showMoreDates, setShowMoreDates] = useState(false);
  const [addExternalStaffOpen, setAddExternalStaffOpen] = useState(false);
  
  // External staff form state
  const [newExternalStaff, setNewExternalStaff] = useState({
    name: "",
    contact: "",
    tag: "",
  });
  
  const dateRange = generateDateRange(3, showMoreDates ? 10 : 5);
  const selectedDate = dateRange[selectedDateIndex];
  
  // Use custom hook for localStorage persistence
  const [assignments, setAssignments] = useLocalStorage<StaffAssignments>('staffAssignments', {
    locations: {},
    stations: {},
    managers: {},
    events: {}
  });

  const handleSendInstructions = (e: React.FormEvent) => {
    e.preventDefault();
    toast({
      title: "Instructions Sent",
      description: `Instructions have been sent via chat`,
    });
    setChatDialogOpen(false);
  };

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    toast({
      title: "Item Added",
      description: `New ${selectedTab.slice(0, -1)} has been added successfully`,
    });
    setAddDialogOpen(false);
  };

  const addExternalStaff = () => {
    if (!newExternalStaff.name || !newExternalStaff.contact || !newExternalStaff.tag) {
      toast({
        title: "Missing Information",
        description: "Please provide name, contact number, and select a tag",
        variant: "destructive",
      });
      return;
    }
    
    toast({
      title: "External DOER Added",
      description: `${newExternalStaff.name} (${newExternalStaff.tag}) has been added to the system`,
    });
    
    setAddExternalStaffOpen(false);
    setNewExternalStaff({
      name: "",
      contact: "",
      tag: "",
    });
  };

  const openChatDialog = (item: any) => {
    setSelectedItem(item);
    setChatDialogOpen(true);
  };

  const openAssignDialog = (item: any, type: string) => {
    setAssigningTo({ ...item, type });
    setSelectedShiftForAssign("");
    setAssignDialogOpen(true);
  };

  const handleAssignStaff = () => {
    if (!selectedShiftForAssign || !assigningTo) return;
    
    const newAssignments = { ...assignments };
    const assignmentType = assigningTo.type + 's' as keyof StaffAssignments;
    newAssignments[assignmentType][selectedShiftForAssign] = assigningTo.id;
    
    setAssignments(newAssignments);
    
    const shift = mockShifts.find(s => s.id === selectedShiftForAssign);
    toast({
      title: "DOER Assigned",
      description: `${shift?.staffName} has been assigned to ${assigningTo.name}`,
    });
    
    setAssignDialogOpen(false);
  };

  const handleUnassignStaff = (shiftId: string, type: keyof StaffAssignments) => {
    const newAssignments = { ...assignments };
    delete newAssignments[type][shiftId];
    setAssignments(newAssignments);
    
    toast({
      title: "DOER Unassigned",
      description: "DOER has been unassigned successfully",
    });
  };

  const formatDate = (dateStr: string) => {
    const date = new Date(dateStr);
    const today = new Date();
    if (dateStr === today.toISOString().split('T')[0]) return "Today";
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
  };

  // Get staff assigned to a specific location/station/manager/event filtered by date
  const getAssignedStaff = (id: string, type: keyof StaffAssignments) => {
    return Object.entries(assignments[type])
      .filter(([_, assignedId]) => assignedId === id)
      .map(([shiftId]) => mockShifts.find(s => s.id === shiftId))
      .filter(Boolean)
      .filter(shift => shift.date === selectedDate);
  };

  // Get unassigned staff for the assignment dialog
  const getUnassignedStaff = () => {
    if (!assigningTo) return [];
    
    const assignmentType = assigningTo.type + 's' as keyof StaffAssignments;
    const assignedShiftIds = new Set(Object.keys(assignments[assignmentType]));
    
    return mockShifts.filter(shift => !assignedShiftIds.has(shift.id));
  };

  const renderStaffCard = (shift: any, type: keyof StaffAssignments) => (
    <Card key={shift.id} className="hover:shadow-md transition-shadow">
      <CardContent className="p-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
              <UserCircle className="h-5 w-5 text-primary" />
            </div>
            <div>
              <p className="font-medium">{shift.staffName}</p>
              <p className="text-xs text-muted-foreground">
                {shift.date} • {shift.startTime} - {shift.endTime}
              </p>
            </div>
          </div>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => handleUnassignStaff(shift.id, type)}
          >
            Unassign
          </Button>
        </div>
      </CardContent>
    </Card>
  );

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Manage</h1>
          <p className="text-muted-foreground">Manage locations, stations, managers, and events with DOER assignments</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" onClick={() => setAddExternalStaffOpen(true)}>
            <UserPlus className="mr-2 h-4 w-4" />
            Add External DOER
          </Button>
          <Button onClick={() => setAddDialogOpen(true)}>
            <Plus className="mr-2 h-4 w-4" />
            Add New
          </Button>
        </div>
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

      <Tabs value={selectedTab} onValueChange={setSelectedTab} className="space-y-4">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="locations">Locations</TabsTrigger>
          <TabsTrigger value="stations">Stations</TabsTrigger>
          <TabsTrigger value="managers">Managers</TabsTrigger>
          <TabsTrigger value="events">Events</TabsTrigger>
        </TabsList>

        <TabsContent value="locations" className="space-y-4">
          {mockLocations.map(location => {
            const assignedStaff = getAssignedStaff(location.id, 'locations');
            return (
              <Card key={location.id}>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                        <Building2 className="h-6 w-6 text-primary" />
                      </div>
                      <div>
                        <CardTitle className="text-xl">{location.name}</CardTitle>
                        <CardDescription>
                          <Badge variant="secondary" className="mt-1">
                            <Users className="mr-1 h-3 w-3" />
                            {assignedStaff.length} DOER assigned
                          </Badge>
                        </CardDescription>
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <Button 
                        variant="outline" 
                        size="sm"
                        onClick={() => openAssignDialog(location, 'location')}
                      >
                        <Plus className="mr-2 h-4 w-4" />
                        Assign DOER
                      </Button>
                      <Button 
                        variant="outline" 
                        size="sm"
                        onClick={() => openChatDialog(location)}
                      >
                        <MessageCircle className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                </CardHeader>
                {assignedStaff.length > 0 && (
                  <CardContent className="space-y-2">
                    <Separator className="mb-4" />
                    <div className="space-y-2">
                      {assignedStaff.map(shift => renderStaffCard(shift, 'locations'))}
                    </div>
                  </CardContent>
                )}
              </Card>
            );
          })}
        </TabsContent>

        <TabsContent value="stations" className="space-y-4">
          {mockStations.map(station => {
            const location = mockLocations.find(l => l.id === station.locationId);
            const assignedStaff = getAssignedStaff(station.id, 'stations');
            return (
              <Card key={station.id}>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                        <MapPin className="h-6 w-6 text-primary" />
                      </div>
                      <div>
                        <CardTitle className="text-xl">{station.name}</CardTitle>
                        <CardDescription>
                          {location?.name}
                          <Badge variant="secondary" className="ml-2">
                            <Users className="mr-1 h-3 w-3" />
                            {assignedStaff.length} staff assigned
                          </Badge>
                        </CardDescription>
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <Button 
                        variant="outline" 
                        size="sm"
                        onClick={() => openAssignDialog(station, 'station')}
                      >
                        <Plus className="mr-2 h-4 w-4" />
                        Assign Staff
                      </Button>
                      <Button 
                        variant="outline" 
                        size="sm"
                        onClick={() => openChatDialog(station)}
                      >
                        <MessageCircle className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                </CardHeader>
                {assignedStaff.length > 0 && (
                  <CardContent className="space-y-2">
                    <Separator className="mb-4" />
                    <div className="space-y-2">
                      {assignedStaff.map(shift => renderStaffCard(shift, 'stations'))}
                    </div>
                  </CardContent>
                )}
              </Card>
            );
          })}
        </TabsContent>

        <TabsContent value="managers" className="space-y-4">
          {mockManagers.map(manager => {
            const assignedStaff = getAssignedStaff(manager.id, 'managers');
            return (
              <Card key={manager.id}>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                        <UserCircle className="h-6 w-6 text-primary" />
                      </div>
                      <div>
                        <CardTitle className="text-xl">{manager.name}</CardTitle>
                        <CardDescription>
                          {manager.email}
                          <Badge variant="secondary" className="ml-2">
                            <Users className="mr-1 h-3 w-3" />
                            {assignedStaff.length} staff assigned
                          </Badge>
                        </CardDescription>
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <Button 
                        variant="outline" 
                        size="sm"
                        onClick={() => openAssignDialog(manager, 'manager')}
                      >
                        <Plus className="mr-2 h-4 w-4" />
                        Assign Staff
                      </Button>
                      <Button 
                        variant="outline" 
                        size="sm"
                        onClick={() => openChatDialog(manager)}
                      >
                        <MessageCircle className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                </CardHeader>
                {assignedStaff.length > 0 && (
                  <CardContent className="space-y-2">
                    <Separator className="mb-4" />
                    <div className="space-y-2">
                      {assignedStaff.map(shift => renderStaffCard(shift, 'managers'))}
                    </div>
                  </CardContent>
                )}
              </Card>
            );
          })}
        </TabsContent>

        <TabsContent value="events" className="space-y-4">
          {mockEvents.map(event => {
            const assignedStaff = getAssignedStaff(event.id, 'events');
            return (
              <Card key={event.id}>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                        <Calendar className="h-6 w-6 text-primary" />
                      </div>
                      <div>
                        <CardTitle className="text-xl">{event.name}</CardTitle>
                        <CardDescription>
                          {event.date} • {event.location}
                          <Badge variant="secondary" className="ml-2">
                            <Users className="mr-1 h-3 w-3" />
                            {assignedStaff.length} staff assigned
                          </Badge>
                        </CardDescription>
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <Button 
                        variant="outline" 
                        size="sm"
                        onClick={() => openAssignDialog(event, 'event')}
                      >
                        <Plus className="mr-2 h-4 w-4" />
                        Assign Staff
                      </Button>
                      <Button 
                        variant="outline" 
                        size="sm"
                        onClick={() => openChatDialog(event)}
                      >
                        <MessageCircle className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                </CardHeader>
                {assignedStaff.length > 0 && (
                  <CardContent className="space-y-2">
                    <Separator className="mb-4" />
                    <div className="space-y-2">
                      {assignedStaff.map(shift => renderStaffCard(shift, 'events'))}
                    </div>
                  </CardContent>
                )}
              </Card>
            );
          })}
        </TabsContent>
      </Tabs>

      {/* Assign Staff Dialog */}
      <Dialog open={assignDialogOpen} onOpenChange={setAssignDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Assign Staff to {assigningTo?.name}</DialogTitle>
            <DialogDescription>
              Select a staff member to assign
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="staff">Staff Member</Label>
              <Select value={selectedShiftForAssign} onValueChange={setSelectedShiftForAssign}>
                <SelectTrigger>
                  <SelectValue placeholder="Select a staff member" />
                </SelectTrigger>
                <SelectContent>
                  {getUnassignedStaff().map(shift => (
                    <SelectItem key={shift.id} value={shift.id}>
                      {shift.staffName} - {shift.date} ({shift.startTime} - {shift.endTime})
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="flex gap-2 justify-end">
              <Button type="button" variant="outline" onClick={() => setAssignDialogOpen(false)}>
                Cancel
              </Button>
              <Button onClick={handleAssignStaff} disabled={!selectedShiftForAssign}>
                Assign
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Add Dialog */}
      <Dialog open={addDialogOpen} onOpenChange={setAddDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Add New {selectedTab.slice(0, -1)}</DialogTitle>
            <DialogDescription>
              Create a new {selectedTab.slice(0, -1)} entry
            </DialogDescription>
          </DialogHeader>
          <form onSubmit={handleAdd} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="name">Name</Label>
              <Input id="name" placeholder="Enter name" required />
            </div>
            {selectedTab === "managers" && (
              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <Input id="email" type="email" placeholder="email@example.com" required />
              </div>
            )}
            {selectedTab === "events" && (
              <>
                <div className="space-y-2">
                  <Label htmlFor="date">Date</Label>
                  <Input id="date" type="date" required />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="location">Location</Label>
                  <Input id="location" placeholder="Enter location" required />
                </div>
              </>
            )}
            <div className="flex gap-2 justify-end">
              <Button type="button" variant="outline" onClick={() => setAddDialogOpen(false)}>
                Cancel
              </Button>
              <Button type="submit">Add</Button>
            </div>
          </form>
        </DialogContent>
      </Dialog>

      {/* Chat Dialog */}
      <Dialog open={chatDialogOpen} onOpenChange={setChatDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Send Instructions</DialogTitle>
            <DialogDescription>
              Send instructions via chat to {selectedItem?.name}
            </DialogDescription>
          </DialogHeader>
          <form onSubmit={handleSendInstructions} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="instructions">Instructions</Label>
              <Textarea 
                id="instructions" 
                placeholder="Type your instructions here..." 
                rows={5}
                required 
              />
            </div>
            <div className="flex gap-2 justify-end">
              <Button type="button" variant="outline" onClick={() => setChatDialogOpen(false)}>
                Cancel
              </Button>
              <Button type="submit">
                <MessageCircle className="mr-2 h-4 w-4" />
                Send
              </Button>
            </div>
          </form>
        </DialogContent>
      </Dialog>

      {/* Add External Staff Dialog */}
      <Dialog open={addExternalStaffOpen} onOpenChange={setAddExternalStaffOpen}>
        <DialogContent className="max-w-lg">
          <DialogHeader>
            <DialogTitle>Add External DOER</DialogTitle>
            <DialogDescription>
              Add non-system DOER who need to be assigned to locations, stations, managers, or events
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-6">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Name *</Label>
                <Input
                  value={newExternalStaff.name}
                  onChange={(e) => setNewExternalStaff({ ...newExternalStaff, name: e.target.value })}
                  placeholder="Full name"
                />
              </div>
              <div className="space-y-2">
                <Label>Contact Number *</Label>
                <Input
                  value={newExternalStaff.contact}
                  onChange={(e) => setNewExternalStaff({ ...newExternalStaff, contact: e.target.value })}
                  placeholder="+65 1234 5678"
                />
              </div>
            </div>
            
            <div className="space-y-3">
              <Label>DOER Type *</Label>
              <div className="grid grid-cols-2 gap-3">
                {["Super Regular", "Regular", "Staff", "New Staff"].map((tag) => (
                  <Button
                    key={tag}
                    type="button"
                    variant={newExternalStaff.tag === tag ? "default" : "outline"}
                    onClick={() => setNewExternalStaff({ ...newExternalStaff, tag })}
                    className="w-full"
                  >
                    {tag}
                  </Button>
                ))}
              </div>
            </div>

            <div className="flex gap-2 justify-end pt-2">
              <Button variant="outline" onClick={() => setAddExternalStaffOpen(false)}>
                Cancel
              </Button>
              <Button onClick={addExternalStaff}>
                Add External Staff
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}