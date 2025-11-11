import { motion } from "framer-motion";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { TrendingUp, Lightbulb, Target, DollarSign, Calendar } from "lucide-react";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";

interface InsightCardProps {
  icon: React.ReactNode;
  title: string;
  value: string;
  subtitle: string;
  trend?: "up" | "down";
  trendValue?: string;
  color: string;
  delay: number;
}

const InsightCard = ({
  icon,
  title,
  value,
  subtitle,
  trend,
  trendValue,
  color,
  delay,
}: InsightCardProps) => (
  <motion.div
    initial={{ opacity: 0, scale: 0.9 }}
    animate={{ opacity: 1, scale: 1 }}
    transition={{ delay }}
    whileHover={{ scale: 1.05 }}
    className={`p-4 rounded-xl border ${color} backdrop-blur-sm`}
  >
    <div className="flex items-start gap-3">
      <div className="p-2 rounded-lg bg-background/50">{icon}</div>
      <div className="flex-1 space-y-1">
        <p className="text-xs font-medium opacity-70">{title}</p>
        <p className="text-2xl font-bold">{value}</p>
        <p className="text-xs opacity-70">{subtitle}</p>
        {trend && trendValue && (
          <div className="flex items-center gap-1 text-xs">
            <TrendingUp
              className={`h-3 w-3 ${trend === "up" ? "text-green-500" : "text-red-500 rotate-180"}`}
            />
            <span className={trend === "up" ? "text-green-500" : "text-red-500"}>
              {trendValue}
            </span>
          </div>
        )}
      </div>
    </div>
  </motion.div>
);

export const FinancialInsights = () => {
  const savingsGoal = {
    target: 5000,
    current: 1247.5,
    progress: (1247.5 / 5000) * 100,
  };

  return (
    <Card className="shadow-md border-primary/20">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <div className="p-2 rounded-lg bg-primary/10">
            <Lightbulb className="h-5 w-5 text-primary" />
          </div>
          Financial Insights
        </CardTitle>
        <CardDescription>Smart analytics and personalized recommendations</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Insights Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <InsightCard
            icon={<TrendingUp className="h-5 w-5 text-green-500" />}
            title="Earning Velocity"
            value="+23%"
            subtitle="vs last period"
            trend="up"
            trendValue="+$450"
            color="bg-green-500/5 border-green-500/20"
            delay={0.1}
          />
          <InsightCard
            icon={<DollarSign className="h-5 w-5 text-blue-500" />}
            title="Avg per Shift"
            value="$148"
            subtitle="Up from $135"
            trend="up"
            trendValue="+9.6%"
            color="bg-blue-500/5 border-blue-500/20"
            delay={0.2}
          />
          <InsightCard
            icon={<Calendar className="h-5 w-5 text-purple-500" />}
            title="Peak Day"
            value="Saturday"
            subtitle="Earn 23% more"
            color="bg-purple-500/5 border-purple-500/20"
            delay={0.3}
          />
          <InsightCard
            icon={<Target className="h-5 w-5 text-amber-500" />}
            title="Projected (Month)"
            value="$2,840"
            subtitle="Based on current pace"
            trend="up"
            trendValue="On track"
            color="bg-amber-500/5 border-amber-500/20"
            delay={0.4}
          />
        </div>

        {/* Smart Tips */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="p-4 rounded-xl bg-gradient-to-r from-primary/10 to-accent/10 border border-primary/20"
        >
          <div className="flex items-start gap-3">
            <div className="p-2 rounded-lg bg-primary/20">
              <Lightbulb className="h-5 w-5 text-primary" />
            </div>
            <div className="flex-1 space-y-2">
              <h4 className="font-semibold text-sm">💡 Optimization Tip</h4>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Working 2 more shifts per week could increase your monthly earnings by{" "}
                <span className="font-bold text-primary">$576</span>. You typically earn
                23% more on weekends!
              </p>
            </div>
          </div>
        </motion.div>

        {/* Savings Goal Tracker */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="space-y-3 p-4 rounded-xl bg-card border"
        >
          <div className="flex items-center justify-between">
            <div>
              <h4 className="font-semibold">Savings Goal</h4>
              <p className="text-xs text-muted-foreground">
                Track your progress toward your target
              </p>
            </div>
            <Badge className="bg-primary/20 text-primary border-primary/30">
              {savingsGoal.progress.toFixed(0)}%
            </Badge>
          </div>
          <div className="space-y-2">
            <div className="flex items-baseline justify-between">
              <span className="text-2xl font-bold">
                ${savingsGoal.current.toLocaleString()}
              </span>
              <span className="text-sm text-muted-foreground">
                of ${savingsGoal.target.toLocaleString()}
              </span>
            </div>
            <Progress value={savingsGoal.progress} className="h-3" />
            <p className="text-xs text-muted-foreground">
              ${(savingsGoal.target - savingsGoal.current).toFixed(2)} remaining
            </p>
          </div>
        </motion.div>

        {/* Tax Estimation */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
          className="p-4 rounded-xl bg-amber-500/5 border border-amber-500/20"
        >
          <div className="flex items-start gap-3">
            <div className="p-2 rounded-lg bg-amber-500/20">
              <DollarSign className="h-5 w-5 text-amber-600 dark:text-amber-400" />
            </div>
            <div className="flex-1 space-y-1">
              <h4 className="font-semibold text-sm">Tax Estimation</h4>
              <p className="text-sm text-muted-foreground">
                Estimated quarterly tax: <span className="font-bold">~$420</span>
              </p>
              <p className="text-xs text-muted-foreground">
                Based on your earnings as an independent contractor
              </p>
            </div>
          </div>
        </motion.div>
      </CardContent>
    </Card>
  );
};
