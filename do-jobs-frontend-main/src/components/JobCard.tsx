import { MapPin, Clock, DollarSign, Calendar, Bookmark, Briefcase } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Job } from "@/types/job";
import { toast } from "sonner";

interface JobCardProps {
  job: Job;
  onClick: () => void;
  viewMode?: 'grid' | 'list';
  isSaved?: boolean;
  onToggleSave?: () => void;
}

const JobCard = ({ job, onClick, viewMode = 'grid', isSaved, onToggleSave }: JobCardProps) => {
  const handleSaveClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    onToggleSave?.();
    toast.success(isSaved ? "Removed from saved" : "Saved successfully");
  };

  const vacancyWarning = job.vacancies <= 3;

  if (viewMode === 'list') {
    return (
      <Card 
        className="cursor-pointer hover:shadow-lg transition-all duration-300 border-border overflow-hidden group"
        onClick={onClick}
      >
        <CardContent className="p-0">
          <div className="flex gap-4">
            <div className="w-48 h-32 relative overflow-hidden flex-shrink-0">
              <img 
                src={job.image} 
                alt={job.employer}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
              />
            </div>
            <div className="flex-1 p-4">
              <div className="flex justify-between items-start mb-2">
                <div>
                  <h3 className="font-semibold text-lg text-card-foreground group-hover:text-primary transition-colors">
                    {job.title}
                  </h3>
                  <p className="text-muted-foreground text-sm">{job.employer}</p>
                </div>
                <div className="flex items-center gap-1.5 text-muted-foreground">
                  <Briefcase className="h-3.5 w-3.5 flex-shrink-0" />
                  <span className="text-xs font-medium">{job.postedBy}</span>
                </div>
              </div>
              
              <div className="grid grid-cols-4 gap-3 text-sm">
                <div className="flex items-center gap-1 text-muted-foreground">
                  <MapPin className="h-4 w-4" />
                  <span>{job.location}</span>
                  {job.distance && (
                    <span className="text-primary font-semibold ml-1">({job.distance})</span>
                  )}
                </div>
                <div className="text-muted-foreground">
                  <span className="font-semibold text-primary text-sm">
                    ${job.salary}/hr | ${job.totalPay} expected
                  </span>
                </div>
                <div className="flex items-center gap-1 text-muted-foreground">
                  <Calendar className="h-4 w-4" />
                  <span>{new Date(job.date).toLocaleDateString()}</span>
                </div>
                <div className="flex items-center gap-1 text-muted-foreground">
                  <Clock className="h-4 w-4" />
                  <span>{job.duration}</span>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card 
      className="cursor-pointer hover:shadow-lg transition-all duration-300 border-border overflow-hidden group active:scale-[0.98] rounded-2xl"
      onClick={onClick}
      style={{ boxShadow: 'var(--shadow-card)' }}
    >
      {/* Compact Image Section */}
      <div className="relative h-28 overflow-hidden">
        <img 
          src={job.image} 
          alt={job.employer}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
        <Button
          variant="ghost"
          size="icon"
          className="absolute top-2 right-2 h-8 w-8 bg-background/90 backdrop-blur-md hover:bg-background rounded-full shadow-md"
          onClick={handleSaveClick}
        >
          <Bookmark className={`h-3.5 w-3.5 ${isSaved ? 'fill-primary text-primary' : 'text-foreground'}`} />
        </Button>
        
        {/* Vacancies Badge on Image */}
        <Badge
          variant={vacancyWarning ? "destructive" : "secondary"}
          className="absolute bottom-2 right-2 h-6 text-xs px-2.5 font-semibold bg-background/90 backdrop-blur-md"
        >
          {vacancyWarning ? "Low" : job.vacancies} left
        </Badge>
      </div>
      
      {/* Compact Content Section */}
      <CardContent className="p-3 space-y-2.5">
        {/* Title and Employer - Compact */}
        <div>
          <h3 className="font-bold text-base leading-tight text-card-foreground group-hover:text-primary transition-colors line-clamp-1 mb-0.5">
            {job.title}
          </h3>
          <p className="text-muted-foreground text-xs font-medium">{job.employer} • {job.outlet}</p>
        </div>
        
        {/* Two Column Layout for Info */}
        <div className="grid grid-cols-2 gap-2 text-xs">
          {/* Left Column */}
          <div className="space-y-1.5">
            <div className="flex items-center gap-1.5 text-muted-foreground">
              <MapPin className="h-3.5 w-3.5 flex-shrink-0" />
              <span className="line-clamp-1">{job.location}</span>
            </div>
            <div className="flex items-center gap-1.5 text-muted-foreground">
              <Calendar className="h-3.5 w-3.5 flex-shrink-0" />
              <span>{new Date(job.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}</span>
            </div>
          </div>
          
          {/* Right Column */}
          <div className="space-y-1.5">
            {job.distance && (
              <div className="flex items-center gap-1.5 text-primary font-semibold">
                <span>•</span>
                <span>{job.distance}</span>
              </div>
            )}
            <div className="flex items-center gap-1.5 text-muted-foreground">
              <Clock className="h-3.5 w-3.5 flex-shrink-0" />
              <span className="line-clamp-1">{job.startTime} - {job.endTime}</span>
            </div>
          </div>
        </div>

        {/* Pay Section - Highlighted */}
        <div className="space-y-2 pt-2 border-t border-border">
          {/* Payment Information - Side by Side with Equal Importance */}
          <div className="flex items-center gap-2 flex-wrap">
            <span className="font-bold text-primary text-base">
              ${job.salary}/hr
            </span>
            <span className="text-muted-foreground text-sm">|</span>
            <span className="font-bold text-primary text-base">
              ${job.totalPay} expected
            </span>
          </div>
          
          {/* Posted By with Icon */}
          <div className="flex items-center gap-1.5 text-muted-foreground">
            <Briefcase className="h-3.5 w-3.5 flex-shrink-0" />
            <span className="text-xs font-medium">{job.postedBy}</span>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default JobCard;
