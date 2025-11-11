import { Card, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";

const EmployerTileSkeleton = () => {
  return (
    <Card className="overflow-hidden rounded-3xl border-2 border-border animate-fade-in">
      {/* Top Section Skeleton */}
      <div className="relative h-[280px]">
        <Skeleton className="w-full h-full rounded-none" />
        
        {/* Overlay Content Skeleton */}
        <div className="absolute inset-0 flex flex-col justify-end p-5">
          <div className="space-y-2.5">
            <div className="flex items-center gap-2">
              <Skeleton className="h-9 w-9 rounded-xl" />
              <Skeleton className="h-8 w-48" />
            </div>
            
            <div className="flex gap-2">
              <Skeleton className="h-6 w-24 rounded-full" />
              <Skeleton className="h-6 w-24 rounded-full" />
            </div>
            
            <div className="flex gap-4">
              <Skeleton className="h-5 w-20" />
              <Skeleton className="h-5 w-16" />
            </div>
          </div>
        </div>
      </div>
      
      {/* Bottom Section Skeleton */}
      <CardContent className="p-4 bg-gradient-to-br from-accent/30 to-accent/10 border-t-2 border-border">
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <Skeleton className="h-5 w-32" />
            <Skeleton className="h-5 w-8 rounded-full" />
          </div>
          
          <div className="flex gap-2 overflow-x-auto pb-1">
            {[1, 2, 3, 4, 5].map((i) => (
              <Skeleton key={i} className="min-w-[75px] h-[70px] rounded-xl shrink-0" />
            ))}
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default EmployerTileSkeleton;
