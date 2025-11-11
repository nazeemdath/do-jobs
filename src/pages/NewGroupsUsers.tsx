import { useState } from "react";
import { Search, MessageCircle, Calendar as CalendarIcon, UserPlus, Ban, Heart, ThumbsUp, Plus, FolderPlus } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { mockStaff, getStaffAvailability } from "@/lib/mockData";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import { Drawer, DrawerContent, DrawerHeader, DrawerTitle, DrawerDescription } from "@/components/ui/drawer";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Calendar } from "@/components/ui/calendar";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";

export default function NewGroupsUsers() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedTags, setSelectedTags] = useState<string[]>([]);
  const [inviteModalOpen, setInviteModalOpen] = useState(false);
  const [availabilityDrawerOpen, setAvailabilityDrawerOpen] = useState(false);
  const [selectedStaffId, setSelectedStaffId] = useState<string | null>(null);
  const [assignDialogOpen, setAssignDialogOpen] = useState(false);
  const [selectedStaffForAssign, setSelectedStaffForAssign] = useState<string | null>(null);
  const [lovedStaff, setLovedStaff] = useState<Set<string>>(new Set());
  const [likedStaff, setLikedStaff] = useState<Set<string>>(new Set());
  const [bannedStaff, setBannedStaff] = useState<Set<string>>(new Set());
  const [staffComments, setStaffComments] = useState<Record<string, string>>({});
  const [customGroups, setCustomGroups] = useState<string[]>([]);
  const [staffGroups, setStaffGroups] = useState<Record<string, Set<string>>>({});
  const [createGroupOpen, setCreateGroupOpen] = useState(false);
  const { toast } = useToast();

  const filteredStaff = mockStaff.filter((staff) => {
    const matchesSearch = staff.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         staff.email.toLowerCase().includes(searchTerm.toLowerCase());
    
    if (selectedTags.length === 0) return matchesSearch;
    
    const matchesTags = selectedTags.some(tag => {
      if (tag === 'loved') return lovedStaff.has(staff.id);
      if (tag === 'liked') return likedStaff.has(staff.id);
      if (tag === 'banned') return bannedStaff.has(staff.id);
      // Check custom groups
      if (customGroups.includes(tag)) {
        return staffGroups[tag]?.has(staff.id);
      }
      return staff.tags.includes(tag as any);
    });
    
    return matchesSearch && matchesTags;
  });

  const getInitials = (name: string) => {
    return name.split(" ").map((n) => n[0]).join("").toUpperCase();
  };

  const handleInviteStaff = (e: React.FormEvent) => {
    e.preventDefault();
    toast({
      title: "Invitation Sent",
      description: "Staff member has been invited successfully.",
    });
    setInviteModalOpen(false);
  };

  const handleChat = (staffName: string) => {
    toast({
      title: "Opening Chat",
      description: `Starting conversation with ${staffName}`,
    });
  };

  const handleViewAvailability = (staffId: string) => {
    setSelectedStaffId(staffId);
    setAvailabilityDrawerOpen(true);
  };

  const handleAssignGroup = (staffId: string) => {
    setSelectedStaffForAssign(staffId);
    setAssignDialogOpen(true);
  };

  const handleAssignSubmit = (e: React.FormEvent, action: 'group' | 'ban') => {
    e.preventDefault();
    const formData = new FormData(e.target as HTMLFormElement);
    const selectedGroup = formData.get('group') as string;
    const staff = mockStaff.find(s => s.id === selectedStaffForAssign);
    
    if (selectedGroup && selectedStaffForAssign) {
      setStaffGroups(prev => {
        const groupSet = prev[selectedGroup] || new Set();
        groupSet.add(selectedStaffForAssign);
        return {
          ...prev,
          [selectedGroup]: groupSet
        };
      });
    }
    
    toast({
      title: "Group Assigned",
      description: `${staff?.name} has been added to ${selectedGroup}`,
    });
    setAssignDialogOpen(false);
  };

  const handleCreateGroup = (e: React.FormEvent) => {
    e.preventDefault();
    const formData = new FormData(e.target as HTMLFormElement);
    const groupName = formData.get('groupName') as string;
    
    if (groupName && !customGroups.includes(groupName)) {
      setCustomGroups(prev => [...prev, groupName]);
      toast({
        title: "Group Created",
        description: `${groupName} group has been created`,
      });
      setCreateGroupOpen(false);
    } else if (customGroups.includes(groupName)) {
      toast({
        title: "Group Already Exists",
        description: "Please choose a different name",
        variant: "destructive",
      });
    }
  };

  const toggleLove = (staffId: string) => {
    setLovedStaff(prev => {
      const newSet = new Set(prev);
      if (newSet.has(staffId)) {
        newSet.delete(staffId);
      } else {
        newSet.add(staffId);
      }
      return newSet;
    });
  };

  const toggleLike = (staffId: string) => {
    setLikedStaff(prev => {
      const newSet = new Set(prev);
      if (newSet.has(staffId)) {
        newSet.delete(staffId);
      } else {
        newSet.add(staffId);
      }
      return newSet;
    });
  };

  const updateComment = (staffId: string, comment: string) => {
    setStaffComments(prev => ({
      ...prev,
      [staffId]: comment
    }));
  };

  const toggleBan = (staffId: string) => {
    const staff = mockStaff.find(s => s.id === staffId);
    setBannedStaff(prev => {
      const newSet = new Set(prev);
      if (newSet.has(staffId)) {
        newSet.delete(staffId);
        toast({
          title: "Staff Unbanned",
          description: `${staff?.name} has been removed from ban list`,
        });
      } else {
        newSet.add(staffId);
        toast({
          title: "Staff Banned",
          description: `${staff?.name} has been added to ban list`,
        });
      }
      return newSet;
    });
  };

  const selectedStaff = mockStaff.find(s => s.id === selectedStaffId);
  const availability = selectedStaffId ? getStaffAvailability(selectedStaffId) : [];

  const getAvailableDates = () => {
    return availability
      .filter(slot => slot.available)
      .map(slot => new Date(slot.date));
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Groups & Users</h1>
          <p className="text-muted-foreground">Manage your staff network</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" onClick={() => setCreateGroupOpen(true)}>
            <FolderPlus className="h-4 w-4 mr-2" />
            Create Group
          </Button>
          <Button onClick={() => setInviteModalOpen(true)}>
            <UserPlus className="h-4 w-4 mr-2" />
            Invite Staff
          </Button>
        </div>
      </div>

      <div className="flex flex-col gap-4 md:flex-row md:items-center">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="Search by name or email..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-9"
          />
        </div>
        <div className="flex items-center gap-2 flex-wrap">
          <ToggleGroup type="multiple" value={selectedTags} onValueChange={setSelectedTags}>
            <ToggleGroupItem value="loved" aria-label="Loved">
              <Heart className="h-4 w-4 mr-1" />
              Loved
            </ToggleGroupItem>
            <ToggleGroupItem value="liked" aria-label="Liked">
              <ThumbsUp className="h-4 w-4 mr-1" />
              Liked
            </ToggleGroupItem>
            <ToggleGroupItem value="favourite" aria-label="Favourites">
              Favourites
            </ToggleGroupItem>
            <ToggleGroupItem value="regular" aria-label="Regulars">
              Regulars
            </ToggleGroupItem>
            <ToggleGroupItem value="priority" aria-label="Priority">
              Priority
            </ToggleGroupItem>
            <ToggleGroupItem value="banned" aria-label="Ban List">
              <Ban className="h-4 w-4 mr-1" />
              Ban List
            </ToggleGroupItem>
            {customGroups.map(group => (
              <ToggleGroupItem key={group} value={group} aria-label={group}>
                {group}
              </ToggleGroupItem>
            ))}
          </ToggleGroup>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {filteredStaff.map((staff) => (
          <Card key={staff.id} className="transition-shadow hover:shadow-md">
            <CardHeader>
              <div className="flex items-center gap-3">
                <Avatar className="h-12 w-12">
                  <AvatarFallback className="bg-primary/10 text-primary text-lg">
                    {getInitials(staff.name)}
                  </AvatarFallback>
                </Avatar>
                <div className="flex-1">
                  <CardTitle className="text-base">{staff.name}</CardTitle>
                  <div className="flex items-center gap-2 mt-1">
                    <span className="text-sm text-muted-foreground">★ {staff.rating}</span>
                    <span className="text-xs text-muted-foreground">
                      {staff.completedShifts} shifts
                    </span>
                  </div>
                </div>
              </div>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex flex-wrap gap-1 flex-1">
                  {staff.tags.map((tag) => (
                    <Badge key={tag} variant="outline" className="text-xs">
                      {tag}
                    </Badge>
                  ))}
                  {staff.tags.length === 0 && (
                    <span className="text-xs text-muted-foreground">No tags</span>
                  )}
                </div>
                <div className="flex gap-2">
                  <Button
                    variant="ghost"
                    size="sm"
                    className={cn(
                      "h-8 w-8 p-0",
                      lovedStaff.has(staff.id) && "text-red-500"
                    )}
                    onClick={() => toggleLove(staff.id)}
                  >
                    <Heart className={cn("h-4 w-4", lovedStaff.has(staff.id) && "fill-current")} />
                  </Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    className={cn(
                      "h-8 w-8 p-0",
                      likedStaff.has(staff.id) && "text-blue-500"
                    )}
                    onClick={() => toggleLike(staff.id)}
                  >
                    <ThumbsUp className={cn("h-4 w-4", likedStaff.has(staff.id) && "fill-current")} />
                  </Button>
                </div>
              </div>
              
              <div className="space-y-2">
                <Label className="text-xs">Comments</Label>
                <Textarea
                  placeholder="Add notes about this staff member..."
                  value={staffComments[staff.id] || ""}
                  onChange={(e) => updateComment(staff.id, e.target.value)}
                  className="min-h-[60px] text-sm"
                />
              </div>

              <div className="grid grid-cols-2 gap-2">
                <Button 
                  variant="outline" 
                  size="sm"
                  onClick={() => handleChat(staff.name)}
                >
                  <MessageCircle className="mr-1 h-3 w-3" />
                  Chat
                </Button>
                <Button 
                  variant="outline" 
                  size="sm"
                  onClick={() => handleViewAvailability(staff.id)}
                >
                  <CalendarIcon className="mr-1 h-3 w-3" />
                  Availability
                </Button>
                <Button 
                  variant="outline" 
                  size="sm"
                  onClick={() => handleAssignGroup(staff.id)}
                >
                  <UserPlus className="mr-1 h-3 w-3" />
                  Assign Group
                </Button>
                <Button 
                  variant="outline" 
                  size="sm"
                  className={cn(
                    bannedStaff.has(staff.id) 
                      ? "bg-destructive text-destructive-foreground hover:bg-destructive/90"
                      : "text-destructive hover:bg-destructive hover:text-destructive-foreground"
                  )}
                  onClick={() => toggleBan(staff.id)}
                >
                  <Ban className="mr-1 h-3 w-3" />
                  {bannedStaff.has(staff.id) ? "Unban" : "Ban"}
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {filteredStaff.length === 0 && (
        <Card>
          <CardContent className="py-10 text-center text-muted-foreground">
            No staff members found matching your criteria
          </CardContent>
        </Card>
      )}

      {/* Invite Modal */}
      <Dialog open={inviteModalOpen} onOpenChange={setInviteModalOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Invite Staff Member</DialogTitle>
            <DialogDescription>
              Send an invitation to join your workforce
            </DialogDescription>
          </DialogHeader>
          <form onSubmit={handleInviteStaff} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="name">Name</Label>
              <Input id="name" placeholder="Full name" required />
            </div>
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input id="email" type="email" placeholder="email@example.com" required />
            </div>
            <div className="flex gap-2 justify-end">
              <Button type="button" variant="outline" onClick={() => setInviteModalOpen(false)}>
                Cancel
              </Button>
              <Button type="submit">Send Invitation</Button>
            </div>
          </form>
        </DialogContent>
      </Dialog>

      {/* Assign Group Dialog */}
      <Dialog open={assignDialogOpen} onOpenChange={setAssignDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Assign to Group</DialogTitle>
            <DialogDescription>
              Assign this staff member to a group
            </DialogDescription>
          </DialogHeader>
          <form onSubmit={(e) => handleAssignSubmit(e, 'group')} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="group">Select Group</Label>
              <Select name="group" defaultValue="regular">
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent className="bg-popover">
                  <SelectItem value="favourite">Favourites</SelectItem>
                  <SelectItem value="regular">Regulars</SelectItem>
                  <SelectItem value="priority">Priority</SelectItem>
                  {customGroups.map(group => (
                    <SelectItem key={group} value={group}>{group}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="flex gap-2 justify-end">
              <Button type="button" variant="outline" onClick={() => setAssignDialogOpen(false)}>
                Cancel
              </Button>
              <Button type="submit">Assign</Button>
            </div>
          </form>
        </DialogContent>
      </Dialog>

      {/* Create Group Dialog */}
      <Dialog open={createGroupOpen} onOpenChange={setCreateGroupOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Create New Group</DialogTitle>
            <DialogDescription>
              Add a custom group to organize your staff
            </DialogDescription>
          </DialogHeader>
          <form onSubmit={handleCreateGroup} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="groupName">Group Name</Label>
              <Input 
                id="groupName" 
                name="groupName"
                placeholder="e.g., VIP Staff, Night Shift, etc." 
                required 
              />
            </div>
            <div className="flex gap-2 justify-end">
              <Button type="button" variant="outline" onClick={() => setCreateGroupOpen(false)}>
                Cancel
              </Button>
              <Button type="submit">
                <Plus className="h-4 w-4 mr-2" />
                Create Group
              </Button>
            </div>
          </form>
        </DialogContent>
      </Dialog>

      {/* Availability Drawer */}
      <Drawer open={availabilityDrawerOpen} onOpenChange={setAvailabilityDrawerOpen}>
        <DrawerContent>
          <DrawerHeader>
            <DrawerTitle>Staff Availability</DrawerTitle>
            <DrawerDescription>
              {selectedStaff?.name}'s available dates (synced from calendar)
            </DrawerDescription>
          </DrawerHeader>
          <div className="p-6">
            <ScrollArea className="h-[500px]">
              <div className="space-y-4">
                <Calendar
                  mode="multiple"
                  selected={getAvailableDates()}
                  className={cn("rounded-md border pointer-events-auto")}
                  classNames={{
                    day_selected: "bg-primary text-primary-foreground hover:bg-primary hover:text-primary-foreground focus:bg-primary focus:text-primary-foreground",
                  }}
                />
                
                <div className="space-y-2">
                  <h4 className="font-medium text-sm">Available Time Slots</h4>
                  <div className="space-y-2">
                    {availability.filter(s => s.available).slice(0, 7).map(slot => (
                      <div key={slot.date} className="flex items-center justify-between p-3 rounded-lg border">
                        <span className="text-sm font-medium">
                          {new Date(slot.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                        </span>
                        <div className="flex gap-2">
                          {slot.times?.map((time, idx) => (
                            <Badge key={idx} variant="outline" className="text-xs">
                              {time}
                            </Badge>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </ScrollArea>
          </div>
        </DrawerContent>
      </Drawer>
    </div>
  );
}
