import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Calendar } from "@/components/ui/calendar";
import { useToast } from "@/hooks/use-toast";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  Calendar as CalendarIcon,
  Clock,
  Video,
  MapPin,
  Users,
  Plus,
  Edit,
  Trash2,
} from "lucide-react";

interface Interview {
  id: number;
  candidate: string;
  position: string;
  date: string;
  time: string;
  duration: string;
  type: "in-person" | "video" | "phone";
  status: "scheduled" | "completed" | "cancelled" | "no-show";
  interviewers: string[];
  location?: string;
  meetingLink?: string;
  notes?: string;
}

const InterviewScheduler = () => {
  const { toast } = useToast();
  const [showScheduleDialog, setShowScheduleDialog] = useState(false);
  const [selectedDate, setSelectedDate] = useState<Date | undefined>(new Date());

  const upcomingInterviews: Interview[] = [
    {
      id: 1,
      candidate: "Sarah Johnson",
      position: "Senior React Developer",
      date: "2024-01-25",
      time: "10:00 AM",
      duration: "1 hour",
      type: "video",
      status: "scheduled",
      interviewers: ["John Doe", "Jane Smith"],
      meetingLink: "https://zoom.us/j/123456789",
      notes: "Technical round - focus on React and system design",
    },
    {
      id: 2,
      candidate: "Michael Chen",
      position: "Product Designer",
      date: "2024-01-25",
      time: "2:00 PM",
      duration: "45 minutes",
      type: "in-person",
      status: "scheduled",
      interviewers: ["Alice Wong"],
      location: "Office - Meeting Room 3",
      notes: "Portfolio review",
    },
    {
      id: 3,
      candidate: "Emma Wilson",
      position: "Marketing Manager",
      date: "2024-01-26",
      time: "11:00 AM",
      duration: "1 hour",
      type: "video",
      status: "scheduled",
      interviewers: ["Bob Lee", "Carol Tan"],
      meetingLink: "https://teams.microsoft.com/meet/abc123",
    },
  ];

  const pastInterviews: Interview[] = [
    {
      id: 4,
      candidate: "David Lee",
      position: "DevOps Engineer",
      date: "2024-01-20",
      time: "3:00 PM",
      duration: "1 hour",
      type: "video",
      status: "completed",
      interviewers: ["Tom Chen"],
      meetingLink: "https://zoom.us/j/987654321",
      notes: "Strong technical skills, good culture fit",
    },
  ];

  const getStatusColor = (status: Interview["status"]) => {
    switch (status) {
      case "scheduled": return "bg-primary/10 text-primary border-primary/20";
      case "completed": return "bg-success/10 text-success border-success/20";
      case "cancelled": return "bg-destructive/10 text-destructive border-destructive/20";
      case "no-show": return "bg-warning/10 text-warning border-warning/20";
      default: return "bg-muted text-muted-foreground";
    }
  };

  const getTypeIcon = (type: Interview["type"]) => {
    switch (type) {
      case "video": return <Video className="h-4 w-4" />;
      case "phone": return <Clock className="h-4 w-4" />;
      case "in-person": return <MapPin className="h-4 w-4" />;
    }
  };

  const handleScheduleInterview = () => {
    toast({
      title: "Interview Scheduled",
      description: "Interview invitation has been sent to the candidate",
    });
    setShowScheduleDialog(false);
  };

  const renderInterview = (interview: Interview) => (
    <Card key={interview.id} className="p-6 hover:shadow-md transition-shadow">
      <div className="flex items-start justify-between mb-4">
        <div className="flex-1">
          <h3 className="font-semibold text-lg">{interview.candidate}</h3>
          <p className="text-sm text-muted-foreground">{interview.position}</p>
        </div>
        <Badge className={getStatusColor(interview.status)}>
          {interview.status}
        </Badge>
      </div>

      <div className="space-y-3 mb-4">
        <div className="flex items-center gap-2 text-sm">
          <CalendarIcon className="h-4 w-4 text-muted-foreground" />
          <span>{new Date(interview.date).toLocaleDateString("en-US", { 
            weekday: "short", 
            month: "short", 
            day: "numeric" 
          })}</span>
          <Clock className="h-4 w-4 text-muted-foreground ml-2" />
          <span>{interview.time} ({interview.duration})</span>
        </div>

        <div className="flex items-center gap-2 text-sm">
          {getTypeIcon(interview.type)}
          <span className="capitalize">{interview.type} Interview</span>
        </div>

        {interview.location && (
          <div className="flex items-center gap-2 text-sm">
            <MapPin className="h-4 w-4 text-muted-foreground" />
            <span>{interview.location}</span>
          </div>
        )}

        {interview.meetingLink && (
          <div className="flex items-center gap-2 text-sm">
            <Video className="h-4 w-4 text-muted-foreground" />
            <a href={interview.meetingLink} target="_blank" rel="noopener noreferrer" 
               className="text-primary hover:underline">
              Join Meeting
            </a>
          </div>
        )}

        <div className="flex items-center gap-2 text-sm">
          <Users className="h-4 w-4 text-muted-foreground" />
          <span>Interviewers: {interview.interviewers.join(", ")}</span>
        </div>

        {interview.notes && (
          <div className="p-3 bg-muted/50 rounded-lg text-sm">
            <p className="text-muted-foreground">{interview.notes}</p>
          </div>
        )}
      </div>

      {interview.status === "scheduled" && (
        <div className="flex gap-2 pt-4 border-t">
          <Button variant="outline" size="sm">
            <Edit className="h-4 w-4 mr-2" />
            Reschedule
          </Button>
          <Button variant="outline" size="sm">
            <Video className="h-4 w-4 mr-2" />
            Join
          </Button>
          <Button variant="outline" size="sm" className="text-destructive">
            <Trash2 className="h-4 w-4 mr-2" />
            Cancel
          </Button>
        </div>
      )}
    </Card>
  );

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold">Interview Scheduler</h2>
        <Button onClick={() => setShowScheduleDialog(true)}>
          <Plus className="h-4 w-4 mr-2" />
          Schedule Interview
        </Button>
      </div>

      {/* Upcoming Interviews */}
      <div>
        <h3 className="text-lg font-semibold mb-4">Upcoming Interviews ({upcomingInterviews.length})</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {upcomingInterviews.map(renderInterview)}
        </div>
      </div>

      {/* Past Interviews */}
      <div>
        <h3 className="text-lg font-semibold mb-4">Past Interviews</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {pastInterviews.map(renderInterview)}
        </div>
      </div>

      {/* Schedule Interview Dialog */}
      <Dialog open={showScheduleDialog} onOpenChange={setShowScheduleDialog}>
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Schedule New Interview</DialogTitle>
          </DialogHeader>

          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Candidate *</Label>
                <Select>
                  <SelectTrigger>
                    <SelectValue placeholder="Select candidate" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="1">Sarah Johnson</SelectItem>
                    <SelectItem value="2">Michael Chen</SelectItem>
                    <SelectItem value="3">Emma Wilson</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label>Position *</Label>
                <Select>
                  <SelectTrigger>
                    <SelectValue placeholder="Select position" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="1">Senior React Developer</SelectItem>
                    <SelectItem value="2">Product Designer</SelectItem>
                    <SelectItem value="3">Marketing Manager</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="space-y-2">
              <Label>Interview Type *</Label>
              <Select>
                <SelectTrigger>
                  <SelectValue placeholder="Select type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="video">Video Interview</SelectItem>
                  <SelectItem value="phone">Phone Interview</SelectItem>
                  <SelectItem value="in-person">In-Person Interview</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Date *</Label>
                <Calendar
                  mode="single"
                  selected={selectedDate}
                  onSelect={setSelectedDate}
                  className="rounded-md border"
                />
              </div>

              <div className="space-y-4">
                <div className="space-y-2">
                  <Label>Time *</Label>
                  <Input type="time" />
                </div>

                <div className="space-y-2">
                  <Label>Duration *</Label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="Select duration" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="30">30 minutes</SelectItem>
                      <SelectItem value="45">45 minutes</SelectItem>
                      <SelectItem value="60">1 hour</SelectItem>
                      <SelectItem value="90">1.5 hours</SelectItem>
                      <SelectItem value="120">2 hours</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </div>

            <div className="space-y-2">
              <Label>Interviewers *</Label>
              <Select>
                <SelectTrigger>
                  <SelectValue placeholder="Select interviewers" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="1">John Doe</SelectItem>
                  <SelectItem value="2">Jane Smith</SelectItem>
                  <SelectItem value="3">Alice Wong</SelectItem>
                  <SelectItem value="4">Bob Lee</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label>Location / Meeting Link</Label>
              <Input placeholder="Office location or video meeting link" />
            </div>

            <div className="space-y-2">
              <Label>Notes</Label>
              <Textarea
                placeholder="Add any notes or instructions for the interview..."
                rows={3}
              />
            </div>

            <div className="flex justify-between pt-4 border-t">
              <Button variant="outline" onClick={() => setShowScheduleDialog(false)}>
                Cancel
              </Button>
              <Button onClick={handleScheduleInterview}>
                Schedule Interview
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default InterviewScheduler;
