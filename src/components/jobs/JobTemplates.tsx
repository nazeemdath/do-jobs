import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/hooks/use-toast";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  FileText,
  Plus,
  Edit,
  Copy,
  Trash2,
  Eye,
  Star,
} from "lucide-react";

interface JobTemplate {
  id: number;
  name: string;
  category: string;
  description: string;
  title: string;
  jobType: string;
  requirements: string[];
  responsibilities: string[];
  skills: string[];
  usageCount: number;
  lastUsed?: string;
  isFavorite: boolean;
}

const JobTemplates = () => {
  const { toast } = useToast();
  const [selectedTemplate, setSelectedTemplate] = useState<JobTemplate | null>(null);
  const [showPreview, setShowPreview] = useState(false);

  const templates: JobTemplate[] = [
    {
      id: 1,
      name: "Senior Software Engineer Template",
      category: "Engineering",
      description: "Template for senior-level software engineering positions",
      title: "Senior Software Engineer",
      jobType: "full_time",
      requirements: [
        "5+ years of professional software development experience",
        "Strong proficiency in modern programming languages",
        "Experience with cloud platforms (AWS/Azure/GCP)",
        "Excellent problem-solving and communication skills",
      ],
      responsibilities: [
        "Design and develop scalable software solutions",
        "Lead technical discussions and architecture decisions",
        "Mentor junior engineers and conduct code reviews",
        "Collaborate with cross-functional teams",
      ],
      skills: ["JavaScript", "React", "Node.js", "TypeScript", "AWS"],
      usageCount: 12,
      lastUsed: "2024-01-20",
      isFavorite: true,
    },
    {
      id: 2,
      name: "Marketing Manager Template",
      category: "Marketing",
      description: "Template for marketing manager positions",
      title: "Marketing Manager",
      jobType: "full_time",
      requirements: [
        "5+ years of marketing experience",
        "Proven track record in digital marketing",
        "Strong analytical and project management skills",
        "Experience with marketing automation tools",
      ],
      responsibilities: [
        "Develop and execute marketing strategies",
        "Manage marketing campaigns across multiple channels",
        "Analyze campaign performance and ROI",
        "Lead and mentor marketing team",
      ],
      skills: ["Digital Marketing", "SEO", "Content Marketing", "Analytics", "Social Media"],
      usageCount: 8,
      lastUsed: "2024-01-18",
      isFavorite: false,
    },
    {
      id: 3,
      name: "Product Designer Template",
      category: "Design",
      description: "Template for product designer roles",
      title: "Product Designer",
      jobType: "full_time",
      requirements: [
        "3+ years of product design experience",
        "Strong portfolio demonstrating UX/UI skills",
        "Proficiency in Figma, Sketch, or similar tools",
        "Understanding of user-centered design principles",
      ],
      responsibilities: [
        "Create user-centered designs for web and mobile products",
        "Conduct user research and usability testing",
        "Collaborate with product and engineering teams",
        "Maintain and evolve design systems",
      ],
      skills: ["UI/UX Design", "Figma", "Prototyping", "User Research", "Design Systems"],
      usageCount: 6,
      lastUsed: "2024-01-15",
      isFavorite: true,
    },
  ];

  const handleUseTemplate = (template: JobTemplate) => {
    toast({
      title: "Template Applied",
      description: `"${template.name}" has been loaded into the job posting form`,
    });
    // In real implementation, this would populate the job posting form
  };

  const handleDuplicateTemplate = (template: JobTemplate) => {
    toast({
      title: "Template Duplicated",
      description: `A copy of "${template.name}" has been created`,
    });
  };

  const handleDeleteTemplate = (template: JobTemplate) => {
    toast({
      title: "Template Deleted",
      description: `"${template.name}" has been removed`,
      variant: "destructive",
    });
  };

  const handlePreview = (template: JobTemplate) => {
    setSelectedTemplate(template);
    setShowPreview(true);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold">Job Templates</h2>
          <p className="text-muted-foreground">Save time by reusing job posting templates</p>
        </div>
        <Button>
          <Plus className="h-4 w-4 mr-2" />
          Create Template
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {templates.map((template) => (
          <Card key={template.id} className="p-6 hover:shadow-lg transition-shadow">
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center gap-2">
                <FileText className="h-5 w-5 text-primary" />
                {template.isFavorite && (
                  <Star className="h-4 w-4 fill-warning text-warning" />
                )}
              </div>
              <Badge variant="outline">{template.category}</Badge>
            </div>

            <h3 className="font-semibold text-lg mb-2">{template.name}</h3>
            <p className="text-sm text-muted-foreground mb-4">{template.description}</p>

            <div className="space-y-2 mb-4">
              <div className="flex flex-wrap gap-2">
                {template.skills.slice(0, 3).map((skill) => (
                  <Badge key={skill} variant="secondary" className="text-xs">
                    {skill}
                  </Badge>
                ))}
                {template.skills.length > 3 && (
                  <Badge variant="secondary" className="text-xs">
                    +{template.skills.length - 3}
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
        <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Template Preview</DialogTitle>
          </DialogHeader>

          {selectedTemplate && (
            <div className="space-y-6">
              <div>
                <h3 className="text-2xl font-bold mb-2">{selectedTemplate.title}</h3>
                <div className="flex gap-2">
                  <Badge>{selectedTemplate.category}</Badge>
                  <Badge variant="outline">{selectedTemplate.jobType}</Badge>
                </div>
              </div>

              <div>
                <h4 className="font-semibold mb-2">Requirements</h4>
                <ul className="list-disc list-inside space-y-1">
                  {selectedTemplate.requirements.map((req, index) => (
                    <li key={index} className="text-sm text-muted-foreground">{req}</li>
                  ))}
                </ul>
              </div>

              <div>
                <h4 className="font-semibold mb-2">Responsibilities</h4>
                <ul className="list-disc list-inside space-y-1">
                  {selectedTemplate.responsibilities.map((resp, index) => (
                    <li key={index} className="text-sm text-muted-foreground">{resp}</li>
                  ))}
                </ul>
              </div>

              <div>
                <h4 className="font-semibold mb-2">Required Skills</h4>
                <div className="flex flex-wrap gap-2">
                  {selectedTemplate.skills.map((skill) => (
                    <Badge key={skill} variant="secondary">{skill}</Badge>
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
    </div>
  );
};

export default JobTemplates;
