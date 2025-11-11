import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/hooks/use-toast";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Mail,
  Plus,
  Edit,
  Copy,
  Trash2,
  Eye,
  MessageSquare,
} from "lucide-react";

interface MessageTemplate {
  id: number;
  name: string;
  category: string;
  subject: string;
  body: string;
  variables: string[];
  usageCount: number;
  lastUsed?: string;
}

const MessageTemplates = () => {
  const { toast } = useToast();
  const [selectedTemplate, setSelectedTemplate] = useState<MessageTemplate | null>(null);
  const [showPreview, setShowPreview] = useState(false);
  const [showCreateDialog, setShowCreateDialog] = useState(false);

  const templates: MessageTemplate[] = [
    {
      id: 1,
      name: "Application Received",
      category: "Auto-Response",
      subject: "Thank you for your application",
      body: "Dear [Candidate Name],\n\nThank you for applying to the [Job Title] position at [Company Name]. We have received your application and our team will review it carefully.\n\nYou can expect to hear from us within [Timeframe].\n\nBest regards,\n[Your Name]\n[Company Name]",
      variables: ["Candidate Name", "Job Title", "Company Name", "Timeframe", "Your Name"],
      usageCount: 145,
      lastUsed: "2024-01-22",
    },
    {
      id: 2,
      name: "Interview Invitation",
      category: "Interview",
      subject: "Interview Invitation for [Job Title]",
      body: "Dear [Candidate Name],\n\nWe were impressed with your application for the [Job Title] position and would like to invite you for an interview.\n\nInterview Details:\nDate: [Date]\nTime: [Time]\nDuration: [Duration]\nType: [Interview Type]\nLocation/Link: [Location or Meeting Link]\n\nPlease confirm your availability by replying to this email.\n\nBest regards,\n[Your Name]\n[Company Name]",
      variables: ["Candidate Name", "Job Title", "Date", "Time", "Duration", "Interview Type", "Location or Meeting Link", "Your Name", "Company Name"],
      usageCount: 89,
      lastUsed: "2024-01-21",
    },
    {
      id: 3,
      name: "Job Offer",
      category: "Offer",
      subject: "Job Offer - [Job Title] at [Company Name]",
      body: "Dear [Candidate Name],\n\nWe are delighted to offer you the position of [Job Title] at [Company Name].\n\nOffer Details:\nPosition: [Job Title]\nSalary: [Salary]\nStart Date: [Start Date]\nReporting To: [Manager Name]\n\nPlease review the attached offer letter and let us know your decision by [Response Deadline].\n\nWe look forward to having you join our team!\n\nBest regards,\n[Your Name]\n[Company Name]",
      variables: ["Candidate Name", "Job Title", "Company Name", "Salary", "Start Date", "Manager Name", "Response Deadline", "Your Name"],
      usageCount: 34,
      lastUsed: "2024-01-20",
    },
    {
      id: 4,
      name: "Application Rejection",
      category: "Rejection",
      subject: "Update on your application",
      body: "Dear [Candidate Name],\n\nThank you for your interest in the [Job Title] position at [Company Name] and for taking the time to interview with us.\n\nAfter careful consideration, we have decided to move forward with other candidates whose qualifications more closely match our current needs.\n\nWe appreciate your interest in [Company Name] and wish you the best in your job search.\n\nBest regards,\n[Your Name]\n[Company Name]",
      variables: ["Candidate Name", "Job Title", "Company Name", "Your Name"],
      usageCount: 67,
      lastUsed: "2024-01-19",
    },
  ];

  const handleUseTemplate = (template: MessageTemplate) => {
    toast({
      title: "Template Applied",
      description: `"${template.name}" template loaded`,
    });
  };

  const handleDuplicateTemplate = (template: MessageTemplate) => {
    toast({
      title: "Template Duplicated",
      description: `A copy of "${template.name}" has been created`,
    });
  };

  const handleDeleteTemplate = (template: MessageTemplate) => {
    toast({
      title: "Template Deleted",
      description: `"${template.name}" has been removed`,
      variant: "destructive",
    });
  };

  const handlePreview = (template: MessageTemplate) => {
    setSelectedTemplate(template);
    setShowPreview(true);
  };

  const handleCreateTemplate = () => {
    toast({
      title: "Template Created",
      description: "Your new message template has been saved",
    });
    setShowCreateDialog(false);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold">Message Templates</h2>
          <p className="text-muted-foreground">Standardize communication with candidates</p>
        </div>
        <Button onClick={() => setShowCreateDialog(true)}>
          <Plus className="h-4 w-4 mr-2" />
          Create Template
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {templates.map((template) => (
          <Card key={template.id} className="p-6 hover:shadow-lg transition-shadow">
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center gap-2">
                <Mail className="h-5 w-5 text-primary" />
              </div>
              <Badge variant="outline">{template.category}</Badge>
            </div>

            <h3 className="font-semibold text-lg mb-2">{template.name}</h3>
            <p className="text-sm text-muted-foreground mb-4">
              <strong>Subject:</strong> {template.subject}
            </p>

            <div className="mb-4">
              <p className="text-sm text-muted-foreground line-clamp-3">
                {template.body}
              </p>
            </div>

            <div className="mb-4">
              <p className="text-xs text-muted-foreground mb-2">Variables:</p>
              <div className="flex flex-wrap gap-1">
                {template.variables.slice(0, 4).map((variable) => (
                  <Badge key={variable} variant="secondary" className="text-xs">
                    {variable}
                  </Badge>
                ))}
                {template.variables.length > 4 && (
                  <Badge variant="secondary" className="text-xs">
                    +{template.variables.length - 4}
                  </Badge>
                )}
              </div>
            </div>

            <div className="flex items-center justify-between text-xs text-muted-foreground mb-4 pb-4 border-b">
              <span>Used {template.usageCount} times</span>
              {template.lastUsed && (
                <span>Last used: {new Date(template.lastUsed).toLocaleDateString()}</span>
              )}
            </div>

            <div className="grid grid-cols-2 gap-2">
              <Button 
                variant="outline" 
                size="sm"
                onClick={() => handlePreview(template)}
              >
                <Eye className="h-4 w-4 mr-1" />
                Preview
              </Button>
              <Button 
                size="sm"
                onClick={() => handleUseTemplate(template)}
              >
                Use Template
              </Button>
            </div>

            <div className="flex gap-2 mt-2">
              <Button 
                variant="outline" 
                size="sm"
                className="flex-1"
                onClick={() => handleDuplicateTemplate(template)}
              >
                <Copy className="h-4 w-4 mr-1" />
                Copy
              </Button>
              <Button 
                variant="outline" 
                size="sm"
                className="flex-1"
              >
                <Edit className="h-4 w-4 mr-1" />
                Edit
              </Button>
              <Button 
                variant="outline" 
                size="sm"
                className="text-destructive"
                onClick={() => handleDeleteTemplate(template)}
              >
                <Trash2 className="h-4 w-4" />
              </Button>
            </div>
          </Card>
        ))}
      </div>

      {/* Template Preview Dialog */}
      <Dialog open={showPreview} onOpenChange={setShowPreview}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Template Preview</DialogTitle>
          </DialogHeader>

          {selectedTemplate && (
            <div className="space-y-4">
              <div>
                <Label>Template Name</Label>
                <p className="text-lg font-semibold">{selectedTemplate.name}</p>
              </div>

              <div>
                <Label>Category</Label>
                <Badge variant="outline">{selectedTemplate.category}</Badge>
              </div>

              <div>
                <Label>Subject</Label>
                <p className="text-sm">{selectedTemplate.subject}</p>
              </div>

              <div>
                <Label>Message Body</Label>
                <div className="p-4 bg-muted rounded-lg whitespace-pre-wrap text-sm">
                  {selectedTemplate.body}
                </div>
              </div>

              <div>
                <Label>Variables</Label>
                <div className="flex flex-wrap gap-2 mt-2">
                  {selectedTemplate.variables.map((variable) => (
                    <Badge key={variable} variant="secondary">{variable}</Badge>
                  ))}
                </div>
              </div>

              <div className="flex justify-between pt-4 border-t">
                <Button variant="outline" onClick={() => setShowPreview(false)}>
                  Close
                </Button>
                <Button onClick={() => {
                  handleUseTemplate(selectedTemplate);
                  setShowPreview(false);
                }}>
                  Use This Template
                </Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>

      {/* Create Template Dialog */}
      <Dialog open={showCreateDialog} onOpenChange={setShowCreateDialog}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Create Message Template</DialogTitle>
          </DialogHeader>

          <div className="space-y-4">
            <div className="space-y-2">
              <Label>Template Name *</Label>
              <Input placeholder="e.g., Interview Confirmation" />
            </div>

            <div className="space-y-2">
              <Label>Category *</Label>
              <Select>
                <SelectTrigger>
                  <SelectValue placeholder="Select category" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="auto-response">Auto-Response</SelectItem>
                  <SelectItem value="interview">Interview</SelectItem>
                  <SelectItem value="offer">Offer</SelectItem>
                  <SelectItem value="rejection">Rejection</SelectItem>
                  <SelectItem value="follow-up">Follow-up</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label>Subject *</Label>
              <Input placeholder="Email subject line" />
            </div>

            <div className="space-y-2">
              <Label>Message Body *</Label>
              <Textarea
                placeholder="Write your message template here... Use [Variable Name] for dynamic content"
                rows={10}
              />
            </div>

            <div className="p-4 bg-muted/50 rounded-lg">
              <p className="text-sm text-muted-foreground">
                <strong>Tip:</strong> Use square brackets for variables, e.g., [Candidate Name], [Job Title], [Company Name]
              </p>
            </div>

            <div className="flex justify-between pt-4 border-t">
              <Button variant="outline" onClick={() => setShowCreateDialog(false)}>
                Cancel
              </Button>
              <Button onClick={handleCreateTemplate}>
                Create Template
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default MessageTemplates;
