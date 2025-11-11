import React from "react";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

type ContractStatus = "open" | "assigned" | "in_progress" | "completed";

interface ContractStatusBadgeProps {
  status: ContractStatus;
  className?: string;
}

export const ContractStatusBadge: React.FC<ContractStatusBadgeProps> = ({
  status,
  className,
}) => {
  const statusConfig = {
    open: {
      label: "Open",
      variant: "default" as const,
      className: "bg-green-600 hover:bg-green-700 text-white",
    },
    assigned: {
      label: "Assigned",
      variant: "secondary" as const,
      className: "bg-blue-600 hover:bg-blue-700 text-white",
    },
    in_progress: {
      label: "In Progress",
      variant: "default" as const,
      className: "bg-orange-600 hover:bg-orange-700 text-white",
    },
    completed: {
      label: "Completed",
      variant: "outline" as const,
      className: "bg-muted text-muted-foreground",
    },
  };

  const config = statusConfig[status];

  return (
    <Badge
      variant={config.variant}
      className={cn(config.className, className)}
    >
      {config.label}
    </Badge>
  );
};
