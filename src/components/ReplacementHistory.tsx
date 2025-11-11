import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ArrowLeftRight, CheckCircle, User, MessageSquare, Clock } from "lucide-react";
import { ReplacementInfo } from "@/lib/mockData";

interface ReplacementHistoryProps {
  replacementInfo: ReplacementInfo;
}

export function ReplacementHistory({ replacementInfo }: ReplacementHistoryProps) {
  const formatDateTime = (dateTime?: string) => {
    if (!dateTime) return "N/A";
    const date = new Date(dateTime);
    return date.toLocaleString('en-US', { 
      month: 'short', 
      day: 'numeric', 
      hour: '2-digit', 
      minute: '2-digit' 
    });
  };

  return (
    <Card className="bg-accent/50 border-primary/20">
      <CardContent className="p-4">
        <div className="flex items-center gap-2 mb-3">
          <ArrowLeftRight className="h-4 w-4 text-primary" />
          <h4 className="font-semibold text-sm">Replacement Timeline</h4>
        </div>
        
        <div className="space-y-3 ml-6">
          {/* Original Assignment */}
          <div className="flex gap-3 items-start relative">
            <div className="absolute left-[-20px] top-2 w-3 h-3 rounded-full bg-muted border-2 border-background" />
            <div className="flex-1">
              <div className="flex items-center gap-2">
                <User className="h-3 w-3 text-muted-foreground" />
                <span className="text-sm font-medium">Original DOER</span>
              </div>
              <p className="text-sm text-muted-foreground">{replacementInfo.originalDoerName}</p>
            </div>
          </div>

          {/* Replacement Request */}
          <div className="flex gap-3 items-start relative">
            <div className="absolute left-[-20px] top-2 w-3 h-3 rounded-full bg-yellow-500 border-2 border-background" />
            <div className="flex-1">
              <div className="flex items-center gap-2">
                <MessageSquare className="h-3 w-3 text-yellow-600" />
                <span className="text-sm font-medium">Replacement Requested</span>
              </div>
              <p className="text-xs text-muted-foreground">
                By {replacementInfo.requestedBy} on {replacementInfo.replacementDate} at {replacementInfo.replacementTime}
              </p>
              <p className="text-xs text-muted-foreground mt-1">
                <span className="font-medium">Reason:</span> {replacementInfo.replacementReason}
              </p>
            </div>
          </div>

          {/* Approval */}
          {replacementInfo.replacementStatus === "approved" && replacementInfo.approvalDate && (
            <div className="flex gap-3 items-start relative">
              <div className="absolute left-[-20px] top-2 w-3 h-3 rounded-full bg-success border-2 border-background" />
              <div className="flex-1">
                <div className="flex items-center gap-2">
                  <CheckCircle className="h-3 w-3 text-success" />
                  <span className="text-sm font-medium">Approved</span>
                </div>
                <p className="text-xs text-muted-foreground">
                  By {replacementInfo.approvedBy} on {formatDateTime(replacementInfo.approvalDate)}
                </p>
              </div>
            </div>
          )}

          {/* Pending Status */}
          {replacementInfo.replacementStatus === "pending" && (
            <div className="flex gap-3 items-start relative">
              <div className="absolute left-[-20px] top-2 w-3 h-3 rounded-full bg-yellow-500 border-2 border-background animate-pulse" />
              <div className="flex-1">
                <div className="flex items-center gap-2">
                  <Clock className="h-3 w-3 text-yellow-600" />
                  <span className="text-sm font-medium">Pending Approval</span>
                </div>
                <p className="text-xs text-muted-foreground">
                  Waiting for admin/manager approval
                </p>
              </div>
            </div>
          )}

          {/* Replacement DOER */}
          <div className="flex gap-3 items-start relative">
            <div className="absolute left-[-20px] top-2 w-3 h-3 rounded-full bg-primary border-2 border-background" />
            <div className="flex-1">
              <div className="flex items-center gap-2">
                <User className="h-3 w-3 text-primary" />
                <span className="text-sm font-medium">Replacement DOER</span>
              </div>
              <p className="text-sm font-semibold text-primary">{replacementInfo.replacementDoerName}</p>
            </div>
          </div>
        </div>

        {/* Notes */}
        {replacementInfo.notes && (
          <div className="mt-4 p-3 bg-background rounded-md border">
            <p className="text-xs font-medium mb-1">Notes:</p>
            <p className="text-xs text-muted-foreground">{replacementInfo.notes}</p>
          </div>
        )}

        {/* Status Badge */}
        <div className="mt-4 flex items-center gap-2">
          <span className="text-xs text-muted-foreground">Status:</span>
          <Badge 
            variant={replacementInfo.replacementStatus === "approved" ? "default" : "secondary"}
            className={
              replacementInfo.replacementStatus === "approved" 
                ? "bg-success text-white" 
                : "bg-yellow-100 text-yellow-700"
            }
          >
            {replacementInfo.replacementStatus.charAt(0).toUpperCase() + replacementInfo.replacementStatus.slice(1)}
          </Badge>
        </div>
      </CardContent>
    </Card>
  );
}
