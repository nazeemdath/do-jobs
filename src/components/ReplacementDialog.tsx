import { useState } from "react";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Shift, mockStaff } from "@/lib/mockData";
import { ArrowLeftRight, User, Star } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

interface ReplacementDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  shift: Shift;
}

const REPLACEMENT_REASONS = [
  "Emergency",
  "Sickness",
  "Family matter",
  "Better qualified DOER available",
  "Original DOER unavailable",
  "Schedule conflict",
  "Other"
];

export function ReplacementDialog({ open, onOpenChange, shift }: ReplacementDialogProps) {
  const { toast } = useToast();
  const [selectedDoerId, setSelectedDoerId] = useState<string>("");
  const [reason, setReason] = useState<string>("");
  const [customReason, setCustomReason] = useState<string>("");
  const [notes, setNotes] = useState<string>("");

  const availableStaff = mockStaff.filter(staff => 
    staff.id !== shift.staffId && // Can't be the same person
    staff.position === shift.position // Must have same position
  );

  const selectedStaff = availableStaff.find(s => s.id === selectedDoerId);

  const handleSubmit = () => {
    if (!selectedDoerId || !reason) {
      toast({
        title: "Missing Information",
        description: "Please select a replacement DOER and provide a reason.",
        variant: "destructive",
      });
      return;
    }

    if (reason === "Other" && !customReason.trim()) {
      toast({
        title: "Missing Custom Reason",
        description: "Please provide a custom reason for the replacement.",
        variant: "destructive",
      });
      return;
    }

    const replacementStaff = mockStaff.find(s => s.id === selectedDoerId);
    
    toast({
      title: "Replacement Requested",
      description: `Request to replace ${shift.staffName} with ${replacementStaff?.name} has been submitted for approval.`,
    });

    // Reset form
    setSelectedDoerId("");
    setReason("");
    setCustomReason("");
    setNotes("");
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <ArrowLeftRight className="h-5 w-5 text-primary" />
            Request Replacement
          </DialogTitle>
          <DialogDescription>
            Request a replacement DOER for this shift. The request will be sent to admin/manager for approval.
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-6 py-4">
          {/* Original Shift Details */}
          <div className="rounded-lg border p-4 bg-accent/50">
            <h4 className="font-semibold text-sm mb-3">Original Shift Details</h4>
            <div className="grid grid-cols-2 gap-3 text-sm">
              <div>
                <span className="text-muted-foreground">DOER:</span>
                <p className="font-medium">{shift.staffName}</p>
              </div>
              <div>
                <span className="text-muted-foreground">Position:</span>
                <p className="font-medium">{shift.position}</p>
              </div>
              <div>
                <span className="text-muted-foreground">Date:</span>
                <p className="font-medium">{shift.date}</p>
              </div>
              <div>
                <span className="text-muted-foreground">Time:</span>
                <p className="font-medium">{shift.startTime} - {shift.endTime}</p>
              </div>
              <div>
                <span className="text-muted-foreground">Location:</span>
                <p className="font-medium">{shift.location}</p>
              </div>
              <div>
                <span className="text-muted-foreground">Station:</span>
                <p className="font-medium">{shift.station || "N/A"}</p>
              </div>
            </div>
          </div>

          {/* Select Replacement DOER */}
          <div className="space-y-2">
            <Label>Select Replacement DOER *</Label>
            <Select value={selectedDoerId} onValueChange={setSelectedDoerId}>
              <SelectTrigger>
                <SelectValue placeholder="Choose a replacement DOER..." />
              </SelectTrigger>
              <SelectContent className="bg-popover">
                {availableStaff.length === 0 ? (
                  <SelectItem value="none" disabled>No available DOER with matching position</SelectItem>
                ) : (
                  availableStaff.map(staff => (
                    <SelectItem key={staff.id} value={staff.id}>
                      <div className="flex items-center gap-2">
                        <User className="h-3 w-3" />
                        <span>{staff.name}</span>
                        <Badge variant="outline" className="ml-2">
                          <Star className="h-3 w-3 mr-1 fill-yellow-400 text-yellow-400" />
                          {staff.rating}
                        </Badge>
                      </div>
                    </SelectItem>
                  ))
                )}
              </SelectContent>
            </Select>
          </div>

          {/* Show Selected Staff Info */}
          {selectedStaff && (
            <div className="rounded-lg border p-4 bg-primary/5">
              <h4 className="font-semibold text-sm mb-3 text-primary">Replacement DOER Profile</h4>
              <div className="grid grid-cols-2 gap-3 text-sm">
                <div>
                  <span className="text-muted-foreground">Name:</span>
                  <p className="font-medium">{selectedStaff.name}</p>
                </div>
                <div>
                  <span className="text-muted-foreground">Position:</span>
                  <p className="font-medium">{selectedStaff.position}</p>
                </div>
                <div>
                  <span className="text-muted-foreground">Rating:</span>
                  <div className="flex items-center gap-1">
                    <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
                    <span className="font-medium">{selectedStaff.rating}</span>
                    <span className="text-xs text-muted-foreground">/ 5.0</span>
                  </div>
                </div>
                <div>
                  <span className="text-muted-foreground">Completed Shifts:</span>
                  <p className="font-medium">{selectedStaff.completedShifts}</p>
                </div>
                <div>
                  <span className="text-muted-foreground">Tags:</span>
                  <div className="flex gap-1 mt-1">
                    {selectedStaff.tags.map(tag => (
                      <Badge key={tag} variant="secondary" className="text-xs">
                        {tag}
                      </Badge>
                    ))}
                    {selectedStaff.tags.length === 0 && <span className="text-xs text-muted-foreground">None</span>}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Replacement Reason */}
          <div className="space-y-2">
            <Label>Reason for Replacement *</Label>
            <Select value={reason} onValueChange={setReason}>
              <SelectTrigger>
                <SelectValue placeholder="Select a reason..." />
              </SelectTrigger>
              <SelectContent className="bg-popover">
                {REPLACEMENT_REASONS.map(r => (
                  <SelectItem key={r} value={r}>{r}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Custom Reason */}
          {reason === "Other" && (
            <div className="space-y-2">
              <Label>Custom Reason *</Label>
              <Textarea
                placeholder="Please specify the reason for replacement..."
                value={customReason}
                onChange={(e) => setCustomReason(e.target.value)}
                className="min-h-[80px]"
              />
            </div>
          )}

          {/* Additional Notes */}
          <div className="space-y-2">
            <Label>Additional Notes (Optional)</Label>
            <Textarea
              placeholder="Add any additional context or information..."
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              className="min-h-[100px]"
            />
          </div>
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={() => onOpenChange(false)}>
            Cancel
          </Button>
          <Button onClick={handleSubmit}>
            Submit Request
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
