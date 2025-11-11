import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/hooks/use-toast";
import { X } from "lucide-react";

interface JobPostingFormProps {
  jobId?: string | null;
  open: boolean;
  onClose: () => void;
  onSubmit?: () => void;
}

const JobPostingForm = ({ jobId, open, onClose, onSubmit }: JobPostingFormProps) => {
  const [loading, setLoading] = useState(false);
  const [skills, setSkills] = useState<string[]>([]);
  const [skillInput, setSkillInput] = useState("");
  const { toast } = useToast();

  const [formData, setFormData] = useState({
    title: "",
    description: "",
    requirements: "",
    responsibilities: "",
    benefits: "",
    job_type: "full_time",
    employment_type: "external",
    location: "",
    salary_range: "",
    experience_required: "",
    education_required: "",
    posting_duration: "7",
    status: "draft"
  });

  const handleAddSkill = () => {
    if (skillInput.trim() && !skills.includes(skillInput.trim())) {
      setSkills([...skills, skillInput.trim()]);
      setSkillInput("");
    }
  };

  const handleRemoveSkill = (skill: string) => {
    setSkills(skills.filter(s => s !== skill));
  };

  const calculateCoins = () => {
    return formData.posting_duration === "7" ? 20 : 50;
  };

  const handleSubmit = (isDraft: boolean) => {
    if (!isDraft && !jobId) {
      onSubmit?.(); // Deduct coins only when posting new job
    }
    const coinsUsed = !isDraft && !jobId ? calculateCoins() : 0;
    toast({
      title: "Success",
      description: `Job ${jobId ? "updated" : isDraft ? "saved as draft" : `posted successfully (${coinsUsed} coins deducted)`}`,
    });
    onClose();
  };

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>{jobId ? "Edit Job" : "Post New Job"}</DialogTitle>
        </DialogHeader>

        <div className="space-y-6">
          <div className="space-y-2">
            <Label>Job Title *</Label>
            <Input
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              placeholder="e.g., Senior Software Engineer"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label>Job Type *</Label>
              <Select
                value={formData.job_type}
                onValueChange={(value) => setFormData({ ...formData, job_type: value })}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="full_time">Full Time</SelectItem>
                  <SelectItem value="part_time">Part Time</SelectItem>
                  <SelectItem value="contract">Contract</SelectItem>
                  <SelectItem value="internship">Internship</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label>Employment Type *</Label>
              <Select
                value={formData.employment_type}
                onValueChange={(value) => setFormData({ ...formData, employment_type: value })}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="external">External</SelectItem>
                  <SelectItem value="internal">Internal</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="space-y-2">
            <Label>Location</Label>
            <Input
              value={formData.location}
              onChange={(e) => setFormData({ ...formData, location: e.target.value })}
              placeholder="e.g., Singapore, Remote"
            />
          </div>

          <div className="space-y-2">
            <Label>Salary Range</Label>
            <Input
              value={formData.salary_range}
              onChange={(e) => setFormData({ ...formData, salary_range: e.target.value })}
              placeholder="e.g., $5000 - $8000"
            />
          </div>

          <div className="space-y-2">
            <Label>Job Description *</Label>
            <Textarea
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              placeholder="Describe the role..."
              rows={4}
            />
          </div>

          <div className="space-y-2">
            <Label>Requirements</Label>
            <Textarea
              value={formData.requirements}
              onChange={(e) => setFormData({ ...formData, requirements: e.target.value })}
              placeholder="List the requirements..."
              rows={3}
            />
          </div>

          <div className="space-y-2">
            <Label>Responsibilities</Label>
            <Textarea
              value={formData.responsibilities}
              onChange={(e) => setFormData({ ...formData, responsibilities: e.target.value })}
              placeholder="List the responsibilities..."
              rows={3}
            />
          </div>

          <div className="space-y-2">
            <Label>Benefits</Label>
            <Textarea
              value={formData.benefits}
              onChange={(e) => setFormData({ ...formData, benefits: e.target.value })}
              placeholder="List the benefits..."
              rows={3}
            />
          </div>

          <div className="space-y-2">
            <Label>Skills Required</Label>
            <div className="flex gap-2">
              <Input
                value={skillInput}
                onChange={(e) => setSkillInput(e.target.value)}
                onKeyPress={(e) => e.key === "Enter" && handleAddSkill()}
                placeholder="Add a skill..."
              />
              <Button type="button" onClick={handleAddSkill}>Add</Button>
            </div>
            <div className="flex flex-wrap gap-2 mt-2">
              {skills.map((skill) => (
                <Badge key={skill} variant="secondary" className="gap-1">
                  {skill}
                  <X
                    className="h-3 w-3 cursor-pointer"
                    onClick={() => handleRemoveSkill(skill)}
                  />
                </Badge>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label>Experience Required</Label>
              <Input
                value={formData.experience_required}
                onChange={(e) => setFormData({ ...formData, experience_required: e.target.value })}
                placeholder="e.g., 3-5 years"
              />
            </div>

            <div className="space-y-2">
              <Label>Education Required</Label>
              <Input
                value={formData.education_required}
                onChange={(e) => setFormData({ ...formData, education_required: e.target.value })}
                placeholder="e.g., Bachelor's Degree"
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label>Posting Duration *</Label>
            <Select
              value={formData.posting_duration}
              onValueChange={(value) => setFormData({ ...formData, posting_duration: value })}
            >
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="7">1 Week (20 coins)</SelectItem>
                <SelectItem value="28">4 Weeks (50 coins)</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="flex justify-between pt-4 border-t">
            <Button variant="outline" onClick={onClose} disabled={loading}>
              Cancel
            </Button>
            <div className="flex gap-2">
              <Button
                variant="outline"
                onClick={() => handleSubmit(true)}
                disabled={loading}
              >
                Save as Draft
              </Button>
              <Button onClick={() => handleSubmit(false)} disabled={loading}>
                {jobId ? "Update" : `Post Job (${calculateCoins()} coins)`}
              </Button>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default JobPostingForm;
