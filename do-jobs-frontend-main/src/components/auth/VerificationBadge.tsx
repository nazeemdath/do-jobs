import React from "react";
import { CheckCircle, Clock, XCircle, Star } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

type VerificationType = "email" | "phone" | "document" | "pending" | "none";

interface VerificationBadgeProps {
  type: VerificationType;
  verified: boolean;
  className?: string;
}

export const VerificationBadge: React.FC<VerificationBadgeProps> = ({
  type,
  verified,
  className,
}) => {
  const getIcon = () => {
    if (verified) {
      if (type === "document") {
        return <Star className="h-3 w-3 mr-1" />;
      }
      return <CheckCircle className="h-3 w-3 mr-1" />;
    }
    if (type === "pending") {
      return <Clock className="h-3 w-3 mr-1" />;
    }
    return <XCircle className="h-3 w-3 mr-1" />;
  };

  const getLabel = () => {
    if (verified) {
      return `${type.charAt(0).toUpperCase() + type.slice(1)} Verified`;
    }
    if (type === "pending") {
      return "Verification Pending";
    }
    return "Not Verified";
  };

  const getVariant = () => {
    if (verified) return "default";
    if (type === "pending") return "secondary";
    return "outline";
  };

  return (
    <Badge
      variant={getVariant()}
      className={cn(
        "text-xs",
        verified && type === "document" && "bg-yellow-500 hover:bg-yellow-600",
        verified && type !== "document" && "bg-green-600 hover:bg-green-700",
        type === "pending" && "bg-yellow-100 text-yellow-800 border-yellow-300",
        !verified && type !== "pending" && "text-muted-foreground",
        className
      )}
    >
      {getIcon()}
      {getLabel()}
    </Badge>
  );
};
