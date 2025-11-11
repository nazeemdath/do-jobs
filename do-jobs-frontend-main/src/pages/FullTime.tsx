import { useState, useEffect } from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { AnimatedInput } from "@/components/ui/animated-input";
import { placeholderTexts } from "@/data/placeholderTexts";
import { Search, Briefcase, ArrowLeft, Laptop, Building2, Globe, Heart, MapPin, DollarSign, Clock, Bookmark, ArrowUpDown, CheckCircle2, Star, TrendingUp, Stethoscope, Code, Calculator, ShoppingBag, Package, Hotel, Shield, Users, LayoutGrid, Factory, Megaphone, Grid3x3, FileText, ListChecks } from "lucide-react";
import { Link } from "react-router-dom";
import JobDetailModal from "@/components/JobDetailModal";
import { sampleJobs } from "@/data/sampleJobs";
import type { Job } from "@/types/job";
import { cn } from "@/lib/utils";
import { MultiSelectDropdown } from "@/components/MultiSelectDropdown";
import { Skeleton } from "@/components/ui/skeleton";
import { toast } from "sonner";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Slider } from "@/components/ui/slider";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetDescription } from "@/components/ui/sheet";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ApplicationCard } from "@/components/ApplicationCard";
import { sampleApplications } from "@/data/sampleApplications";
import type { JobApplication } from "@/types/application";

// Helper functions for data inference
const inferIndustry = (job: Job): string => {
  const title = job.title.toLowerCase();
  const employer = job.employer.toLowerCase();
  
  if (title.includes('nurse') || title.includes('medical') || title.includes('pharmacy') || title.includes('doctor') || employer.includes('health')) {
    return 'Healthcare';
  }
  if (title.includes('developer') || title.includes('engineer') || title.includes('tech') || employer.includes('tech')) {
    return 'Technology';
  }
  if (title.includes('accountant') || title.includes('financial') || title.includes('analyst')) {
    return 'Finance';
  }
  if (title.includes('warehouse') || title.includes('logistics') || title.includes('driver') || title.includes('delivery')) {
    return 'Logistics';
  }
  if (title.includes('manager') || title.includes('director') || title.includes('executive')) {
    return 'Management';
  }
  if (title.includes('security') || title.includes('guard')) {
    return 'Security';
  }
  if (title.includes('support') || title.includes('representative') || title.includes('service')) {
    return 'Customer Service';
  }
  if (title.includes('admin') || title.includes('clerk') || title.includes('assistant') || title.includes('data entry')) {
    return 'Administrative';
  }
  if (employer.includes('manufacturing') || title.includes('assembly') || title.includes('production')) {
    return 'Manufacturing';
  }
  if (title.includes('hotel') || title.includes('hospitality') || employer.includes('hotel')) {
    return 'Hospitality';
  }
  return 'Other';
};

const inferJobFunction = (job: Job): string => {
  const title = job.title.toLowerCase();
  
  if (title.includes('engineer') || title.includes('developer')) return 'Engineering';
  if (title.includes('manager') || title.includes('director')) return 'Management';
  if (title.includes('sales') || title.includes('business development')) return 'Sales';
  if (title.includes('support') || title.includes('service') || title.includes('representative')) return 'Support';
  if (title.includes('admin') || title.includes('clerk') || title.includes('assistant')) return 'Administrative';
  if (title.includes('warehouse') || title.includes('logistics') || title.includes('driver')) return 'Operations';
  if (title.includes('analyst') || title.includes('data')) return 'Analytics';
  if (title.includes('design') || title.includes('creative')) return 'Design';
  if (title.includes('marketing')) return 'Marketing';
  if (title.includes('hr') || title.includes('recruiting')) return 'Human Resources';
  if (title.includes('security') || title.includes('guard')) return 'Security';
  if (title.includes('pharmacy') || title.includes('medical') || title.includes('nurse')) return 'Healthcare';
  if (title.includes('hotel') || title.includes('front desk')) return 'Hospitality';
  
  return 'Other';
};

const inferExperienceLevel = (job: Job): string => {
  const title = job.title.toLowerCase();
  const requirements = job.requirements.join(' ').toLowerCase();
  const salary = job.salary;
  
  if (title.includes('senior') || title.includes('lead') || title.includes('principal')) {
    return 'Senior';
  }
  if (title.includes('manager') || title.includes('director') || title.includes('executive')) {
    return 'Management';
  }
  if (requirements.includes('5+ years') || requirements.includes('experienced') || salary > 30) {
    return 'Mid-Level';
  }
  if (requirements.includes('entry') || requirements.includes('beginner') || requirements.includes('no experience')) {
    return 'Entry Level';
  }
  
  // Default based on salary
  if (salary > 35) return 'Senior';
  if (salary > 25) return 'Mid-Level';
  return 'Entry Level';
};

