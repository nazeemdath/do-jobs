import { useState } from "react";
import { MapPin, DollarSign, Calendar, Share2, Bookmark, Bell, ExternalLink, Briefcase, CheckCircle2, Clock } from "lucide-react";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Assignment } from "@/types/assignment";
import { ServiceCategoryIcon } from "./ServiceCategoryIcon";
import { ContractStatusBadge } from "./ContractStatusBadge";
import { toast } from "sonner";

interface AssignmentDetailModalProps {
  assignment: Assignment | null;
  open: boolean;
  onClose: () => void;
  isSaved?: boolean;
  onToggleSave?: () => void;
  isSubscribed?: boolean;
  onToggleSubscribe?: () => void;
}

const AssignmentDetailModal = ({ assignment, open, onClose, isSaved, onToggleSave, isSubscribed, onToggleSubscribe }: AssignmentDetailModalProps) => {
  const [activeTab, setActiveTab] = useState("description");

  if (!assignment) return null;

  const handleApply = () => {
    if (assignment.vacancies === 0) {
      toast.success(`Joined waiting list for ${assignment.title}!`, {
        description: `You'll be notified if a spot opens up`
      });
    } else {
      toast.success(`Application submitted for ${assignment.title}!`, {
        description: `The client will review your proposal shortly`
      });
    }
    onClose();
  };

  const handleShare = () => {
    toast.success("Contract link copied to clipboard!");
  };

  const handleSave = () => {
    onToggleSave?.();
    toast.success(isSaved ? "Removed from saved" : "Saved successfully");
  };

  const handleSubscribe = () => {
    onToggleSubscribe?.();
    toast.success(isSubscribed ? `Unsubscribed from ${assignment.clientName}` : `Subscribed to ${assignment.clientName}`);
  };

  const openMap = () => {
    if (assignment.mapLocation) {
      const url = `https://maps.google.com/?q=${assignment.mapLocation.lat},${assignment.mapLocation.lng}`;
      window.open(url, '_blank');
    }
  };

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-lg w-full max-h-[95vh] overflow-hidden p-0">
        {/* Hero Image */}
        <div className="relative h-48 w-full">
          <img
            src={assignment.imageUrl}
            alt={assignment.clientName}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
          <div className="absolute top-3 right-3 flex gap-2">
            <Button
              variant="secondary"
              size="icon"
              className="h-8 w-8 bg-background/80 backdrop-blur"
              onClick={handleShare}
            >
              <Share2 className="h-4 w-4" />
            </Button>
            <Button
              variant="secondary"
              size="icon"
              className="h-8 w-8 bg-background/80 backdrop-blur"
              onClick={handleSave}
            >
              <Bookmark className={`h-4 w-4 ${isSaved ? 'fill-primary text-primary' : ''}`} />
            </Button>
            <Button
              variant="secondary"
              size="icon"
              className="h-8 w-8 bg-background/80 backdrop-blur"
              onClick={handleSubscribe}
            >
              <Bell className={`h-4 w-4 ${isSubscribed ? 'fill-primary text-primary' : ''}`} />
            </Button>
          </div>
          <div className="absolute bottom-3 left-3 right-3">
            <div className="flex items-center gap-2 mb-2">
              <ServiceCategoryIcon category={assignment.category} className="h-5 w-5 text-primary-foreground" />
              <ContractStatusBadge status={assignment.status} />
            </div>
            <h2 className="text-base font-bold text-primary-foreground mb-1">{assignment.title}</h2>
            <p className="text-sm font-medium text-primary-foreground">{assignment.clientName}</p>
          </div>
        </div>

        {/* Scrollable Content */}
        <div className="overflow-y-auto max-h-[calc(95vh-12rem)] px-4 pb-20">
          {/* Key Facts */}
          <div className="grid grid-cols-2 gap-3 py-3">
            <div className="flex items-center gap-2">
              <MapPin className="h-4 w-4 text-primary flex-shrink-0" />
              <div className="min-w-0">
                <p className="text-[10px] text-muted-foreground">Location</p>
                <p className="text-xs font-medium truncate">{assignment.location.split(',')[0]}</p>
                {assignment.mrt && assignment.mrt.length > 0 && (
                  <p className="text-[10px] text-muted-foreground truncate">{assignment.mrt.join(', ')}</p>
                )}
              </div>
            </div>
            <div className="flex items-center gap-2">
              <DollarSign className="h-4 w-4 text-primary flex-shrink-0" />
              <div>
                <p className="text-[10px] text-muted-foreground">Contract Value</p>
                <p className="text-xs font-medium">${assignment.contractValue.toLocaleString()}</p>
                <p className="text-[10px] text-muted-foreground">
                  ${assignment.payAmount}{assignment.payType === 'hourly' ? '/hr' : ''}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Calendar className="h-4 w-4 text-primary flex-shrink-0" />
              <div>
                <p className="text-[10px] text-muted-foreground">Start Date</p>
                <p className="text-xs font-medium">{new Date(assignment.startDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Clock className="h-4 w-4 text-primary flex-shrink-0" />
              <div>
                <p className="text-[10px] text-muted-foreground">Duration</p>
                <p className="text-xs font-medium">{assignment.duration}</p>
              </div>
            </div>
          </div>

          {assignment.mapLocation && (
            <Button
              variant="outline"
              size="sm"
              className="w-full mb-3 text-xs h-8"
              onClick={openMap}
            >
              <MapPin className="h-3 w-3 mr-2" />
              Open in Maps
              <ExternalLink className="h-3 w-3 ml-2" />
            </Button>
          )}

          <Separator className="my-3" />

          {/* Tabs */}
          <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
            <TabsList className="grid w-full grid-cols-2 h-8">
              <TabsTrigger value="description" className="text-xs">Details</TabsTrigger>
              <TabsTrigger value="requirements" className="text-xs">Requirements</TabsTrigger>
            </TabsList>

            <TabsContent value="description" className="space-y-3 mt-3">
              <div>
                <h3 className="font-semibold text-sm mb-2">Contract Description</h3>
                <p className="text-xs text-muted-foreground">{assignment.description}</p>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <h3 className="font-semibold text-sm mb-1">Payment Type</h3>
                  <p className="text-xs text-muted-foreground capitalize">{assignment.payType.replace('_', ' ')}</p>
                </div>
                <div>
                  <h3 className="font-semibold text-sm mb-1">Available Slots</h3>
                  <p className="text-xs text-muted-foreground">{assignment.vacancies} position{assignment.vacancies !== 1 ? 's' : ''}</p>
                </div>
              </div>

              {assignment.endDate && (
                <div>
                  <h3 className="font-semibold text-sm mb-1">End Date</h3>
                  <p className="text-xs text-muted-foreground">
                    {new Date(assignment.endDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                  </p>
                </div>
              )}
            </TabsContent>

            <TabsContent value="requirements" className="mt-3">
              <h3 className="font-semibold text-sm mb-2">Requirements</h3>
              <ul className="space-y-2">
                {assignment.requirements.map((req, index) => (
                  <li key={index} className="flex items-start gap-2 text-xs text-muted-foreground">
                    <CheckCircle2 className="h-4 w-4 text-primary flex-shrink-0 mt-0.5" />
                    <span>{req}</span>
                  </li>
                ))}
              </ul>
            </TabsContent>
          </Tabs>

          <Separator className="my-3" />

          {/* Contract Info */}
          <div className="bg-muted/30 rounded-lg p-4 space-y-2">
            <div className="flex items-center justify-between text-xs">
              <span className="text-muted-foreground">Total Contracts</span>
              <span className="font-semibold">{assignment.totalContracts}</span>
            </div>
            <div className="flex items-center justify-between text-xs">
              <span className="text-muted-foreground">Positions Available</span>
              <span className="font-semibold">{assignment.vacancies}</span>
            </div>
          </div>
        </div>

        {/* Sticky Footer */}
        <div className="absolute bottom-0 left-0 right-0 bg-card border-t border-border p-3 space-y-2">
          <div className="flex items-center justify-between text-xs">
            <span className="text-muted-foreground">Total Contract Value</span>
            <span className="font-bold text-primary text-sm">${assignment.contractValue.toLocaleString()}</span>
          </div>
          <div className="flex gap-2">
            <Button
              onClick={handleApply}
              className="flex-1 h-9 text-sm"
              disabled={assignment.status === 'completed'}
            >
              {assignment.vacancies === 0 ? 'Join Waiting List' : 'Apply for Contract'}
            </Button>
            <Button
              onClick={handleShare}
              variant="outline"
              size="icon"
              className="h-9 w-9"
            >
              <Share2 className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default AssignmentDetailModal;
