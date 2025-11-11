import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";
import { mockStaff, mockGroups } from "@/lib/mockData";
import { useToast } from "@/hooks/use-toast";

interface RequestStaffModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function RequestStaffModal({ open, onOpenChange }: RequestStaffModalProps) {
  const { toast } = useToast();
  const [requestDate, setRequestDate] = useState("");
  const [startTime, setStartTime] = useState("");
  const [endTime, setEndTime] = useState("");
  const [location, setLocation] = useState("Downtown Office");
  const [staffCount, setStaffCount] = useState("1");
  const [filterPastStaff, setFilterPastStaff] = useState<string[]>([]);
  const [filterGroups, setFilterGroups] = useState<string[]>([]);

  const handleRequestStaff = (e: React.FormEvent) => {
    e.preventDefault();
    
    toast({
      title: "DOER Request Submitted",
      description: `Requested ${staffCount} DOER for ${location} on ${requestDate} from ${startTime} to ${endTime}`,
    });
    
    onOpenChange(false);
    // Reset form
    setRequestDate("");
    setStartTime("");
    setEndTime("");
    setStaffCount("1");
    setFilterPastStaff([]);
    setFilterGroups([]);
  };

  const togglePastStaff = (staffId: string) => {
    setFilterPastStaff(prev =>
      prev.includes(staffId) ? prev.filter(id => id !== staffId) : [...prev, staffId]
    );
  };

  const toggleGroup = (groupId: string) => {
    setFilterGroups(prev =>
      prev.includes(groupId) ? prev.filter(id => id !== groupId) : [...prev, groupId]
    );
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-2xl font-bold">Request DOER</DialogTitle>
          <DialogDescription>
            Fill in the details to request DOER for your shift
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={handleRequestStaff} className="space-y-6">
            <div className="space-y-4">
              <div className="grid gap-4 md:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="date">Date</Label>
                  <Input
                    id="date"
                    type="date"
                    value={requestDate}
                    onChange={(e) => setRequestDate(e.target.value)}
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="staffCount">Number of DOER</Label>
                  <Input
                    id="staffCount"
                    type="number"
                    min="1"
                    value={staffCount}
                    onChange={(e) => setStaffCount(e.target.value)}
                    required
                  />
                </div>
              </div>

              <div className="grid gap-4 md:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="startTime">Start Time</Label>
                  <Input
                    id="startTime"
                    type="time"
                    value={startTime}
                    onChange={(e) => setStartTime(e.target.value)}
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="endTime">End Time</Label>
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
                <Label htmlFor="location">Location</Label>
                <Select value={location} onValueChange={setLocation}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Downtown Office">Downtown Office</SelectItem>
                    <SelectItem value="West Branch">West Branch</SelectItem>
                    <SelectItem value="North Hub">North Hub</SelectItem>
                    <SelectItem value="East Mall">East Mall</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <Separator />

              <div className="space-y-3">
                <Label className="text-sm font-medium">Filter by Past DOER</Label>
                <div className="space-y-2">
                  {mockStaff.slice(0, 5).map(staff => (
                    <div key={staff.id} className="flex items-center space-x-2">
                      <Checkbox
                        id={`staff-${staff.id}`}
                        checked={filterPastStaff.includes(staff.id)}
                        onCheckedChange={() => togglePastStaff(staff.id)}
                      />
                      <label
                        htmlFor={`staff-${staff.id}`}
                        className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                      >
                        {staff.name}
                      </label>
                    </div>
                  ))}
                </div>
              </div>

              <Separator />

              <div className="space-y-3">
                <Label className="text-sm font-medium">Filter by Saved Groups</Label>
                <div className="space-y-2">
                  {mockGroups.map(group => (
                    <div key={group.id} className="flex items-center space-x-2">
                      <Checkbox
                        id={`group-${group.id}`}
                        checked={filterGroups.includes(group.id)}
                        onCheckedChange={() => toggleGroup(group.id)}
                      />
                      <label
                        htmlFor={`group-${group.id}`}
                        className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                      >
                        {group.name}
                      </label>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          <div className="flex gap-3 pt-4">
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)} className="flex-1">
              Cancel
            </Button>
            <Button type="submit" className="flex-1">Submit Request</Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
