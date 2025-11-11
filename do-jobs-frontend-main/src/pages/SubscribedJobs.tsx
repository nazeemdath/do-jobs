import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { AnimatedInput } from "@/components/ui/animated-input";
import { placeholderTexts } from "@/data/placeholderTexts";
import { Search, Bell, ArrowLeft, BellOff, Calendar as CalendarIcon, SlidersHorizontal, X } from "lucide-react";
import { Link } from "react-router-dom";
import JobCard from "@/components/JobCard";
import JobDetailModal from "@/components/JobDetailModal";
import { sampleJobs } from "@/data/sampleJobs";
import type { Job } from "@/types/job";
import { Badge } from "@/components/ui/badge";
import { toast } from "sonner";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import FilterBar from "@/components/FilterBar";
import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { MultiSelectDropdown } from "@/components/MultiSelectDropdown";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";
import { cn } from "@/lib/utils";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";
import { ChevronDown } from "lucide-react";

const STORAGE_KEY = "subscribedJobs_filters";

const SubscribedJobs = () => {
  const [selectedJob, setSelectedJob] = useState<Job | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [subscribedEmployers, setSubscribedEmployers] = useState<string[]>([
    "Fashion Outlet Mall",
    "City Center Cafe",
  ]);
  const [savedJobs, setSavedJobs] = useState<string[]>([]);
  const [showFilters, setShowFilters] = useState(false);
  const [selectedDate, setSelectedDate] = useState<number | null>(null);
  const [selectedDates, setSelectedDates] = useState<Date[] | undefined>();
  const [selectedEmployers, setSelectedEmployers] = useState<string[]>([]);
  const [selectedBranches, setSelectedBranches] = useState<string[]>([]);
  const [selectedPositions, setSelectedPositions] = useState<string[]>([]);
  const [subscriptionsOpen, setSubscriptionsOpen] = useState(false);

  const [filters, setFilters] = useState(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved) : {
      date: "all", location: "all", employer: "all", salaryRange: "all",
      jobType: "all", sortBy: "all", distance: "all", shiftTiming: "all",
      totalPay: "all", employmentType: "all", additional: "all",
      branch: "all", position: "all",
    };
  });

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(filters));
  }, [filters]);

  const toggleSaveJob = (jobId: string) => {
    setSavedJobs(prev =>
      prev.includes(jobId) ? prev.filter(id => id !== jobId) : [...prev, jobId]
    );
  };

  const toggleSubscribe = (employer: string) => {
    setSubscribedEmployers(prev => {
      const isSubscribed = prev.includes(employer);
      const newSubscriptions = isSubscribed
        ? prev.filter(e => e !== employer)
        : [...prev, employer];
      
      toast.success(isSubscribed 
        ? `Unsubscribed from ${employer}` 
        : `Subscribed to ${employer}`
      );
      
      return newSubscriptions;
    });
  };

  const handleFilterChange = (key: string, value: string) => {
    setFilters(prev => ({ ...prev, [key]: value }));
  };

  const handleResetFilters = () => {
    const defaultFilters = {
      date: "all", location: "all", employer: "all", salaryRange: "all",
      jobType: "all", sortBy: "all", distance: "all", shiftTiming: "all",
      totalPay: "all", employmentType: "all", additional: "all",
      branch: "all", position: "all",
    };
    setFilters(defaultFilters);
    setSelectedEmployers([]);
    setSelectedBranches([]);
    setSelectedPositions([]);
    setSelectedDate(null);
    setSelectedDates(undefined);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(defaultFilters));
  };

  const allEmployers = Array.from(new Set(sampleJobs.map(job => job.employer)));

  // Get subscribed jobs for filtering
  const subscribedJobsList = sampleJobs.filter((job) => subscribedEmployers.includes(job.employer));

  // Generate dynamic options
  const employers = Array.from(new Set(subscribedJobsList.map(j => j.employer))).map(emp => ({
    value: emp,
    label: emp,
    count: subscribedJobsList.filter(j => j.employer === emp).length
  }));

  const getAvailableBranches = () => {
    let jobsToConsider = subscribedJobsList;
    
    if (selectedEmployers.length > 0) {
      jobsToConsider = subscribedJobsList.filter(j => selectedEmployers.includes(j.employer));
    }
    
    return Array.from(new Set(jobsToConsider.map(j => j.outlet))).map(branch => ({
      value: branch,
      label: branch,
      count: jobsToConsider.filter(j => j.outlet === branch).length
    }));
  };

  const getAvailablePositions = () => {
    let jobsToConsider = subscribedJobsList;
    
    if (selectedEmployers.length > 0) {
      jobsToConsider = jobsToConsider.filter(j => selectedEmployers.includes(j.employer));
    }
    
    if (selectedBranches.length > 0) {
      jobsToConsider = jobsToConsider.filter(j => selectedBranches.includes(j.outlet));
    }
    
    return Array.from(new Set(jobsToConsider.map(j => j.title))).map(pos => ({
      value: pos,
      label: pos,
      count: jobsToConsider.filter(j => j.title === pos).length
    }));
  };

  const branches = getAvailableBranches();
  const positions = getAvailablePositions();

  // Generate next 14 days
  const getNextDays = () => {
    const days = [];
    const dayNames = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
    const today = new Date();
    
    for (let i = 0; i < 14; i++) {
      const date = new Date(today);
      date.setDate(today.getDate() + i);
      days.push({
        label: i === 0 ? 'Today' : i === 1 ? 'Tomorrow' : dayNames[date.getDay()],
        date: date.getDate(),
        fullDate: date
      });
    }
    return days;
  };

  const nextDays = getNextDays();

  // Auto-cleanup effects
  useEffect(() => {
    if (selectedBranches.length > 0) {
      const availableBranchValues = branches.map(b => b.value);
      const validBranches = selectedBranches.filter(b => availableBranchValues.includes(b));
      
      if (validBranches.length !== selectedBranches.length) {
        setSelectedBranches(validBranches);
      }
    }
  }, [selectedEmployers]);

  useEffect(() => {
    if (selectedPositions.length > 0) {
      const availablePositionValues = positions.map(p => p.value);
      const validPositions = selectedPositions.filter(p => availablePositionValues.includes(p));
      
      if (validPositions.length !== selectedPositions.length) {
        setSelectedPositions(validPositions);
      }
    }
  }, [selectedEmployers, selectedBranches]);

  const filteredJobs = sampleJobs.filter((job) => {
    const isSubscribed = subscribedEmployers.includes(job.employer);
    
    if (!isSubscribed) return false;

    const matchesSearch =
      job.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      job.employer.toLowerCase().includes(searchQuery.toLowerCase()) ||
      job.location.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesEmployer = selectedEmployers.length === 0 || selectedEmployers.includes(job.employer);
    const matchesBranch = selectedBranches.length === 0 || selectedBranches.includes(job.outlet);
    const matchesPosition = selectedPositions.length === 0 || selectedPositions.includes(job.title);

    const matchesAdditional = filters.additional === "all" || 
      (filters.additional === "urgent" && job.urgent);

    const matchesEmploymentType = filters.employmentType === "all" ||
      filters.employmentType.split(',').includes(job.jobType || "");

    const matchesJobType = filters.jobType === "all" ||
      filters.jobType.split(',').some(cat => job.category?.toLowerCase().includes(cat.toLowerCase()));

    const matchesDistance = filters.distance === "all" || (() => {
      const distance = parseFloat(job.distance?.replace(" km", "") || "999");
      const maxDistance = parseFloat(filters.distance);
      return distance <= maxDistance;
    })();

    return matchesSearch && matchesEmployer && matchesBranch && matchesPosition && 
           matchesAdditional && matchesEmploymentType && matchesJobType && matchesDistance;
  }).sort((a, b) => {
    if (filters.sortBy === "salary-high") return b.salary - a.salary;
    if (filters.sortBy === "salary-low") return a.salary - b.salary;
    if (filters.sortBy === "distance") {
      const distA = parseFloat(a.distance?.replace(" km", "") || "999");
      const distB = parseFloat(b.distance?.replace(" km", "") || "999");
      return distA - distB;
    }
    if (filters.sortBy === "urgent") {
      if (a.urgent && !b.urgent) return -1;
      if (!a.urgent && b.urgent) return 1;
    }
    return b.salary - a.salary;
  });

  const activeFilterCount = Object.values(filters).filter(v => v !== "all").length + 
    selectedEmployers.length + selectedBranches.length + selectedPositions.length +
    (selectedDate !== null ? 1 : 0) + (selectedDates && selectedDates.length > 0 ? 1 : 0);

  return (
    <div className="min-h-screen bg-background pb-20">
      <div className="container mx-auto px-4 py-6 space-y-6 max-w-2xl">
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-cyan-500 via-blue-500 to-indigo-600 p-6 shadow-2xl animate-fade-in">
          <div className="absolute inset-0 bg-grid-white/[0.05] bg-[size:20px_20px]" />
          <div className="relative flex items-center gap-4">
            <Link to="/">
              <Button 
                variant="ghost" 
                size="icon" 
                className="h-12 w-12 rounded-full bg-white/20 backdrop-blur-sm hover:bg-white/30 transition-all duration-300 text-white border border-white/20"
              >
                <ArrowLeft className="h-6 w-6" />
              </Button>
            </Link>
            <div className="flex items-center gap-4 flex-1">
              <div className="bg-white/20 backdrop-blur-md p-3 rounded-2xl border border-white/20 shadow-xl">
                <Bell className="h-8 w-8 text-white drop-shadow-lg" />
              </div>
              <div className="flex-1">
                <h1 className="text-3xl font-bold text-white drop-shadow-md">Subscriptions</h1>
                <p className="text-sm text-white/90 font-medium">
                  {subscribedEmployers.length} employer{subscribedEmployers.length !== 1 ? "s" : ""} subscribed
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="relative">
          <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-muted-foreground h-5 w-5" />
          <AnimatedInput
            placeholderTexts={placeholderTexts.location}
            className="pl-12 h-12 text-base rounded-xl"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>

        <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-hide animate-fade-in">
          <MultiSelectDropdown
            label="Employer"
            options={employers}
            selectedValues={selectedEmployers}
            onChange={setSelectedEmployers}
            placeholder="All Employers"
          />
          <MultiSelectDropdown
            label="Branch"
            options={branches}
            selectedValues={selectedBranches}
            onChange={setSelectedBranches}
            placeholder={selectedEmployers.length > 0 ? "Select Branch" : "All Branches"}
            disabled={branches.length === 0}
          />
          <MultiSelectDropdown
            label="Position"
            options={positions}
            selectedValues={selectedPositions}
            onChange={setSelectedPositions}
            placeholder={
              selectedBranches.length > 0 ? "Select Position" : 
              selectedEmployers.length > 0 ? "Select Position" : 
              "All Positions"
            }
            disabled={positions.length === 0}
          />
          <TooltipProvider>
            <Tooltip>
              <TooltipTrigger asChild>
                <Button 
                  variant="outline" 
                  size="sm" 
                  className="rounded-[18px] h-12 px-4 gap-2 font-semibold border-2 hover:border-primary/50 hover:bg-accent/50 transition-all duration-300 shadow-md hover:shadow-xl hover:scale-105 relative overflow-hidden group shrink-0"
                  onClick={() => setShowFilters(true)}
                >
                  <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/10 to-blue-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  <SlidersHorizontal className="h-4 w-4 relative z-10" />
                  {activeFilterCount > 0 && (
                    <div className="relative ml-1">
                      <span className="absolute inset-0 rounded-full bg-gradient-to-r from-cyan-500 to-blue-500 animate-ping opacity-75" />
                      <Badge 
                        variant="default" 
                        className="relative rounded-full px-2 min-w-[20px] h-[20px] flex items-center justify-center bg-gradient-to-r from-cyan-500 to-blue-500 border-2 border-background shadow-lg text-xs font-bold"
                      >
                        {activeFilterCount > 9 ? "9+" : activeFilterCount}
                      </Badge>
                    </div>
                  )}
                </Button>
              </TooltipTrigger>
              {activeFilterCount > 0 && (
                <TooltipContent side="bottom" className="bg-popover/95 backdrop-blur-sm border-2">
                  <p className="font-medium">{activeFilterCount} {activeFilterCount === 1 ? 'filter' : 'filters'} active</p>
                </TooltipContent>
              )}
            </Tooltip>
          </TooltipProvider>
        </div>

        <div className="flex gap-3 items-center animate-fade-in">
          <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-hide flex-1">
            <button
              onClick={() => {
                setSelectedDate(null);
                setSelectedDates(undefined);
              }}
              className={cn(
                "flex-shrink-0 px-4 py-2.5 rounded-xl font-medium text-sm transition-all duration-300 border-2",
                selectedDate === null && !selectedDates
                  ? "bg-gradient-to-br from-cyan-500 to-blue-500 text-white border-cyan-500 shadow-lg"
                  : "bg-card hover:bg-accent border-border"
              )}
            >
              All Dates
            </button>

            {nextDays.map((day) => (
              <button
                key={day.date}
                onClick={() => {
                  setSelectedDate(day.date);
                  setSelectedDates(undefined);
                }}
                className={cn(
                  "flex-shrink-0 flex flex-col items-center gap-1 px-4 py-2 rounded-xl font-medium text-sm transition-all duration-300 border-2 min-w-[70px]",
                  selectedDate === day.date
                    ? "bg-gradient-to-br from-cyan-500 to-blue-500 text-white border-cyan-500 shadow-lg scale-105"
                    : "bg-card hover:bg-accent border-border hover:border-cyan-500/30"
                )}
              >
                <span className="text-xs opacity-90">{day.label}</span>
                <span className="text-lg font-bold">{day.date}</span>
              </button>
            ))}
          </div>

          <Popover>
            <PopoverTrigger asChild>
              <Button
                variant="outline"
                className={cn(
                  "h-[60px] px-4 rounded-xl border-2 flex-shrink-0 transition-all duration-300",
                  selectedDates && selectedDates.length > 0
                    ? "border-cyan-500 bg-cyan-500/10"
                    : "border-border hover:border-cyan-500/30"
                )}
              >
                <CalendarIcon className="h-5 w-5" />
              </Button>
            </PopoverTrigger>
            <PopoverContent className="w-auto p-0" align="end">
              <Calendar
                mode="multiple"
                selected={selectedDates}
                onSelect={(dates) => {
                  setSelectedDates(dates);
                  setSelectedDate(null);
                }}
                initialFocus
                className="pointer-events-auto"
              />
              {selectedDates && selectedDates.length > 0 && (
                <div className="p-3 border-t">
                  <Button
                    variant="outline"
                    size="sm"
                    className="w-full"
                    onClick={() => setSelectedDates(undefined)}
                  >
                    <X className="h-3 w-3 mr-2" />
                    Clear Selection
                  </Button>
                </div>
              )}
            </PopoverContent>
          </Popover>
        </div>

        <Sheet open={showFilters} onOpenChange={setShowFilters}>
          <SheetContent side="bottom" className="p-0 h-[90vh]">
            <FilterBar
              filters={filters}
              onFilterChange={handleFilterChange}
              onResetFilters={handleResetFilters}
              onClose={() => setShowFilters(false)}
            />
          </SheetContent>
        </Sheet>

        <Collapsible open={subscriptionsOpen} onOpenChange={setSubscriptionsOpen}>
          <div className="bg-gradient-to-br from-cyan-500/5 via-blue-500/5 to-indigo-500/5 border-2 border-cyan-500/20 rounded-2xl overflow-hidden backdrop-blur-sm">
            <CollapsibleTrigger asChild>
              <button className="w-full p-4 flex items-center justify-between hover:bg-accent/50 transition-all duration-300 group">
                <div className="flex items-center gap-3">
                  <div className="bg-gradient-to-br from-cyan-500 to-blue-500 p-2 rounded-xl shadow-lg">
                    <Bell className="h-5 w-5 text-white" />
                  </div>
                  <div className="text-left">
                    <h3 className="font-bold text-foreground">Manage Subscriptions</h3>
                    <p className="text-sm text-muted-foreground">
                      {subscribedEmployers.length} employer{subscribedEmployers.length !== 1 ? "s" : ""} subscribed
                    </p>
                  </div>
                </div>
                <ChevronDown className={cn(
                  "h-5 w-5 text-muted-foreground transition-transform duration-300",
                  subscriptionsOpen && "rotate-180"
                )} />
              </button>
            </CollapsibleTrigger>
            
            <CollapsibleContent>
              <div className="border-t border-cyan-500/20 p-4 space-y-2">
                {allEmployers.map((employer) => {
                  const isSubscribed = subscribedEmployers.includes(employer);
                  return (
                    <div
                      key={employer}
                      className={cn(
                        "flex items-center justify-between p-3 rounded-xl transition-all duration-300 border-2",
                        isSubscribed 
                          ? "bg-gradient-to-r from-cyan-500/10 to-blue-500/10 border-cyan-500/30" 
                          : "bg-card/50 border-border/50 hover:border-border"
                      )}
                    >
                      <div className="flex items-center gap-3">
                        {isSubscribed ? (
                          <Bell className="h-4 w-4 text-cyan-600" />
                        ) : (
                          <BellOff className="h-4 w-4 text-muted-foreground" />
                        )}
                        <span className={cn(
                          "font-medium text-sm",
                          isSubscribed ? "text-foreground" : "text-muted-foreground"
                        )}>
                          {employer}
                        </span>
                      </div>
                      <Button
                        variant={isSubscribed ? "ghost" : "outline"}
                        size="sm"
                        onClick={() => toggleSubscribe(employer)}
                        className={cn(
                          "h-8 px-3 text-xs font-semibold transition-all duration-300",
                          isSubscribed 
                            ? "text-cyan-600 hover:text-cyan-700 hover:bg-cyan-500/20" 
                            : "hover:bg-primary hover:text-primary-foreground"
                        )}
                      >
                        {isSubscribed ? "Unsubscribe" : "Subscribe"}
                      </Button>
                    </div>
                  );
                })}
              </div>
            </CollapsibleContent>
          </div>
        </Collapsible>

        <div className="flex justify-between items-center px-1">
          <p className="text-muted-foreground text-base">
            {filteredJobs.length} {filteredJobs.length === 1 ? "job" : "jobs"} from subscriptions
          </p>
        </div>

        <div className="space-y-4">
          {filteredJobs.map((job) => (
            <JobCard
              key={job.id}
              job={job}
              onClick={() => setSelectedJob(job)}
              viewMode="grid"
              isSaved={savedJobs.includes(job.id)}
              onToggleSave={() => toggleSaveJob(job.id)}
            />
          ))}
          {filteredJobs.length === 0 && subscribedEmployers.length === 0 && (
            <div className="text-center py-12">
              <Bell className="h-16 w-16 mx-auto mb-4 text-muted-foreground" />
              <p className="text-muted-foreground text-lg">No subscriptions</p>
              <p className="text-sm text-muted-foreground mt-2">
                Subscribe to employers above to get notified of new jobs
              </p>
            </div>
          )}
          {filteredJobs.length === 0 && subscribedEmployers.length > 0 && (
            <div className="text-center py-12">
              <Bell className="h-16 w-16 mx-auto mb-4 text-muted-foreground" />
              <p className="text-muted-foreground text-lg">No jobs available</p>
              <p className="text-sm text-muted-foreground mt-2">
                Check back later for new postings from your subscribed employers
              </p>
            </div>
          )}
        </div>
      </div>

      <JobDetailModal
        job={selectedJob}
        open={!!selectedJob}
        onClose={() => setSelectedJob(null)}
        isSaved={selectedJob ? savedJobs.includes(selectedJob.id) : false}
        onToggleSave={() => selectedJob && toggleSaveJob(selectedJob.id)}
      />
    </div>
  );
};

export default SubscribedJobs;
