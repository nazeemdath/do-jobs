import { motion } from "framer-motion";
import { PointsActivity } from "@/types/rewards";
import { formatDistanceToNow } from "date-fns";
import { Badge } from "@/components/ui/badge";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Sparkles, Award, Users, TrendingUp, Gift } from "lucide-react";

interface PointsActivityFeedProps {
  activities: PointsActivity[];
}

const getActivityIcon = (type: string) => {
  switch (type) {
    case "shift_complete":
      return <Award className="h-4 w-4" />;
    case "good_feedback_received":
      return <TrendingUp className="h-4 w-4" />;
    case "referral":
      return <Users className="h-4 w-4" />;
    case "streak":
      return <Sparkles className="h-4 w-4" />;
    default:
      return <Gift className="h-4 w-4" />;
  }
};

const getActivityColor = (type: string) => {
  switch (type) {
    case "shift_complete":
      return "text-blue-500 bg-blue-500/10 border-blue-500/20";
    case "good_feedback_received":
      return "text-green-500 bg-green-500/10 border-green-500/20";
    case "referral":
      return "text-purple-500 bg-purple-500/10 border-purple-500/20";
    case "streak":
      return "text-amber-500 bg-amber-500/10 border-amber-500/20";
    default:
      return "text-primary bg-primary/10 border-primary/20";
  }
};

export const PointsActivityFeed = ({ activities }: PointsActivityFeedProps) => {
  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold flex items-center gap-2">
          <Sparkles className="h-5 w-5 text-amber-500" />
          Recent Activity
        </h3>
        <Badge variant="secondary" className="text-xs">
          Last 7 days
        </Badge>
      </div>

      <ScrollArea className="h-[400px] pr-4">
        <div className="space-y-3">
          {activities.map((activity, index) => (
            <motion.div
              key={activity.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
              className="group relative p-4 rounded-xl border bg-card hover:shadow-md transition-all duration-200"
            >
              {/* Timeline Connector */}
              {index < activities.length - 1 && (
                <div className="absolute left-8 top-14 w-0.5 h-6 bg-border" />
              )}

              <div className="flex gap-4">
                {/* Icon */}
                <motion.div
                  whileHover={{ scale: 1.1, rotate: 5 }}
                  className={`flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center border ${getActivityColor(activity.type)}`}
                >
                  {getActivityIcon(activity.type)}
                </motion.div>

                {/* Content */}
                <div className="flex-1 space-y-2">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <p className="font-medium text-sm leading-snug">
                        {activity.description}
                      </p>
                      {activity.relatedJob && (
                        <p className="text-xs text-muted-foreground mt-1">
                          {activity.relatedJob}
                        </p>
                      )}
                      {activity.employerName && (
                        <p className="text-xs text-muted-foreground">
                          at {activity.employerName}
                        </p>
                      )}
                    </div>
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ delay: index * 0.1 + 0.2, type: "spring" }}
                      className="flex-shrink-0"
                    >
                      <Badge className="bg-amber-500/20 text-amber-600 dark:text-amber-400 border-amber-500/30 font-bold">
                        +{activity.points}
                      </Badge>
                    </motion.div>
                  </div>

                  {/* Breakdown */}
                  {activity.breakdown && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      transition={{ delay: index * 0.1 + 0.3 }}
                      className="space-y-1 pt-2 border-t"
                    >
                      {activity.breakdown.map((item, idx) => (
                        <div
                          key={idx}
                          className="flex items-center justify-between text-xs"
                        >
                          <span className="text-muted-foreground">
                            {item.reason}
                          </span>
                          <span className="font-medium text-amber-600 dark:text-amber-400">
                            +{item.points}
                          </span>
                        </div>
                      ))}
                    </motion.div>
                  )}

                  {/* Timestamp */}
                  <p className="text-xs text-muted-foreground">
                    {formatDistanceToNow(new Date(activity.date), {
                      addSuffix: true,
                    })}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </ScrollArea>
    </div>
  );
};
