import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { PenLine, ArrowLeft, Coins, BarChart3, Users, Calendar, FileText, Mail, Building2, Briefcase, TrendingUp, Sparkles } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ScrollArea, ScrollBar } from "@/components/ui/scroll-area";
import { Badge } from "@/components/ui/badge";
import JobPostingForm from "@/components/jobs/JobPostingForm";
import JobsList from "@/components/jobs/JobsList";
import ApplicantManagement from "@/components/jobs/ApplicantManagement";
import EmployerAnalytics from "@/components/jobs/EmployerAnalytics";
import TalentPool from "@/components/jobs/TalentPool";
import InterviewScheduler from "@/components/jobs/InterviewScheduler";
import JobTemplates from "@/components/jobs/JobTemplates";
import MessageTemplates from "@/components/jobs/MessageTemplates";
import EmployerBranding from "@/components/jobs/EmployerBranding";

const FullTimeJobs = () => {
  const [showJobForm, setShowJobForm] = useState(false);
  const [selectedJobId, setSelectedJobId] = useState<string | null>(null);
  const [viewApplicantsJobId, setViewApplicantsJobId] = useState<string | null>(null);
  const [coinBalance, setCoinBalance] = useState(50);

  // If viewing applicants, show applicant management
  if (viewApplicantsJobId) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-background via-background to-primary/5 p-4 md:p-8 space-y-6 animate-fade-in">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-between mb-8">
            <div className="space-y-1">
              <Button
                variant="ghost"
                onClick={() => setViewApplicantsJobId(null)}
                className="mb-2 -ml-2 hover:bg-primary/10"
              >
                <ArrowLeft className="h-4 w-4 mr-2" />
                Back to Jobs
              </Button>
              <h1 className="text-3xl font-bold bg-gradient-to-r from-foreground to-foreground/70 bg-clip-text">
                Applicant Management
              </h1>
              <p className="text-muted-foreground">Review and manage candidates</p>
            </div>
            <Card className="px-6 py-3 flex items-center gap-3 bg-gradient-to-r from-amber-50 to-amber-100 dark:from-amber-950 dark:to-amber-900 border-amber-200 dark:border-amber-800 shadow-md">
              <Coins className="h-5 w-5 text-amber-600 dark:text-amber-400" />
              <div className="flex flex-col">
                <span className="text-xs text-amber-700 dark:text-amber-300">Balance</span>
                <span className="font-bold text-amber-900 dark:text-amber-100">{coinBalance} coins</span>
              </div>
            </Card>
          </div>
          <ApplicantManagement jobId={viewApplicantsJobId} />
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-primary/5 animate-fade-in">
      <div className="p-4 md:p-8 space-y-6 max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
          <div className="space-y-2">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-xl bg-gradient-to-br from-primary to-primary/80 shadow-lg">
                <Briefcase className="h-6 w-6 text-primary-foreground" />
              </div>
              <div>
                <h1 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-foreground to-foreground/70 bg-clip-text">
                  Employer Dashboard
                </h1>
                <p className="text-muted-foreground mt-1">Manage your jobs and find the best talent</p>
              </div>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Card className="px-6 py-3 flex items-center gap-3 bg-gradient-to-r from-amber-50 to-amber-100 dark:from-amber-950 dark:to-amber-900 border-amber-200 dark:border-amber-800 shadow-md hover:shadow-lg transition-shadow">
              <Coins className="h-5 w-5 text-amber-600 dark:text-amber-400" />
              <div className="flex flex-col">
                <span className="text-xs text-amber-700 dark:text-amber-300">Balance</span>
                <span className="font-bold text-amber-900 dark:text-amber-100">{coinBalance} coins</span>
              </div>
            </Card>
            <Button 
              onClick={() => setShowJobForm(true)}
              size="lg"
              className="bg-gradient-to-r from-primary to-primary/80 hover:from-primary/90 hover:to-primary/70 shadow-lg hover:shadow-xl transition-all hover-scale"
            >
              <Sparkles className="h-4 w-4 mr-2" />
              Post New Job
            </Button>
          </div>
        </div>

        {/* Main Tabs */}
        <Tabs defaultValue="jobs" className="space-y-6">
          <Card className="p-2 bg-card/50 backdrop-blur-sm border-border/50 shadow-sm">
            <ScrollArea className="w-full">
              <TabsList className="inline-flex h-12 items-center justify-start gap-1 bg-transparent p-0 w-full">
                <TabsTrigger 
                  value="jobs" 
                  className="flex items-center gap-2 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground data-[state=active]:shadow-md rounded-lg px-4 py-2 transition-all"
                >
                  <FileText className="h-4 w-4" />
                  <span className="hidden sm:inline">Jobs</span>
                </TabsTrigger>
                <TabsTrigger 
                  value="analytics" 
                  className="flex items-center gap-2 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground data-[state=active]:shadow-md rounded-lg px-4 py-2 transition-all"
                >
                  <BarChart3 className="h-4 w-4" />
                  <span className="hidden sm:inline">Analytics</span>
                </TabsTrigger>
                <TabsTrigger 
                  value="talent" 
                  className="flex items-center gap-2 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground data-[state=active]:shadow-md rounded-lg px-4 py-2 transition-all"
                >
                  <Users className="h-4 w-4" />
                  <span className="hidden sm:inline">Talent Pool</span>
                </TabsTrigger>
                <TabsTrigger 
                  value="interviews" 
                  className="flex items-center gap-2 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground data-[state=active]:shadow-md rounded-lg px-4 py-2 transition-all"
                >
                  <Calendar className="h-4 w-4" />
                  <span className="hidden sm:inline">Interviews</span>
                </TabsTrigger>
                <TabsTrigger 
                  value="job-templates" 
                  className="flex items-center gap-2 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground data-[state=active]:shadow-md rounded-lg px-4 py-2 transition-all"
                >
                  <FileText className="h-4 w-4" />
                  <span className="hidden sm:inline">Templates</span>
                </TabsTrigger>
                <TabsTrigger 
                  value="messages" 
                  className="flex items-center gap-2 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground data-[state=active]:shadow-md rounded-lg px-4 py-2 transition-all"
                >
                  <Mail className="h-4 w-4" />
                  <span className="hidden sm:inline">Messages</span>
                </TabsTrigger>
                <TabsTrigger 
                  value="branding" 
                  className="flex items-center gap-2 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground data-[state=active]:shadow-md rounded-lg px-4 py-2 transition-all"
                >
                  <Building2 className="h-4 w-4" />
                  <span className="hidden sm:inline">Branding</span>
                </TabsTrigger>
              </TabsList>
              <ScrollBar orientation="horizontal" />
            </ScrollArea>
          </Card>

          <TabsContent value="jobs" className="animate-fade-in">
            <JobsList
              onEdit={(jobId) => {
                setSelectedJobId(jobId);
                setShowJobForm(true);
              }}
              onViewApplicants={(jobId) => setViewApplicantsJobId(jobId)}
              onBump={(jobId) => {
                if (coinBalance >= 1) {
                  setCoinBalance(prev => prev - 1);
                }
              }}
            />
          </TabsContent>

          <TabsContent value="analytics" className="animate-fade-in">
            <EmployerAnalytics />
          </TabsContent>

          <TabsContent value="talent" className="animate-fade-in">
            <TalentPool />
          </TabsContent>

          <TabsContent value="interviews" className="animate-fade-in">
            <InterviewScheduler />
          </TabsContent>

          <TabsContent value="job-templates" className="animate-fade-in">
            <JobTemplates />
          </TabsContent>

          <TabsContent value="messages" className="animate-fade-in">
            <MessageTemplates />
          </TabsContent>

          <TabsContent value="branding" className="animate-fade-in">
            <EmployerBranding />
          </TabsContent>
        </Tabs>

        {/* Job Posting Form Dialog */}
        {showJobForm && (
          <JobPostingForm
            jobId={selectedJobId}
            open={showJobForm}
            onClose={() => {
              setShowJobForm(false);
              setSelectedJobId(null);
            }}
            onSubmit={() => {
              const coinCost = 20;
              if (coinBalance >= coinCost) {
                setCoinBalance(prev => prev - coinCost);
              }
            }}
          />
        )}
      </div>
    </div>
  );
};

export default FullTimeJobs;
