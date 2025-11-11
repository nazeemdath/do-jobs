import { useState } from "react";
import { 
  ChevronLeft, 
  ChevronRight, 
  Car, 
  Users, 
  MapPin, 
  Plus, 
  X, 
  Sparkles,
  Filter,
  Save,
  UserPlus,
  GripVertical,
  Download
} from "lucide-react";
import { DndContext, DragEndEvent, DragOverlay, DragStartEvent, PointerSensor, useSensor, useSensors } from '@dnd-kit/core';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { mockShifts, generateDateRange, mockStaff } from "@/lib/mockData";
import { useToast } from "@/hooks/use-toast";
import { ScrollArea } from "@/components/ui/scroll-area";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";

type Zone = "North" | "East" | "West" | "Central";
type ShiftTime = "Morning" | "Afternoon" | "Night";

const getZoneFromPostalCode = (postalCode: string): Zone => {
  if (!postalCode || postalCode.length < 2) return "Central";
  const prefix = parseInt(postalCode.substring(0, 2));
  if (prefix >= 72 && prefix <= 73) return "North"; // Woodlands, Sembawang
  if (prefix >= 75 && prefix <= 82) return "North"; // Yishun, Admiralty, Punggol
  if (prefix >= 38 && prefix <= 52) return "East"; // Tampines, Pasir Ris, Bedok
  if (prefix >= 60 && prefix <= 71) return "West"; // Jurong, Clementi, Bukit Batok
  return "Central"; // Default
};

interface TransportUnit {
  id: string;
  name: string;
  type: "Bus" | "Shuttle" | "Van";
  capacity: number;
  assignedStaff: string[];
  zone: Zone;
  route?: string;
}

interface StaffMember {
  id: string;
  name: string;
  department: string;
  pickupPoint: string;
  zone: Zone;
  shiftTime: string; // Changed to string for hh:mm am/pm format
  notes?: string;
  isExternal?: boolean;
  contact?: string;
  zipCode?: string;
  address?: string;
}

interface FilterView {
  id: string;
  name: string;
  zone?: Zone;
  shiftTime?: ShiftTime;
  department?: string;
}

