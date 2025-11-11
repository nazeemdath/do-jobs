import { Badge } from "@/components/ui/badge";
import { UserX, UserCheck, Clock } from "lucide-react";
import { ReplacementInfo } from "@/lib/mockData";

interface ReplacementBadgeProps {
  type: "was-replaced" | "is-replacement" | "pending-replacement";
  replacementInfo?: ReplacementInfo;
}

export function ReplacementBadge({ type, replacementInfo }: ReplacementBadgeProps) {
  if (type === "was-replaced") {
    return (
      <Badge variant="destructive" className="bg-red-100 text-red-700 border-red-200">
        <UserX className="mr-1 h-3 w-3" />
        Replaced
      </Badge>
    );
  }

  if (type === "is-replacement") {
    return (
      <Badge className="bg-blue-100 text-blue-700 border-blue-200">
        <UserCheck className="mr-1 h-3 w-3" />
        {replacementInfo ? `Replacing ${replacementInfo.originalDoerName}` : "Replacement"}
      </Badge>
    );
  }

  if (type === "pending-replacement") {
    return (
      <Badge variant="secondary" className="bg-yellow-100 text-yellow-700 border-yellow-200">
        <Clock className="mr-1 h-3 w-3" />
        Pending Replacement
      </Badge>
    );
  }

  return null;
}
