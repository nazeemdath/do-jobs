import { useState } from "react";
import { Star, UserPlus, Ban, Mail, Phone, MessageSquare } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Input } from "@/components/ui/input";
import { mockStaff, StaffMember } from "@/lib/mockData";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";

export default function GroupsUsers() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedTags, setSelectedTags] = useState<string[]>([]);
  const [inviteModalOpen, setInviteModalOpen] = useState(false);
  const [rehireModalOpen, setRehireModalOpen] = useState(false);
  const [selectedStaff, setSelectedStaff] = useState<StaffMember | null>(null);
  const [staffTagsMap, setStaffTagsMap] = useState<Record<string, string[]>>(
    mockStaff.reduce((acc, staff) => ({ ...acc, [staff.id]: staff.tags }), {})
  );
  const { toast } = useToast();

  const filteredStaff = mockStaff.filter((staff) => {
    const matchesSearch = staff.name.toLowerCase().includes(searchTerm.toLowerCase());
    const currentTags = staffTagsMap[staff.id] || [];
    const matchesTags =
      selectedTags.length === 0 || selectedTags.some((tag) => currentTags.includes(tag));
    return matchesSearch && matchesTags;
  });

  const toggleStaffTag = (staffId: string, tag: string) => {
    setStaffTagsMap(prev => {
      const currentTags = prev[staffId] || [];
      const newTags = currentTags.includes(tag)
        ? currentTags.filter(t => t !== tag)
        : [...currentTags, tag];
      
      toast({
        title: "Tag Updated",
        description: `Staff member ${newTags.includes(tag) ? 'tagged as' : 'removed from'} ${tag}`,
      });

      return { ...prev, [staffId]: newTags };
    });
  };

  const handleInviteStaff = (e: React.FormEvent) => {
    e.preventDefault();
    setInviteModalOpen(false);
    toast({
      title: "Invitation Sent",
      description: "The staff member will receive an email invitation shortly.",
    });
  };

  const handleRehireStaff = (staff: StaffMember) => {
    setSelectedStaff(staff);
    setRehireModalOpen(true);
  };

  const confirmRehire = () => {
    setRehireModalOpen(false);
    toast({
      title: "Rehire Request Sent",
      description: `${selectedStaff?.name} has been notified about the new assignment.`,
    });
    setSelectedStaff(null);
  };

  const toggleTag = (tag: string) => {
    setSelectedTags((prev) =>
      prev.includes(tag) ? prev.filter((t) => t !== tag) : [...prev, tag]
    );
  };

  const getInitials = (name: string) => {
    return name
      .split(" ")
      .map((n) => n[0])
      .join("")
      .toUpperCase();
  };

  const tagColors: Record<string, string> = {
    favourite: "bg-primary text-white",
    regular: "bg-success text-white",
    priority: "bg-warning text-white",
    banned: "bg-destructive text-white",
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Groups & Users</h1>
          <p className="text-muted-foreground">Manage your staff network</p>
        </div>
        <Button onClick={() => setInviteModalOpen(true)}>
          <UserPlus className="mr-2 h-4 w-4" />
          Invite Staff
        </Button>
      </div>

      <div className="flex flex-wrap gap-2">
        <Input
          placeholder="Search staff..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="max-w-xs"
        />
        <Button
          variant={selectedTags.includes("favourite") ? "default" : "outline"}
          size="sm"
          onClick={() => toggleTag("favourite")}
        >
          <Star className="mr-2 h-4 w-4" />
          Favourites
        </Button>
        <Button
          variant={selectedTags.includes("regular") ? "default" : "outline"}
          size="sm"
          onClick={() => toggleTag("regular")}
        >
          Regulars
        </Button>
        <Button
          variant={selectedTags.includes("priority") ? "default" : "outline"}
          size="sm"
          onClick={() => toggleTag("priority")}
        >
          Priority
        </Button>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {filteredStaff.map((staff) => {
          const currentTags = staffTagsMap[staff.id] || [];
          
          return (
            <Card key={staff.id} className="transition-shadow hover:shadow-md">
              <CardHeader>
                <div className="flex items-start gap-4">
                  <Avatar className="h-12 w-12">
                    <AvatarFallback className="bg-primary text-primary-foreground">
                      {getInitials(staff.name)}
                    </AvatarFallback>
                  </Avatar>
                  <div className="flex-1">
                    <CardTitle className="text-lg">{staff.name}</CardTitle>
                    <div className="mt-2">
                      <ToggleGroup type="multiple" value={currentTags} className="flex-wrap justify-start gap-1">
                        {['favourite', 'regular', 'priority', 'banned'].map((tag) => (
                          <ToggleGroupItem
                            key={tag}
                            value={tag}
                            size="sm"
                            className={`text-xs ${currentTags.includes(tag) ? tagColors[tag] : ''}`}
                            onClick={() => toggleStaffTag(staff.id, tag)}
                          >
                            {tag === 'favourite' && <Star className="h-3 w-3 mr-1" />}
                            {tag === 'banned' && <Ban className="h-3 w-3 mr-1" />}
                            {tag}
                          </ToggleGroupItem>
                        ))}
                      </ToggleGroup>
                    </div>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="space-y-3">
              <div className="space-y-2 text-sm">
                <div className="flex items-center gap-2 text-muted-foreground">
                  <Mail className="h-4 w-4" />
                  {staff.email}
                </div>
                <div className="flex items-center gap-2 text-muted-foreground">
                  <Phone className="h-4 w-4" />
                  {staff.phone}
                </div>
              </div>

              <div className="flex items-center justify-between border-t border-border pt-3">
                <div>
                  <p className="text-xs text-muted-foreground">Rating</p>
                  <p className="font-semibold">{staff.rating} / 5.0</p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">Shifts</p>
                  <p className="font-semibold">{staff.completedShifts}</p>
                </div>
              </div>

                <div className="flex gap-2">
                  <Button 
                    variant="outline" 
                    size="sm" 
                    className="flex-1"
                    onClick={() => handleRehireStaff(staff)}
                  >
                    Rehire
                  </Button>
                  <Button variant="outline" size="sm" className="flex-1">
                    <MessageSquare className="mr-1 h-3 w-3" />
                    Message
                  </Button>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {filteredStaff.length === 0 && (
        <Card>
          <CardContent className="flex h-40 items-center justify-center">
            <p className="text-muted-foreground">No staff members found</p>
          </CardContent>
        </Card>
      )}

      {/* Invite Staff Modal */}
      <Dialog open={inviteModalOpen} onOpenChange={setInviteModalOpen}>
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="text-2xl font-bold">Invite New Staff</DialogTitle>
            <DialogDescription>
              Send an invitation to a new staff member to join your network
            </DialogDescription>
          </DialogHeader>
          <form onSubmit={handleInviteStaff} className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="name">Full Name</Label>
              <Input id="name" placeholder="John Doe" required />
            </div>
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input id="email" type="email" placeholder="john@example.com" required />
            </div>
            <div className="space-y-2">
              <Label htmlFor="phone">Phone Number</Label>
              <Input id="phone" type="tel" placeholder="+1 (555) 123-4567" required />
            </div>
            <div className="flex gap-3 pt-4">
              <Button type="button" variant="outline" onClick={() => setInviteModalOpen(false)} className="flex-1">
                Cancel
              </Button>
              <Button type="submit" className="flex-1">Send Invitation</Button>
            </div>
          </form>
        </DialogContent>
      </Dialog>

      {/* Rehire Confirmation Modal */}
      <Dialog open={rehireModalOpen} onOpenChange={setRehireModalOpen}>
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="text-2xl font-bold">Rehire Staff Member</DialogTitle>
            <DialogDescription>
              Send a rehire request to {selectedStaff?.name}
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <div className="rounded-lg border p-4 space-y-2">
              <p className="text-sm text-muted-foreground">Staff Member</p>
              <p className="font-medium">{selectedStaff?.name}</p>
              <p className="text-sm text-muted-foreground">{selectedStaff?.email}</p>
            </div>
            <div className="space-y-2">
              <Label htmlFor="message">Message (Optional)</Label>
              <Input id="message" placeholder="Add a personal message..." />
            </div>
            <div className="flex gap-3 pt-4">
              <Button type="button" variant="outline" onClick={() => setRehireModalOpen(false)} className="flex-1">
                Cancel
              </Button>
              <Button onClick={confirmRehire} className="flex-1">Send Rehire Request</Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
