import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Users, Rocket, UserPlus, PenLine, Share2, MoreHorizontal, MapPin, DollarSign, Search, Info } from "lucide-react";
import { toast } from "sonner";

interface JobsListProps {
  onEdit: (jobId: string) => void;
  onViewApplicants: (jobId: string) => void;
  onBump: (jobId: string) => void;
}

const JobsList = ({ onEdit, onViewApplicants, onBump }: JobsListProps) => {
  const [statusFilter, setStatusFilter] = useState("active");
  const [searchQuery, setSearchQuery] = useState("");
  const [postedBy, setPostedBy] = useState("all");
  const [location, setLocation] = useState("all");
  const [sortBy, setSortBy] = useState("most-recent");

  // Mock data with more details
  const allJobs = [
    {
      id: "1",
      title: "✨ PART-TIME SERVER ROLE! ✨ EARN UP TO : $1000/WEEK,$200/DAY! (FAST-PACED, FLEXIBLE SHIFTS)",
      status: "active",
      salary: "$15.00 - 20.00 per hour",
      location: "Multiple locations",
      featured: true,
      posted_at: "20 Oct 2025, 01:45 PM",
      expires_at: "17 Nov 2025, 01:45 PM",
      previous_bump: "21 Oct 2025, 01:21 PM",
      next_bump: "Not set",
      views: 287,
      applications: 12,
      shares: 4,
      messages: 0,
      saved: 10,
      invitations: 0,
      postedBy: "Bibi"
    },
    {
      id: "2",
      title: "HOSPITALITY PROFESSIONAL (EARN $200/DAY)",
      status: "active",
      salary: "$15.00 - 20.00 per hour",
      location: "Multiple locations",
      featured: true,
      posted_at: "15 Oct 2025, 02:59 PM",
      expires_at: "15 Nov 2025, 02:59 PM",
      previous_bump: "Not set",
      next_bump: "Not set",
      views: 156,
      applications: 8,
      shares: 2,
      messages: 0,
      saved: 5,
      invitations: 0,
      postedBy: "Bibi"
    },
    {
      id: "3",
      title: "Event Coordinator - Full Time",
      status: "scheduled",
      salary: "$50,000 - 60,000 per year",
      location: "New York, NY",
      featured: false,
      posted_at: "18 Oct 2025, 10:30 AM",
      expires_at: "18 Nov 2025, 10:30 AM",
      previous_bump: "Not set",
      next_bump: "22 Oct 2025, 10:00 AM",
      views: 45,
      applications: 3,
      shares: 1,
      messages: 0,
      saved: 2,
      invitations: 0,
      postedBy: "Admin"
    },
    {
      id: "4",
      title: "Customer Service Representative",
      status: "expired",
      salary: "$18.00 - 22.00 per hour",
      location: "Remote",
      featured: false,
      posted_at: "01 Sep 2025, 09:00 AM",
      expires_at: "01 Oct 2025, 09:00 AM",
      previous_bump: "15 Sep 2025, 02:00 PM",
      next_bump: "Not set",
      views: 523,
      applications: 45,
      shares: 12,
      messages: 3,
      saved: 28,
      invitations: 5,
      postedBy: "HR Team"
    },
    {
      id: "5",
      title: "Marketing Manager - Full Time Position",
      status: "expired",
      salary: "$70,000 - 85,000 per year",
      location: "San Francisco, CA",
      featured: false,
      posted_at: "10 Sep 2025, 11:00 AM",
      expires_at: "10 Oct 2025, 11:00 AM",
      previous_bump: "Not set",
      next_bump: "Not set",
      views: 312,
      applications: 23,
      shares: 8,
      messages: 1,
      saved: 15,
      invitations: 2,
      postedBy: "Admin"
    },
    {
      id: "6",
      title: "Software Engineer - React & Node.js",
      status: "scheduled",
      salary: "$90,000 - 120,000 per year",
      location: "Austin, TX",
      featured: true,
      posted_at: "22 Oct 2025, 03:00 PM",
      expires_at: "22 Nov 2025, 03:00 PM",
      previous_bump: "Not set",
      next_bump: "25 Oct 2025, 09:00 AM",
      views: 78,
      applications: 5,
      shares: 3,
      messages: 0,
      saved: 8,
      invitations: 0,
      postedBy: "Tech Team"
    }
  ];

  // Filter jobs based on status and search
  const filteredJobs = allJobs.filter(job => {
    const matchesStatus = job.status === statusFilter;
    const matchesSearch = searchQuery === "" || job.title.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesPostedBy = postedBy === "all" || job.postedBy === postedBy;
    const matchesLocation = location === "all" || job.location.includes(location);
    return matchesStatus && matchesSearch && matchesPostedBy && matchesLocation;
  });

  // Count jobs by status
  const statusCounts = {
    scheduled: allJobs.filter(j => j.status === "scheduled").length,
    active: allJobs.filter(j => j.status === "active").length,
    expired: allJobs.filter(j => j.status === "expired").length,
    draft: allJobs.filter(j => j.status === "draft").length,
  };

  const handleBump = (jobId: string) => {
    onBump(jobId);
    toast.success("Job bumped successfully! (1 coin deducted)");
  };

  const handleReset = () => {
    setSearchQuery("");
    setPostedBy("all");
    setLocation("all");
    setSortBy("most-recent");
  };

  return (
    <div className="space-y-6">
      {/* Status Tabs */}
      <div className="flex gap-2 flex-wrap">
        <Button
          variant={statusFilter === "scheduled" ? "default" : "outline"}
          onClick={() => setStatusFilter("scheduled")}
          className="rounded-full shadow-sm hover:shadow-md transition-all hover-scale"
        >
          <Badge variant="secondary" className="mr-2 rounded-full h-5 w-5 p-0 flex items-center justify-center text-xs">
            {statusCounts.scheduled}
          </Badge>
          Scheduled
        </Button>
        <Button
          variant={statusFilter === "active" ? "default" : "outline"}
          onClick={() => setStatusFilter("active")}
          className="rounded-full shadow-sm hover:shadow-md transition-all hover-scale"
        >
          <Badge variant="secondary" className="mr-2 rounded-full h-5 w-5 p-0 flex items-center justify-center text-xs">
            {statusCounts.active}
          </Badge>
          Active
        </Button>
        <Button
          variant={statusFilter === "expired" ? "default" : "outline"}
          onClick={() => setStatusFilter("expired")}
          className="rounded-full shadow-sm hover:shadow-md transition-all hover-scale"
        >
          <Badge variant="secondary" className="mr-2 rounded-full h-5 w-5 p-0 flex items-center justify-center text-xs">
            {statusCounts.expired}
          </Badge>
          Expired
        </Button>
        <Button
          variant={statusFilter === "draft" ? "default" : "outline"}
          onClick={() => setStatusFilter("draft")}
          className="rounded-full shadow-sm hover:shadow-md transition-all hover-scale"
        >
          <Badge variant="secondary" className="mr-2 rounded-full h-5 w-5 p-0 flex items-center justify-center text-xs">
            {statusCounts.draft}
          </Badge>
          Draft
        </Button>
      </div>

      {/* Search and Filters */}
      <Card className="p-6 bg-card/50 backdrop-blur-sm border-border/50 shadow-md hover:shadow-lg transition-shadow">
        <div className="flex gap-4 items-center flex-wrap">
          <div className="relative flex-1 min-w-[200px]">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search jobs by title..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 bg-background/50"
            />
          </div>
          <Select value={postedBy} onValueChange={setPostedBy}>
            <SelectTrigger className="w-[180px] bg-background/50">
              <SelectValue placeholder="Posted by" />
            </SelectTrigger>
            <SelectContent className="bg-popover">
              <SelectItem value="all">All Posters</SelectItem>
              <SelectItem value="Bibi">Bibi</SelectItem>
              <SelectItem value="Admin">Admin</SelectItem>
              <SelectItem value="HR Team">HR Team</SelectItem>
              <SelectItem value="Tech Team">Tech Team</SelectItem>
            </SelectContent>
          </Select>
          <Select value={location} onValueChange={setLocation}>
            <SelectTrigger className="w-[180px] bg-background/50">
              <SelectValue placeholder="Location" />
            </SelectTrigger>
            <SelectContent className="bg-popover">
              <SelectItem value="all">All Locations</SelectItem>
              <SelectItem value="Multiple locations">Multiple locations</SelectItem>
              <SelectItem value="New York">New York</SelectItem>
              <SelectItem value="Remote">Remote</SelectItem>
              <SelectItem value="San Francisco">San Francisco</SelectItem>
              <SelectItem value="Austin">Austin</SelectItem>
            </SelectContent>
          </Select>
          <Select value={sortBy} onValueChange={setSortBy}>
            <SelectTrigger className="w-[180px] bg-background/50">
              <SelectValue placeholder="Sort by" />
            </SelectTrigger>
            <SelectContent className="bg-popover">
              <SelectItem value="most-recent">Most recent</SelectItem>
              <SelectItem value="oldest">Oldest</SelectItem>
              <SelectItem value="most-views">Most views</SelectItem>
              <SelectItem value="most-applications">Most applications</SelectItem>
            </SelectContent>
          </Select>
          <Button variant="ghost" onClick={handleReset} className="text-primary hover:bg-primary/10">
            Reset Filters
          </Button>
        </div>
      </Card>

      {/* Job Cards */}
      <div className="space-y-6">
        {filteredJobs.length === 0 ? (
          <Card className="p-16 text-center bg-card/50 backdrop-blur-sm border-border/50 border-dashed">
            <div className="flex flex-col items-center gap-4">
              <div className="p-4 rounded-full bg-muted">
                <Search className="h-8 w-8 text-muted-foreground" />
              </div>
              <div>
                <h3 className="text-lg font-semibold mb-2">No jobs found</h3>
                <p className="text-muted-foreground">Try adjusting your filters or search criteria</p>
              </div>
              <Button variant="outline" onClick={handleReset}>
                Clear Filters
              </Button>
            </div>
          </Card>
        ) : (
          filteredJobs.map((job) => (
            <Card key={job.id} className="p-6 md:p-8 bg-card/50 backdrop-blur-sm border-border/50 shadow-md hover:shadow-xl transition-all duration-300 animate-fade-in hover-scale">
              <div className="flex flex-col lg:flex-row gap-6">
                {/* Left side - Job info */}
                <div className="flex-1 space-y-4">
                  <div className="space-y-3">
                    <div className="flex items-start justify-between gap-4">
                      <h3 className="text-xl font-bold leading-tight flex-1">{job.title}</h3>
                      {job.featured && (
                        <Badge className="bg-gradient-to-r from-amber-500 to-orange-500 text-white border-0 shadow-md flex items-center gap-1">
                          <Rocket className="h-3 w-3" />
                          Featured
                        </Badge>
                      )}
                    </div>
                    
                    <div className="flex items-center gap-4 text-sm flex-wrap">
                      <div className="flex items-center gap-2 px-3 py-1.5 bg-primary/10 rounded-full">
                        <DollarSign className="h-4 w-4 text-primary" />
                        <span className="font-medium">{job.salary}</span>
                      </div>
                      <div className="flex items-center gap-2 px-3 py-1.5 bg-primary/10 rounded-full">
                        <MapPin className="h-4 w-4 text-primary" />
                        <span className="font-medium">{job.location}</span>
                        <Button variant="link" className="text-primary p-0 h-auto text-xs underline">
                          See all
                        </Button>
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-3 text-sm p-4 bg-muted/50 rounded-lg">
                    <div>
                      <p className="text-muted-foreground text-xs mb-1">Posted on</p>
                      <p className="font-medium">{job.posted_at}</p>
                      <p className="text-xs text-muted-foreground">by {job.postedBy}</p>
                    </div>
                    <div>
                      <p className="text-muted-foreground text-xs mb-1">Expires on</p>
                      <p className="font-medium">{job.expires_at}</p>
                    </div>
                    <div>
                      <p className="text-muted-foreground text-xs mb-1">Previous bump</p>
                      <p className="font-medium">{job.previous_bump}</p>
                    </div>
                    <div>
                      <p className="text-muted-foreground text-xs mb-1">Next bump</p>
                      <p className="font-medium">{job.next_bump}</p>
                    </div>
                  </div>

                  {/* Stats Row */}
                  <div className="border-t pt-4">
                    <div className="grid grid-cols-3 md:grid-cols-6 gap-4">
                      <div className="text-center">
                        <p className="text-2xl font-bold text-primary">{job.views}</p>
                        <p className="text-xs text-muted-foreground mt-1">Views</p>
                      </div>
                      <div className="text-center">
                        <p className="text-2xl font-bold text-green-600 dark:text-green-400">{job.applications}</p>
                        <p className="text-xs text-muted-foreground mt-1">Applications</p>
                      </div>
                      <div className="text-center">
                        <p className="text-2xl font-bold text-blue-600 dark:text-blue-400">{job.shares}</p>
                        <p className="text-xs text-muted-foreground mt-1">Shares</p>
                      </div>
                      <div className="text-center">
                        <p className="text-2xl font-bold text-purple-600 dark:text-purple-400">{job.messages}</p>
                        <p className="text-xs text-muted-foreground mt-1">Messages</p>
                      </div>
                      <div className="text-center">
                        <p className="text-2xl font-bold text-amber-600 dark:text-amber-400">{job.saved}</p>
                        <p className="text-xs text-muted-foreground mt-1">Saved</p>
                      </div>
                      <div className="text-center">
                        <p className="text-2xl font-bold text-pink-600 dark:text-pink-400">{job.invitations}</p>
                        <p className="text-xs text-muted-foreground mt-1">Invitations</p>
                      </div>
                    </div>
                    <Button variant="link" className="text-primary mt-4 p-0 h-auto">
                      📊 View detailed analytics
                    </Button>
                  </div>
                </div>

                {/* Right side - Actions */}
                <div className="flex flex-col gap-2 lg:min-w-[220px]">
                  <Button 
                    className="bg-gradient-to-r from-primary to-primary/80 hover:from-primary/90 hover:to-primary/70 text-primary-foreground justify-start shadow-md hover:shadow-lg transition-all"
                    onClick={() => onViewApplicants(job.id)}
                  >
                    <Users className="h-4 w-4 mr-2" />
                    View Applicants
                  </Button>
                  <Button 
                    variant="outline" 
                    className="justify-start hover:bg-accent/50 hover:border-primary/50"
                    onClick={() => handleBump(job.id)}
                  >
                    <Rocket className="h-4 w-4 mr-2" />
                    Bump Job
                    <Info className="h-4 w-4 ml-auto" />
                  </Button>
                  <Button 
                    variant="outline" 
                    className="justify-start hover:bg-accent/50 hover:border-primary/50"
                  >
                    <UserPlus className="h-4 w-4 mr-2" />
                    Invite Applicants
                  </Button>
                  <Button 
                    variant="outline" 
                    className="justify-start hover:bg-accent/50 hover:border-primary/50" 
                    onClick={() => onEdit(job.id)}
                  >
                    <PenLine className="h-4 w-4 mr-2" />
                    Edit Job
                  </Button>
                  <Button 
                    variant="outline" 
                    className="justify-start hover:bg-accent/50 hover:border-primary/50"
                  >
                    <Share2 className="h-4 w-4 mr-2" />
                    Share Post
                  </Button>
                  <Button 
                    variant="outline" 
                    className="justify-start hover:bg-accent/50 hover:border-primary/50"
                  >
                    <MoreHorizontal className="h-4 w-4 mr-2" />
                    More Actions
                  </Button>
                </div>
              </div>
            </Card>
          ))
        )}
      </div>
    </div>
  );
};

export default JobsList;