const inferWorkType = (job: Job): string => {
  const location = job.location.toLowerCase();
  const description = job.description.toLowerCase();
  
  if (location.includes('remote') || description.includes('work from home') || location.includes('home office')) {
    return 'remote';
  }
  if (description.includes('hybrid') || location.includes('hybrid')) {
    return 'hybrid';
  }
  return 'on-site';
};

// Get related jobs function
const getRelatedJobs = (currentJob: Job, allJobs: Job[]) => {
  return allJobs.filter(j => 
    j.id !== currentJob.id && 
    j.employer === currentJob.employer &&
    (j.category === 'full-time' || j.jobType === 'full-time')
  );
};

const STORAGE_KEY = "fulltime-filters";
const SAVED_JOBS_KEY = "fulltime-saved-jobs";

const FullTime = () => {
  const [selectedJob, setSelectedJob] = useState<Job | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [activeTab, setActiveTab] = useState("all");
  const [activeCategoryTab, setActiveCategoryTab] = useState("all");
  const [isLoading, setIsLoading] = useState(false);
  const [showMoreCategories, setShowMoreCategories] = useState(false);
  const [mainView, setMainView] = useState<"browse" | "applications">("browse");
  const [applicationStatusFilter, setApplicationStatusFilter] = useState("all");
  
  // Multi-select filters
  const [selectedIndustries, setSelectedIndustries] = useState<string[]>([]);
  const [selectedLocations, setSelectedLocations] = useState<string[]>([]);
  const [selectedExperienceLevels, setSelectedExperienceLevels] = useState<string[]>([]);
  const [salaryRange, setSalaryRange] = useState<[number, number]>([0, 200000]);
  const [sortBy, setSortBy] = useState("newest");
  
  // Saved jobs
  const [savedJobs, setSavedJobs] = useState<string[]>([]);
  
  // Applications
  const [applications, setApplications] = useState<JobApplication[]>(sampleApplications);

  // Load saved data from localStorage
  useEffect(() => {
    const savedFilters = localStorage.getItem(STORAGE_KEY);
    if (savedFilters) {
      const parsed = JSON.parse(savedFilters);
      setActiveTab(parsed.activeTab || "all");
      setActiveCategoryTab(parsed.activeCategoryTab || "all");
      setSelectedIndustries(parsed.selectedIndustries || []);
      setSelectedLocations(parsed.selectedLocations || []);
      setSelectedExperienceLevels(parsed.selectedExperienceLevels || []);
      setSalaryRange(parsed.salaryRange || [0, 200000]);
      setSortBy(parsed.sortBy || "newest");
    }

    const savedJobsData = localStorage.getItem(SAVED_JOBS_KEY);
    if (savedJobsData) {
      setSavedJobs(JSON.parse(savedJobsData));
    }
  }, []);

  // Save filters to localStorage
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({
      activeTab,
      activeCategoryTab,
      selectedIndustries,
      selectedLocations,
      selectedExperienceLevels,
      salaryRange,
      sortBy,
    }));
  }, [activeTab, activeCategoryTab, selectedIndustries, selectedLocations, selectedExperienceLevels, salaryRange, sortBy]);

  // Save jobs to localStorage
  useEffect(() => {
    localStorage.setItem(SAVED_JOBS_KEY, JSON.stringify(savedJobs));
  }, [savedJobs]);

  const toggleSaveJob = (jobId: string) => {
    setSavedJobs(prev => {
      const isSaved = prev.includes(jobId);
      toast.success(isSaved ? "Job removed from saved" : "Job saved successfully");
      return isSaved ? prev.filter(id => id !== jobId) : [...prev, jobId];
    });
  };

  // Get all full-time jobs
  const fullTimeJobs = sampleJobs.filter(j => j.jobType === "full-time");

  // Build dynamic filter options with counts
  const getIndustryOptions = () => {
    const industries = Array.from(new Set(fullTimeJobs.map(j => inferIndustry(j))));
    return industries.map(industry => ({
      value: industry,
      label: industry,
      count: fullTimeJobs.filter(j => inferIndustry(j) === industry).length
    }));
  };

  const getLocationOptions = () => {
    const locations = Array.from(new Set(fullTimeJobs.map(j => j.location)));
    return locations.map(location => ({
      value: location,
      label: location,
      count: fullTimeJobs.filter(j => j.location === location).length
    }));
  };

  const getExperienceLevelOptions = () => {
    const levels = Array.from(new Set(fullTimeJobs.map(j => inferExperienceLevel(j))));
    return levels.map(level => ({
      value: level,
      label: level,
      count: fullTimeJobs.filter(j => inferExperienceLevel(j) === level).length
    }));
  };

  // Helper function to determine job tags
  const getJobTags = (job: Job): string[] => {
    const tags: string[] = [];
    
    if (job.urgent) tags.push("Immediate Start");
    
    const expLevel = inferExperienceLevel(job);
    if (expLevel === "Entry Level") tags.push("Fresh Grad Friendly");
    
    // Add "Verified Employer" for specific employers (mock logic)
    const verifiedEmployers = ["TechCorp", "HealthPlus Medical", "Global Finance Group"];
    if (verifiedEmployers.includes(job.employer)) tags.push("Verified Employer");
    
    return tags;
  };

  // Filter and sort jobs
  const getFilteredJobs = () => {
    let jobs = fullTimeJobs;
    
    // Search query
    if (searchQuery) {
      jobs = jobs.filter(j =>
        j.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        j.employer.toLowerCase().includes(searchQuery.toLowerCase()) ||
        j.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        j.requirements.some(r => r.toLowerCase().includes(searchQuery.toLowerCase()))
      );
    }
    
    // Tab filter (work type)
    if (activeTab !== "all") {
      jobs = jobs.filter(j => inferWorkType(j) === activeTab);
    }
    
    // Category tab filter
    if (activeCategoryTab !== "all") {
      jobs = jobs.filter(j => inferIndustry(j) === activeCategoryTab);
    }
    
    // Industry filter (multi-select)
    if (selectedIndustries.length > 0) {
      jobs = jobs.filter(j => selectedIndustries.includes(inferIndustry(j)));
    }
    
    // Location filter
    if (selectedLocations.length > 0) {
      jobs = jobs.filter(j => selectedLocations.includes(j.location));
    }
    
    // Experience level filter
    if (selectedExperienceLevels.length > 0) {
      jobs = jobs.filter(j => selectedExperienceLevels.includes(inferExperienceLevel(j)));
    }
    
    // Salary range filter
    jobs = jobs.filter(j => {
      const annualSalary = j.salaryType === "hourly" ? j.salary * 2080 : j.salary * 12;
      return annualSalary >= salaryRange[0] && annualSalary <= salaryRange[1];
    });
    
    // Sort jobs
    if (sortBy === "newest") {
      jobs.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
    } else if (sortBy === "salary-high") {
      jobs.sort((a, b) => {
        const salaryA = a.salaryType === "hourly" ? a.salary * 2080 : a.salary * 12;
        const salaryB = b.salaryType === "hourly" ? b.salary * 2080 : b.salary * 12;
        return salaryB - salaryA;
      });
    } else if (sortBy === "salary-low") {
      jobs.sort((a, b) => {
        const salaryA = a.salaryType === "hourly" ? a.salary * 2080 : a.salary * 12;
        const salaryB = b.salaryType === "hourly" ? b.salary * 2080 : b.salary * 12;
        return salaryA - salaryB;
      });
    }
    
    return jobs;
  };

  const filteredJobs = getFilteredJobs();
  const remoteJobsCount = fullTimeJobs.filter(j => inferWorkType(j) === 'remote').length;
  const uniqueCompanies = new Set(fullTimeJobs.map(j => j.employer)).size;

  const tabs = [
    { id: "all", label: "All Jobs", icon: Briefcase },
    { id: "remote", label: "Remote", icon: Laptop },
    { id: "on-site", label: "On-Site", icon: Building2 },
    { id: "hybrid", label: "Hybrid", icon: Globe }
  ];

  // Main category tabs for primary display
  const mainCategoryTabs = [
    { id: "all", label: "All", icon: LayoutGrid, color: "from-slate-400 to-gray-500" },
    { id: "Technology", label: "Technology", icon: Code, color: "from-blue-400 to-indigo-500" },
    { id: "Healthcare", label: "Healthcare", icon: Stethoscope, color: "from-red-400 to-pink-500" },
    { id: "Finance", label: "Finance", icon: Calculator, color: "from-green-400 to-emerald-500" },
    { id: "Retail", label: "Retail", icon: ShoppingBag, color: "from-purple-400 to-violet-500" },
    { id: "Logistics", label: "Logistics", icon: Package, color: "from-orange-400 to-amber-500" },
  ];

  // Additional categories for "More" section
  const moreCategoryTabs = [
    { id: "Hospitality", label: "Hospitality", icon: Hotel, color: "from-cyan-400 to-teal-500" },
    { id: "Security", label: "Security", icon: Shield, color: "from-yellow-400 to-orange-500" },
    { id: "Customer Service", label: "Customer Service", icon: Users, color: "from-pink-400 to-rose-500" },
    { id: "Administrative", label: "Administrative", icon: Building2, color: "from-indigo-400 to-purple-500" },
    { id: "Manufacturing", label: "Manufacturing", icon: Factory, color: "from-gray-400 to-slate-500" },
    { id: "Marketing", label: "Marketing", icon: Megaphone, color: "from-rose-400 to-red-500" },
  ];

  const handleResetFilters = () => {
    setSelectedIndustries([]);
    setSelectedLocations([]);
    setSelectedExperienceLevels([]);
    setSalaryRange([0, 200000]);
    setActiveTab("all");
    setActiveCategoryTab("all");
    toast.success("Filters reset");
  };

  const activeFilterCount = 
    (activeTab !== "all" ? 1 : 0) +
    (activeCategoryTab !== "all" ? 1 : 0) +
    selectedIndustries.length +
    selectedLocations.length +
    selectedExperienceLevels.length +
    (salaryRange[0] > 0 || salaryRange[1] < 200000 ? 1 : 0);

  // Filter applications
  const getFilteredApplications = () => {
    if (applicationStatusFilter === "all") return applications;
    return applications.filter(app => app.status === applicationStatusFilter);
  };

  const filteredApplications = getFilteredApplications();

  // Application stats
  const activeApplicationsCount = applications.filter(a => 
    ['applied', 'under_review', 'interview_scheduled', 'interviewed', 'offer_received'].includes(a.status)
  ).length;
  
  const interviewsScheduled = applications.filter(a => a.status === 'interview_scheduled').length;
  const offersReceived = applications.filter(a => a.status === 'offer_received').length;

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-teal-50 to-cyan-50 dark:from-emerald-950 dark:via-teal-950 dark:to-cyan-950 pb-20">
      <div className="container mx-auto px-4 py-6 space-y-6 max-w-2xl">
        {/* Header */}
        <div className="flex items-center gap-4 mb-6">
          <Link to="/">
            <Button variant="ghost" size="icon" className="h-12 w-12">
              <ArrowLeft className="h-6 w-6" />
            </Button>
          </Link>
          <div className="flex items-center gap-3">
            <div className="bg-gradient-to-br from-emerald-500 to-teal-600 p-3 rounded-2xl shadow-lg">
              <Briefcase className="h-7 w-7 text-white" />
            </div>
            <div>
              <h1 className="text-3xl font-bold bg-gradient-to-r from-emerald-600 to-teal-600 bg-clip-text text-transparent">
                Explore Permanent Opportunities
              </h1>
              <p className="text-sm text-muted-foreground">Find your next full-time role with verified employers</p>
            </div>
          </div>
        </div>

        {/* Main View Toggle Tabs */}
        <Tabs value={mainView} onValueChange={(v) => setMainView(v as "browse" | "applications")} className="w-full">
          <TabsList className="grid w-full grid-cols-2 h-14">
            <TabsTrigger value="browse" className="gap-2">
              <Briefcase className="h-4 w-4" />
              Browse Jobs
            </TabsTrigger>
            <TabsTrigger value="applications" className="gap-2">
              <ListChecks className="h-4 w-4" />
              My Applications ({activeApplicationsCount})
            </TabsTrigger>
          </TabsList>

          {/* Browse Jobs Content */}
          <TabsContent value="browse" className="space-y-6 mt-6">
            {/* Stats Bar */}
            <div className="grid grid-cols-3 gap-3 p-4 bg-card rounded-2xl border shadow-sm">
              <div className="text-center">
                <p className="text-2xl font-bold text-emerald-600">{filteredJobs.length}</p>
                <p className="text-xs text-muted-foreground">Available</p>
              </div>
              <div className="text-center border-l border-r">
                <p className="text-2xl font-bold text-teal-600">{remoteJobsCount}</p>
                <p className="text-xs text-muted-foreground">Remote</p>
              </div>
              <div className="text-center">
                <p className="text-2xl font-bold text-cyan-600">{uniqueCompanies}</p>
                <p className="text-xs text-muted-foreground">Companies</p>
              </div>
            </div>

        {/* Search Bar */}
        <div className="relative">
          <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-muted-foreground h-5 w-5" />
          <AnimatedInput
            placeholderTexts={placeholderTexts.fullTime}
            className="pl-12 h-12 rounded-xl bg-card border-2"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>

        {/* Tabs for Work Type */}
        <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const count = tab.id === "all" 
              ? fullTimeJobs.length 
              : fullTimeJobs.filter(j => inferWorkType(j) === tab.id).length;
            
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={cn(
                  "flex items-center gap-2 px-5 py-3 rounded-2xl text-sm font-semibold transition-all whitespace-nowrap shadow-sm",
                  activeTab === tab.id
                    ? "bg-gradient-to-r from-emerald-500 to-teal-600 text-white shadow-lg scale-105"
                    : "bg-card text-muted-foreground hover:bg-accent border"
                )}
              >
                <Icon className="h-4 w-4" />
                {tab.label}
                <Badge 
                  variant="secondary" 
                  className={cn(
                    "ml-1 border-0",
                    activeTab === tab.id
                      ? "bg-white/20 text-white"
                      : "bg-emerald-100 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-300"
                  )}
                >
                  {count}
                </Badge>
              </button>
            );
          })}
        </div>

        {/* Category Tabs - Main Page Style */}
        <div className="space-y-3">
          <div className="flex items-center justify-between px-1">
            <h2 className="text-lg font-bold flex items-center gap-2">
              🏢 Browse by Industry
            </h2>
          </div>

          {/* Main Categories - Horizontal Scroll */}
          <div className="flex gap-2.5 overflow-x-auto pb-1 scrollbar-hide">
            {mainCategoryTabs.map((tab) => {
              const Icon = tab.icon;
              const count = tab.id === "all" 
                ? fullTimeJobs.length 
                : fullTimeJobs.filter(j => inferIndustry(j) === tab.id).length;

              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveCategoryTab(tab.id)}
                  className="shrink-0"
                >
                  <div className="flex flex-col items-center gap-1.5 min-w-[68px]">
                    <div className={cn(
                      "w-14 h-14 rounded-xl flex items-center justify-center transition-all",
                      `bg-gradient-to-br ${tab.color}`,
                      activeCategoryTab === tab.id 
                        ? "shadow-md scale-105" 
                        : "opacity-70 hover:opacity-90 shadow-sm hover:shadow-md hover:scale-105"
                    )}>
                      <Icon className="h-6 w-6 text-white" />
                    </div>
                    <div className="flex flex-col items-center">
                      <span className={cn(
                        "text-[11px] font-medium text-center leading-tight",
                        activeCategoryTab === tab.id ? "text-foreground" : "text-muted-foreground"
                      )}>
                        {tab.label}
                      </span>
                      <span className="text-[9px] text-muted-foreground">{count}</span>
                    </div>
                  </div>
                </button>
              );
            })}

            {/* More Button */}
            <button
              onClick={() => setShowMoreCategories(true)}
              className="shrink-0"
            >
              <div className="flex flex-col items-center gap-1.5 min-w-[68px]">
                <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-gray-400 to-slate-500 opacity-70 hover:opacity-90 flex items-center justify-center shadow-sm hover:shadow-md transition-all hover:scale-105">
                  <Grid3x3 className="h-6 w-6 text-white" />
                </div>
                <div className="flex flex-col items-center">
                  <span className="text-[11px] font-medium text-center leading-tight text-muted-foreground">
                    More
                  </span>
                  <span className="text-[9px] text-muted-foreground">+{moreCategoryTabs.length}</span>
                </div>
              </div>
            </button>
          </div>
        </div>

        {/* Filter Controls */}
        <div className="space-y-3">
          <div className="flex gap-2 overflow-x-auto scrollbar-hide">
            <MultiSelectDropdown
              label="Industry"
              options={getIndustryOptions()}
              selectedValues={selectedIndustries}
              onChange={setSelectedIndustries}
              placeholder="All Industries"
            />
            <MultiSelectDropdown
              label="Location"
              options={getLocationOptions()}
              selectedValues={selectedLocations}
              onChange={setSelectedLocations}
              placeholder="All Locations"
            />
            <MultiSelectDropdown
              label="Experience"
              options={getExperienceLevelOptions()}
              selectedValues={selectedExperienceLevels}
              onChange={setSelectedExperienceLevels}
              placeholder="All Levels"
            />
          </div>

          {/* Salary Range Filter */}
          <div className="p-4 bg-card rounded-xl border space-y-3">
            <div className="flex justify-between items-center">
              <label className="text-sm font-medium">Salary Range</label>
              <span className="text-sm text-muted-foreground">
                ${salaryRange[0].toLocaleString()} - ${salaryRange[1].toLocaleString()}/year
              </span>
            </div>
            <Slider
              value={salaryRange}
              onValueChange={(value) => setSalaryRange(value as [number, number])}
              min={0}
              max={200000}
              step={10000}
              className="w-full"
            />
          </div>
        </div>

        {/* Active Filters & Actions */}
        <div className="flex items-center justify-between gap-3">
          <div className="flex-1">
            {activeFilterCount > 0 && (
              <div className="flex items-center gap-2 flex-wrap">
                {activeTab !== "all" && (
                  <Badge className="gap-2 bg-emerald-100 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-300 border-emerald-200 dark:border-emerald-800">
                    {tabs.find(t => t.id === activeTab)?.label}
                  </Badge>
                )}
                {activeCategoryTab !== "all" && (
                  <Badge className="gap-2 bg-teal-100 dark:bg-teal-900/30 text-teal-700 dark:text-teal-300 border-teal-200 dark:border-teal-800">
                    {[...mainCategoryTabs, ...moreCategoryTabs].find(t => t.id === activeCategoryTab)?.label}
                  </Badge>
                )}
                {selectedIndustries.length > 0 && (
                  <Badge className="bg-cyan-100 dark:bg-cyan-900/30 text-cyan-700 dark:text-cyan-300 border-cyan-200 dark:border-cyan-800">
                    {selectedIndustries.length} {selectedIndustries.length === 1 ? 'Industry' : 'Industries'}
                  </Badge>
                )}
                {selectedLocations.length > 0 && (
                  <Badge className="bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 border-blue-200 dark:border-blue-800">
                    {selectedLocations.length} {selectedLocations.length === 1 ? 'Location' : 'Locations'}
                  </Badge>
                )}
                {selectedExperienceLevels.length > 0 && (
                  <Badge className="bg-violet-100 dark:bg-violet-900/30 text-violet-700 dark:text-violet-300 border-violet-200 dark:border-violet-800">
                    {selectedExperienceLevels.length} {selectedExperienceLevels.length === 1 ? 'Level' : 'Levels'}
                  </Badge>
                )}
                {(salaryRange[0] > 0 || salaryRange[1] < 200000) && (
                  <Badge className="bg-amber-100 dark:bg-amber-900/30 text-amber-700 dark:text-amber-300 border-amber-200 dark:border-amber-800">Salary Range</Badge>
                )}
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={handleResetFilters}
                  className="text-destructive hover:text-destructive hover:bg-destructive/10 h-7 px-2"
                >
                  Clear All
                </Button>
              </div>
            )}
          </div>

          {/* Sort By */}
          <Select value={sortBy} onValueChange={setSortBy}>
            <SelectTrigger className="w-[160px] h-9">
              <ArrowUpDown className="h-4 w-4 mr-2" />
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="newest">Newest First</SelectItem>
              <SelectItem value="salary-high">Salary: High-Low</SelectItem>
              <SelectItem value="salary-low">Salary: Low-High</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Results Count */}
        <div className="px-1">
          <p className="text-muted-foreground text-sm">
            {filteredJobs.length} {filteredJobs.length === 1 ? 'position' : 'positions'} found
          </p>
        </div>

        {/* Job Listings */}
        {isLoading ? (
          <div className="space-y-3">
            {[1, 2, 3].map((i) => (
              <Skeleton key={i} className="h-48 rounded-xl" />
            ))}
          </div>
        ) : (
          <div className="space-y-3">
            {filteredJobs.map((job) => {
              const tags = getJobTags(job);
              const annualSalary = job.salaryType === "hourly" 
                ? `$${(job.salary * 2080).toLocaleString()}/year` 
                : `$${(job.salary * 12).toLocaleString()}/year`;
              
              return (
                <div
                  key={job.id}
                  className="bg-card rounded-xl border p-4 hover:shadow-md transition-all cursor-pointer group"
                  onClick={() => setSelectedJob(job)}
                >
                  <div className="flex justify-between items-start gap-3 mb-3">
                    <div className="flex-1 min-w-0">
                      <h3 className="font-bold text-lg mb-1 group-hover:text-emerald-600 transition-colors line-clamp-1">
                        {job.title}
                      </h3>
                      <p className="text-muted-foreground font-medium mb-2">{job.employer}</p>
                      
                      <div className="flex flex-wrap gap-2 text-sm text-muted-foreground mb-2">
                        <div className="flex items-center gap-1">
                          <MapPin className="h-3.5 w-3.5" />
                          <span>{job.location}</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <DollarSign className="h-3.5 w-3.5" />
                          <span className="font-semibold text-emerald-600">{annualSalary}</span>
                        </div>
                      </div>

                      <p className="text-sm text-muted-foreground line-clamp-2 mb-3">
                        {job.description}
                      </p>

                      {/* Tags */}
                      <div className="flex flex-wrap gap-2 mb-3">
                        <Badge variant="secondary" className="text-xs bg-emerald-100 text-emerald-800 border-emerald-300">
                          Full-Time
                        </Badge>
                        {tags.map((tag) => {
                          let variant: "default" | "secondary" | "outline" = "outline";
                          let icon = null;
                          
                          if (tag === "Immediate Start") {
                            variant = "default";
                            icon = <TrendingUp className="h-3 w-3 mr-1" />;
                          } else if (tag === "Fresh Grad Friendly") {
                            icon = <Star className="h-3 w-3 mr-1" />;
                          } else if (tag === "Verified Employer") {
                            icon = <CheckCircle2 className="h-3 w-3 mr-1" />;
                          }
                          
                          return (
                            <Badge key={tag} variant={variant} className="text-xs flex items-center gap-1">
                              {icon}
                              {tag}
                            </Badge>
                          );
                        })}
                      </div>
                    </div>

                    {/* Save Button */}
                    <Button
                      variant="ghost"
                      size="icon"
                      className="h-9 w-9 flex-shrink-0"
                      onClick={(e) => {
                        e.stopPropagation();
                        toggleSaveJob(job.id);
                      }}
                    >
                      <Bookmark 
                        className={cn(
                          "h-5 w-5 transition-colors",
                          savedJobs.includes(job.id) 
                            ? "fill-emerald-600 text-emerald-600" 
                            : "text-muted-foreground"
                        )} 
                      />
                    </Button>
                  </div>

                  {/* Apply Button */}
                  <Button 
                    className="w-full bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700"
                    onClick={(e) => {
                      e.stopPropagation();
                      setSelectedJob(job);
                    }}
                  >
                    Apply Now
                  </Button>
                </div>
              );
            })}
            
            {filteredJobs.length === 0 && (
              <div className="text-center py-16 px-4">
                <Briefcase className="h-20 w-20 text-muted-foreground mx-auto mb-4 opacity-40" />
                <p className="text-lg font-medium text-muted-foreground mb-2">
                  No full-time roles available right now
                </p>
                <p className="text-sm text-muted-foreground">
                  Check back soon — new jobs are added daily
                </p>
              </div>
            )}
          </div>
        )}
          </TabsContent>

          {/* My Applications Content */}
          <TabsContent value="applications" className="space-y-6 mt-6">
            {/* Applications Stats */}
            <div className="grid grid-cols-3 gap-3 p-4 bg-card rounded-2xl border shadow-sm">
              <div className="text-center">
                <p className="text-2xl font-bold text-blue-600">{activeApplicationsCount}</p>
                <p className="text-xs text-muted-foreground">Active</p>
              </div>
              <div className="text-center border-l border-r">
                <p className="text-2xl font-bold text-purple-600">{interviewsScheduled}</p>
                <p className="text-xs text-muted-foreground">Interviews</p>
              </div>
              <div className="text-center">
                <p className="text-2xl font-bold text-emerald-600">{offersReceived}</p>
                <p className="text-xs text-muted-foreground">Offers</p>
              </div>
            </div>

            {/* Status Filter */}
            <div className="flex items-center gap-2">
              <Select value={applicationStatusFilter} onValueChange={setApplicationStatusFilter}>
                <SelectTrigger className="w-[200px]">
                  <SelectValue placeholder="Filter by status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Applications</SelectItem>
                  <SelectItem value="applied">Applied</SelectItem>
                  <SelectItem value="under_review">Under Review</SelectItem>
                  <SelectItem value="interview_scheduled">Interview Scheduled</SelectItem>
                  <SelectItem value="interviewed">Interviewed</SelectItem>
                  <SelectItem value="offer_received">Offer Received</SelectItem>
                  <SelectItem value="accepted">Accepted</SelectItem>
                  <SelectItem value="rejected">Rejected</SelectItem>
                  <SelectItem value="withdrawn">Withdrawn</SelectItem>
                </SelectContent>
              </Select>
              <div className="ml-auto text-sm text-muted-foreground">
                {filteredApplications.length} application{filteredApplications.length !== 1 ? 's' : ''}
              </div>
            </div>

            {/* Applications List */}
            <div className="space-y-4">
              {filteredApplications.length === 0 ? (
                <div className="text-center py-16 px-4">
                  <FileText className="h-20 w-20 text-muted-foreground mx-auto mb-4 opacity-40" />
                  <p className="text-lg font-medium text-muted-foreground mb-2">
                    {applicationStatusFilter === "all" 
                      ? "No applications yet" 
                      : "No applications with this status"}
                  </p>
                  <p className="text-sm text-muted-foreground mb-4">
                    {applicationStatusFilter === "all"
                      ? "Start applying to full-time positions to track them here"
                      : "Try selecting a different status filter"}
                  </p>
                  {applicationStatusFilter === "all" && (
                    <Button onClick={() => setMainView("browse")} className="gap-2">
                      <Briefcase className="h-4 w-4" />
                      Browse Jobs
                    </Button>
                  )}
                </div>
              ) : (
                filteredApplications.map((application) => (
                  <ApplicationCard
                    key={application.id}
                    application={application}
                    onClick={() => {
                      // Could open a modal with more details
                      toast.info("Application details coming soon");
                    }}
                  />
                ))
              )}
            </div>
          </TabsContent>
        </Tabs>
      </div>

      {/* Job Detail Modal */}
      {selectedJob && (
        <JobDetailModal
          job={selectedJob}
          open={!!selectedJob}
          onClose={() => setSelectedJob(null)}
          isSaved={savedJobs.includes(selectedJob.id)}
          onToggleSave={() => toggleSaveJob(selectedJob.id)}
          relatedJobs={getRelatedJobs(selectedJob, fullTimeJobs)}
          onJobClick={(job) => setSelectedJob(job)}
        />
      )}

      {/* More Categories Sheet */}
      <Sheet open={showMoreCategories} onOpenChange={setShowMoreCategories}>
        <SheetContent side="bottom" className="h-[70vh] overflow-y-auto">
          <SheetHeader className="mb-6">
            <SheetTitle>All Industries</SheetTitle>
            <SheetDescription>Explore all full-time job categories</SheetDescription>
          </SheetHeader>

          {/* All Categories Grid */}
          <div className="space-y-4">
            {/* Main Categories */}
            <div>
              <h3 className="text-sm font-semibold text-muted-foreground mb-3 px-1">Popular Industries</h3>
              <div className="grid grid-cols-3 gap-3">
                {mainCategoryTabs.slice(1).map((tab) => {
                  const Icon = tab.icon;
                  const count = fullTimeJobs.filter(j => inferIndustry(j) === tab.id).length;

                  return (
                    <Button
                      key={tab.id}
                      variant="ghost"
                      onClick={() => {
                        setActiveCategoryTab(tab.id);
                        setShowMoreCategories(false);
                      }}
                      className={cn(
                        "h-auto py-4 px-3 flex flex-col items-center gap-2.5 relative transition-all border-0",
                        activeCategoryTab === tab.id 
                          ? `bg-gradient-to-br ${tab.color} text-white hover:opacity-90 shadow-lg scale-105` 
                          : "bg-card hover:shadow-md"
                      )}
                    >
                      <div className={cn(
                        "w-10 h-10 rounded-lg flex items-center justify-center transition-all",
                        `bg-gradient-to-br ${tab.color}`,
                        activeCategoryTab === tab.id ? "shadow-sm" : "opacity-70"
                      )}>
                        <Icon className="h-5 w-5 text-white" />
                      </div>
                      <div className="flex flex-col items-center gap-0.5">
                        <span className={cn(
                          "text-xs font-medium leading-none text-center",
                          activeCategoryTab === tab.id ? "text-white" : "text-foreground"
                        )}>{tab.label}</span>
                        <span className={cn(
                          "text-[10px]",
                          activeCategoryTab === tab.id ? "text-white/80" : "text-muted-foreground"
                        )}>{count} jobs</span>
                      </div>
                    </Button>
                  );
                })}
              </div>
            </div>

            {/* More Categories */}
            <div>
              <h3 className="text-sm font-semibold text-muted-foreground mb-3 px-1">More Industries</h3>
              <div className="grid grid-cols-3 gap-3">
                {moreCategoryTabs.map((tab) => {
                  const Icon = tab.icon;
                  const count = fullTimeJobs.filter(j => inferIndustry(j) === tab.id).length;

                  return (
                    <Button
                      key={tab.id}
                      variant="ghost"
                      onClick={() => {
                        setActiveCategoryTab(tab.id);
                        setShowMoreCategories(false);
                      }}
                      className={cn(
                        "h-auto py-4 px-3 flex flex-col items-center gap-2.5 relative transition-all border-0",
                        activeCategoryTab === tab.id 
                          ? `bg-gradient-to-br ${tab.color} text-white hover:opacity-90 shadow-lg scale-105` 
                          : "bg-card hover:shadow-md"
                      )}
                    >
                      <div className={cn(
                        "w-10 h-10 rounded-lg flex items-center justify-center transition-all",
                        `bg-gradient-to-br ${tab.color}`,
                        activeCategoryTab === tab.id ? "shadow-sm" : "opacity-70"
                      )}>
                        <Icon className="h-5 w-5 text-white" />
                      </div>
                      <div className="flex flex-col items-center gap-0.5">
                        <span className={cn(
                          "text-xs font-medium leading-none text-center",
                          activeCategoryTab === tab.id ? "text-white" : "text-foreground"
                        )}>{tab.label}</span>
                        <span className={cn(
                          "text-[10px]",
                          activeCategoryTab === tab.id ? "text-white/80" : "text-muted-foreground"
                        )}>{count} jobs</span>
                      </div>
                    </Button>
                  );
                })}
              </div>
            </div>
          </div>
        </SheetContent>
      </Sheet>
    </div>
  );
};

export default FullTime;
