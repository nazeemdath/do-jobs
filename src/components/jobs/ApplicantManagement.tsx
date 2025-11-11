import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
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
import { useToast } from "@/hooks/use-toast";
import {
  FileText,
  Mail,
  Phone,
  Calendar,
  ThumbsUp,
  ThumbsDown,
  MessageSquare,
  Star,
} from "lucide-react";
import { format } from "date-fns";

interface ApplicantManagementProps {
  jobId: string;
}

const ApplicantManagement = ({ jobId }: ApplicantManagementProps) => {
  const [selectedStatus, setSelectedStatus] = useState("all");
  const [selectedApplicant, setSelectedApplicant] = useState<any>(null);
  const [unlockedApplicants, setUnlockedApplicants] = useState<Set<string>>(new Set());
  const [showChatDialog, setShowChatDialog] = useState(false);
  const [chatMessage, setChatMessage] = useState("");
  const [showNoteDialog, setShowNoteDialog] = useState(false);
  const [noteText, setNoteText] = useState("");
  const [showScheduleDialog, setShowScheduleDialog] = useState(false);
  const [interviewData, setInterviewData] = useState({
    date: "",
    time: "",
    type: "video",
    meetingLink: "",
    notes: "",
  });
  const { toast } = useToast();
  const queryClient = useQueryClient();

  // Mock data - replace with actual Supabase queries when Cloud is enabled
  const mockApplications = [
    {
      id: "1",
      job_id: "1",
      job_title: "✨ PART-TIME SERVER ROLE! ✨",
      applicant_name: "Sarah Johnson",
      applicant_email: "sarah.johnson@email.com",
      applicant_phone: "+65 8123 4567",
      current_company: "Restaurant Group Pte Ltd",
      current_position: "Server",
      years_of_experience: 3,
      status: "shortlisted",
      ai_score: 92,
      applied_at: new Date(2025, 9, 21).toISOString(),
      resume_url: "#",
      linkedin_url: "https://linkedin.com/in/sarahjohnson",
      cover_letter: "I have over 3 years of experience in fast-paced restaurant environments...",
    },
    {
      id: "2",
      job_id: "1",
      job_title: "✨ PART-TIME SERVER ROLE! ✨",
      applicant_name: "Michael Chen",
      applicant_email: "michael.chen@email.com",
      applicant_phone: "+65 9234 5678",
      current_company: "Five Star Hotel",
      current_position: "Waiter",
      years_of_experience: 2,
      status: "pending",
      ai_score: 78,
      applied_at: new Date(2025, 9, 20).toISOString(),
      resume_url: "#",
      linkedin_url: "https://linkedin.com/in/michaelchen",
      cover_letter: "Enthusiastic about joining your team...",
    },
    {
      id: "3",
      job_id: "1",
      job_title: "✨ PART-TIME SERVER ROLE! ✨",
      applicant_name: "Emily Wong",
      applicant_email: "emily.wong@email.com",
      applicant_phone: "+65 8345 6789",
      current_company: "Cafe Central",
      current_position: "Barista & Server",
      years_of_experience: 1.5,
      status: "interview_scheduled",
      ai_score: 85,
      applied_at: new Date(2025, 9, 19).toISOString(),
      resume_url: "#",
      linkedin_url: null,
      cover_letter: "I am excited about the opportunity to work flexible shifts...",
    },
    {
      id: "4",
      job_id: "2",
      job_title: "HOSPITALITY PROFESSIONAL",
      applicant_name: "David Tan",
      applicant_email: "david.tan@email.com",
      applicant_phone: "+65 9456 7890",
      current_company: "Marina Bay Hotel",
      current_position: "Front Desk Supervisor",
      years_of_experience: 5,
      status: "shortlisted",
      ai_score: 94,
      applied_at: new Date(2025, 9, 18).toISOString(),
      resume_url: "#",
      linkedin_url: "https://linkedin.com/in/davidtan",
      cover_letter: "With 5 years in hospitality management...",
    },
    {
      id: "5",
      job_id: "1",
      job_title: "✨ PART-TIME SERVER ROLE! ✨",
      applicant_name: "Jessica Lee",
      applicant_email: "jessica.lee@email.com",
      applicant_phone: "+65 8567 8901",
      current_company: null,
      current_position: "Recent Graduate",
      years_of_experience: 0.5,
      status: "rejected",
      ai_score: 65,
      applied_at: new Date(2025, 9, 17).toISOString(),
      resume_url: "#",
      linkedin_url: "https://linkedin.com/in/jessicalee",
      cover_letter: "Looking for part-time opportunities...",
    },
    {
      id: "6",
      job_id: "1",
      job_title: "✨ PART-TIME SERVER ROLE! ✨",
      applicant_name: "Ryan Kumar",
      applicant_email: "ryan.kumar@email.com",
      applicant_phone: "+65 9678 9012",
      current_company: "Italian Bistro",
      current_position: "Senior Server",
      years_of_experience: 4,
      status: "hired",
      ai_score: 89,
      applied_at: new Date(2025, 9, 16).toISOString(),
      resume_url: "#",
      linkedin_url: "https://linkedin.com/in/ryankumar",
      cover_letter: "Experienced server with excellent customer service skills...",
    },
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case "pending": return "bg-yellow-500";
      case "shortlisted": return "bg-blue-500";
      case "interview_scheduled": return "bg-purple-500";
      case "rejected": return "bg-red-500";
      case "hired": return "bg-green-500";
      default: return "bg-gray-500";
    }
  };

  const handleStatusChange = (applicationId: string, newStatus: string) => {
    toast({
      title: "Status Updated",
      description: `Application status changed to ${newStatus}`,
    });
  };

  const handleScheduleInterview = () => {
    toast({
      title: "Interview Scheduled",
      description: "Interview invitation sent to candidate",
    });
    setShowScheduleDialog(false);
  };

  const handleAddNote = () => {
    toast({
      title: "Note Added",
      description: "Internal note saved successfully",
    });
    setShowNoteDialog(false);
    setNoteText("");
  };

  const handleUnlockContact = (applicantId: string) => {
    setUnlockedApplicants(prev => new Set(prev).add(applicantId));
    toast({
      title: "Contact Unlocked",
      description: "5 coins deducted. Contact information is now visible.",
    });
  };

  const handleSendMessage = () => {
    toast({
      title: "Message Sent",
      description: "Your message has been sent to the applicant",
    });
    setShowChatDialog(false);
    setChatMessage("");
  };

  const filteredApplications = mockApplications.filter(app =>
    app.job_id === jobId && (selectedStatus === "all" || app.status === selectedStatus)
  );

  const statusCounts = {
    all: mockApplications.filter(app => app.job_id === jobId).length,
    pending: mockApplications.filter(app => app.job_id === jobId && app.status === "pending").length,
    shortlisted: mockApplications.filter(app => app.job_id === jobId && app.status === "shortlisted").length,
    interview_scheduled: mockApplications.filter(app => app.job_id === jobId && app.status === "interview_scheduled").length,
    rejected: mockApplications.filter(app => app.job_id === jobId && app.status === "rejected").length,
    hired: mockApplications.filter(app => app.job_id === jobId && app.status === "hired").length,
  };

  return (
    <div className="space-y-6">
      {/* Stats Summary */}
      <div className="grid grid-cols-2 md:grid-cols-6 gap-4">
        <Card className="p-4">
          <p className="text-sm text-muted-foreground">Total</p>
          <p className="text-2xl font-bold">{statusCounts.all}</p>
        </Card>
        <Card className="p-4">
          <p className="text-sm text-muted-foreground">Pending</p>
          <p className="text-2xl font-bold text-yellow-500">{statusCounts.pending}</p>
        </Card>
        <Card className="p-4">
          <p className="text-sm text-muted-foreground">Shortlisted</p>
          <p className="text-2xl font-bold text-blue-500">{statusCounts.shortlisted}</p>
        </Card>
        <Card className="p-4">
          <p className="text-sm text-muted-foreground">Interviews</p>
          <p className="text-2xl font-bold text-purple-500">{statusCounts.interview_scheduled}</p>
        </Card>
        <Card className="p-4">
          <p className="text-sm text-muted-foreground">Rejected</p>
          <p className="text-2xl font-bold text-red-500">{statusCounts.rejected}</p>
        </Card>
        <Card className="p-4">
          <p className="text-sm text-muted-foreground">Hired</p>
          <p className="text-2xl font-bold text-green-500">{statusCounts.hired}</p>
        </Card>
      </div>

      {/* Filters */}
      <Card className="p-4">
        <div className="flex gap-4">
          <div className="flex-1">
            <Label>Filter by Status</Label>
            <Select value={selectedStatus} onValueChange={setSelectedStatus}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Applications ({statusCounts.all})</SelectItem>
                <SelectItem value="pending">Pending ({statusCounts.pending})</SelectItem>
                <SelectItem value="shortlisted">Shortlisted ({statusCounts.shortlisted})</SelectItem>
                <SelectItem value="interview_scheduled">Interview Scheduled ({statusCounts.interview_scheduled})</SelectItem>
                <SelectItem value="rejected">Rejected ({statusCounts.rejected})</SelectItem>
                <SelectItem value="hired">Hired ({statusCounts.hired})</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
      </Card>

      {/* Applications List */}
      <div className="space-y-4">
        {filteredApplications.length === 0 ? (
          <Card className="p-12 text-center">
            <p className="text-muted-foreground">No applications found</p>
          </Card>
        ) : (
          filteredApplications.map((app) => (
            <Card key={app.id} className="p-6">
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <h3 className="text-xl font-semibold">{app.applicant_name}</h3>
                    <Badge className={getStatusColor(app.status)}>
                      {app.status.replace("_", " ")}
                    </Badge>
                    {app.ai_score && (
                      <Badge variant="outline" className="gap-1">
                        <Star className="h-3 w-3" />
                        AI Score: {app.ai_score}%
                      </Badge>
                    )}
                  </div>

                  <p className="text-muted-foreground mb-2">
                    Applied for: <span className="font-medium">{app.job_title}</span>
                  </p>

                  {app.cover_letter && (
                    <p className="text-sm text-muted-foreground mb-3 line-clamp-2">
                      {app.cover_letter}
                    </p>
                  )}

                  <div className="flex flex-wrap gap-4 text-sm mb-4">
                    {unlockedApplicants.has(app.id) ? (
                      <>
                        <div className="flex items-center gap-2">
                          <Mail className="h-4 w-4" />
                          {app.applicant_email}
                        </div>
                        <div className="flex items-center gap-2">
                          <Phone className="h-4 w-4" />
                          {app.applicant_phone}
                        </div>
                      </>
                    ) : (
                      <div className="flex items-center gap-2">
                        <Mail className="h-4 w-4" />
                        <span className="text-muted-foreground">Contact details hidden</span>
                        <Button
                          variant="link"
                          size="sm"
                          onClick={() => handleUnlockContact(app.id)}
                          className="text-pink-500 h-auto p-0"
                        >
                          (Unlock for 5 coins)
                        </Button>
                      </div>
                    )}
                    {app.current_company && (
                      <div className="flex items-center gap-2">
                        {app.current_position} at {app.current_company}
                      </div>
                    )}
                    <div className="flex items-center gap-2">
                      {app.years_of_experience} years experience
                    </div>
                  </div>

                  <div className="flex gap-2">
                    {app.resume_url && (
                      <Button variant="outline" size="sm" asChild>
                        <a href={app.resume_url} target="_blank" rel="noopener noreferrer">
                          <FileText className="h-4 w-4 mr-1" />
                          Resume
                        </a>
                      </Button>
                    )}
                  </div>

                  <p className="text-xs text-muted-foreground mt-2">
                    Applied {format(new Date(app.applied_at), "MMM d, yyyy 'at' h:mm a")}
                  </p>
                </div>

                <div className="flex flex-col gap-2 ml-4">
                  <Select
                    value={app.status}
                    onValueChange={(value) => handleStatusChange(app.id, value)}
                  >
                    <SelectTrigger className="w-[180px]">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="pending">Pending</SelectItem>
                      <SelectItem value="shortlisted">Shortlist</SelectItem>
                      <SelectItem value="interview_scheduled">Schedule Interview</SelectItem>
                      <SelectItem value="rejected">Reject</SelectItem>
                      <SelectItem value="hired">Hire</SelectItem>
                    </SelectContent>
                  </Select>

                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => {
                      setSelectedApplicant(app);
                      setShowChatDialog(true);
                    }}
                  >
                    <MessageSquare className="h-4 w-4 mr-1" />
                    Chat
                  </Button>

                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => {
                      setSelectedApplicant(app);
                      setShowScheduleDialog(true);
                    }}
                  >
                    <Calendar className="h-4 w-4 mr-1" />
                    Schedule
                  </Button>
                </div>
              </div>
            </Card>
          ))
        )}
      </div>

      {/* Schedule Interview Dialog */}
      <Dialog open={showScheduleDialog} onOpenChange={setShowScheduleDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Schedule Interview</DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <div className="space-y-2">
              <Label>Interview Date</Label>
              <Input
                type="date"
                value={interviewData.date}
                onChange={(e) => setInterviewData({ ...interviewData, date: e.target.value })}
              />
            </div>
            <div className="space-y-2">
              <Label>Interview Time</Label>
              <Input
                type="time"
                value={interviewData.time}
                onChange={(e) => setInterviewData({ ...interviewData, time: e.target.value })}
              />
            </div>
            <div className="space-y-2">
              <Label>Interview Type</Label>
              <Select
                value={interviewData.type}
                onValueChange={(value) => setInterviewData({ ...interviewData, type: value })}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="phone">Phone</SelectItem>
                  <SelectItem value="video">Video Call</SelectItem>
                  <SelectItem value="in-person">In Person</SelectItem>
                  <SelectItem value="technical">Technical Round</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label>Meeting Link (for video calls)</Label>
              <Input
                value={interviewData.meetingLink}
                onChange={(e) => setInterviewData({ ...interviewData, meetingLink: e.target.value })}
                placeholder="https://meet.google.com/..."
              />
            </div>
            <div className="space-y-2">
              <Label>Notes</Label>
              <Textarea
                value={interviewData.notes}
                onChange={(e) => setInterviewData({ ...interviewData, notes: e.target.value })}
                placeholder="Additional notes for the interview..."
                rows={3}
              />
            </div>
            <div className="flex justify-end gap-2">
              <Button variant="outline" onClick={() => setShowScheduleDialog(false)}>
                Cancel
              </Button>
              <Button onClick={handleScheduleInterview}>
                Schedule & Send Invite
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Chat Dialog */}
      <Dialog open={showChatDialog} onOpenChange={setShowChatDialog}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>
              Chat with {selectedApplicant?.applicant_name}
            </DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            {/* Chat History Placeholder */}
            <div className="border rounded-lg p-4 h-[300px] overflow-y-auto bg-muted/20">
              <div className="space-y-3">
                <div className="flex justify-start">
                  <div className="bg-primary/10 rounded-lg p-3 max-w-[80%]">
                    <p className="text-sm">
                      Hello! Thank you for applying to our position. We'd like to learn more about your experience.
                    </p>
                    <p className="text-xs text-muted-foreground mt-1">Yesterday, 2:30 PM</p>
                  </div>
                </div>
                <div className="flex justify-end">
                  <div className="bg-pink-500/10 rounded-lg p-3 max-w-[80%]">
                    <p className="text-sm">
                      Thank you for reaching out! I'd be happy to discuss my experience with you.
                    </p>
                    <p className="text-xs text-muted-foreground mt-1">Yesterday, 3:15 PM</p>
                  </div>
                </div>
              </div>
            </div>
            
            {/* Message Input */}
            <div className="space-y-2">
              <Label>Your Message</Label>
              <Textarea
                value={chatMessage}
                onChange={(e) => setChatMessage(e.target.value)}
                placeholder="Type your message here..."
                rows={4}
              />
            </div>
            
            <div className="flex justify-end gap-2">
              <Button variant="outline" onClick={() => setShowChatDialog(false)}>
                Close
              </Button>
              <Button onClick={handleSendMessage} className="bg-pink-500 hover:bg-pink-600">
                <MessageSquare className="h-4 w-4 mr-2" />
                Send Message
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Add Note Dialog */}
      <Dialog open={showNoteDialog} onOpenChange={setShowNoteDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Add Internal Note</DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <div className="space-y-2">
              <Label>Note</Label>
              <Textarea
                value={noteText}
                onChange={(e) => setNoteText(e.target.value)}
                placeholder="Add your observations, feedback, or notes about this candidate..."
                rows={5}
              />
            </div>
            <div className="flex justify-end gap-2">
              <Button variant="outline" onClick={() => setShowNoteDialog(false)}>
                Cancel
              </Button>
              <Button onClick={handleAddNote}>
                Save Note
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default ApplicantManagement;
