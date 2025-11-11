import { useState } from "react";
import { Link } from "react-router-dom";
import {
  Calendar,
  Clock,
  Users,
  FileText,
  DollarSign,
  TrendingUp,
  TrendingDown,
  Eye,
  Plus,
  Edit2,
  Trash2,
  BarChart3,
  Activity,
  Sparkles,
  ArrowUpRight,
  ArrowDownRight,
  Download,
  MessageSquare,
  MapPin,
  Copy,
  PieChart,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";
import { EnhancedRequestStaffModal } from "@/components/EnhancedRequestStaffModal";
import { getDashboardStats, mockShifts } from "@/lib/mockData";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { Separator } from "@/components/ui/separator";
import { InformationCarousel } from "@/components/shared/InformationCarousel";
import { EmptyState } from "@/components/shared/EmptyState";
import { DataLoadingState } from "@/components/shared/DataLoadingState";

export default function EnhancedDashboard() {
  const [requestModalOpen, setRequestModalOpen] = useState(false);
  const [viewShiftDialogOpen, setViewShiftDialogOpen] = useState(false);
  const [selectedShift, setSelectedShift] = useState<any>(null);
  const [dateRange, setDateRange] = useState("today");
  const [aiChatOpen, setAiChatOpen] = useState(false);
  const [isLoadingStats, setIsLoadingStats] = useState(false);
  const { toast } = useToast();
  
  // Simulate data fetching state
  const stats = getDashboardStats();

  const todayShifts = mockShifts.filter(shift => {
    const shiftDate = new Date(shift.date);
    const today = new Date();
    return shiftDate.toDateString() === today.toDateString();
  });

  const upcomingShifts = mockShifts
    .filter(shift => new Date(shift.date) > new Date())
    .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime())
    .slice(0, 10);

  // Group shifts by time for heatmap
  const shiftsByTime = todayShifts.reduce((acc, shift) => {
    const timeKey = shift.startTime;
    acc[timeKey] = (acc[timeKey] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  const handleViewShift = (shift: any) => {
    setSelectedShift(shift);
    setViewShiftDialogOpen(true);
  };

  const handleGenerateReport = () => {
    toast({
      title: "Report Generated",
      description: "Your analytics report is being prepared for download.",
    });
  };

  const handleAskAI = () => {
    setAiChatOpen(true);
  };

  const analyticsCards = [
    {
      title: "Active DOER Today",
      value: stats.activeStaff,
      delta: "+12%",
      deltaType: "positive",
      icon: Users,
      color: "text-primary",
      link: "/staff-status",
    },
    {
      title: "Shifts in Progress",
      value: stats.shiftsInProgress,
      delta: "+8%",
      deltaType: "positive",
      icon: Activity,
      color: "text-success",
      link: "/staff-status",
    },
    {
      title: "Requested This Week",
      value: stats.totalRequestedThisWeek,
      delta: "-3%",
      deltaType: "negative",
      icon: Calendar,
      color: "text-warning",
      link: "/slots",
    },
    {
      title: "Rehire Rate",
      value: `${stats.rehireRate}%`,
      delta: "+5%",
      deltaType: "positive",
      icon: TrendingUp,
      color: "text-primary",
      link: "/groups",
    },
    {
      title: "No-Show Rate",
      value: `${stats.noShowRate}%`,
      delta: "-2%",
      deltaType: "positive",
      icon: TrendingDown,
      color: "text-destructive",
      link: "/attendance",
    },
    {
      title: "Unpaid Invoices",
      value: stats.unpaidInvoices,
      delta: "2 pending",
      deltaType: "neutral",
      icon: DollarSign,
      color: "text-destructive",
      link: "/invoices",
    },
    {
      title: "Hours This Month",
      value: stats.totalHoursThisMonth,
      delta: "+18%",
      deltaType: "positive",
      icon: Clock,
      color: "text-success",
      link: "/attendance",
    },
    {
      title: "Completed This Week",
      value: stats.completedThisWeek,
      delta: "+6%",
      deltaType: "positive",
      icon: BarChart3,
      color: "text-primary",
      link: "/staff-status",
    },
  ];

  const aiInsights = [
    {
      type: "observation",
      message: "80% of your DOER today are repeat hires with ratings above 4.5",
      icon: Users,
    },
    {
      type: "alert",
      message: "3 DOER scanned in late at Downtown Office yesterday",
      icon: Clock,
    },
    {
      type: "suggestion",
      message: "Manager B is overloaded with 5 events today. Consider reallocation?",
      icon: TrendingUp,
    },
  ];

  const topStaff = [
    { name: "Sarah Johnson", hours: 42, rating: 4.9 },
    { name: "Emily Rodriguez", hours: 38, rating: 4.8 },
    { name: "Michael Chen", hours: 35, rating: 4.7 },
    { name: "Lisa Anderson", hours: 32, rating: 4.6 },
    { name: "David Park", hours: 30, rating: 4.5 },
  ];

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground" id="dashboard-title">Analytics Dashboard</h1>
          <p className="text-muted-foreground" aria-label="Dashboard description">Real-time insights and workforce analytics</p>
        </div>
        <div className="flex gap-2" role="group" aria-label="Dashboard controls">
          <Select value={dateRange} onValueChange={setDateRange}>
            <SelectTrigger className="w-[180px]" aria-label="Select date range">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="today">Today</SelectItem>
              <SelectItem value="week">This Week</SelectItem>
              <SelectItem value="month">This Month</SelectItem>
              <SelectItem value="custom">Custom Range</SelectItem>
            </SelectContent>
          </Select>
          <Button 
            onClick={() => setRequestModalOpen(true)}
            aria-label="Request DOER staff"
          >
            <Plus className="mr-2 h-4 w-4" aria-hidden="true" />
            Request DOER
          </Button>
        </div>
      </div>

      {/* Information Poster Carousel */}
      <InformationCarousel />

      {/* Analytics Grid */}
      <TooltipProvider>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4" role="region" aria-label="Analytics metrics">
          {analyticsCards.map((card) => (
            <Tooltip key={card.title}>
              <TooltipTrigger asChild>
                <Link to={card.link} aria-label={`View ${card.title.toLowerCase()}`}>
                  <Card className="cursor-pointer transition-all hover:shadow-lg hover:scale-[1.02]">
                    <CardHeader className="flex flex-row items-center justify-between pb-2">
                      <CardTitle className="text-sm font-medium text-muted-foreground">
                        {card.title}
                      </CardTitle>
                      <card.icon className={`h-4 w-4 ${card.color}`} aria-hidden="true" />
                    </CardHeader>
                    <CardContent>
                      <div className="text-2xl font-bold" aria-label={`${card.title}: ${card.value}`}>
                        {card.value}
                      </div>
                      <div className="flex items-center gap-1 text-xs mt-1" aria-label={`Change: ${card.delta}`}>
                        {card.deltaType === "positive" && (
                          <ArrowUpRight className="h-3 w-3 text-success" aria-hidden="true" />
                        )}
                        {card.deltaType === "negative" && (
                          <ArrowDownRight className="h-3 w-3 text-destructive" aria-hidden="true" />
                        )}
                        <span
                          className={
                            card.deltaType === "positive"
                              ? "text-success"
                              : card.deltaType === "negative"
                              ? "text-destructive"
                              : "text-muted-foreground"
                          }
                        >
                          {card.delta}
                        </span>
                        <span className="text-muted-foreground">vs last period</span>
                      </div>
                    </CardContent>
                  </Card>
                </Link>
              </TooltipTrigger>
              <TooltipContent>
                <p>Click to view detailed {card.title.toLowerCase()}</p>
              </TooltipContent>
            </Tooltip>
          ))}
        </div>
      </TooltipProvider>

      {/* AI Insights & Charts Row */}
      <div className="grid gap-4 md:grid-cols-3">
        {/* AI-Powered Insights */}
        <Card className="md:col-span-2">
          <CardHeader>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Sparkles className="h-5 w-5 text-primary" />
                <CardTitle>AI-Powered Insights</CardTitle>
              </div>
              <Button variant="outline" size="sm" onClick={handleAskAI}>
                <MessageSquare className="mr-2 h-4 w-4" />
                Ask AI
              </Button>
            </div>
            <CardDescription>Smart observations and suggestions for your workforce</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            {aiInsights.map((insight, idx) => (
              <div key={idx} className="flex items-start gap-3 p-3 rounded-lg bg-muted/50">
                <insight.icon className="h-5 w-5 text-primary mt-0.5" />
                <div className="flex-1">
                  <p className="text-sm">{insight.message}</p>
                  {insight.type === "suggestion" && (
                    <Button variant="link" size="sm" className="h-auto p-0 mt-1">
                      View Details →
                    </Button>
                  )}
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Quick Stats */}
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Top Performers This Week</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {topStaff.map((staff, idx) => (
                <div key={idx} className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium">{staff.name}</p>
                    <p className="text-xs text-muted-foreground">{staff.hours}h worked</p>
                  </div>
                  <div className="flex items-center gap-1">
                    <span className="text-sm font-medium">★ {staff.rating}</span>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Charts Mockup */}
      <div className="grid gap-4 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Attendance Rate Trend</CardTitle>
            <CardDescription>Last 7 days</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-[200px] flex items-end justify-around gap-2">
              {[92, 88, 95, 90, 93, 89, 96].map((val, idx) => (
                <div key={idx} className="flex flex-col items-center gap-2 flex-1">
                  <div className="text-xs text-muted-foreground">{val}%</div>
                  <div
                    className="w-full bg-primary/20 rounded-t transition-all hover:bg-primary/30"
                    style={{ height: `${val}%` }}
                  />
                  <div className="text-xs text-muted-foreground">
                    {["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"][idx]}
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-base">Position Distribution</CardTitle>
            <CardDescription>Current active staff</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {[
                { role: "Server", count: 12, color: "bg-primary" },
                { role: "Barman", count: 8, color: "bg-success" },
                { role: "Security Guard", count: 6, color: "bg-warning" },
                { role: "Concierge", count: 4, color: "bg-destructive" },
              ].map((item) => (
                <div key={item.role} className="space-y-1">
                  <div className="flex items-center justify-between text-sm">
                    <span>{item.role}</span>
                    <span className="font-medium">{item.count}</span>
                  </div>
                  <div className="h-2 bg-muted rounded-full overflow-hidden">
                    <div
                      className={`h-full ${item.color} transition-all`}
                      style={{ width: `${(item.count / 30) * 100}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Main Tabs */}
      <Tabs defaultValue="today" className="space-y-4">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="today">Today's Shifts</TabsTrigger>
          <TabsTrigger value="slots">Manage Slots</TabsTrigger>
          <TabsTrigger value="alerts">Alerts & Actions</TabsTrigger>
        </TabsList>

        {/* Today's Shifts Tab */}
        <TabsContent value="today" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Today's Shifts Overview</CardTitle>
              <CardDescription>
                {todayShifts.length} shifts scheduled • {stats.shiftsInProgress} in progress
              </CardDescription>
            </CardHeader>
            <CardContent>
              {todayShifts.length > 0 ? (
                <div className="space-y-3">
                  {todayShifts.map((shift) => (
                    <div
                      key={shift.id}
                      className="flex items-center justify-between rounded-lg border border-border p-4 hover:bg-muted/50 transition-colors"
                    >
                      <div className="flex items-center gap-4">
                        <div className="flex flex-col">
                          <div className="flex items-center gap-2">
                            <Clock className="h-4 w-4 text-muted-foreground" />
                            <span className="font-medium">
                              {shift.actualShiftTime || `${shift.startTime} - ${shift.endTime}`}
                            </span>
                          </div>
                          <div className="flex items-center gap-3 mt-1 text-sm text-muted-foreground">
                            <div className="flex items-center gap-1">
                              <MapPin className="h-3 w-3" />
                              {shift.location}
                            </div>
                            {shift.position && (
                              <Badge variant="outline" className="text-xs">
                                {shift.position}
                              </Badge>
                            )}
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        <div className="text-right">
                          <Badge
                            variant={
                              shift.status === "working"
                                ? "default"
                                : shift.status === "confirmed"
                                ? "secondary"
                                : "outline"
                            }
                          >
                            {shift.status}
                          </Badge>
                          <div className="text-xs text-muted-foreground mt-1">
                            {shift.staffName || "No staff assigned"}
                          </div>
                        </div>
                        <Button variant="outline" size="sm" onClick={() => handleViewShift(shift)}>
                          <Eye className="mr-2 h-4 w-4" />
                          Details
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-center text-muted-foreground py-8">
                  No shifts scheduled for today
                </p>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        {/* Manage Slots Tab */}
        <TabsContent value="slots" className="space-y-4">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <div>
                <CardTitle>Upcoming Slots</CardTitle>
                <CardDescription>Manage and organize future shift slots</CardDescription>
              </div>
              <Button size="sm">
                <Plus className="mr-2 h-4 w-4" />
                Create Slot
              </Button>
            </CardHeader>
            <CardContent>
              <ScrollArea className="h-[400px]">
                <div className="space-y-3">
                  {upcomingShifts.map((shift) => (
                    <div
                      key={shift.id}
                      className="flex items-center justify-between rounded-lg border border-border p-4 hover:bg-muted/50 transition-colors"
                    >
                      <div className="space-y-1">
                        <div className="font-medium">
                          {new Date(shift.date).toLocaleDateString("en-US", {
                            weekday: "short",
                            month: "short",
                            day: "numeric",
                          })}
                        </div>
                        <div className="flex items-center gap-4 text-sm text-muted-foreground">
                          <div className="flex items-center gap-1">
                            <Clock className="h-3 w-3" />
                            {shift.actualShiftTime || `${shift.startTime} - ${shift.endTime}`}
                          </div>
                          <div className="flex items-center gap-1">
                            <MapPin className="h-3 w-3" />
                            {shift.location}
                          </div>
                          {shift.position && (
                            <Badge variant="outline" className="text-xs">
                              {shift.position}
                            </Badge>
                          )}
                        </div>
                      </div>
                      <div className="flex gap-2">
                        <Button variant="ghost" size="sm">
                          <Edit2 className="h-4 w-4" />
                        </Button>
                        <Button variant="ghost" size="sm">
                          <Copy className="h-4 w-4" />
                        </Button>
                        <Button variant="ghost" size="sm">
                          <Trash2 className="h-4 w-4 text-destructive" />
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </ScrollArea>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Alerts & Actions Tab */}
        <TabsContent value="alerts" className="space-y-4">
          <div className="grid gap-4 md:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle className="text-base">Pending Actions</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex items-center justify-between p-3 rounded-lg bg-muted/50">
                  <div>
                    <p className="text-sm font-medium">2 Invoices to Review</p>
                    <p className="text-xs text-muted-foreground">Due this week</p>
                  </div>
                  <Button size="sm" variant="outline">
                    Review
                  </Button>
                </div>
                <div className="flex items-center justify-between p-3 rounded-lg bg-muted/50">
                  <div>
                    <p className="text-sm font-medium">3 Staff Missing Scans</p>
                    <p className="text-xs text-muted-foreground">Yesterday</p>
                  </div>
                  <Button size="sm" variant="outline">
                    Check
                  </Button>
                </div>
                <div className="flex items-center justify-between p-3 rounded-lg bg-muted/50">
                  <div>
                    <p className="text-sm font-medium">5 Feedback Forms Pending</p>
                    <p className="text-xs text-muted-foreground">Awaiting submission</p>
                  </div>
                  <Button size="sm" variant="outline">
                    Submit
                  </Button>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-base">Quick Export</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <Button variant="outline" className="w-full justify-start" onClick={handleGenerateReport}>
                  <Download className="mr-2 h-4 w-4" />
                  Download Analytics Report (PDF)
                </Button>
                <Button variant="outline" className="w-full justify-start" onClick={handleGenerateReport}>
                  <FileText className="mr-2 h-4 w-4" />
                  Export Attendance Data (CSV)
                </Button>
                <Button variant="outline" className="w-full justify-start" onClick={handleGenerateReport}>
                  <PieChart className="mr-2 h-4 w-4" />
                  Generate Performance Report
                </Button>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>

      {/* Modals */}
      <EnhancedRequestStaffModal open={requestModalOpen} onOpenChange={setRequestModalOpen} />

      {/* Shift Details Dialog */}
      <Dialog open={viewShiftDialogOpen} onOpenChange={setViewShiftDialogOpen}>
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="text-2xl font-bold">Shift Details</DialogTitle>
            <DialogDescription>
              {selectedShift?.date} •{" "}
              {selectedShift?.actualShiftTime ||
                `${selectedShift?.startTime} - ${selectedShift?.endTime}`}
            </DialogDescription>
          </DialogHeader>
          {selectedShift && (
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-sm text-muted-foreground">Location</p>
                  <p className="font-medium">{selectedShift.location}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Position</p>
                  <p className="font-medium">{selectedShift.position || "Not specified"}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Staff</p>
                  <p className="font-medium">{selectedShift.staffName || "Not assigned"}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Status</p>
                  <Badge>{selectedShift.status}</Badge>
                </div>
                {selectedShift.station && (
                  <div>
                    <p className="text-sm text-muted-foreground">Station</p>
                    <p className="font-medium">{selectedShift.station}</p>
                  </div>
                )}
                {selectedShift.manager && (
                  <div>
                    <p className="text-sm text-muted-foreground">Manager</p>
                    <p className="font-medium">{selectedShift.manager}</p>
                  </div>
                )}
              </div>
              {selectedShift.notes && (
                <>
                  <Separator />
                  <div>
                    <p className="text-sm text-muted-foreground mb-1">Notes</p>
                    <p className="text-sm">{selectedShift.notes}</p>
                  </div>
                </>
              )}
            </div>
          )}
        </DialogContent>
      </Dialog>

      {/* AI Chat Dialog */}
      <Dialog open={aiChatOpen} onOpenChange={setAiChatOpen}>
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="text-2xl font-bold flex items-center gap-2">
              <Sparkles className="h-5 w-5 text-primary" />
              AI Analytics Assistant
            </DialogTitle>
            <DialogDescription>
              Ask questions about your workforce, get smart recommendations, and insights
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <div className="bg-muted/50 p-4 rounded-lg">
              <p className="text-sm">
                💡 <strong>Try asking:</strong>
              </p>
              <ul className="text-sm text-muted-foreground mt-2 space-y-1">
                <li>• "Which staff member has the best attendance rate?"</li>
                <li>• "Show me staffing trends for this month"</li>
                <li>• "Who should I assign to the upcoming event?"</li>
              </ul>
            </div>
            <div className="h-[200px] bg-muted/20 rounded-lg p-4">
              <p className="text-sm text-muted-foreground">
                Chat interface would go here with real AI integration...
              </p>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
