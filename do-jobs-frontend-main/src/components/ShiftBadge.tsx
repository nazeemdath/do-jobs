import { Job } from "@/types/job";
import { cn } from "@/lib/utils";

interface ShiftBadgeProps {
  job: Job;
  onClick: () => void;
}

const ShiftBadge = ({ job, onClick }: ShiftBadgeProps) => {
  const date = new Date(job.date);
  const dayNames = ['SUN', 'MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT'];
  const monthNames = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  
  const dayNumber = date.getDate();
  const monthLabel = monthNames[date.getMonth()];
  const dayLabel = dayNames[date.getDay()];

  const vacancyWarning = job.vacancies <= 3;

  return (
    <button
      onClick={onClick}
      className={cn(
        "relative flex flex-col items-center justify-between p-3 rounded-2xl transition-all duration-300 shrink-0 shadow-sm hover:shadow-lg active:scale-[0.97] min-w-[90px] h-[110px] group",
        (job.urgent || vacancyWarning)
          ? "bg-gradient-to-br from-orange-50 via-amber-50 to-yellow-50 border-[3px] border-orange-500 hover:border-orange-600 hover:shadow-orange-200/60" 
          : "bg-card border-2 border-border/40 hover:border-primary/30 hover:shadow-primary/10"
      )}
    >

      {/* Date - dd MMM DAY format */}
      <div className="w-full">
        <div className="flex items-center justify-center gap-1.5">
          <span className={cn(
            "text-base font-bold tabular-nums",
            (job.urgent || vacancyWarning) ? "text-orange-600" : "text-foreground"
          )}>
            {dayNumber}
          </span>
          <span className={cn(
            "text-xs font-semibold uppercase",
            (job.urgent || vacancyWarning) ? "text-orange-500" : "text-muted-foreground"
          )}>
            {monthLabel}
          </span>
          <span className={cn(
            "text-[11px] font-bold uppercase tracking-wide",
            (job.urgent || vacancyWarning) ? "text-orange-600" : "text-muted-foreground"
          )}>
            {dayLabel}
          </span>
        </div>
      </div>

      {/* Time Range */}
      <div className="w-full">
        <div className="flex items-center justify-center gap-1">
          <span className="text-[10px] font-medium text-muted-foreground">
            {job.startTime} - {job.endTime}
          </span>
        </div>
      </div>

      {/* Vacancies Left */}
      <div className="w-full">
        <div className={cn(
          "flex items-center justify-center gap-1 px-2.5 py-1 rounded-full",
          (job.urgent || vacancyWarning)
            ? "bg-orange-100/80" 
            : "bg-muted"
        )}>
          <span className={cn(
            "text-xs font-bold tabular-nums",
            (job.urgent || vacancyWarning) ? "text-orange-600" : "text-foreground"
          )}>
            {job.vacancies}
          </span>
          <span className={cn(
            "text-[10px] font-medium",
            (job.urgent || vacancyWarning) ? "text-orange-600" : "text-muted-foreground"
          )}>
            left
          </span>
        </div>
      </div>
    </button>
  );
};

export default ShiftBadge;
