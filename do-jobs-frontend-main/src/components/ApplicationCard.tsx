import { ApplicationStatusBadge } from "./ApplicationStatusBadge";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Building2, MapPin, DollarSign, Calendar, ChevronRight } from "lucide-react";
import type { JobApplication } from "@/types/application";
import { motion } from "framer-motion";

interface ApplicationCardProps {
  application: JobApplication;
  onClick?: () => void;
}

export const ApplicationCard = ({ application, onClick }: ApplicationCardProps) => {
  const formatDate = (dateStr: string) => {
    return new Date(dateStr).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    });
  };

  const formatSalary = (salary: number, type: string) => {
    if (type === "hourly") {
      return `$${salary}/hr`;
    }
    return `$${salary.toLocaleString()}/mo`;
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ scale: 1.02 }}
      transition={{ duration: 0.2 }}
    >
      <Card 
        className="cursor-pointer hover:shadow-lg transition-all border-l-4 border-l-primary/40"
        onClick={onClick}
      >
        <CardContent className="p-4 space-y-3">
          <div className="flex items-start justify-between gap-3">
            <div className="flex-1 min-w-0">
              <h3 className="font-semibold text-lg truncate">{application.jobTitle}</h3>
              <div className="flex items-center gap-2 text-sm text-muted-foreground mt-1">
                <Building2 className="h-3.5 w-3.5 flex-shrink-0" />
                <span className="truncate">{application.employer}</span>
              </div>
            </div>
            <ApplicationStatusBadge status={application.status} />
          </div>

          <div className="space-y-2 text-sm">
            <div className="flex items-center gap-2 text-muted-foreground">
              <MapPin className="h-3.5 w-3.5 flex-shrink-0" />
              <span className="truncate">{application.location}</span>
            </div>
            <div className="flex items-center gap-2 text-muted-foreground">
              <DollarSign className="h-3.5 w-3.5 flex-shrink-0" />
              <span>{formatSalary(application.salary, application.salaryType)}</span>
            </div>
            <div className="flex items-center gap-2 text-muted-foreground">
              <Calendar className="h-3.5 w-3.5 flex-shrink-0" />
              <span>Applied {formatDate(application.appliedDate)}</span>
            </div>
          </div>

          {application.nextStep && (
            <div className="pt-2 border-t">
              <p className="text-xs text-muted-foreground">
                <span className="font-medium">Next: </span>
                {application.nextStep}
              </p>
            </div>
          )}

          {application.interviewDate && (
            <div className="p-2 rounded-lg bg-purple-500/10 border border-purple-500/20">
              <p className="text-xs text-purple-600 dark:text-purple-400 font-medium">
                Interview: {formatDate(application.interviewDate)}
              </p>
            </div>
          )}

          <Button variant="ghost" size="sm" className="w-full justify-between mt-2">
            View Details
            <ChevronRight className="h-4 w-4" />
          </Button>
        </CardContent>
      </Card>
    </motion.div>
  );
};
