import { Badge } from "@/components/ui/badge";
import { CheckCircle2, Clock, Calendar, FileCheck, Briefcase, XCircle, Ban } from "lucide-react";
import type { ApplicationStatus } from "@/types/application";

interface ApplicationStatusBadgeProps {
  status: ApplicationStatus;
  className?: string;
}

export const ApplicationStatusBadge = ({ status, className }: ApplicationStatusBadgeProps) => {
  const statusConfig = {
    applied: {
      label: "Applied",
      color: "bg-blue-500/10 text-blue-600 dark:text-blue-400 border-blue-500/20",
      icon: FileCheck,
    },
    under_review: {
      label: "Under Review",
      color: "bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-500/20",
      icon: Clock,
    },
    interview_scheduled: {
      label: "Interview Scheduled",
      color: "bg-purple-500/10 text-purple-600 dark:text-purple-400 border-purple-500/20",
      icon: Calendar,
    },
    interviewed: {
      label: "Interviewed",
      color: "bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 border-indigo-500/20",
      icon: Briefcase,
    },
    offer_received: {
      label: "Offer Received",
      color: "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/20",
      icon: CheckCircle2,
    },
    accepted: {
      label: "Accepted",
      color: "bg-green-500/10 text-green-600 dark:text-green-400 border-green-500/20",
      icon: CheckCircle2,
    },
    rejected: {
      label: "Rejected",
      color: "bg-red-500/10 text-red-600 dark:text-red-400 border-red-500/20",
      icon: XCircle,
    },
    withdrawn: {
      label: "Withdrawn",
      color: "bg-gray-500/10 text-gray-600 dark:text-gray-400 border-gray-500/20",
      icon: Ban,
    },
  };

  const config = statusConfig[status];
  const Icon = config.icon;

  return (
    <Badge variant="outline" className={`${config.color} ${className}`}>
      <Icon className="h-3 w-3 mr-1" />
      {config.label}
    </Badge>
  );
};
