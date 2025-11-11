import { useState } from "react";
import { CalendarIcon, Clock, MapPin, Users, Briefcase, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";
import { mockLocations, mockStaff, mockGroups, mockPositions } from "@/lib/mockData";
import { useToast } from "@/hooks/use-toast";
import { Badge } from "@/components/ui/badge";
import { Command, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList } from "@/components/ui/command";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";

interface EnhancedRequestStaffModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

const services = [
  "Cleaning",
  "Event Management",
  "Catering",
  "Security",
  "Maintenance",
  "IT Support",
  "Transportation",
];

export function EnhancedRequestStaffModal({ open, onOpenChange }: EnhancedRequestStaffModalProps) {
  const [requestType, setRequestType] = useState<string>("staff");
  const [date, setDate] = useState("");
  const [startTime, setStartTime] = useState("");
  const [endTime, setEndTime] = useState("");
  const [location, setLocation] = useState("");
  const [staffCount, setStaffCount] = useState("1");
  const [selectedPosition, setSelectedPosition] = useState("");
  const [selectedService, setSelectedService] = useState("");
  const [notes, setNotes] = useState("");
  const [selectedStaff, setSelectedStaff] = useState<string[]>([]);
  const [selectedGroups, setSelectedGroups] = useState<string[]>([]);
  const [staffSearchOpen, setStaffSearchOpen] = useState(false);
  const [groupSearchOpen, setGroupSearchOpen] = useState(false);
  const { toast } = useToast();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (requestType === "staff") {
      if (!selectedPosition || !location || !date || !startTime || !endTime) {
        toast({
          title: "Missing Information",
          description: "Please fill in all required fields",
          variant: "destructive",
        });
        return;
      }
    } else {
      if (!selectedService || !location || !date || !startTime || !endTime) {
        toast({
          title: "Missing Information",
          description: "Please fill in all required fields",
          variant: "destructive",
        });
        return;
      }
    }

    toast({
      title: "Request Submitted",
      description: requestType === "staff" 
        ? `Request for ${staffCount} DOER on ${date}`
        : `Request for ${selectedService} service on ${date}`,
    });
    onOpenChange(false);
    // Reset form
    setRequestType("staff");
    setDate("");
    setStartTime("");
    setEndTime("");
    setLocation("");
    setStaffCount("1");
    setSelectedPosition("");
    setSelectedService("");
    setNotes("");
    setSelectedStaff([]);
    setSelectedGroups([]);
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

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-xl font-bold">Request</DialogTitle>
          <DialogDescription>
            Choose to request DOER or team services
          </DialogDescription>
        </DialogHeader>
        
        <form onSubmit={handleSubmit} className="space-y-6">
          <Tabs value={requestType} onValueChange={setRequestType} className="w-full">
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="staff">DOER</TabsTrigger>
              <TabsTrigger value="team">Team</TabsTrigger>
            </TabsList>
            
            <TabsContent value="staff" className="space-y-4 mt-6">
              <div className="grid gap-4 md:grid-cols-2">
                {/* Position */}
                <div className="space-y-2">
                  <Label htmlFor="position">
                    Position <span className="text-destructive">*</span>
                  </Label>
                  <Select value={selectedPosition} onValueChange={setSelectedPosition} required>
                    <SelectTrigger id="position">
                      <SelectValue placeholder="Select position" />
                    </SelectTrigger>
                    <SelectContent className="bg-background z-50">
                      {mockPositions.map((pos) => (
                        <SelectItem key={pos.id} value={pos.id}>
                          {pos.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                {/* Location */}
                <div className="space-y-2">
                  <Label htmlFor="location">
                    Location <span className="text-destructive">*</span>
                  </Label>
                  <Select value={location} onValueChange={setLocation} required>
                    <SelectTrigger id="location">
                      <SelectValue placeholder="Select location" />
                    </SelectTrigger>
                    <SelectContent className="bg-background z-50">
                      {mockLocations.map((loc) => (
                        <SelectItem key={loc.id} value={loc.id}>
                          {loc.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                {/* Date */}
                <div className="space-y-2">
                  <Label htmlFor="date">
                    Date <span className="text-destructive">*</span>
                  </Label>
                  <Input
                    id="date"
                    type="date"
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    required
                  />
                </div>

                {/* Number of Staff */}
                <div className="space-y-2">
                  <Label htmlFor="staff-count">
                    Number of DOER <span className="text-destructive">*</span>
                  </Label>
                  <Input
                    id="staff-count"
                    type="number"
                    min="1"
                    value={staffCount}
                    onChange={(e) => setStaffCount(e.target.value)}
                    required
                  />
                </div>

                {/* Start Time */}
                <div className="space-y-2">
                  <Label htmlFor="start-time">
                    Start Time <span className="text-destructive">*</span>
                  </Label>
                  <Input
                    id="start-time"
                    type="time"
                    value={startTime}
                    onChange={(e) => setStartTime(e.target.value)}
                    required
                  />
                </div>

                {/* Things to Note */}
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

                {/* End Time */}
                <div className="space-y-2">
                  <Label htmlFor="end-time">
                    End Time <span className="text-destructive">*</span>
                  </Label>
                  <Input
                    id="end-time"
                    type="time"
                    value={endTime}
                    onChange={(e) => setEndTime(e.target.value)}
                    required
                  />
                </div>
              </div>

              {/* Staff Selection (Optional) */}
              <div className="space-y-4 pt-4">
                <h3 className="text-sm font-semibold">DOER Selection (Optional)</h3>
                
                {/* Add Specific DOER */}
                <div className="space-y-2">
                  <Label htmlFor="add-staff" className="text-sm">Add Specific DOER</Label>
                  <Popover open={staffSearchOpen} onOpenChange={setStaffSearchOpen}>
                    <PopoverTrigger asChild>
                      <Button id="add-staff" variant="outline" className="w-full justify-start text-muted-foreground">
                        <Users className="mr-2 h-4 w-4" />
                        Search and add DOER...
                      </Button>
                    </PopoverTrigger>
                    <PopoverContent className="w-[400px] p-0 bg-background z-50" align="start">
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
                              className="h-3 w-3 cursor-pointer"
                              onClick={() => removeStaff(staffId)}
                            />
                          </Badge>
                        ) : null;
                      })}
                    </div>
                  )}
                </div>

                {/* Filter by Groups */}
                <div className="space-y-2">
                  <Label htmlFor="filter-groups" className="text-sm">Filter by Groups</Label>
                  <Popover open={groupSearchOpen} onOpenChange={setGroupSearchOpen}>
                    <PopoverTrigger asChild>
                      <Button id="filter-groups" variant="outline" className="w-full justify-start text-muted-foreground">
                        <Users className="mr-2 h-4 w-4" />
                        Search and add groups...
                      </Button>
                    </PopoverTrigger>
                    <PopoverContent className="w-[400px] p-0 bg-background z-50" align="start">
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
                                {group.name} ({group.staffIds.length} DOER)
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
                              className="h-3 w-3 cursor-pointer"
                              onClick={() => removeGroup(groupId)}
                            />
                          </Badge>
                        ) : null;
                      })}
                    </div>
                  )}
                </div>
              </div>
            </TabsContent>

            <TabsContent value="team" className="space-y-4 mt-6">
              <div className="grid gap-4 md:grid-cols-2">
                {/* Service Type */}
                <div className="space-y-2">
                  <Label htmlFor="service">
                    Service Type <span className="text-destructive">*</span>
                  </Label>
                  <Select value={selectedService} onValueChange={setSelectedService} required>
                    <SelectTrigger id="service">
                      <SelectValue placeholder="Select service" />
                    </SelectTrigger>
                    <SelectContent className="bg-background z-50">
                      {services.map((service) => (
                        <SelectItem key={service} value={service}>
                          {service}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                {/* Location */}
                <div className="space-y-2">
                  <Label htmlFor="team-location">
                    Location <span className="text-destructive">*</span>
                  </Label>
                  <Select value={location} onValueChange={setLocation} required>
                    <SelectTrigger id="team-location">
                      <SelectValue placeholder="Select location" />
                    </SelectTrigger>
                    <SelectContent className="bg-background z-50">
                      {mockLocations.map((loc) => (
                        <SelectItem key={loc.id} value={loc.id}>
                          {loc.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                {/* Date */}
                <div className="space-y-2">
                  <Label htmlFor="team-date">
                    Date <span className="text-destructive">*</span>
                  </Label>
                  <Input
                    id="team-date"
                    type="date"
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    required
                  />
                </div>

                {/* Number of Staff */}
                <div className="space-y-2">
                  <Label htmlFor="team-count">
                    Team Size <span className="text-destructive">*</span>
                  </Label>
                  <Input
                    id="team-count"
                    type="number"
                    min="1"
                    value={staffCount}
                    onChange={(e) => setStaffCount(e.target.value)}
                    required
                  />
                </div>

                {/* Start Time */}
                <div className="space-y-2">
                  <Label htmlFor="team-start-time">
                    Start Time <span className="text-destructive">*</span>
                  </Label>
                  <Input
                    id="team-start-time"
                    type="time"
                    value={startTime}
                    onChange={(e) => setStartTime(e.target.value)}
                    required
                  />
                </div>

                {/* End Time */}
                <div className="space-y-2">
                  <Label htmlFor="team-end-time">
                    End Time <span className="text-destructive">*</span>
                  </Label>
                  <Input
                    id="team-end-time"
                    type="time"
                    value={endTime}
                    onChange={(e) => setEndTime(e.target.value)}
                    required
                  />
                </div>
              </div>

              {/* Things to Note - Full width */}
              <div className="space-y-2">
                <Label htmlFor="team-notes">Things to Note</Label>
                <Textarea
                  id="team-notes"
                  placeholder="Add any special requirements or notes..."
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  rows={3}
                />
              </div>

              {/* Staff Selection (Optional) */}
              <div className="space-y-4 pt-4">
                <h3 className="text-sm font-semibold">DOER Selection (Optional)</h3>
                
                {/* Add Specific DOER */}
                <div className="space-y-2">
                  <Label htmlFor="team-add-staff" className="text-sm">Add Specific DOER</Label>
                  <Popover open={staffSearchOpen} onOpenChange={setStaffSearchOpen}>
                    <PopoverTrigger asChild>
                      <Button id="team-add-staff" variant="outline" className="w-full justify-start text-muted-foreground">
                        <Users className="mr-2 h-4 w-4" />
                        Search and add DOER...
                      </Button>
                    </PopoverTrigger>
                    <PopoverContent className="w-[400px] p-0 bg-background z-50" align="start">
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
                              className="h-3 w-3 cursor-pointer"
                              onClick={() => removeStaff(staffId)}
                            />
                          </Badge>
                        ) : null;
                      })}
                    </div>
                  )}
                </div>

                {/* Filter by Groups */}
                <div className="space-y-2">
                  <Label htmlFor="team-filter-groups" className="text-sm">Filter by Groups</Label>
                  <Popover open={groupSearchOpen} onOpenChange={setGroupSearchOpen}>
                    <PopoverTrigger asChild>
                      <Button id="team-filter-groups" variant="outline" className="w-full justify-start text-muted-foreground">
                        <Users className="mr-2 h-4 w-4" />
                        Search and add groups...
                      </Button>
                    </PopoverTrigger>
                    <PopoverContent className="w-[400px] p-0 bg-background z-50" align="start">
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
                                {group.name} ({group.staffIds.length} DOER)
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
                              className="h-3 w-3 cursor-pointer"
                              onClick={() => removeGroup(groupId)}
                            />
                          </Badge>
                        ) : null;
                      })}
                    </div>
                  )}
                </div>
              </div>
            </TabsContent>
          </Tabs>

          <div className="flex gap-3 pt-4">
            <Button
              type="button"
              variant="outline"
              onClick={() => onOpenChange(false)}
              className="flex-1"
            >
              Cancel
            </Button>
            <Button type="submit" className="flex-1 bg-primary hover:bg-primary/90">
              Submit Request
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
