import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { 
  MapPin, Clock, DollarSign, Users, Share2, Bookmark, 
  Bell, Briefcase, Calendar, TrendingUp, Shirt, Plus
} from "lucide-react";
import { useToast } from "@/hooks/use-toast";

interface Job {
  id: number;
  title: string;
  company: string;
  location: string;
  salary: string;
  type: string;
  category: string;
  description: string;
  date: string;
  time: string;
  duration: string;
  slots: number;
  filled: number;
  distance: string;
  matchScore: number;
  featured: boolean;
  urgent: boolean;
  attire: string;
  requirements: string[];
}

interface JobDetailDialogProps {
  job: Job | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export default function JobDetailDialog({ job, open, onOpenChange }: JobDetailDialogProps) {
  const { toast } = useToast();

  if (!job) return null;

  const availableSlots = job.slots - job.filled;

  const handleApply = () => {
    toast({
      title: "Application Submitted",
      description: `Your application for ${job.title} has been submitted successfully.`,
    });
    onOpenChange(false);
  };

  const handleApplyMoreSlots = () => {
    toast({
      title: "Multiple Slots Request",
      description: "Request for additional slots submitted.",
    });
  };

  const handleShare = () => {
    toast({
      title: "Job Shared",
      description: "Job link copied to clipboard.",
    });
  };

  const handleSave = () => {
    toast({
      title: "Job Saved",
      description: "Added to your saved jobs list.",
    });
  };

  const handleSubscribe = () => {
    toast({
      title: "Subscribed",
      description: `You'll receive notifications for new jobs from ${job.company}.`,
    });
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <div className="flex items-start justify-between gap-4">
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-2">
                {job.featured && (
                  <Badge className="bg-gradient-to-r from-purple-500 to-purple-600 text-white border-0">
                    Featured
                  </Badge>
                )}
                {job.urgent && (
                  <Badge variant="destructive" className="animate-pulse">
                    Urgent
                  </Badge>
                )}
                <Badge variant="outline" className="bg-purple-500/10 border-purple-500/20 text-purple-700">
                  {job.type}
                </Badge>
              </div>
              <DialogTitle className="text-2xl">{job.title}</DialogTitle>
              <p className="text-lg text-muted-foreground mt-1">{job.company}</p>
            </div>
            <div className="flex flex-col items-end gap-1">
              <div className="flex items-center gap-1 text-sm text-purple-600">
                <TrendingUp className="h-4 w-4" />
                <span className="font-semibold">{job.matchScore}% Match</span>
              </div>
            </div>
          </div>
        </DialogHeader>

        <div className="space-y-4 mt-4">
          {/* Key Info Cards */}
          <div className="grid grid-cols-2 gap-3">
            <div className="flex items-center gap-3 bg-purple-500/10 rounded-lg px-4 py-3">
              <DollarSign className="h-5 w-5 text-purple-600" />
              <div>
                <p className="text-xs text-muted-foreground">Salary</p>
                <p className="font-semibold">{job.salary}</p>
              </div>
            </div>
            <div className="flex items-center gap-3 bg-purple-500/10 rounded-lg px-4 py-3">
              <Clock className="h-5 w-5 text-purple-600" />
              <div>
                <p className="text-xs text-muted-foreground">Duration</p>
                <p className="font-semibold">{job.duration}</p>
              </div>
            </div>
            <div className="flex items-center gap-3 bg-purple-500/10 rounded-lg px-4 py-3">
              <MapPin className="h-5 w-5 text-purple-600" />
              <div>
                <p className="text-xs text-muted-foreground">Distance</p>
                <p className="font-semibold">{job.distance}</p>
              </div>
            </div>
            <div className="flex items-center gap-3 bg-purple-500/10 rounded-lg px-4 py-3">
              <Users className="h-5 w-5 text-purple-600" />
              <div>
                <p className="text-xs text-muted-foreground">Available Slots</p>
                <p className="font-semibold">{availableSlots} of {job.slots}</p>
              </div>
            </div>
          </div>

          {/* Schedule */}
          <div className="bg-muted/50 rounded-lg p-4">
            <div className="flex items-center gap-2 mb-2">
              <Calendar className="h-4 w-4 text-purple-600" />
              <h3 className="font-semibold">Schedule</h3>
            </div>
            <p className="text-sm">{job.date} • {job.time}</p>
          </div>

          {/* Attire */}
          <div className="bg-muted/50 rounded-lg p-4">
            <div className="flex items-center gap-2 mb-2">
              <Shirt className="h-4 w-4 text-purple-600" />
              <h3 className="font-semibold">Dress Code</h3>
            </div>
            <p className="text-sm">{job.attire}</p>
          </div>

          <Separator />

          {/* Location */}
          <div>
            <div className="flex items-center gap-2 mb-2">
              <MapPin className="h-4 w-4 text-purple-600" />
              <h3 className="font-semibold">Location</h3>
            </div>
            <p className="text-sm text-muted-foreground">{job.location}</p>
          </div>

          <Separator />

          {/* Description */}
          <div>
            <h3 className="font-semibold mb-2">Job Description</h3>
            <p className="text-sm text-muted-foreground">{job.description}</p>
          </div>

          {/* Requirements */}
          <div>
            <h3 className="font-semibold mb-2">Requirements</h3>
            <ul className="space-y-1">
              {job.requirements.map((req, index) => (
                <li key={index} className="text-sm text-muted-foreground flex items-start gap-2">
                  <span className="text-purple-600 mt-1">•</span>
                  <span>{req}</span>
                </li>
              ))}
            </ul>
          </div>

          <Separator />

          {/* Action Buttons */}
          <div className="space-y-3 pt-2">
            <div className="grid grid-cols-2 gap-3">
              <Button 
                className="w-full bg-purple-600 hover:bg-purple-700" 
                size="lg"
                onClick={handleApply}
              >
                <Briefcase className="h-4 w-4 mr-2" />
                Apply Now
              </Button>
              <Button 
                variant="outline" 
                className="w-full border-purple-600 text-purple-600 hover:bg-purple-50" 
                size="lg"
                onClick={handleApplyMoreSlots}
                disabled={availableSlots <= 1}
              >
                <Plus className="h-4 w-4 mr-2" />
                Apply More Slots
              </Button>
            </div>

            <div className="grid grid-cols-3 gap-2">
              <Button 
                variant="outline" 
                size="sm"
                onClick={handleShare}
              >
                <Share2 className="h-4 w-4 mr-1" />
                Share
              </Button>
              <Button 
                variant="outline" 
                size="sm"
                onClick={handleSave}
              >
                <Bookmark className="h-4 w-4 mr-1" />
                Save
              </Button>
              <Button 
                variant="outline" 
                size="sm"
                onClick={handleSubscribe}
              >
                <Bell className="h-4 w-4 mr-1" />
                Subscribe
              </Button>
            </div>

            <p className="text-xs text-center text-muted-foreground">
              Subscribe to receive notifications for more openings from {job.company}
            </p>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
