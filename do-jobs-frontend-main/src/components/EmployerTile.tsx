import { MapPin, Briefcase, Building2, Heart } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Job } from "@/types/job";
import ShiftBadge from "./ShiftBadge";
import { cn } from "@/lib/utils";

interface EmployerTileProps {
  employer: string;
  jobs: Job[];
  onShiftClick: (job: Job) => void;
  isWishlisted: boolean;
  onToggleWishlist: (employer: string) => void;
}

const EmployerTile = ({ employer, jobs, onShiftClick, isWishlisted, onToggleWishlist }: EmployerTileProps) => {
  // Get unique branches
  const branches = Array.from(new Set(jobs.map(job => job.outlet).filter(Boolean)));
  
  // Get unique locations for distance display
  const distances = jobs
    .map(job => job.distance)
    .filter(Boolean)
    .map(d => parseFloat(d!.replace(" km", "")))
    .sort((a, b) => a - b);
  
  const closestDistance = distances.length > 0 ? `${distances[0]} km` : null;
  
  // Get unique categories
  const categories = Array.from(new Set(jobs.map(job => job.category)));
  
  const totalShifts = jobs.length;
  const urgentShifts = jobs.filter(job => job.urgent).length;
  
  // Use the first job's image as employer image
  const employerImage = jobs[0]?.image;

  return (
    <Card className="overflow-hidden rounded-[28px] border-2 border-border hover:shadow-[0_20px_50px_rgba(0,0,0,0.15)] hover:border-primary/20 transition-all duration-500 animate-fade-in group bg-card/50 backdrop-blur-sm">
      {/* Top Section - Employer Info (70% height) */}
      <div className="relative h-[280px] overflow-hidden">
        <img 
          src={employerImage} 
          alt={employer}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/45 to-transparent" />
        
        {/* Enhanced Wishlist Button */}
        <button
          onClick={(e) => {
            e.stopPropagation();
            onToggleWishlist(employer);
          }}
          className={cn(
            "absolute top-4 right-4 z-10 p-3 rounded-full backdrop-blur-md border-2 transition-all duration-300 hover:scale-110 active:scale-95 shadow-lg",
            isWishlisted 
              ? "bg-white/95 border-red-500/50 hover:bg-white shadow-red-500/20" 
              : "bg-white/25 border-white/40 hover:bg-white/35"
          )}
        >
          <Heart 
            className={cn(
              "h-5 w-5 transition-all duration-300",
              isWishlisted ? "fill-red-500 text-red-500 scale-110" : "text-white"
            )}
          />
        </button>
        
        {/* Employer Info Overlay */}
        <div className="absolute inset-0 flex flex-col justify-end p-5">
          <div className="space-y-2.5">
            <div className="flex items-center gap-2">
              <div className="bg-white/20 backdrop-blur-md p-2 rounded-xl border border-white/20">
                <Building2 className="h-5 w-5 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-white drop-shadow-lg line-clamp-1">
                {employer}
              </h3>
            </div>
            
            <div className="flex flex-wrap gap-2">
              {branches.slice(0, 2).map((branch, index) => (
                <Badge 
                  key={index}
                  variant="secondary" 
                  className="bg-white/20 backdrop-blur-md text-white border border-white/30 text-xs"
                >
                  {branch}
                </Badge>
              ))}
              {branches.length > 2 && (
                <Badge 
                  variant="secondary" 
                  className="bg-white/20 backdrop-blur-md text-white border border-white/30 text-xs"
                >
                  +{branches.length - 2} more
                </Badge>
              )}
            </div>
            
            <div className="flex items-center gap-4 text-white/90 text-sm">
              <div className="flex items-center gap-1.5">
                <Briefcase className="h-4 w-4" />
                <span className="font-semibold">{totalShifts} shifts</span>
              </div>
              {closestDistance && (
                <div className="flex items-center gap-1.5">
                  <MapPin className="h-4 w-4" />
                  <span className="font-semibold">{closestDistance}</span>
                </div>
              )}
              {urgentShifts > 0 && (
                <Badge className="bg-destructive/90 text-white border-0 shadow-lg">
                  {urgentShifts} Urgent
                </Badge>
              )}
            </div>
          </div>
        </div>
      </div>
      
      {/* Enhanced Bottom Section - Available Shifts */}
      <CardContent className="p-5 bg-gradient-to-br from-accent/15 via-background to-primary/5 border-t-2 border-border/40">
        <div className="space-y-3.5">
          <div className="flex items-center justify-between">
            <h4 className="text-sm font-bold text-foreground flex items-center gap-2">
              <span>Available Shifts</span>
              <Badge variant="secondary" className="text-xs font-bold px-2.5 py-0.5 bg-gradient-to-r from-primary/15 to-accent/15 text-primary border border-primary/25 shadow-sm">
                {totalShifts}
              </Badge>
            </h4>
          </div>
          
          <div className="flex gap-2.5 overflow-x-auto pb-2 scrollbar-hide -mx-1 px-1">
            {jobs.map((job) => (
              <ShiftBadge 
                key={job.id} 
                job={job} 
                onClick={() => onShiftClick(job)} 
              />
            ))}
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default EmployerTile;
