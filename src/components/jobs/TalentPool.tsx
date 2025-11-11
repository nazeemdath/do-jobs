import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { useToast } from "@/hooks/use-toast";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Search,
  Star,
  Mail,
  Phone,
  MapPin,
  Briefcase,
  GraduationCap,
  MessageSquare,
  UserPlus,
  Filter,
} from "lucide-react";

const TalentPool = () => {
  const { toast } = useToast();
  const [searchQuery, setSearchQuery] = useState("");
  const [filterSkill, setFilterSkill] = useState("all");
  const [filterExperience, setFilterExperience] = useState("all");
  const [filterLocation, setFilterLocation] = useState("all");

  const savedCandidates = [
    {
      id: 1,
      name: "Sarah Johnson",
      avatar: "",
      title: "Senior Software Engineer",
      location: "Singapore",
      experience: "8 years",
      skills: ["React", "Node.js", "TypeScript", "AWS"],
      rating: 4.5,
      lastContact: "2024-01-15",
      status: "Available",
      email: "sarah.j@email.com",
      phone: "+65 9123 4567",
      notes: "Strong candidate, interested in senior roles",
    },
    {
      id: 2,
      name: "Michael Chen",
      avatar: "",
      title: "Product Designer",
      location: "Remote",
      experience: "5 years",
      skills: ["UI/UX", "Figma", "Design Systems", "Prototyping"],
      rating: 4.8,
      lastContact: "2024-01-20",
      status: "Passive",
      email: "m.chen@email.com",
      phone: "+65 8234 5678",
      notes: "Excellent portfolio, looking for flexible work",
    },
    {
      id: 3,
      name: "Emma Wilson",
      avatar: "",
      title: "Marketing Manager",
      location: "Singapore",
      experience: "6 years",
      skills: ["Digital Marketing", "SEO", "Content Strategy", "Analytics"],
      rating: 4.3,
      lastContact: "2024-01-18",
      status: "Available",
      email: "e.wilson@email.com",
      phone: "+65 9345 6789",
      notes: "Great communication skills, B2B experience",
    },
    {
      id: 4,
      name: "David Lee",
      avatar: "",
      title: "DevOps Engineer",
      location: "Singapore",
      experience: "7 years",
      skills: ["Kubernetes", "Docker", "CI/CD", "Terraform"],
      rating: 4.6,
      lastContact: "2024-01-12",
      status: "Contacted",
      email: "d.lee@email.com",
      phone: "+65 8456 7890",
      notes: "Cloud infrastructure expert, AWS certified",
    },
  ];

  const handleContactCandidate = (name: string) => {
    toast({
      title: "Message Sent",
      description: `Your message has been sent to ${name}`,
    });
  };

  const handleInviteToJob = (name: string) => {
    toast({
      title: "Invitation Sent",
      description: `Job invitation sent to ${name}`,
    });
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Available": return "bg-success/10 text-success border-success/20";
      case "Passive": return "bg-warning/10 text-warning border-warning/20";
      case "Contacted": return "bg-primary/10 text-primary border-primary/20";
      default: return "bg-muted text-muted-foreground";
    }
  };

  return (
    <div className="space-y-6">
      {/* Search and Filters */}
      <Card className="p-6">
        <div className="flex flex-col gap-4">
          <div className="flex gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search by name, skills, or title..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>
            <Button variant="outline">
              <Filter className="h-4 w-4 mr-2" />
              Advanced Filters
            </Button>
          </div>

          <div className="grid grid-cols-3 gap-4">
            <Select value={filterSkill} onValueChange={setFilterSkill}>
              <SelectTrigger>
                <SelectValue placeholder="All Skills" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Skills</SelectItem>
                <SelectItem value="react">React</SelectItem>
                <SelectItem value="nodejs">Node.js</SelectItem>
                <SelectItem value="design">Design</SelectItem>
                <SelectItem value="marketing">Marketing</SelectItem>
              </SelectContent>
            </Select>

            <Select value={filterExperience} onValueChange={setFilterExperience}>
              <SelectTrigger>
                <SelectValue placeholder="Experience Level" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Levels</SelectItem>
                <SelectItem value="junior">0-2 years</SelectItem>
                <SelectItem value="mid">3-5 years</SelectItem>
                <SelectItem value="senior">6+ years</SelectItem>
              </SelectContent>
            </Select>

            <Select value={filterLocation} onValueChange={setFilterLocation}>
              <SelectTrigger>
                <SelectValue placeholder="Location" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Locations</SelectItem>
                <SelectItem value="singapore">Singapore</SelectItem>
                <SelectItem value="remote">Remote</SelectItem>
                <SelectItem value="hybrid">Hybrid</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
      </Card>

      {/* Saved Candidates */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {savedCandidates.map((candidate) => (
          <Card key={candidate.id} className="p-6 hover:shadow-lg transition-shadow">
            <div className="flex items-start justify-between mb-4">
              <div className="flex gap-3">
                <Avatar className="h-12 w-12">
                  <AvatarImage src={candidate.avatar} />
                  <AvatarFallback>{candidate.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                </Avatar>
                <div>
                  <h3 className="font-semibold text-lg">{candidate.name}</h3>
                  <p className="text-sm text-muted-foreground">{candidate.title}</p>
                  <div className="flex items-center gap-1 mt-1">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className={`h-3 w-3 ${
                          i < Math.floor(candidate.rating)
                            ? "fill-warning text-warning"
                            : "text-muted-foreground"
                        }`}
                      />
                    ))}
                    <span className="text-xs text-muted-foreground ml-1">
                      {candidate.rating}
                    </span>
                  </div>
                </div>
              </div>
              <Badge className={getStatusColor(candidate.status)}>
                {candidate.status}
              </Badge>
            </div>

            <div className="space-y-2 mb-4 text-sm">
              <div className="flex items-center gap-2 text-muted-foreground">
                <MapPin className="h-4 w-4" />
                {candidate.location}
              </div>
              <div className="flex items-center gap-2 text-muted-foreground">
                <Briefcase className="h-4 w-4" />
                {candidate.experience} experience
              </div>
              <div className="flex items-center gap-2 text-muted-foreground">
                <Mail className="h-4 w-4" />
                {candidate.email}
              </div>
              <div className="flex items-center gap-2 text-muted-foreground">
                <Phone className="h-4 w-4" />
                {candidate.phone}
              </div>
            </div>

            <div className="mb-4">
              <div className="flex flex-wrap gap-2">
                {candidate.skills.map((skill) => (
                  <Badge key={skill} variant="secondary">
                    {skill}
                  </Badge>
                ))}
              </div>
            </div>

            {candidate.notes && (
              <div className="mb-4 p-3 bg-muted/50 rounded-lg text-sm">
                <p className="text-muted-foreground italic">"{candidate.notes}"</p>
              </div>
            )}

            <div className="flex gap-2 pt-4 border-t">
              <Button 
                variant="outline" 
                className="flex-1"
                onClick={() => handleContactCandidate(candidate.name)}
              >
                <MessageSquare className="h-4 w-4 mr-2" />
                Message
              </Button>
              <Button 
                className="flex-1"
                onClick={() => handleInviteToJob(candidate.name)}
              >
                <UserPlus className="h-4 w-4 mr-2" />
                Invite to Job
              </Button>
            </div>

            <div className="mt-3 text-xs text-muted-foreground text-center">
              Last contact: {new Date(candidate.lastContact).toLocaleDateString()}
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default TalentPool;
