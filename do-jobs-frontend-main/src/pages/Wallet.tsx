import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowUpRight, ArrowDownLeft, Wallet as WalletIcon, TrendingUp, ChevronDown, Target, Trophy, Gift, Users, Clock, ChevronUp } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";
import { ChartContainer, ChartTooltip } from "@/components/ui/chart";
import { Bar, BarChart, CartesianGrid, XAxis, YAxis } from "recharts";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";
import { calculateTier, getNextTier, getTierProgress } from "@/lib/rewardsUtils";
import { samplePointsActivities } from "@/data/samplePointsActivities";
import { TierProgressRing } from "@/components/wallet/TierProgressRing";
import { PointsActivityFeed } from "@/components/wallet/PointsActivityFeed";
import { WeeklyChallenges } from "@/components/wallet/WeeklyChallenges";
import { FinancialInsights } from "@/components/wallet/FinancialInsights";
import { ReferralCenter } from "@/components/wallet/ReferralCenter";
import { cn } from "@/lib/utils";

interface Transaction {
  id: string;
  type: "incoming" | "withdrawal";
  description: string;
  amount: number;
  date: string;
  status: "completed" | "pending" | "processing";
}

const Wallet = () => {
  const navigate = useNavigate();
  const [earningsTimeframe, setEarningsTimeframe] = useState<"7days" | "1month" | "3months">("7days");
  const [challengesOpen, setChallengesOpen] = useState(false);
  const [insightsOpen, setInsightsOpen] = useState(false);
  const [savingsOpen, setSavingsOpen] = useState(false);
  const [referralOpen, setReferralOpen] = useState(false);
  
  // Payment history filters
  const [transactionTypeFilter, setTransactionTypeFilter] = useState<"all" | "incoming" | "withdrawal">("all");
  const [transactionStatusFilter, setTransactionStatusFilter] = useState<"all" | "completed" | "pending" | "processing">("all");

  // Wallet Data
  const balance = 1247.50;
  const monthlyEarnings = 2840;
  const avgPerShift = 148;
  const financialHealthScore = 87;

  // Points & Rewards
  const doRewardPoints = 3450;
  const currentTier = calculateTier(doRewardPoints);
  const nextTier = getNextTier(currentTier.name);
  const tierProgress = getTierProgress(doRewardPoints);

  // Earnings chart data (last 7 days)
  const earningsData7Days = [
    { date: "Oct 22", amount: 120, shifts: 1 },
    { date: "Oct 23", amount: 185, shifts: 2 },
    { date: "Oct 24", amount: 95, shifts: 1 },
    { date: "Oct 25", amount: 176, shifts: 2 },
    { date: "Oct 26", amount: 145, shifts: 1 },
    { date: "Oct 27", amount: 210, shifts: 2 },
    { date: "Oct 28", amount: 148, shifts: 1 },
  ];

  // Earnings chart data (last 1 month - weekly aggregates)
  const earningsData1Month = [
    { date: "Week 1", amount: 580, shifts: 6 },
    { date: "Week 2", amount: 720, shifts: 8 },
    { date: "Week 3", amount: 650, shifts: 7 },
    { date: "Week 4", amount: 890, shifts: 9 },
  ];

  // Earnings chart data (last 3 months)
  const earningsData3Months = [
    { date: "Aug", amount: 2150, shifts: 28 },
    { date: "Sep", amount: 2580, shifts: 32 },
    { date: "Oct", amount: 2840, shifts: 30 },
  ];

  const getEarningsData = () => {
    switch (earningsTimeframe) {
      case "7days": return earningsData7Days;
      case "1month": return earningsData1Month;
      case "3months": return earningsData3Months;
      default: return earningsData7Days;
    }
  };

  const earningsData = getEarningsData();
  
  // Calculate summary statistics
  const totalEarnings = earningsData.reduce((sum, item) => sum + item.amount, 0);
  const averageEarnings = totalEarnings / earningsData.length;
  const highestEarning = Math.max(...earningsData.map(item => item.amount));
  const totalShifts = earningsData.reduce((sum, item) => sum + item.shifts, 0);

  const chartConfig = {
    amount: {
      label: "Earnings",
      color: "hsl(var(--primary))",
    },
    shifts: {
      label: "Shifts",
      color: "hsl(var(--accent))",
    },
  };

  const transactions: Transaction[] = [
    {
      id: "1",
      type: "incoming",
      description: "Payment from Fashion Outlet Mall",
      amount: 148.00,
      date: "2025-10-28",
      status: "completed",
    },
    {
      id: "2",
      type: "incoming",
      description: "Payment from QuickShip Logistics",
      amount: 176.00,
      date: "2025-10-25",
      status: "completed",
    },
    {
      id: "3",
      type: "withdrawal",
      description: "Bank Transfer to ****4532",
      amount: -500.00,
      date: "2025-10-20",
      status: "completed",
    },
    {
      id: "4",
      type: "incoming",
      description: "Payment from City Cafe",
      amount: 128.00,
      date: "2025-10-18",
      status: "completed",
    },
    {
      id: "5",
      type: "incoming",
      description: "Payment from Premier Events",
      amount: 325.00,
      date: "2025-11-01",
      status: "pending",
    },
    {
      id: "6",
      type: "withdrawal",
      description: "Bank Transfer to ****4532",
      amount: -300.00,
      date: "2025-10-15",
      status: "completed",
    },
  ];

  // Calculate additional metrics (must be after transactions and earningsData7Days are declared)
  const pendingPayments = transactions
    .filter(t => t.status === "pending")
    .reduce((sum, t) => sum + t.amount, 0);
  
  const thisWeekEarnings = earningsData7Days.reduce((sum, day) => sum + day.amount, 0);
  const totalShiftsCompleted = 127; // Mock data - would come from actual assignments

  // Filter transactions based on selected filters
  const filteredTransactions = transactions.filter(transaction => {
    const typeMatch = transactionTypeFilter === "all" || transaction.type === transactionTypeFilter;
    const statusMatch = transactionStatusFilter === "all" || transaction.status === transactionStatusFilter;
    return typeMatch && statusMatch;
  });

  const handleWithdraw = () => {
    navigate("/wallet/withdraw");
  };

  const formatDate = (dateStr: string) => {
    return new Date(dateStr + 'T00:00:00').toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    });
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "completed":
        return "bg-green-500/10 text-green-500";
      case "pending":
        return "bg-yellow-500/10 text-yellow-500";
      case "processing":
        return "bg-blue-500/10 text-blue-500";
      default:
        return "bg-muted text-muted-foreground";
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-muted/20 to-background relative overflow-hidden">
      {/* Ambient background effects */}
      <div className="fixed inset-0 -z-10">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary/5 rounded-full blur-3xl animate-pulse" style={{ animationDuration: '8s' }} />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-accent/5 rounded-full blur-3xl animate-pulse" style={{ animationDuration: '10s', animationDelay: '2s' }} />
      </div>
      
      <div className="max-w-7xl mx-auto p-4 md:p-6 lg:p-8 space-y-6 relative z-10">
        {/* Hero Balance Card - Premium Design */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="relative"
        >
          {/* Floating background elements */}
          <div className="absolute -top-24 -right-24 w-96 h-96 bg-primary/20 rounded-full blur-3xl" />
          <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-accent/20 rounded-full blur-3xl" />
          
          <Card className="border-0 shadow-2xl overflow-hidden relative backdrop-blur-xl bg-gradient-to-br from-card/95 via-card/98 to-card">
            {/* Animated gradient overlay */}
            <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-accent/5 animate-pulse" style={{ animationDuration: '8s' }} />
            
            {/* Subtle pattern overlay */}
            <div className="absolute inset-0 opacity-[0.015]" style={{ backgroundImage: 'radial-gradient(circle at 1px 1px, currentColor 1px, transparent 0)', backgroundSize: '24px 24px' }} />
            
            <CardContent className="p-8 md:p-10 relative z-10">
              {/* Header section with balance */}
              <div className="flex items-start justify-between mb-10">
                <div className="space-y-3">
                  <div className="flex items-center gap-3">
                    <div className="relative">
                      <div className="absolute inset-0 bg-primary/20 blur-xl rounded-full" />
                      <div className="relative p-2.5 bg-gradient-to-br from-primary/10 to-accent/10 rounded-2xl border border-primary/20 backdrop-blur">
                        <WalletIcon className="h-6 w-6 text-primary" />
                      </div>
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground font-medium uppercase tracking-wider">Available Balance</p>
                      <div className="flex items-baseline gap-2 mt-1">
                        <motion.h1 
                          className="text-5xl md:text-6xl font-bold bg-gradient-to-br from-foreground via-foreground to-foreground/70 bg-clip-text text-transparent"
                          initial={{ scale: 0.9 }}
                          animate={{ scale: 1 }}
                          transition={{ duration: 0.5, ease: "easeOut" }}
                        >
                          ${balance.toFixed(2)}
                        </motion.h1>
                        <motion.div
                          initial={{ opacity: 0, x: -10 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: 0.3 }}
                          className="flex items-center gap-1 px-2 py-1 rounded-full bg-green-500/10 border border-green-500/20"
                        >
                          <TrendingUp className="h-3 w-3 text-green-600 dark:text-green-400" />
                          <span className="text-xs font-semibold text-green-600 dark:text-green-400">+12%</span>
                        </motion.div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Quick actions */}
                <div className="flex gap-2">
                  <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                    <Button
                      onClick={handleWithdraw}
                      size="lg"
                      className="bg-gradient-to-r from-primary via-primary to-primary/90 hover:from-primary/90 hover:via-primary/80 hover:to-primary/70 text-primary-foreground shadow-lg hover:shadow-xl transition-all font-semibold"
                    >
                      <ArrowUpRight className="h-4 w-4 mr-2" />
                      Withdraw
                    </Button>
                  </motion.div>
                </div>
              </div>

              {/* Metrics Grid - Glass morphism cards */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {/* Pending Payments */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 }}
                  whileHover={{ y: -4 }}
                  className="group relative"
                >
                  <div className="absolute inset-0 bg-gradient-to-br from-amber-500/20 to-orange-500/10 rounded-2xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity" />
                  <div className="relative p-5 rounded-2xl bg-gradient-to-br from-card/80 to-card/40 backdrop-blur-xl border border-border/50 group-hover:border-amber-500/30 transition-all shadow-lg">
                    <div className="flex items-center justify-between mb-3">
                      <div className="p-2.5 rounded-xl bg-gradient-to-br from-amber-500/15 to-orange-500/10 group-hover:from-amber-500/25 group-hover:to-orange-500/15 transition-colors">
                        <Clock className="h-5 w-5 text-amber-600 dark:text-amber-400" />
                      </div>
                      {pendingPayments > 0 && (
                        <div className="px-2 py-0.5 rounded-full bg-amber-500/20 border border-amber-500/30">
                          <span className="text-xs font-semibold text-amber-600 dark:text-amber-400">Pending</span>
                        </div>
                      )}
                    </div>
                    <p className="text-xs text-muted-foreground font-medium uppercase tracking-wider mb-2">Pending Payments</p>
                    <div className="flex items-baseline gap-2">
                      <p className="text-3xl font-bold">${pendingPayments.toFixed(2)}</p>
                    </div>
                    <p className="text-xs text-muted-foreground mt-2">Processing soon</p>
                  </div>
                </motion.div>

                {/* This Week Earnings */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 }}
                  whileHover={{ y: -4 }}
                  className="group relative"
                >
                  <div className="absolute inset-0 bg-gradient-to-br from-green-500/20 to-emerald-500/10 rounded-2xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity" />
                  <div className="relative p-5 rounded-2xl bg-gradient-to-br from-card/80 to-card/40 backdrop-blur-xl border border-border/50 group-hover:border-green-500/30 transition-all shadow-lg">
                    <div className="flex items-center justify-between mb-3">
                      <div className="p-2.5 rounded-xl bg-gradient-to-br from-green-500/15 to-emerald-500/10 group-hover:from-green-500/25 group-hover:to-emerald-500/15 transition-colors">
                        <TrendingUp className="h-5 w-5 text-green-600 dark:text-green-400" />
                      </div>
                      <div className="flex items-center gap-1">
                        <div className="w-1 h-4 bg-green-500/30 rounded-full" />
                        <div className="w-1 h-6 bg-green-500/50 rounded-full" />
                        <div className="w-1 h-8 bg-green-500/70 rounded-full" />
                        <div className="w-1 h-10 bg-green-500 rounded-full" />
                      </div>
                    </div>
                    <p className="text-xs text-muted-foreground font-medium uppercase tracking-wider mb-2">This Week</p>
                    <div className="flex items-baseline gap-2">
                      <p className="text-3xl font-bold">${thisWeekEarnings.toFixed(2)}</p>
                      <span className="text-sm text-green-600 dark:text-green-400 font-medium">+18%</span>
                    </div>
                    <p className="text-xs text-muted-foreground mt-2">Last 7 days</p>
                  </div>
                </motion.div>

                {/* Financial Health */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 }}
                  whileHover={{ y: -4 }}
                  className="group relative"
                >
                  <div className="absolute inset-0 bg-gradient-to-br from-blue-500/20 to-cyan-500/10 rounded-2xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity" />
                  <div className="relative p-5 rounded-2xl bg-gradient-to-br from-card/80 to-card/40 backdrop-blur-xl border border-border/50 group-hover:border-blue-500/30 transition-all shadow-lg">
                    <div className="flex items-center justify-between mb-3">
                      <div className="p-2.5 rounded-xl bg-gradient-to-br from-blue-500/15 to-cyan-500/10 group-hover:from-blue-500/25 group-hover:to-cyan-500/15 transition-colors">
                        <Target className="h-5 w-5 text-blue-600 dark:text-blue-400" />
                      </div>
                      <div className="relative w-12 h-12">
                        <svg className="transform -rotate-90 w-12 h-12">
                          <circle cx="24" cy="24" r="20" stroke="currentColor" strokeWidth="4" fill="none" className="text-blue-500/20" />
                          <circle 
                            cx="24" 
                            cy="24" 
                            r="20" 
                            stroke="currentColor" 
                            strokeWidth="4" 
                            fill="none" 
                            strokeDasharray={`${2 * Math.PI * 20}`}
                            strokeDashoffset={`${2 * Math.PI * 20 * (1 - financialHealthScore / 100)}`}
                            className="text-blue-500 transition-all duration-1000"
                            strokeLinecap="round"
                          />
                        </svg>
                        <span className="absolute inset-0 flex items-center justify-center text-xs font-bold text-blue-600 dark:text-blue-400">{financialHealthScore}</span>
                      </div>
                    </div>
                    <p className="text-xs text-muted-foreground font-medium uppercase tracking-wider mb-2">Health Score</p>
                    <div className="flex items-baseline gap-2">
                      <p className="text-3xl font-bold">{financialHealthScore}</p>
                      <span className="text-lg text-muted-foreground/60">/100</span>
                    </div>
                    <p className="text-xs text-muted-foreground mt-2">{totalShiftsCompleted} shifts completed</p>
                  </div>
                </motion.div>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Earnings & Payment Tabs - Enhanced Design */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <Card className="border-border/50 shadow-lg backdrop-blur-sm bg-card/95">
            <Tabs defaultValue="history" className="w-full">
              <CardHeader className="pb-4">
                <TabsList className="grid w-full grid-cols-2 max-w-md h-11 p-1 bg-muted/50 backdrop-blur-sm">
                  <TabsTrigger 
                    value="history" 
                    className="data-[state=active]:bg-background data-[state=active]:shadow-md transition-all"
                  >
                    Payment History
                  </TabsTrigger>
                  <TabsTrigger 
                    value="overview"
                    className="data-[state=active]:bg-background data-[state=active]:shadow-md transition-all"
                  >
                    Earnings Overview
                  </TabsTrigger>
                </TabsList>
              </CardHeader>

              <TabsContent value="history">
                <CardContent>
                  <div className="flex flex-col gap-4 mb-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <h3 className="text-lg font-semibold">Recent Transactions</h3>
                        <p className="text-sm text-muted-foreground">Your payment activity</p>
                      </div>
                    </div>
                    
                    {/* Filters */}
                    <div className="flex flex-wrap gap-3">
                      <Select value={transactionTypeFilter} onValueChange={(value: "all" | "incoming" | "withdrawal") => setTransactionTypeFilter(value)}>
                        <SelectTrigger className="w-[160px]">
                          <SelectValue placeholder="Transaction Type" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="all">All Types</SelectItem>
                          <SelectItem value="incoming">Incoming</SelectItem>
                          <SelectItem value="withdrawal">Withdrawals</SelectItem>
                        </SelectContent>
                      </Select>

                      <Select value={transactionStatusFilter} onValueChange={(value: "all" | "completed" | "pending" | "processing") => setTransactionStatusFilter(value)}>
                        <SelectTrigger className="w-[160px]">
                          <SelectValue placeholder="Status" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="all">All Status</SelectItem>
                          <SelectItem value="completed">Completed</SelectItem>
                          <SelectItem value="pending">Pending</SelectItem>
                          <SelectItem value="processing">Processing</SelectItem>
                        </SelectContent>
                      </Select>

                      {(transactionTypeFilter !== "all" || transactionStatusFilter !== "all") && (
                        <Button 
                          variant="ghost" 
                          size="sm"
                          onClick={() => {
                            setTransactionTypeFilter("all");
                            setTransactionStatusFilter("all");
                          }}
                        >
                          Clear Filters
                        </Button>
                      )}
                    </div>
                  </div>

                  <div className="space-y-3">
                    {filteredTransactions.length > 0 ? (
                      filteredTransactions.map((transaction) => (
                        <div
                          key={transaction.id}
                          onClick={() => transaction.type === "incoming" ? navigate("/calendar") : null}
                          className={cn(
                            "flex items-center justify-between p-4 rounded-lg border bg-card transition-all",
                            transaction.type === "incoming" 
                              ? "cursor-pointer hover:bg-accent/5 hover:shadow-md hover:border-primary/20" 
                              : "opacity-75"
                          )}
                        >
                          <div className="flex items-center gap-3 flex-1 min-w-0">
                            <div className={`p-2 rounded-full flex-shrink-0 ${
                              transaction.type === "incoming" 
                                ? "bg-green-500/10 text-green-600 dark:text-green-400"
                                : "bg-red-500/10 text-red-600 dark:text-red-400"
                            }`}>
                              {transaction.type === "incoming" ? (
                                <ArrowDownLeft className="h-4 w-4" />
                              ) : (
                                <ArrowUpRight className="h-4 w-4" />
                              )}
                            </div>
                            <div className="flex-1 min-w-0">
                              <p className="font-medium text-sm truncate">{transaction.description}</p>
                              <p className="text-xs text-muted-foreground">{formatDate(transaction.date)}</p>
                              {transaction.type === "incoming" && (
                                <p className="text-xs text-primary mt-1">Tap to view job details →</p>
                              )}
                            </div>
                          </div>
                          <div className="text-right flex-shrink-0">
                            <p className={`font-bold ${
                              transaction.type === "incoming" 
                                ? "text-green-600 dark:text-green-400"
                                : "text-red-600 dark:text-red-400"
                            }`}>
                              {transaction.type === "incoming" ? "+" : ""}${Math.abs(transaction.amount).toFixed(2)}
                            </p>
                            <Badge variant="outline" className={`text-xs ${getStatusColor(transaction.status)}`}>
                              {transaction.status}
                            </Badge>
                          </div>
                        </div>
                      ))
                    ) : (
                      <div className="text-center py-8">
                        <p className="text-muted-foreground">No transactions match your filters</p>
                        <Button 
                          variant="link" 
                          size="sm"
                          onClick={() => {
                            setTransactionTypeFilter("all");
                            setTransactionStatusFilter("all");
                          }}
                          className="mt-2"
                        >
                          Clear Filters
                        </Button>
                      </div>
                    )}
                  </div>

                  <div className="mt-6 p-4 rounded-lg bg-muted/50 border border-dashed">
                    <div className="flex items-center gap-3">
                      <div className="p-2 rounded-lg bg-primary/10">
                        <TrendingUp className="h-5 w-5 text-primary" />
                      </div>
                      <div>
                        <p className="text-sm font-medium">View All Completed Jobs</p>
                        <p className="text-xs text-muted-foreground">See your full work history and payment details</p>
                      </div>
                      <Button 
                        variant="ghost" 
                        size="sm" 
                        className="ml-auto"
                        onClick={() => navigate("/calendar")}
                      >
                        Go to Calendar
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </TabsContent>

              <TabsContent value="overview">
                <CardContent className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="text-lg font-semibold">Track Your Earnings</h3>
                      <p className="text-sm text-muted-foreground">Monitor your income performance</p>
                    </div>
                    <Select 
                      value={earningsTimeframe} 
                      onValueChange={(value: "7days" | "1month" | "3months") => setEarningsTimeframe(value)}
                    >
                      <SelectTrigger className="w-[140px]">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="7days">Past 7 Days</SelectItem>
                        <SelectItem value="1month">Past Month</SelectItem>
                        <SelectItem value="3months">Past 3 Months</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  {/* Summary Stats */}
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                    <div className="p-3 rounded-lg bg-primary/5 border border-primary/10">
                      <p className="text-xs text-muted-foreground mb-1">Total</p>
                      <p className="text-xl font-bold text-primary">${totalEarnings.toFixed(0)}</p>
                    </div>
                    <div className="p-3 rounded-lg bg-accent/5 border border-accent/10">
                      <p className="text-xs text-muted-foreground mb-1">Average</p>
                      <p className="text-xl font-bold text-accent">${averageEarnings.toFixed(0)}</p>
                    </div>
                    <div className="p-3 rounded-lg bg-green-500/5 border border-green-500/10">
                      <p className="text-xs text-muted-foreground mb-1">Highest</p>
                      <p className="text-xl font-bold text-green-600 dark:text-green-400">${highestEarning.toFixed(0)}</p>
                    </div>
                    <div className="p-3 rounded-lg bg-amber-500/5 border border-amber-500/10">
                      <p className="text-xs text-muted-foreground mb-1">Shifts</p>
                      <p className="text-xl font-bold text-amber-600 dark:text-amber-400">{totalShifts}</p>
                    </div>
                  </div>

                  {/* Chart */}
                  <ChartContainer config={chartConfig} className="h-[280px] w-full">
                    <BarChart data={earningsData}>
                      <defs>
                        <linearGradient id="barGradient" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="0%" stopColor="hsl(var(--primary))" stopOpacity={0.9} />
                          <stop offset="100%" stopColor="hsl(var(--accent))" stopOpacity={0.6} />
                        </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="3 3" className="stroke-muted/30" vertical={false} />
                      <XAxis dataKey="date" tickLine={false} axisLine={false} tickMargin={12} className="text-xs" />
                      <YAxis tickLine={false} axisLine={false} tickMargin={12} tickFormatter={(value) => `$${value}`} className="text-xs" />
                      <ChartTooltip content={({ active, payload }) => {
                        if (active && payload && payload.length) {
                          return (
                            <div className="rounded-xl border bg-background p-3 shadow-xl">
                              <div className="grid gap-2">
                                <div className="font-medium">{payload[0].payload.date}</div>
                                <div className="grid gap-1">
                                  <div className="flex items-center justify-between gap-4">
                                    <span className="text-xs text-muted-foreground">Earnings:</span>
                                    <span className="text-sm font-bold text-primary">${payload[0].payload.amount.toFixed(2)}</span>
                                  </div>
                                  <div className="flex items-center justify-between gap-4">
                                    <span className="text-xs text-muted-foreground">Shifts:</span>
                                    <span className="text-sm font-semibold">{payload[0].payload.shifts}</span>
                                  </div>
                                </div>
                              </div>
                            </div>
                          );
                        }
                        return null;
                      }} />
                      <Bar dataKey="amount" fill="url(#barGradient)" radius={[8, 8, 0, 0]} maxBarSize={50} />
                    </BarChart>
                  </ChartContainer>
                </CardContent>
              </TabsContent>
            </Tabs>
          </Card>
        </motion.div>

        {/* Rewards Program Section - Enhanced */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <Card className="border-border/50 shadow-lg overflow-hidden backdrop-blur-sm bg-card/95">
            <div className="relative bg-gradient-to-r from-primary/10 via-accent/10 to-primary/10 p-6 border-b border-border/50">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent" />
              <div className="relative flex items-center gap-3 mb-2">
                <div className="p-2.5 rounded-xl bg-gradient-to-br from-primary/20 to-accent/10 backdrop-blur border border-primary/20">
                  <Trophy className="h-5 w-5 text-primary" />
                </div>
                <h2 className="text-xl font-bold">Do Rewards Program</h2>
              </div>
              <p className="text-sm text-muted-foreground relative">Earn points with every shift and unlock exclusive benefits</p>
            </div>
            <CardContent className="p-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div className="flex items-center justify-center">
                  <TierProgressRing
                    points={doRewardPoints}
                    currentTier={currentTier}
                    nextTier={nextTier}
                    progress={tierProgress}
                  />
                </div>
                <div className="space-y-4">
                  <div>
                    <h3 className="font-semibold mb-2">Your Benefits</h3>
                    <ul className="space-y-2">
                      {currentTier.benefits.map((benefit, index) => (
                        <li key={index} className="flex items-start gap-2 text-sm">
                          <TrendingUp className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" />
                          <span>{benefit}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  {nextTier && (
                    <div className="p-4 rounded-lg bg-primary/5 border border-primary/10">
                      <h4 className="font-semibold text-sm mb-2">Next Tier: {nextTier.name}</h4>
                      <p className="text-xs text-muted-foreground mb-2">
                        Earn {(nextTier.minPoints - doRewardPoints).toFixed(0)} more points to unlock
                      </p>
                    </div>
                  )}
                </div>
              </div>
              <Separator className="my-6" />
              <PointsActivityFeed activities={samplePointsActivities.slice(0, 5)} />
            </CardContent>
          </Card>
        </motion.div>

        {/* Collapsible Sections */}
        <div className="space-y-4">
          {/* Weekly Challenges */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            <Collapsible open={challengesOpen} onOpenChange={setChallengesOpen}>
              <Card className="border-primary/20 hover:shadow-md transition-shadow">
                <CollapsibleTrigger className="w-full">
                  <CardHeader className="cursor-pointer hover:bg-accent/5 transition-colors">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="p-2 rounded-lg bg-gradient-to-br from-accent/20 to-accent/10">
                          <Target className="h-5 w-5 text-accent" />
                        </div>
                        <div className="text-left">
                          <div className="flex items-center gap-2">
                            <CardTitle className="text-lg">Weekly Challenges</CardTitle>
                            <Badge variant="secondary" className="text-xs font-semibold">3/5</Badge>
                          </div>
                          <CardDescription>Complete to earn bonus points</CardDescription>
                        </div>
                      </div>
                      {challengesOpen ? <ChevronUp className="h-5 w-5 text-muted-foreground" /> : <ChevronDown className="h-5 w-5 text-muted-foreground" />}
                    </div>
                  </CardHeader>
                </CollapsibleTrigger>
                <CollapsibleContent>
                  <CardContent>
                    <WeeklyChallenges />
                  </CardContent>
                </CollapsibleContent>
              </Card>
            </Collapsible>
          </motion.div>

          {/* Financial Insights */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.35 }}
          >
            <Collapsible open={insightsOpen} onOpenChange={setInsightsOpen}>
              <Card className="border-primary/20 hover:shadow-md transition-shadow">
                <CollapsibleTrigger className="w-full">
                  <CardHeader className="cursor-pointer hover:bg-accent/5 transition-colors">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="p-2 rounded-lg bg-gradient-to-br from-primary/20 to-primary/10">
                          <TrendingUp className="h-5 w-5 text-primary" />
                        </div>
                        <div className="text-left">
                          <div className="flex items-center gap-2">
                            <CardTitle className="text-lg">Financial Insights</CardTitle>
                            <div className="h-2 w-2 rounded-full bg-primary animate-pulse" />
                          </div>
                          <CardDescription>Smart recommendations ready</CardDescription>
                        </div>
                      </div>
                      {insightsOpen ? <ChevronUp className="h-5 w-5 text-muted-foreground" /> : <ChevronDown className="h-5 w-5 text-muted-foreground" />}
                    </div>
                  </CardHeader>
                </CollapsibleTrigger>
                <CollapsibleContent>
                  <CardContent>
                    <FinancialInsights />
                  </CardContent>
                </CollapsibleContent>
              </Card>
            </Collapsible>
          </motion.div>

          {/* Saving Goals */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
          >
            <Collapsible open={savingsOpen} onOpenChange={setSavingsOpen}>
              <Card className="border-primary/20 hover:shadow-md transition-shadow">
                <CollapsibleTrigger className="w-full">
                  <CardHeader className="cursor-pointer hover:bg-accent/5 transition-colors">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="p-2 rounded-lg bg-gradient-to-br from-green-500/20 to-green-500/10">
                          <Gift className="h-5 w-5 text-green-600 dark:text-green-400" />
                        </div>
                        <div className="text-left">
                          <div className="flex items-center gap-2">
                            <CardTitle className="text-lg">Saving Goals</CardTitle>
                            <Badge variant="secondary" className="text-xs font-semibold">$1,950</Badge>
                          </div>
                          <CardDescription>40% of total goals complete</CardDescription>
                        </div>
                      </div>
                      {savingsOpen ? <ChevronUp className="h-5 w-5 text-muted-foreground" /> : <ChevronDown className="h-5 w-5 text-muted-foreground" />}
                    </div>
                  </CardHeader>
                </CollapsibleTrigger>
                <CollapsibleContent>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="p-4 rounded-lg border bg-card">
                        <div className="flex items-center justify-between mb-2">
                          <span className="font-medium">Vacation Fund</span>
                          <span className="text-sm text-muted-foreground">$750 / $2000</span>
                        </div>
                        <div className="w-full bg-muted rounded-full h-2">
                          <div className="bg-gradient-to-r from-primary to-accent h-2 rounded-full" style={{ width: '37.5%' }} />
                        </div>
                      </div>
                      <div className="p-4 rounded-lg border bg-card">
                        <div className="flex items-center justify-between mb-2">
                          <span className="font-medium">Emergency Fund</span>
                          <span className="text-sm text-muted-foreground">$1200 / $3000</span>
                        </div>
                        <div className="w-full bg-muted rounded-full h-2">
                          <div className="bg-gradient-to-r from-primary to-accent h-2 rounded-full" style={{ width: '40%' }} />
                        </div>
                      </div>
                      <Button variant="outline" className="w-full">
                        <Target className="h-4 w-4 mr-2" />
                        Add New Goal
                      </Button>
                    </div>
                  </CardContent>
                </CollapsibleContent>
              </Card>
            </Collapsible>
          </motion.div>

          {/* Referral Center */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.45 }}
          >
            <Collapsible open={referralOpen} onOpenChange={setReferralOpen}>
              <Card className="border-primary/20 hover:shadow-md transition-shadow">
                <CollapsibleTrigger className="w-full">
                  <CardHeader className="cursor-pointer hover:bg-accent/5 transition-colors">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="p-2 rounded-lg bg-gradient-to-br from-accent/20 to-accent/10">
                          <Users className="h-5 w-5 text-accent" />
                        </div>
                        <div className="text-left">
                          <div className="flex items-center gap-2">
                            <CardTitle className="text-lg">Referral Center</CardTitle>
                            <Badge variant="secondary" className="text-xs font-semibold">3 invited</Badge>
                          </div>
                          <CardDescription>Earn $50 per referral</CardDescription>
                        </div>
                      </div>
                      {referralOpen ? <ChevronUp className="h-5 w-5 text-muted-foreground" /> : <ChevronDown className="h-5 w-5 text-muted-foreground" />}
                    </div>
                  </CardHeader>
                </CollapsibleTrigger>
                <CollapsibleContent>
                  <CardContent>
                    <ReferralCenter />
                  </CardContent>
                </CollapsibleContent>
              </Card>
            </Collapsible>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default Wallet;
