import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Search, ArrowLeft, Truck, SlidersHorizontal, Calendar as CalendarIcon, Heart, Bookmark } from "lucide-react";
import { Link } from "react-router-dom";
import JobCard from "@/components/JobCard";
import JobCardSkeleton from "@/components/JobCardSkeleton";
import JobDetailModal from "@/components/JobDetailModal";
import { sampleJobs } from "@/data/sampleJobs";
import type { Job } from "@/types/job";
import { Sheet, SheetContent } from "@/components/ui/sheet";
import FilterBar from "@/components/FilterBar";
import { AnimatedInput } from "@/components/ui/animated-input";
import { placeholderTexts } from "@/data/placeholderTexts";
import { Badge } from "@/components/ui/badge";
import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { MultiSelectDropdown } from "@/components/MultiSelectDropdown";
import { cn } from "@/lib/utils";
import { toast } from "@/hooks/use-toast";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";

const STORAGE_KEY = "logisticsJobs_filters";
const SAVED_JOBS_KEY = "savedLogisticsJobs";

const Logistics = () => {
  const [selectedJob, setSelectedJob] = useState<Job | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [activeTab, setActiveTab] = useState<'all' | 'saved'>('all');
  const [showFilters, setShowFilters] = useState(false);
  const [selectedDate, setSelectedDate] = useState<number | null>(null);
  const [selectedDates, setSelectedDates] = useState<Date[] | undefined>();
  const [isLoading, setIsLoading] = useState(true);
  
  // Multi-select filters
  const [selectedEmployers, setSelectedEmployers] = useState<string[]>([]);
  const [selectedBranches, setSelectedBranches] = useState<string[]>([]);
  const [selectedPositions, setSelectedPositions] = useState<string[]>([]);
  
  // Saved jobs state
  const [savedJobs, setSavedJobs] = useState<string[]>(() => {
    const saved = localStorage.getItem(SAVED_JOBS_KEY);
    return saved ? JSON.parse(saved) : [];
  });
  
  // Load filters from localStorage
  const [filters, setFilters] = useState(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved) : {
      date: "all",
      location: "all",
      employer: "all",
      salaryRange: "all",
      jobType: "all",
      sortBy: "all",
      distance: "all",
      shiftTiming: "all",
      totalPay: "all",
      employmentType: "all",
      additional: "all",
      branch: "all",
      position: "all",
    };
  });

  // Simulate loading when filters change
  useEffect(() => {
    setIsLoading(true);
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 800);
    return () => clearTimeout(timer);
  }, [searchQuery, filters, selectedDate, selectedDates, selectedEmployers, selectedBranches, selectedPositions, activeTab]);

  // Persist filters to localStorage
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(filters));
  }, [filters]);

  // Persist saved jobs to localStorage
  useEffect(() => {
    localStorage.setItem(SAVED_JOBS_KEY, JSON.stringify(savedJobs));
  }, [savedJobs]);

  // Get Logistics jobs first (moved up for cleanup effects)
  const logisticsJobs = sampleJobs.filter(
    (job) =>
      job.title.toLowerCase().includes("logistics") ||
      job.title.toLowerCase().includes("delivery") ||
      job.title.toLowerCase().includes("driver") ||
      job.title.toLowerCase().includes("warehouse") ||
      job.title.toLowerCase().includes("courier") ||
      job.title.toLowerCase().includes("transport") ||
      job.title.toLowerCase().includes("dispatch") ||
      job.title.toLowerCase().includes("shipping") ||
      job.employer.toLowerCase().includes("logistics") ||
      job.employer.toLowerCase().includes("delivery") ||
      job.employer.toLowerCase().includes("warehouse") ||
      job.employer.toLowerCase().includes("transport") ||
      job.employer.toLowerCase().includes("shipping")
  );

  // Generate dynamic options based on selections
  const employers = Array.from(new Set(logisticsJobs.map(j => j.employer))).map(emp => ({
    value: emp,
    label: emp,
    count: logisticsJobs.filter(j => j.employer === emp).length
  }));

  const getAvailableBranches = () => {
    let jobsToConsider = logisticsJobs;
    
    if (selectedEmployers.length > 0) {
      jobsToConsider = logisticsJobs.filter(j => selectedEmployers.includes(j.employer));
    }
    
    return Array.from(new Set(jobsToConsider.map(j => j.outlet))).map(branch => ({
      value: branch,
      label: branch,
      count: jobsToConsider.filter(j => j.outlet === branch).length
    }));
  };

  const getAvailablePositions = () => {
    let jobsToConsider = logisticsJobs;
    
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

  // Auto-cleanup: Remove selected branches that are no longer available
  useEffect(() => {
    if (selectedBranches.length > 0) {
      const availableBranchValues = branches.map(b => b.value);
      const validBranches = selectedBranches.filter(b => availableBranchValues.includes(b));
      
      if (validBranches.length !== selectedBranches.length) {
        setSelectedBranches(validBranches);
      }
    }
  }, [selectedEmployers]);

  // Auto-cleanup: Remove selected positions that are no longer available
  useEffect(() => {
    if (selectedPositions.length > 0) {
      const availablePositionValues = positions.map(p => p.value);
      const validPositions = selectedPositions.filter(p => availablePositionValues.includes(p));
      
      if (validPositions.length !== selectedPositions.length) {
        setSelectedPositions(validPositions);
      }
    }
  }, [selectedEmployers, selectedBranches]);

  const toggleSaveJob = (jobId: string) => {
    setSavedJobs(prev => {
      const newSaved = prev.includes(jobId)
        ? prev.filter(id => id !== jobId)
        : [...prev, jobId];
      
      toast({
        title: newSaved.includes(jobId) ? "Job saved" : "Job removed",
        description: newSaved.includes(jobId) 
          ? "Added to your saved jobs" 
          : "Removed from saved jobs",
      });
      
      return newSaved;
    });
  };

  const handleFilterChange = (key: string, value: string) => {
    setFilters(prev => ({ ...prev, [key]: value }));
  };

  const handleResetFilters = () => {
    const defaultFilters = {
      date: "all",
      location: "all",
      employer: "all",
      salaryRange: "all",
      jobType: "all",
      sortBy: "all",
      distance: "all",
      shiftTiming: "all",
      totalPay: "all",
      employmentType: "all",
      additional: "all",
      branch: "all",
      position: "all",
    };
    setFilters(defaultFilters);
    setSelectedEmployers([]);
    setSelectedBranches([]);
    setSelectedPositions([]);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(defaultFilters));
  };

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

  // Apply filters to jobs
  const filteredJobs = logisticsJobs
    .filter((job) => {
      // Tab filter
      if (activeTab === 'saved' && !savedJobs.includes(job.id)) return false;

      // Search filter
      const matchesSearch =
        job.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        job.employer.toLowerCase().includes(searchQuery.toLowerCase()) ||
        job.location.toLowerCase().includes(searchQuery.toLowerCase());

      // Multi-select filters
      const matchesEmployer = selectedEmployers.length === 0 || selectedEmployers.includes(job.employer);
      const matchesBranch = selectedBranches.length === 0 || selectedBranches.includes(job.outlet);
      const matchesPosition = selectedPositions.length === 0 || selectedPositions.includes(job.title);

      // Additional preferences (urgent)
      const matchesAdditional = filters.additional === "all" || 
        (filters.additional === "urgent" && job.urgent);

      // Employment type
      const matchesEmploymentType = filters.employmentType === "all" ||
        filters.employmentType.split(',').includes(job.jobType || "");

      // Job category
      const matchesJobType = filters.jobType === "all" ||
        filters.jobType.split(',').some(cat => job.category?.toLowerCase().includes(cat.toLowerCase()));

      // Employer from FilterBar
      const matchesFilterEmployer = filters.employer === "all" ||
        filters.employer.split(',').includes(job.employer);

      // Distance
      const matchesDistance = filters.distance === "all" || (() => {
        const distance = parseFloat(job.distance?.replace(" km", "") || "999");
        const maxDistance = parseFloat(filters.distance);
        return distance <= maxDistance;
      })();

      return matchesSearch && matchesEmployer && matchesBranch && matchesPosition && 
             matchesAdditional && matchesEmploymentType && matchesJobType && 
             matchesFilterEmployer && matchesDistance;
    })
    .sort((a, b) => {
      // Sort by filters.sortBy if set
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
      // Default: prioritize urgent and high pay
      if (a.urgent && !b.urgent) return -1;
      if (!a.urgent && b.urgent) return 1;
      return b.salary - a.salary;
    });

  const activeFilterCount = Object.values(filters).filter(v => v !== "all").length + 
    selectedEmployers.length + selectedBranches.length + selectedPositions.length;

  return (
    <div className="min-h-screen bg-gradient-to-b from-background via-background to-accent/5 pb-20">
      <div className="container mx-auto px-4 py-6 space-y-6 max-w-2xl">
        {/* Header with modern gradient */}
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-amber-500 via-orange-500 to-red-600 p-6 shadow-2xl animate-fade-in">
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
                <Truck className="h-8 w-8 text-white drop-shadow-lg" />
              </div>
              <div className="flex-1">
                <h1 className="text-3xl font-bold text-white drop-shadow-md">Logistics</h1>
                <p className="text-sm text-white/90 font-medium">{logisticsJobs.length} Jobs • {employers.length} Employers</p>
              </div>
            </div>
          </div>
        </div>

        {/* Modern Search Bar with Tabs */}
        <div className="relative group animate-fade-in" style={{ animationDelay: '0.1s' }}>
          <div className="absolute inset-0 bg-gradient-to-r from-amber-500/20 via-orange-500/20 to-red-500/20 rounded-2xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
          <div className="relative space-y-3">
            <div className="flex gap-2 items-center">
              <div className="relative flex-1">
                <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-muted-foreground h-5 w-5 transition-colors group-hover:text-primary" />
                <AnimatedInput
                  placeholderTexts={placeholderTexts.logistics}
                  className="pl-12 h-14 text-base rounded-2xl border-2 hover:border-primary/50 focus:border-primary transition-all duration-300 bg-background shadow-lg"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>
              <Button
                variant={activeTab === 'saved' ? 'default' : 'outline'}
                size="icon"
                className={cn(
                  "h-14 w-14 rounded-2xl shrink-0 border-2 shadow-lg transition-all duration-300",
                  activeTab === 'saved' && "bg-gradient-to-br from-amber-500 to-orange-500"
                )}
                onClick={() => setActiveTab(activeTab === 'all' ? 'saved' : 'all')}
              >
                <Bookmark className={cn("h-5 w-5", activeTab === 'saved' && "fill-current")} />
                {savedJobs.length > 0 && activeTab !== 'saved' && (
                  <Badge className="absolute -top-1 -right-1 h-5 w-5 flex items-center justify-center p-0 text-[10px] bg-gradient-to-br from-amber-500 to-orange-500 border-2 border-background">
                    {savedJobs.length}
                  </Badge>
                )}
              </Button>
            </div>

          </div>
        </div>

        {/* Multi-Select Filters with Filters Button */}
        <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-hide animate-fade-in" style={{ animationDelay: '0.2s' }}>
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
                  <div className="absolute inset-0 bg-gradient-to-r from-amber-500/10 to-orange-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  <SlidersHorizontal className="h-4 w-4 relative z-10" />
                  {activeFilterCount > 0 && (
                    <div className="relative ml-1">
                      <span className="absolute inset-0 rounded-full bg-gradient-to-r from-amber-500 to-orange-500 animate-ping opacity-75" />
                      <Badge 
                        variant="default" 
                        className="relative rounded-full px-2 min-w-[20px] h-[20px] flex items-center justify-center bg-gradient-to-r from-amber-500 to-orange-500 border-2 border-background shadow-lg text-xs font-bold animate-scale-in transition-transform duration-200 group-hover:scale-110"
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

        {/* Modern Date Selector */}
        <div className="flex gap-3 items-center animate-fade-in" style={{ animationDelay: '0.4s' }}>
          <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-hide flex-1">
            {/* All Dates Option */}
            <button
              onClick={() => {
                setSelectedDate(null);
                setSelectedDates(undefined);
              }}
              className={cn(
                "px-5 py-2.5 rounded-xl whitespace-nowrap font-semibold text-sm transition-all duration-300 shadow-sm hover:shadow-md shrink-0",
                selectedDate === null && !selectedDates
                  ? "bg-gradient-to-r from-amber-500 to-orange-500 text-white scale-105 shadow-lg"
                  : "bg-card text-muted-foreground hover:bg-accent hover:text-accent-foreground border"
              )}
            >
              All Dates
            </button>

            {/* Daily Date Pills */}
            {nextDays.map((day, idx) => (
              <button
                key={idx}
                onClick={() => {
                  setSelectedDate(idx);
                  setSelectedDates(undefined);
                }}
                className={cn(
                  "flex flex-col items-center justify-center px-4 py-2 rounded-xl whitespace-nowrap transition-all duration-300 shadow-sm hover:shadow-md shrink-0 min-w-[65px]",
                  selectedDate === idx
                    ? "bg-gradient-to-br from-amber-500 to-orange-500 text-white scale-105 shadow-lg"
                    : "bg-card text-foreground hover:bg-accent border"
                )}
              >
                <span className="text-xs font-medium opacity-90">{day.label}</span>
                <span className="text-lg font-bold">{day.date}</span>
              </button>
            ))}
          </div>

          {/* Calendar Popover */}
          <Popover>
            <PopoverTrigger asChild>
              <Button 
                variant="outline" 
                size="icon"
                className={cn(
                  "h-12 w-12 rounded-xl shrink-0 border-2 shadow-md hover:shadow-lg transition-all duration-300 hover:scale-105",
                  selectedDates && selectedDates.length > 0 && "bg-gradient-to-br from-amber-500 to-orange-500 text-white border-transparent"
                )}
              >
                <CalendarIcon className="h-5 w-5" />
                {selectedDates && selectedDates.length > 0 && (
                  <Badge className="absolute -top-1 -right-1 h-5 w-5 flex items-center justify-center p-0 text-[10px] bg-gradient-to-br from-red-500 to-pink-500 border-2 border-background">
                    {selectedDates.length}
                  </Badge>
                )}
              </Button>
            </PopoverTrigger>
            <PopoverContent className="w-auto p-0 bg-popover/95 backdrop-blur-xl border-2" align="end">
              <Calendar
                mode="multiple"
                selected={selectedDates}
                onSelect={(dates) => {
                  setSelectedDates(dates);
                  setSelectedDate(null);
                }}
                initialFocus
                className="rounded-xl"
              />
            </PopoverContent>
          </Popover>
        </div>

        {/* Results Summary with Active Filters */}
        <div className="flex items-center justify-between px-1 animate-fade-in" style={{ animationDelay: '0.5s' }}>
          <div className="flex items-center gap-3">
            <p className="text-lg font-semibold">
              {filteredJobs.length} {filteredJobs.length === 1 ? 'job' : 'jobs'}
            </p>
            {activeTab === 'saved' && (
              <Badge variant="secondary" className="text-xs font-semibold px-3 py-1">
                Saved
              </Badge>
            )}
          </div>
        </div>

        {/* Job Listings */}
        <div className="space-y-4 animate-fade-in" style={{ animationDelay: '0.6s' }}>
          {isLoading ? (
            Array.from({ length: 4 }).map((_, idx) => (
              <JobCardSkeleton key={idx} />
            ))
          ) : filteredJobs.length > 0 ? (
            filteredJobs.map((job) => (
              <JobCard 
                key={job.id} 
                job={job} 
                onClick={() => setSelectedJob(job)} 
                viewMode="grid"
                isSaved={savedJobs.includes(job.id)}
                onToggleSave={() => toggleSaveJob(job.id)}
              />
            ))
          ) : (
            <div className="text-center py-16 space-y-4">
              <div className="bg-gradient-to-br from-amber-500/10 to-orange-500/10 w-24 h-24 rounded-full flex items-center justify-center mx-auto border-2 border-amber-500/20">
                <Truck className="h-12 w-12 text-muted-foreground" />
              </div>
              <div>
                <h3 className="text-xl font-semibold mb-2">
                  {activeTab === 'saved' ? 'No saved jobs yet' : 'No logistics jobs found'}
                </h3>
                <p className="text-muted-foreground max-w-sm mx-auto">
                  {activeTab === 'saved' 
                    ? 'Start saving jobs by clicking the bookmark icon on job cards' 
                    : 'Try adjusting your search or filters to find more opportunities'}
                </p>
              </div>
              {activeFilterCount > 0 && activeTab !== 'saved' && (
                <Button variant="outline" onClick={handleResetFilters} className="mt-4">
                  Clear all filters
                </Button>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Filter Sheet */}
      <Sheet open={showFilters} onOpenChange={setShowFilters}>
        <SheetContent side="bottom" className="h-[90vh] p-0 bg-transparent border-none shadow-none">
          <FilterBar
            filters={filters}
            onFilterChange={handleFilterChange}
            onResetFilters={handleResetFilters}
            onClose={() => setShowFilters(false)}
            excludeFilters={['employmentType', 'jobType']}
            branchOptions={branches}
            positionOptions={positions}
          />
        </SheetContent>
      </Sheet>

      {/* Job Detail Modal */}
      <JobDetailModal
        open={selectedJob !== null}
        job={selectedJob}
        onClose={() => setSelectedJob(null)}
        isSaved={selectedJob ? savedJobs.includes(selectedJob.id) : false}
        onToggleSave={() => selectedJob && toggleSaveJob(selectedJob.id)}
      />
    </div>
  );
};

export default Logistics;
