import { Card, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";

const JobCardSkeleton = () => {
  return (
    <Card className="overflow-hidden rounded-2xl border-border animate-pulse">
      {/* Image Skeleton */}
      <Skeleton className="h-28 w-full rounded-none" />
      
      {/* Content Skeleton */}
      <CardContent className="p-3 space-y-2.5">
        {/* Title and Employer */}
        <div>
          <Skeleton className="h-5 w-3/4 mb-1.5" />
          <Skeleton className="h-3 w-1/2" />
        </div>
        
        {/* Two Column Layout */}
        <div className="grid grid-cols-2 gap-2">
          {/* Left Column */}
          <div className="space-y-1.5">
            <Skeleton className="h-3 w-full" />
            <Skeleton className="h-3 w-4/5" />
          </div>
          
          {/* Right Column */}
          <div className="space-y-1.5">
            <Skeleton className="h-3 w-3/4" />
            <Skeleton className="h-3 w-full" />
          </div>
        </div>

        {/* Pay Section */}
        <div className="flex items-center justify-between pt-2 border-t border-border">
          <Skeleton className="h-4 w-32" />
          <Skeleton className="h-6 w-16 rounded-full" />
        </div>
      </CardContent>
    </Card>
  );
};

export default JobCardSkeleton;
