import { useState } from "react";
import { Plus, MapPin, Calendar, Users, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { mockStaff, mockShifts, StaffMember } from "@/lib/mockData";
import { Drawer, DrawerContent, DrawerDescription, DrawerHeader, DrawerTitle } from "@/components/ui/drawer";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";

export default function Assignments() {
  const [selectedLocation, setSelectedLocation] = useState<string | null>(null);
  const [selectedStaff, setSelectedStaff] = useState<Set<string>>(new Set());
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const { toast } = useToast();
  
  const locations = ["Downtown Office", "West Branch", "North Hub", "East Mall"];
  
  const getStaffForLocation = (location: string) => {
    const shiftsAtLocation = mockShifts.filter((s) => s.location === location);
    const staffIds = [...new Set(shiftsAtLocation.map((s) => s.staffId))];
    return mockStaff.filter((s) => staffIds.includes(s.id));
  };

  const getInitials = (name: string) => {
    return name
      .split(" ")
      .map((n) => n[0])
      .join("")
      .toUpperCase();
  };

  const handleLocationManage = (location: string) => {
    setSelectedLocation(location);
    setIsDrawerOpen(true);
  };

  const toggleStaffSelection = (staffId: string) => {
    const newSelected = new Set(selectedStaff);
    if (newSelected.has(staffId)) {
      newSelected.delete(staffId);
    } else {
      newSelected.add(staffId);
    }
    setSelectedStaff(newSelected);
  };

  const handleAssignStaff = () => {
    if (selectedStaff.size === 0) {
      toast({
        title: "No DOER Selected",
        description: "Please select at least one DOER to assign.",
        variant: "destructive",
      });
      return;
    }

    toast({
      title: "DOER Assigned",
      description: `${selectedStaff.size} DOER assigned to ${selectedLocation}.`,
    });
    
    setSelectedStaff(new Set());
    setIsDrawerOpen(false);
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Manage Assignments</h1>
          <p className="text-muted-foreground">Assign DOER to locations and events</p>
        </div>
        <Button>
          <Plus className="mr-2 h-4 w-4" />
          New Assignment
        </Button>
      </div>

      <div className="grid gap-6">
        {locations.map((location) => {
          const staff = getStaffForLocation(location);
          const shifts = mockShifts.filter((s) => s.location === location);

          return (
            <Card key={location} className="transition-shadow hover:shadow-md">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                      <MapPin className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <CardTitle className="text-xl">{location}</CardTitle>
                      <p className="text-sm text-muted-foreground">
                        {staff.length} DOER • {shifts.length} shifts
                      </p>
                    </div>
                  </div>
                  <Button 
                    variant="outline" 
                    size="sm"
                    onClick={() => handleLocationManage(location)}
                  >
                    Manage
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div>
                    <h4 className="mb-3 text-sm font-medium text-muted-foreground">
                      Assigned DOER
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {staff.map((member) => (
                        <div
                          key={member.id}
                          className="flex items-center gap-2 rounded-lg border border-border bg-card p-2"
                        >
                          <Avatar className="h-8 w-8">
                            <AvatarFallback className="bg-primary/10 text-xs text-primary">
                              {getInitials(member.name)}
                            </AvatarFallback>
                          </Avatar>
                          <span className="text-sm font-medium">{member.name}</span>
                        </div>
                      ))}
                      {staff.length === 0 && (
                        <p className="text-sm text-muted-foreground">No DOER assigned</p>
                      )}
                    </div>
                  </div>

                  <div>
                    <h4 className="mb-3 text-sm font-medium text-muted-foreground">
                      Upcoming Shifts
                    </h4>
                    <div className="space-y-2">
                      {shifts.slice(0, 3).map((shift) => (
                        <div
                          key={shift.id}
                          className="flex items-center justify-between rounded-lg border border-border bg-accent/50 p-3"
                        >
                          <div className="flex items-center gap-3">
                            <Calendar className="h-4 w-4 text-muted-foreground" />
                            <div>
                              <p className="text-sm font-medium">{shift.staffName}</p>
                              <p className="text-xs text-muted-foreground">
                                {shift.date} • {shift.startTime} - {shift.endTime}
                              </p>
                            </div>
                          </div>
                          <Badge variant="outline">{shift.status}</Badge>
                        </div>
                      ))}
                      {shifts.length === 0 && (
                        <p className="text-sm text-muted-foreground">No upcoming shifts</p>
                      )}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      <Card className="border-dashed">
        <CardContent className="flex flex-col items-center justify-center py-10">
          <Users className="mb-4 h-12 w-12 text-muted-foreground" />
          <h3 className="mb-2 text-lg font-semibold">Create Group Assignment</h3>
          <p className="mb-4 text-sm text-muted-foreground">
            Assign multiple DOER to a location or event at once
          </p>
          <Button onClick={() => {
            setSelectedLocation("New Group");
            setIsDrawerOpen(true);
          }}>
            <Plus className="mr-2 h-4 w-4" />
            Create Group
          </Button>
        </CardContent>
      </Card>

      {/* Assignment Drawer */}
      <Drawer open={isDrawerOpen} onOpenChange={setIsDrawerOpen}>
        <DrawerContent className="max-h-[90vh]">
          <DrawerHeader>
            <DrawerTitle className="text-2xl font-bold">Manage Assignments - {selectedLocation}</DrawerTitle>
            <DrawerDescription>
              Select DOER to assign to this location
            </DrawerDescription>
          </DrawerHeader>
          <div className="p-6 space-y-4 max-h-[60vh] overflow-y-auto">
            <div className="space-y-3">
              {mockStaff.map((staff) => (
                <div
                  key={staff.id}
                  className="flex items-center justify-between rounded-lg border p-3 hover:bg-accent cursor-pointer"
                  onClick={() => toggleStaffSelection(staff.id)}
                >
                  <div className="flex items-center gap-3">
                    <Checkbox
                      checked={selectedStaff.has(staff.id)}
                      onCheckedChange={() => toggleStaffSelection(staff.id)}
                    />
                    <Avatar className="h-10 w-10">
                      <AvatarFallback className="bg-primary/10 text-primary">
                        {getInitials(staff.name)}
                      </AvatarFallback>
                    </Avatar>
                    <div>
                      <p className="font-medium">{staff.name}</p>
                      <p className="text-sm text-muted-foreground">
                        Rating: {staff.rating} • {staff.completedShifts} shifts
                      </p>
                    </div>
                  </div>
                  {staff.tags.includes('favourite') && (
                    <Badge className="bg-primary text-white">Favourite</Badge>
                  )}
                </div>
              ))}
            </div>
          </div>
          <div className="p-6 border-t flex gap-3">
            <Button variant="outline" onClick={() => setIsDrawerOpen(false)} className="flex-1">
              Cancel
            </Button>
            <Button onClick={handleAssignStaff} className="flex-1">
              Assign {selectedStaff.size > 0 ? `(${selectedStaff.size})` : ''} DOER
            </Button>
          </div>
        </DrawerContent>
      </Drawer>
    </div>
  );
}