export default function TransportDetails() {
  const { toast } = useToast();
  const [selectedDateIndex, setSelectedDateIndex] = useState(3);
  const [showMoreDates, setShowMoreDates] = useState(false);
  
  // Transport units state
  const [transportUnits, setTransportUnits] = useState<TransportUnit[]>([
    { id: "bus-1", name: "Bus A", type: "Bus", capacity: 40, assignedStaff: [], zone: "North" },
    { id: "shuttle-1", name: "Shuttle B", type: "Shuttle", capacity: 12, assignedStaff: [], zone: "East" },
    { id: "van-1", name: "Van C", type: "Van", capacity: 8, assignedStaff: [], zone: "West" },
  ]);
  
  // Staff members state (mock data + external)
  const [staffMembers, setStaffMembers] = useState<StaffMember[]>([
    { id: "s1", name: "John Smith", department: "Operations", pickupPoint: "Station A", zone: "North", shiftTime: "08:00 AM" },
    { id: "s2", name: "Sarah Johnson", department: "Sales", pickupPoint: "Mall B", zone: "North", shiftTime: "08:30 AM", notes: "Prefers early pickup" },
    { id: "s3", name: "Mike Chen", department: "IT", pickupPoint: "Tech Park", zone: "East", shiftTime: "09:00 AM" },
    { id: "s4", name: "Emily Davis", department: "HR", pickupPoint: "Central Hub", zone: "East", shiftTime: "02:00 PM" },
    { id: "s5", name: "David Wilson", department: "Finance", pickupPoint: "Downtown", zone: "West", shiftTime: "08:15 AM", notes: "Wheelchair accessible needed" },
    { id: "s6", name: "Lisa Anderson", department: "Marketing", pickupPoint: "West Plaza", zone: "West", shiftTime: "10:00 PM" },
    { id: "s7", name: "Robert Taylor", department: "Operations", pickupPoint: "City Center", zone: "Central", shiftTime: "07:45 AM" },
    { id: "s8", name: "Jennifer Lee", department: "Sales", pickupPoint: "Metro Station", zone: "Central", shiftTime: "03:00 PM", notes: "Temporary assignment" },
  ]);
  
  // Dialog states
  const [addExternalStaffOpen, setAddExternalStaffOpen] = useState(false);
  const [addFromSavedOpen, setAddFromSavedOpen] = useState(false);
  const [saveFilterOpen, setSaveFilterOpen] = useState(false);
  const [editTransportOpen, setEditTransportOpen] = useState(false);
  const [editingTransport, setEditingTransport] = useState<TransportUnit | null>(null);
  const [showAssignTransport, setShowAssignTransport] = useState(false);
  const [editTimingOpen, setEditTimingOpen] = useState(false);
  const [editingStaffId, setEditingStaffId] = useState<string | null>(null);
  const [newTiming, setNewTiming] = useState("12:30 AM");
  
  // Filter states
  const [filterZone, setFilterZone] = useState<Zone | "All">("All");
  const [filterShift, setFilterShift] = useState<ShiftTime | "All">("All");
  const [filterDepartment, setFilterDepartment] = useState<string>("All");
  const [savedViews, setSavedViews] = useState<FilterView[]>([
    { id: "v1", name: "East Morning", zone: "East", shiftTime: "Morning" },
    { id: "v2", name: "Central Urgent", zone: "Central" },
  ]);
  
  // Zone collapse states
  const [collapsedZones, setCollapsedZones] = useState<Set<Zone>>(new Set());
  
  // Drag and drop
  const [activeId, setActiveId] = useState<string | null>(null);
  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        distance: 8,
      },
    })
  );
  
  // New external staff form
  const [newExternalStaff, setNewExternalStaff] = useState({
    name: "",
    contact: "",
    department: "",
    zone: "North" as Zone,
    pickupPoint: "",
    shiftTime: "12:30 AM",
    notes: "",
    zipCode: "",
    address: "",
  });

  // Search for saved staff
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedSavedStaff, setSelectedSavedStaff] = useState<string | null>(null);
  const [savedStaffTiming, setSavedStaffTiming] = useState("12:30 AM");

  const [isFetchingAddress, setIsFetchingAddress] = useState(false);

  const dateRange = generateDateRange(3, showMoreDates ? 10 : 5);
  const selectedDate = dateRange[selectedDateIndex];

  const formatDate = (dateStr: string) => {
    const date = new Date(dateStr);
    const today = new Date();
    if (dateStr === today.toISOString().split('T')[0]) return "Today";
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
  };

  // Get assigned staff IDs
  const assignedStaffIds = new Set(transportUnits.flatMap(t => t.assignedStaff));
  
  // Filter staff
  const getFilteredStaff = () => {
    return staffMembers.filter(staff => {
      if (assignedStaffIds.has(staff.id)) return false;
      if (filterZone !== "All" && staff.zone !== filterZone) return false;
      if (filterShift !== "All" && staff.shiftTime !== filterShift) return false;
      if (filterDepartment !== "All" && staff.department !== filterDepartment) return false;
      return true;
    });
  };
  
  const unassignedStaff = getFilteredStaff();

  // Drag handlers
  const handleDragStart = (event: DragStartEvent) => {
    setActiveId(event.active.id as string);
  };

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;
    
    if (over && active.id !== over.id) {
      const staffId = active.id as string;
      const transportId = over.id as string;
      
      const transport = transportUnits.find(t => t.id === transportId);
      if (!transport) return;
      
      if (transport.assignedStaff.length >= transport.capacity) {
        toast({
          title: "Transport Full",
          description: `${transport.name} is at capacity (${transport.capacity} staff)`,
          variant: "destructive",
        });
        setActiveId(null);
        return;
      }
      
      setTransportUnits(transportUnits.map(t =>
        t.id === transportId
          ? { ...t, assignedStaff: [...t.assignedStaff, staffId] }
          : t
      ));
      
      toast({
        title: "Staff Assigned",
        description: "Staff member assigned to transport",
      });
    }
    
    setActiveId(null);
  };

  const removeStaffFromTransport = (transportId: string, staffId: string) => {
    setTransportUnits(transportUnits.map(t =>
      t.id === transportId
        ? { ...t, assignedStaff: t.assignedStaff.filter(s => s !== staffId) }
        : t
    ));
    toast({
      title: "Staff Removed",
      description: "Staff member removed from transport",
    });
  };

  const fetchAddressFromZipCode = async (zipCode: string) => {
    if (zipCode.length !== 6) return;
    
    setIsFetchingAddress(true);
    try {
      const response = await fetch(
        `https://www.onemap.gov.sg/api/common/elastic/search?searchVal=${zipCode}&returnGeom=Y&getAddrDetails=Y&pageNum=1`
      );
      const data = await response.json();
      
      if (data.found > 0 && data.results.length > 0) {
        const address = data.results[0].ADDRESS;
        const autoZone = getZoneFromPostalCode(zipCode);
        setNewExternalStaff({ ...newExternalStaff, address, zipCode, zone: autoZone });
        toast({
          title: "Address Found",
          description: "Address fetched and zone auto-assigned",
        });
      } else {
        toast({
          title: "Address Not Found",
          description: "Please enter the address manually",
          variant: "destructive",
        });
      }
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to fetch address",
        variant: "destructive",
      });
    } finally {
      setIsFetchingAddress(false);
    }
  };

  const addExternalStaff = () => {
    if (!newExternalStaff.name || !newExternalStaff.contact) {
      toast({
        title: "Missing Information",
        description: "Please provide name and phone number",
        variant: "destructive",
      });
      return;
    }
    
    const newStaff: StaffMember = {
      id: `ext-${Date.now()}`,
      ...newExternalStaff,
      isExternal: true,
    };
    
    setStaffMembers([...staffMembers, newStaff]);
    setAddExternalStaffOpen(false);
    setNewExternalStaff({
      name: "",
      contact: "",
      department: "",
      zone: "North",
      pickupPoint: "",
      shiftTime: "12:30 AM",
      notes: "",
      zipCode: "",
      address: "",
    });
    
    toast({
      title: "External Staff Added",
      description: `${newStaff.name} has been added to the system`,
    });
  };

  const addFromSavedList = () => {
    if (!selectedSavedStaff) {
      toast({
        title: "No Staff Selected",
        description: "Please select a staff member from the list",
        variant: "destructive",
      });
      return;
    }

    const existingStaff = staffMembers.find(s => s.id === selectedSavedStaff);
    if (existingStaff) {
      const updatedStaff = { ...existingStaff, shiftTime: savedStaffTiming };
      setStaffMembers(staffMembers.map(s => s.id === selectedSavedStaff ? updatedStaff : s));
      toast({
        title: "Staff Updated",
        description: `${existingStaff.name}'s timing has been updated`,
      });
    }

    setAddFromSavedOpen(false);
    setSelectedSavedStaff(null);
    setSavedStaffTiming("12:30 AM");
    setSearchTerm("");
  };

  const runAutoAssign = () => {
    // Mock AI logic: assign staff to transports based on zone and capacity
    const unassigned = staffMembers.filter(s => !assignedStaffIds.has(s.id));
    const suggestions: { transportId: string; staffIds: string[] }[] = [];
    
    transportUnits.forEach(transport => {
      const availableCapacity = transport.capacity - transport.assignedStaff.length;
      const matchingStaff = unassigned
        .filter(s => s.zone === transport.zone)
        .slice(0, availableCapacity);
      
      if (matchingStaff.length > 0) {
        suggestions.push({
          transportId: transport.id,
          staffIds: matchingStaff.map(s => s.id),
        });
      }
    });
    
    // Apply suggestions
    if (suggestions.length > 0) {
      setTransportUnits(transportUnits.map(t => {
        const suggestion = suggestions.find(s => s.transportId === t.id);
        if (suggestion) {
          return { ...t, assignedStaff: [...t.assignedStaff, ...suggestion.staffIds] };
        }
        return t;
      }));
      
      toast({
        title: "Auto-Assignment Complete",
        description: `Assigned ${suggestions.reduce((acc, s) => acc + s.staffIds.length, 0)} staff members`,
      });
    } else {
      toast({
        title: "No Suggestions",
        description: "All staff are already assigned or no matching transports available",
      });
    }
  };

  const editTransport = (transport: TransportUnit) => {
    setEditingTransport(transport);
    setEditTransportOpen(true);
  };

  const saveTransportEdit = () => {
    if (editingTransport) {
      setTransportUnits(transportUnits.map(t => 
        t.id === editingTransport.id ? editingTransport : t
      ));
      toast({
        title: "Transport Updated",
        description: `${editingTransport.name} has been updated`,
      });
    }
    setEditTransportOpen(false);
    setEditingTransport(null);
  };

  const saveCurrentFilter = (name: string) => {
    const newView: FilterView = {
      id: `v-${Date.now()}`,
      name,
      zone: filterZone !== "All" ? filterZone : undefined,
      shiftTime: filterShift !== "All" ? filterShift : undefined,
      department: filterDepartment !== "All" ? filterDepartment : undefined,
    };
    
    setSavedViews([...savedViews, newView]);
    setSaveFilterOpen(false);
    
    toast({
      title: "Filter Saved",
      description: `View "${name}" has been saved`,
    });
  };

  const loadFilterView = (view: FilterView) => {
    setFilterZone(view.zone || "All");
    setFilterShift(view.shiftTime || "All");
    setFilterDepartment(view.department || "All");
    
    toast({
      title: "Filter Loaded",
      description: `Applied "${view.name}" view`,
    });
  };

  const activeDragStaff = activeId ? staffMembers.find(s => s.id === activeId) : null;
  const departments = Array.from(new Set(staffMembers.map(s => s.department)));
  
  const filteredSavedStaff = staffMembers.filter(s => 
    s.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Check if staff needs transport based on shift times
  const needsTransport = (staffId: string) => {
    const staffShifts = mockShifts.filter(s => s.staffId === staffId && s.date === selectedDate);
    return staffShifts.some(shift => {
      const startHour = parseInt(shift.startTime.split(":")[0]);
      const endHour = parseInt(shift.endTime.split(":")[0]);
      return endHour >= 23 || startHour < 7;
    });
  };

  // Get transport type (pick up or drop off)
  const getTransportType = (staffId: string) => {
    const staffShifts = mockShifts.filter(s => s.staffId === staffId && s.date === selectedDate);
    for (const shift of staffShifts) {
      const startHour = parseInt(shift.startTime.split(":")[0]);
      const endHour = parseInt(shift.endTime.split(":")[0]);
      if (startHour < 7) return "Pick Up";
      if (endHour >= 23) return "Drop Off";
    }
    return null;
  };

  const openTimingDialog = (staffId: string) => {
    const staff = staffMembers.find(s => s.id === staffId);
    if (staff) {
      setEditingStaffId(staffId);
      setNewTiming(staff.shiftTime || "08:00 AM");
      setEditTimingOpen(true);
    }
  };

  const saveStaffTiming = () => {
    if (editingStaffId) {
      setStaffMembers(staffMembers.map(s => 
        s.id === editingStaffId ? { ...s, shiftTime: newTiming } : s
      ));
      toast({
        title: "Timing Updated",
        description: "Transport timing has been updated for staff member",
      });
    }
    setEditTimingOpen(false);
    setEditingStaffId(null);
    setNewTiming("12:30 AM");
  };

  const downloadTransportData = () => {
    const csvContent = [
      ["Name", "Department", "Zone", "Pickup Point", "Shift Time", "Transport", "Contact", "Notes"].join(","),
      ...staffMembers.map(staff => {
        const transport = transportUnits.find(t => t.assignedStaff.includes(staff.id));
        return [
          staff.name,
          staff.department,
          staff.zone,
          staff.pickupPoint,
          staff.shiftTime,
          transport?.name || "Unassigned",
          staff.contact || "",
          staff.notes || ""
        ].map(field => `"${field}"`).join(",");
      })
    ].join("\n");

    const blob = new Blob([csvContent], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `transport-assignments-${selectedDate}.csv`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);

    toast({
      title: "Download Complete",
      description: "Transport data has been downloaded",
    });
  };

  return (
    <DndContext sensors={sensors} onDragStart={handleDragStart} onDragEnd={handleDragEnd}>
      <div className="flex gap-4 h-[calc(100vh-8rem)]">
        {/* Main Content Area */}
        <div className="flex-1 space-y-4 overflow-y-auto pr-2">
          {/* Header */}
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold tracking-tight">Transport Management</h1>
              <p className="text-muted-foreground">
                Zone-based staff assignment with drag-and-drop
              </p>
            </div>
            <div className="flex gap-2">
              <Button variant="outline" onClick={downloadTransportData}>
                <Download className="mr-2 h-4 w-4" />
                Download List
              </Button>
              <Button variant="outline" onClick={() => setAddExternalStaffOpen(true)}>
                <UserPlus className="mr-2 h-4 w-4" />
                Add External Staff
              </Button>
              <Button onClick={() => setShowAssignTransport(!showAssignTransport)}>
                <Car className="mr-2 h-4 w-4" />
                {showAssignTransport ? "View Staff" : "Assign Transport"}
              </Button>
              {showAssignTransport && (
                <Button onClick={runAutoAssign} variant="secondary">
                  <Sparkles className="mr-2 h-4 w-4" />
                  Auto Assign
                </Button>
              )}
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

          {/* Filters */}
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle className="text-base flex items-center gap-2">
                  <Filter className="h-4 w-4" />
                  Filters
                </CardTitle>
                <Button variant="ghost" size="sm" onClick={() => setSaveFilterOpen(true)}>
                  <Save className="mr-2 h-4 w-4" />
                  Save View
                </Button>
              </div>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="grid grid-cols-3 gap-3">
                <div className="space-y-2">
                  <Label>Zone</Label>
                  <Select value={filterZone} onValueChange={(v) => setFilterZone(v as Zone | "All")}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="All">All Zones</SelectItem>
                      <SelectItem value="North">North</SelectItem>
                      <SelectItem value="East">East</SelectItem>
                      <SelectItem value="West">West</SelectItem>
                      <SelectItem value="Central">Central</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                
                <div className="space-y-2">
                  <Label>Shift Time</Label>
                  <Select value={filterShift} onValueChange={(v) => setFilterShift(v as ShiftTime | "All")}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="All">All Shifts</SelectItem>
                      <SelectItem value="Morning">Morning</SelectItem>
                      <SelectItem value="Afternoon">Afternoon</SelectItem>
                      <SelectItem value="Night">Night</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                
                <div className="space-y-2">
                  <Label>Department</Label>
                  <Select value={filterDepartment} onValueChange={setFilterDepartment}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="All">All Departments</SelectItem>
                      {departments.map(dept => (
                        <SelectItem key={dept} value={dept}>{dept}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>
              
              {savedViews.length > 0 && (
                <div className="pt-2">
                  <Label className="text-xs text-muted-foreground">Saved Views:</Label>
                  <div className="flex gap-2 mt-2 flex-wrap">
                    {savedViews.map(view => (
                      <Button
                        key={view.id}
                        variant="outline"
                        size="sm"
                        onClick={() => loadFilterView(view)}
                      >
                        {view.name}
                      </Button>
                    ))}
                  </div>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Summary Cards */}
          <div className="grid gap-4 md:grid-cols-3">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Total Staff</CardTitle>
                <Users className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{staffMembers.length}</div>
                <p className="text-xs text-muted-foreground">
                  {staffMembers.filter(s => s.isExternal).length} external
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Transport Units</CardTitle>
                <Car className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{transportUnits.length}</div>
                <p className="text-xs text-muted-foreground">
                  {transportUnits.reduce((acc, t) => acc + t.assignedStaff.length, 0)} assigned
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Unassigned</CardTitle>
                <MapPin className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{unassignedStaff.length}</div>
                <p className="text-xs text-muted-foreground">Need transport</p>
              </CardContent>
            </Card>
          </div>

          {!showAssignTransport ? (
            /* All Staff List */
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle>All Staff</CardTitle>
                    <CardDescription>{staffMembers.length} staff members in the system</CardDescription>
                  </div>
                  <Button variant="outline" onClick={() => setAddFromSavedOpen(true)}>
                    <Users className="mr-2 h-4 w-4" />
                    Add from Saved List
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                <div className="grid gap-2 md:grid-cols-2">
                  {staffMembers.filter(member => {
                    if (filterZone !== "All" && member.zone !== filterZone) return false;
                    if (filterShift !== "All" && member.shiftTime.includes(filterShift === "Morning" ? "AM" : filterShift === "Afternoon" ? "PM" : "PM")) return false;
                    if (filterDepartment !== "All" && member.department !== filterDepartment) return false;
                    return true;
                  }).map((member) => {
                    const isAssigned = assignedStaffIds.has(member.id);
                    const transportType = getTransportType(member.id);
                    return (
                      <div
                        key={member.id}
                        className={`p-3 rounded-lg border ${isAssigned ? 'bg-accent border-accent' : 'bg-muted/50 border-border'}`}
                      >
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2 flex-wrap justify-between">
                            <p className="font-medium text-sm truncate">{member.name}</p>
                            <div className="flex gap-1">
                              {member.isExternal && (
                                <Badge variant="outline" className="text-xs">External</Badge>
                              )}
                              {isAssigned && (
                                <Badge variant="default" className="text-xs">Assigned</Badge>
                              )}
                              {transportType && (
                                <Badge variant="secondary" className="text-xs">{transportType}</Badge>
                              )}
                            </div>
                          </div>
                          <div className="space-y-1 mt-1">
                            <p className="text-xs text-muted-foreground">
                              <span className="font-medium">Region:</span> {member.zone}
                            </p>
                            <p className="text-xs text-muted-foreground">
                              <span className="font-medium">Pick Up/Drop Off:</span> {member.address || member.pickupPoint || "Not specified"}
                            </p>
                            <div className="flex items-center justify-between gap-2">
                              <p className="text-xs text-muted-foreground">
                                <span className="font-medium">Transport Timing:</span> {member.shiftTime || "Not assigned"}
                              </p>
                              <Button 
                                variant="ghost" 
                                size="sm" 
                                className="h-6 px-2 text-xs"
                                onClick={() => openTimingDialog(member.id)}
                              >
                                {member.shiftTime ? "Change" : "Assign"}
                              </Button>
                            </div>
                            {member.notes && (
                              <p className="text-xs text-muted-foreground">
                                <span className="font-medium">Notes:</span> {member.notes}
                              </p>
                            )}
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </CardContent>
            </Card>
          ) : (
            /* Assign Transport View */
            <>
              <Card>
                <CardHeader>
                  <CardTitle>Unassigned Staff</CardTitle>
                  <CardDescription>{unassignedStaff.length} staff members need transport assignment</CardDescription>
                </CardHeader>
                <CardContent>
                  {unassignedStaff.length === 0 ? (
                    <p className="text-sm text-muted-foreground text-center py-8">
                      All staff members have been assigned to transport
                    </p>
                  ) : (
                    <div className="grid gap-2 md:grid-cols-2">
                      {unassignedStaff.map((member) => {
                        const transportType = getTransportType(member.id);
                        return (
                          <div
                            key={member.id}
                            draggable
                            onDragStart={(e) => {
                              e.dataTransfer.effectAllowed = "move";
                              setActiveId(member.id);
                            }}
                            className="flex items-center gap-3 p-3 rounded-lg bg-muted/50 border border-border hover:border-primary cursor-move transition-all group"
                          >
                            <GripVertical className="h-4 w-4 text-muted-foreground group-hover:text-primary" />
                            <div className="flex-1 min-w-0">
                              <div className="flex items-center gap-2 flex-wrap">
                                <p className="font-medium text-sm truncate">{member.name}</p>
                                {member.isExternal && (
                                  <Badge variant="outline" className="text-xs">External</Badge>
                                )}
                                {transportType && (
                                  <Badge variant="secondary" className="text-xs">{transportType}</Badge>
                                )}
                              </div>
                              <div className="space-y-1 mt-1">
                                <p className="text-xs text-muted-foreground">
                                  <span className="font-medium">Region:</span> {member.zone}
                                </p>
                                <p className="text-xs text-muted-foreground">
                                  <span className="font-medium">Pick Up/Drop Off:</span> {member.address || member.pickupPoint || "Not specified"}
                                </p>
                                <div className="flex items-center justify-between gap-2">
                                  <p className="text-xs text-muted-foreground">
                                    <span className="font-medium">Transport Timing:</span> {member.shiftTime || "Not assigned"}
                                  </p>
                                  <Button 
                                    variant="ghost" 
                                    size="sm" 
                                    className="h-6 px-2 text-xs"
                                    onClick={() => openTimingDialog(member.id)}
                                  >
                                    {member.shiftTime ? "Change" : "Assign"}
                                  </Button>
                                </div>
                              </div>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  )}
                </CardContent>
              </Card>

              {/* Transport Units in Main Area */}
              <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                {transportUnits.map((transport) => (
                  <Card
                    key={transport.id}
                    className="transition-all"
                  >
                    <CardHeader>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <Car className="h-5 w-5 text-primary" />
                          <div>
                            <CardTitle className="text-sm">{transport.name}</CardTitle>
                            <CardDescription className="text-xs">
                              {transport.type} • {transport.zone}
                            </CardDescription>
                          </div>
                        </div>
                        <div className="flex items-center gap-2">
                          <Badge variant={transport.assignedStaff.length === transport.capacity ? "destructive" : "default"}>
                            {transport.assignedStaff.length}/{transport.capacity}
                          </Badge>
                          <Button variant="ghost" size="sm" onClick={() => editTransport(transport)}>
                            <Plus className="h-3 w-3" />
                          </Button>
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent className="space-y-2">
                      <div
                        data-transport-id={transport.id}
                        onDragOver={(e) => {
                          e.preventDefault();
                          e.currentTarget.classList.add("ring-2", "ring-primary");
                        }}
                        onDragLeave={(e) => {
                          e.currentTarget.classList.remove("ring-2", "ring-primary");
                        }}
                        onDrop={(e) => {
                          e.preventDefault();
                          e.currentTarget.classList.remove("ring-2", "ring-primary");
                          if (activeId) {
                            const staff = staffMembers.find(s => s.id === activeId);
                            if (staff && transport.assignedStaff.length < transport.capacity) {
                              setTransportUnits(transportUnits.map(t =>
                                t.id === transport.id
                                  ? { ...t, assignedStaff: [...t.assignedStaff, activeId] }
                                  : t
                              ));
                              toast({
                                title: "Staff Assigned",
                                description: "Staff member assigned to transport",
                              });
                            } else if (transport.assignedStaff.length >= transport.capacity) {
                              toast({
                                title: "Transport Full",
                                description: `${transport.name} is at capacity (${transport.capacity} staff)`,
                                variant: "destructive",
                              });
                            }
                            setActiveId(null);
                          }
                        }}
                        className="min-h-[100px] p-3 rounded-lg border-2 border-dashed border-muted-foreground/25 transition-all"
                      >
                        {transport.assignedStaff.length === 0 ? (
                          <p className="text-xs text-muted-foreground text-center py-4">
                            Drag staff here
                          </p>
                        ) : (
                          <div className="space-y-2">
                            {transport.assignedStaff.map((staffId) => {
                              const staff = staffMembers.find(s => s.id === staffId);
                              if (!staff) return null;
                              return (
                                <div
                                  key={staffId}
                                  className="flex items-center justify-between p-2 rounded bg-accent text-accent-foreground"
                                >
                                  <div className="flex-1 min-w-0">
                                    <p className="text-xs font-medium truncate">{staff.name}</p>
                                    <p className="text-xs text-muted-foreground truncate">
                                      {staff.shiftTime}
                                    </p>
                                  </div>
                                  <Button
                                    variant="ghost"
                                    size="sm"
                                    onClick={() => removeStaffFromTransport(transport.id, staffId)}
                                  >
                                    <X className="h-3 w-3" />
                                  </Button>
                                </div>
                              );
                            })}
                          </div>
                        )}
                      </div>
                      {transport.route && (
                        <p className="text-xs text-muted-foreground">
                          <MapPin className="h-3 w-3 inline mr-1" />
                          Route: {transport.route}
                        </p>
                      )}
                    </CardContent>
                  </Card>
                ))}
              </div>
            </>
          )}

          {/* Zone Filter Buttons */}
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-center gap-2 flex-wrap">
                <Button
                  variant={filterZone === "All" ? "default" : "outline"}
                  size="sm"
                  onClick={() => setFilterZone("All")}
                >
                  <Users className="mr-2 h-4 w-4" />
                  All Zones
                </Button>
                {(["North", "East", "West", "Central"] as Zone[]).map((zone) => (
                  <Button
                    key={zone}
                    variant={filterZone === zone ? "default" : "outline"}
                    size="sm"
                    onClick={() => setFilterZone(zone)}
                  >
                    <MapPin className="mr-2 h-4 w-4" />
                    {zone}
                  </Button>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

      </div>

      {/* Add External Staff Dialog */}
      <Dialog open={addExternalStaffOpen} onOpenChange={setAddExternalStaffOpen}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Add External Staff</DialogTitle>
            <DialogDescription>
              Add non-DO app users who need transport
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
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
                <Label>Phone Number *</Label>
                <Input
                  type="tel"
                  value={newExternalStaff.contact}
                  onChange={(e) => setNewExternalStaff({ ...newExternalStaff, contact: e.target.value })}
                  placeholder="+65 8888 8888"
                />
              </div>
            </div>
            
            <div className="space-y-2">
              <Label>Department</Label>
              <Input
                value={newExternalStaff.department}
                onChange={(e) => setNewExternalStaff({ ...newExternalStaff, department: e.target.value })}
                placeholder="e.g., Operations, IT, Sales"
              />
            </div>
            
            <div className="space-y-2">
              <Label>Pick Up/Drop Off Point</Label>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label className="text-xs text-muted-foreground">Singapore Zip Code</Label>
                  <Input
                    value={newExternalStaff.zipCode}
                    onChange={(e) => {
                      const zipCode = e.target.value;
                      setNewExternalStaff({ ...newExternalStaff, zipCode });
                      if (zipCode.length === 6) {
                        fetchAddressFromZipCode(zipCode);
                      }
                    }}
                    placeholder="123456"
                    maxLength={6}
                  />
                </div>
                <div className="space-y-2">
                  <Label className="text-xs text-muted-foreground">Address (Editable)</Label>
                  <Input
                    value={newExternalStaff.address}
                    onChange={(e) => setNewExternalStaff({ ...newExternalStaff, address: e.target.value })}
                    placeholder={isFetchingAddress ? "Fetching..." : "Auto-filled or enter manually"}
                    disabled={isFetchingAddress}
                  />
                </div>
              </div>
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Region (Auto-assigned, Editable)</Label>
                <Select 
                  value={newExternalStaff.zone} 
                  onValueChange={(v) => setNewExternalStaff({ ...newExternalStaff, zone: v as Zone })}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="North">North</SelectItem>
                    <SelectItem value="East">East</SelectItem>
                    <SelectItem value="West">West</SelectItem>
                    <SelectItem value="Central">Central</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              
              <div className="space-y-2">
                <Label>Transport Timing (hh:mm am/pm)</Label>
                <Input
                  type="time"
                  value={newExternalStaff.shiftTime.replace(/(\d{2}):(\d{2}) (AM|PM)/, (_, h, m, p) => {
                    let hour = parseInt(h);
                    if (p === 'PM' && hour !== 12) hour += 12;
                    if (p === 'AM' && hour === 12) hour = 0;
                    return `${hour.toString().padStart(2, '0')}:${m}`;
                  })}
                  onChange={(e) => {
                    const [hours, minutes] = e.target.value.split(':');
                    let hour = parseInt(hours);
                    const ampm = hour >= 12 ? 'PM' : 'AM';
                    if (hour > 12) hour -= 12;
                    if (hour === 0) hour = 12;
                    setNewExternalStaff({ ...newExternalStaff, shiftTime: `${hour.toString().padStart(2, '0')}:${minutes} ${ampm}` });
                  }}
                  placeholder="08:00 AM"
                />
              </div>
            </div>
            
            <div className="space-y-2">
              <Label>Notes (Optional)</Label>
              <Input
                value={newExternalStaff.notes}
                onChange={(e) => setNewExternalStaff({ ...newExternalStaff, notes: e.target.value })}
                placeholder="Any special requirements or notes"
              />
            </div>
            
            <div className="flex gap-2 pt-2">
              <Button onClick={addExternalStaff} className="flex-1">
                Add Staff
              </Button>
              <Button variant="outline" onClick={() => setAddExternalStaffOpen(false)} className="flex-1">
                Cancel
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Add from Saved List Dialog */}
      <Dialog open={addFromSavedOpen} onOpenChange={setAddFromSavedOpen}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>Add Staff from Saved List</DialogTitle>
            <DialogDescription>
              Search and select staff from your saved list
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <div className="space-y-2">
              <Label>Search Staff</Label>
              <Input
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search by name..."
              />
            </div>
            
            <ScrollArea className="h-[200px] border rounded-lg p-2">
              <div className="space-y-2">
                {filteredSavedStaff.map((staff) => (
                  <div
                    key={staff.id}
                    onClick={() => setSelectedSavedStaff(staff.id)}
                    className={`p-3 rounded-lg cursor-pointer transition-all ${
                      selectedSavedStaff === staff.id 
                        ? 'bg-primary text-primary-foreground' 
                        : 'bg-muted hover:bg-muted/80'
                    }`}
                  >
                    <p className="font-medium text-sm">{staff.name}</p>
                    <p className="text-xs opacity-80">{staff.department} • {staff.zone}</p>
                  </div>
                ))}
              </div>
            </ScrollArea>
            
            <div className="space-y-2">
              <Label>Assign Transport Timing (hh:mm am/pm)</Label>
              <Input
                type="time"
                value={savedStaffTiming.replace(/(\d{2}):(\d{2}) (AM|PM)/, (_, h, m, p) => {
                  let hour = parseInt(h);
                  if (p === 'PM' && hour !== 12) hour += 12;
                  if (p === 'AM' && hour === 12) hour = 0;
                  return `${hour.toString().padStart(2, '0')}:${m}`;
                })}
                onChange={(e) => {
                  const [hours, minutes] = e.target.value.split(':');
                  let hour = parseInt(hours);
                  const ampm = hour >= 12 ? 'PM' : 'AM';
                  if (hour > 12) hour -= 12;
                  if (hour === 0) hour = 12;
                  setSavedStaffTiming(`${hour.toString().padStart(2, '0')}:${minutes} ${ampm}`);
                }}
                placeholder="08:00 AM"
              />
            </div>
            
            <div className="flex gap-2">
              <Button onClick={addFromSavedList} className="flex-1" disabled={!selectedSavedStaff}>
                Add to Transport
              </Button>
              <Button variant="outline" onClick={() => setAddFromSavedOpen(false)} className="flex-1">
                Cancel
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Edit Transport Dialog */}
      <Dialog open={editTransportOpen} onOpenChange={setEditTransportOpen}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>Edit Transport Unit</DialogTitle>
            <DialogDescription>
              Update transport details
            </DialogDescription>
          </DialogHeader>
          {editingTransport && (
            <div className="space-y-4">
              <div className="space-y-2">
                <Label>Transport Name</Label>
                <Input
                  value={editingTransport.name}
                  onChange={(e) => setEditingTransport({ ...editingTransport, name: e.target.value })}
                  placeholder="Bus A"
                />
              </div>
              
              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-2">
                  <Label>Type</Label>
                  <Select 
                    value={editingTransport.type} 
                    onValueChange={(v) => setEditingTransport({ ...editingTransport, type: v as "Bus" | "Shuttle" | "Van" })}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Bus">Bus</SelectItem>
                      <SelectItem value="Shuttle">Shuttle</SelectItem>
                      <SelectItem value="Van">Van</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                
                <div className="space-y-2">
                  <Label>Capacity</Label>
                  <Input
                    type="number"
                    value={editingTransport.capacity}
                    onChange={(e) => setEditingTransport({ ...editingTransport, capacity: parseInt(e.target.value) || 0 })}
                    placeholder="40"
                  />
                </div>
              </div>
              
              <div className="space-y-2">
                <Label>Zone</Label>
                <Select 
                  value={editingTransport.zone} 
                  onValueChange={(v) => setEditingTransport({ ...editingTransport, zone: v as Zone })}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="North">North</SelectItem>
                    <SelectItem value="East">East</SelectItem>
                    <SelectItem value="West">West</SelectItem>
                    <SelectItem value="Central">Central</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              
              <div className="space-y-2">
                <Label>Route (Optional)</Label>
                <Input
                  value={editingTransport.route || ""}
                  onChange={(e) => setEditingTransport({ ...editingTransport, route: e.target.value })}
                  placeholder="Station A → Mall B → Office"
                />
              </div>
              
              <div className="flex gap-2">
                <Button onClick={saveTransportEdit} className="flex-1">
                  Save Changes
                </Button>
                <Button variant="outline" onClick={() => setEditTransportOpen(false)} className="flex-1">
                  Cancel
                </Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>

      {/* Edit Staff Timing Dialog */}
      <Dialog open={editTimingOpen} onOpenChange={setEditTimingOpen}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>Assign Transport Timing</DialogTitle>
            <DialogDescription>
              {editingStaffId && getTransportType(editingStaffId) === "Pick Up" 
                ? "Set the pick up timing for this staff member (shift starts before 7am)"
                : "Set the drop off timing for this staff member (shift ends after 11pm)"}
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <div className="space-y-2">
              <Label>Transport Timing (hh:mm am/pm)</Label>
              <Input
                type="time"
                value={newTiming.replace(/(\d{1,2}):(\d{2}) (AM|PM)/, (_, h, m, p) => {
                  let hour = parseInt(h);
                  if (p === 'PM' && hour !== 12) hour += 12;
                  if (p === 'AM' && hour === 12) hour = 0;
                  return `${hour.toString().padStart(2, '0')}:${m}`;
                })}
                onChange={(e) => {
                  const time = e.target.value;
                  const [hours, minutes] = time.split(":");
                  const hour = parseInt(hours);
                  const ampm = hour >= 12 ? "PM" : "AM";
                  const displayHour = hour === 0 ? 12 : hour > 12 ? hour - 12 : hour;
                  setNewTiming(`${displayHour.toString().padStart(2, "0")}:${minutes} ${ampm}`);
                }}
              />
              <p className="text-xs text-muted-foreground">Current: {newTiming}</p>
            </div>
            <div className="flex gap-2">
              <Button onClick={saveStaffTiming} className="flex-1">
                Save Timing
              </Button>
              <Button variant="outline" onClick={() => setEditTimingOpen(false)} className="flex-1">
                Cancel
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Save Filter Dialog */}
      <Dialog open={saveFilterOpen} onOpenChange={setSaveFilterOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Save Filter View</DialogTitle>
            <DialogDescription>
              Save current filters for quick access
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <div className="space-y-2">
              <Label>View Name</Label>
              <Input
                placeholder="e.g., East Morning Shift"
                onKeyDown={(e) => {
                  if (e.key === "Enter" && e.currentTarget.value) {
                    saveCurrentFilter(e.currentTarget.value);
                  }
                }}
              />
            </div>
            <p className="text-xs text-muted-foreground">
              Current filters: {filterZone !== "All" && `Zone: ${filterZone}`}
              {filterShift !== "All" && ` • Shift: ${filterShift}`}
              {filterDepartment !== "All" && ` • Dept: ${filterDepartment}`}
            </p>
            <div className="flex gap-2">
              <Button 
                onClick={(e) => {
                  const input = e.currentTarget.parentElement?.parentElement?.querySelector('input');
                  if (input?.value) saveCurrentFilter(input.value);
                }}
                className="flex-1"
              >
                Save
              </Button>
              <Button variant="outline" onClick={() => setSaveFilterOpen(false)} className="flex-1">
                Cancel
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Drag Overlay */}
      <DragOverlay>
        {activeDragStaff && (
          <div className="flex items-center gap-3 p-3 rounded-lg bg-primary text-primary-foreground shadow-lg">
            <GripVertical className="h-4 w-4" />
            <div>
              <p className="font-medium text-sm">{activeDragStaff.name}</p>
              <p className="text-xs opacity-90">{activeDragStaff.department}</p>
            </div>
          </div>
        )}
      </DragOverlay>
    </DndContext>
  );
}
