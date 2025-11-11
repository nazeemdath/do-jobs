import { motion } from "framer-motion";
import { TrendingUp, Target, Zap, Calendar } from "lucide-react";
import CountUp from "react-countup";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

interface WalletHeroProps {
  balance: number;
  monthlyEarnings: number;
  avgPerShift: number;
  streak: number;
  financialHealthScore: number;
  onRequestPayout: () => void;
  onViewSchedule: () => void;
  onSetGoals: () => void;
}

export const WalletHero = ({
  balance,
  monthlyEarnings,
  avgPerShift,
  streak,
  financialHealthScore,
  onRequestPayout,
  onViewSchedule,
  onSetGoals,
}: WalletHeroProps) => {
  const getHealthColor = (score: number) => {
    if (score >= 80) return "from-green-500 to-emerald-600";
    if (score >= 60) return "from-amber-500 to-yellow-600";
    return "from-orange-500 to-red-600";
  };

  const getHealthLabel = (score: number) => {
    if (score >= 80) return "Excellent";
    if (score >= 60) return "Good";
    return "Fair";
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="relative overflow-hidden rounded-3xl p-8 backdrop-blur-xl bg-gradient-to-br from-primary/90 via-accent/90 to-primary-dark/90 text-primary-foreground shadow-2xl"
    >
      {/* Animated Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-primary-foreground to-transparent animate-pulse" />
      </div>

      {/* Content */}
      <div className="relative z-10 space-y-6">
        {/* Top Row: Financial Health & Streak */}
        <div className="flex flex-wrap items-start justify-between gap-4">
          <motion.div
            whileHover={{ scale: 1.05 }}
            className="flex items-center gap-3 px-4 py-2 rounded-full bg-primary-foreground/10 backdrop-blur-sm border border-primary-foreground/20"
          >
            <div className={`w-12 h-12 rounded-full bg-gradient-to-br ${getHealthColor(financialHealthScore)} flex items-center justify-center shadow-lg`}>
              <span className="text-xl font-bold">{financialHealthScore}</span>
            </div>
            <div>
              <p className="text-xs opacity-80">Financial Health</p>
              <p className="text-sm font-bold">{getHealthLabel(financialHealthScore)}</p>
            </div>
          </motion.div>

          <motion.div
            whileHover={{ scale: 1.05 }}
            className="flex items-center gap-2 px-4 py-2 rounded-full bg-amber-500/20 backdrop-blur-sm border border-amber-400/30"
          >
            <Zap className="h-5 w-5 text-amber-400" />
            <div>
              <p className="text-xs opacity-80">{streak} Day Streak</p>
              <p className="text-sm font-bold">🔥 Keep it up!</p>
            </div>
          </motion.div>
        </div>

        {/* Main Balance Display */}
        <div className="text-center space-y-2">
          <p className="text-sm opacity-80 font-medium">Total Available Balance</p>
          <motion.h1
            initial={{ scale: 0.5, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.2, type: "spring", stiffness: 100 }}
            className="text-6xl md:text-7xl font-bold tracking-tight"
          >
            $<CountUp end={balance} decimals={2} duration={1.5} separator="," />
          </motion.h1>
          <div className="flex items-center justify-center gap-2 text-sm">
            <TrendingUp className="h-4 w-4 text-green-400" />
            <span>+12.5% from last month</span>
          </div>
        </div>

        {/* Quick Stats Carousel */}
        <div className="grid grid-cols-2 gap-4">
          <motion.div
            whileHover={{ scale: 1.02 }}
            className="p-4 rounded-xl bg-primary-foreground/10 backdrop-blur-sm border border-primary-foreground/20"
          >
            <p className="text-xs opacity-80 mb-1">This Month</p>
            <p className="text-2xl font-bold">
              $<CountUp end={monthlyEarnings} duration={1} separator="," />
            </p>
          </motion.div>
          <motion.div
            whileHover={{ scale: 1.02 }}
            className="p-4 rounded-xl bg-primary-foreground/10 backdrop-blur-sm border border-primary-foreground/20"
          >
            <p className="text-xs opacity-80 mb-1">Avg per Shift</p>
            <p className="text-2xl font-bold">
              $<CountUp end={avgPerShift} decimals={2} duration={1} />
            </p>
          </motion.div>
        </div>

        {/* Quick Actions */}
        <div className="flex flex-wrap gap-3">
          <Button
            onClick={onRequestPayout}
            className="flex-1 min-w-[140px] bg-primary-foreground text-primary hover:bg-primary-foreground/90 font-semibold shadow-lg"
            size="lg"
          >
            Request Payout
          </Button>
          <Button
            onClick={onViewSchedule}
            variant="outline"
            className="flex-1 min-w-[140px] border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10"
            size="lg"
          >
            <Calendar className="h-4 w-4 mr-2" />
            Pay Schedule
          </Button>
          <Button
            onClick={onSetGoals}
            variant="outline"
            className="flex-1 min-w-[140px] border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10"
            size="lg"
          >
            <Target className="h-4 w-4 mr-2" />
            Set Goals
          </Button>
        </div>

        {/* Achievement Badges */}
        <div className="flex flex-wrap gap-2">
          <Badge className="bg-primary-foreground/20 text-primary-foreground border-primary-foreground/30">
            🎯 First $1000
          </Badge>
          <Badge className="bg-primary-foreground/20 text-primary-foreground border-primary-foreground/30">
            ⭐ 50 Shifts
          </Badge>
          <Badge className="bg-primary-foreground/20 text-primary-foreground border-primary-foreground/30">
            🔥 Top Performer
          </Badge>
        </div>
      </div>
    </motion.div>
  );
};
