import { Card } from "@/components/ui/card";
import { 
  TrendingUp, 
  Eye, 
  Users, 
  Clock, 
  CheckCircle, 
  XCircle,
  Target,
  DollarSign
} from "lucide-react";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const EmployerAnalytics = () => {
  const metrics = {
    totalJobs: 24,
    activeJobs: 12,
    totalViews: 15420,
    totalApplications: 847,
    hiredCandidates: 23,
    avgTimeToHire: 18, // days
    applicationRate: 5.5, // percentage
    interviewRate: 3.2, // percentage
  };

  const jobPerformance = [
    { id: 1, title: "Senior React Developer", views: 1250, applications: 89, hired: 1, status: "active" },
    { id: 2, title: "Marketing Manager", views: 980, applications: 124, hired: 0, status: "active" },
    { id: 3, title: "Product Designer", views: 2100, applications: 156, hired: 2, status: "closed" },
    { id: 4, title: "Data Analyst", views: 1450, applications: 78, hired: 1, status: "active" },
    { id: 5, title: "DevOps Engineer", views: 890, applications: 45, hired: 0, status: "active" },
  ];

  const sourceMetrics = [
    { source: "Direct Search", applications: 342, percentage: 40 },
    { source: "Email Alerts", applications: 254, percentage: 30 },
    { source: "Social Media", applications: 169, percentage: 20 },
    { source: "Job Boards", applications: 82, percentage: 10 },
  ];

  return (
    <div className="space-y-6">
      {/* Overview Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground">Total Jobs</p>
              <p className="text-3xl font-bold">{metrics.totalJobs}</p>
              <p className="text-xs text-success mt-1">
                <TrendingUp className="inline h-3 w-3" /> {metrics.activeJobs} active
              </p>
            </div>
            <Target className="h-10 w-10 text-primary opacity-20" />
          </div>
        </Card>

        <Card className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground">Total Views</p>
              <p className="text-3xl font-bold">{metrics.totalViews.toLocaleString()}</p>
              <p className="text-xs text-success mt-1">
                <TrendingUp className="inline h-3 w-3" /> +12.5% this month
              </p>
            </div>
            <Eye className="h-10 w-10 text-primary opacity-20" />
          </div>
        </Card>

        <Card className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground">Applications</p>
              <p className="text-3xl font-bold">{metrics.totalApplications}</p>
              <p className="text-xs text-muted-foreground mt-1">
                {metrics.applicationRate}% conversion rate
              </p>
            </div>
            <Users className="h-10 w-10 text-primary opacity-20" />
          </div>
        </Card>

        <Card className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground">Hired</p>
              <p className="text-3xl font-bold">{metrics.hiredCandidates}</p>
              <p className="text-xs text-muted-foreground mt-1">
                Avg. {metrics.avgTimeToHire} days to hire
              </p>
            </div>
            <CheckCircle className="h-10 w-10 text-success opacity-20" />
          </div>
        </Card>
      </div>

      <Tabs defaultValue="performance" className="space-y-4">
        <TabsList>
          <TabsTrigger value="performance">Job Performance</TabsTrigger>
          <TabsTrigger value="sources">Application Sources</TabsTrigger>
          <TabsTrigger value="funnel">Hiring Funnel</TabsTrigger>
        </TabsList>

        <TabsContent value="performance" className="space-y-4">
          <Card className="p-6">
            <h3 className="text-lg font-semibold mb-4">Top Performing Jobs</h3>
            <div className="space-y-4">
              {jobPerformance.map((job) => (
                <div key={job.id} className="flex items-center justify-between p-4 border rounded-lg hover:bg-accent/50 transition-colors">
                  <div className="flex-1">
                    <h4 className="font-semibold">{job.title}</h4>
                    <div className="flex gap-6 mt-2 text-sm text-muted-foreground">
                      <span className="flex items-center gap-1">
                        <Eye className="h-4 w-4" />
                        {job.views} views
                      </span>
                      <span className="flex items-center gap-1">
                        <Users className="h-4 w-4" />
                        {job.applications} applications
                      </span>
                      <span className="flex items-center gap-1">
                        <CheckCircle className="h-4 w-4 text-success" />
                        {job.hired} hired
                      </span>
                    </div>
                  </div>
                  <div className="text-right">
                    <span className={`text-xs px-2 py-1 rounded-full ${
                      job.status === "active" ? "bg-success/10 text-success" : "bg-muted text-muted-foreground"
                    }`}>
                      {job.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </TabsContent>

        <TabsContent value="sources" className="space-y-4">
          <Card className="p-6">
            <h3 className="text-lg font-semibold mb-4">Application Sources</h3>
            <div className="space-y-4">
              {sourceMetrics.map((source) => (
                <div key={source.source}>
                  <div className="flex justify-between mb-2">
                    <span className="font-medium">{source.source}</span>
                    <span className="text-muted-foreground">
                      {source.applications} ({source.percentage}%)
                    </span>
                  </div>
                  <Progress value={source.percentage} className="h-2" />
                </div>
              ))}
            </div>
          </Card>
        </TabsContent>

        <TabsContent value="funnel" className="space-y-4">
          <Card className="p-6">
            <h3 className="text-lg font-semibold mb-4">Hiring Funnel</h3>
            <div className="space-y-4">
              <div className="flex items-center gap-4">
                <div className="w-32 text-sm font-medium">Applied</div>
                <Progress value={100} className="flex-1 h-8" />
                <div className="w-20 text-right font-semibold">847</div>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-32 text-sm font-medium">Screening</div>
                <Progress value={45} className="flex-1 h-8" />
                <div className="w-20 text-right font-semibold">381</div>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-32 text-sm font-medium">Interview</div>
                <Progress value={18} className="flex-1 h-8" />
                <div className="w-20 text-right font-semibold">152</div>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-32 text-sm font-medium">Offer</div>
                <Progress value={5} className="flex-1 h-8" />
                <div className="w-20 text-right font-semibold">42</div>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-32 text-sm font-medium">Hired</div>
                <Progress value={3} className="flex-1 h-8 bg-success/20" />
                <div className="w-20 text-right font-semibold text-success">23</div>
              </div>
            </div>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default EmployerAnalytics;
