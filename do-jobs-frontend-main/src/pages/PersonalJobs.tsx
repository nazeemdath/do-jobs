import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Search, ArrowLeft, Sparkles, ChevronDown, SlidersHorizontal, Calendar as CalendarIcon } from "lucide-react";
import { Link } from "react-router-dom";
import JobCard from "@/components/JobCard";
import JobCardSkeleton from "@/components/JobCardSkeleton";
import JobDetailModal from "@/components/JobDetailModal";
import { sampleJobs } from "@/data/sampleJobs";
import type { Job } from "@/types/job";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import FilterBar from "@/components/FilterBar";
import { AnimatedInput } from "@/components/ui/animated-input";
import { placeholderTexts } from "@/data/placeholderTexts";
import { Badge } from "@/components/ui/badge";
import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { cn } from "@/lib/utils";

const STORAGE_KEY = "personalJobs_filters";

const PersonalJobs = () => {
  const [selectedJob, setSelectedJob] = useState<Job | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [savedJobs, setSavedJobs] = useState<string[]>([]);
  const [showFilters, setShowFilters] = useState(false);
  const [selectedDate, setSelectedDate] = useState<number | null>(null); // null = All Dates
  const [selectedDates, setSelectedDates] = useState<Date[] | undefined>();
  const [sortBy, setSortBy] = useState("recommended");
  const [distanceFilter, setDistanceFilter] = useState("all");
  const [isLoading, setIsLoading] = useState(true);
  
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
    };
  });

  // Simulate loading when filters change
  useEffect(() => {
    setIsLoading(true);
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 800);
    return () => clearTimeout(timer);
  }, [searchQuery, filters, sortBy, distanceFilter, selectedDate, selectedDates]);

  // Persist filters to localStorage
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(filters));
  }, [filters]);

  const toggleSaveJob = (jobId: string) => {
    setSavedJobs(prev =>
      prev.includes(jobId)
        ? prev.filter(id => id !== jobId)
        : [...prev, jobId]
    );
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
    };
    setFilters(defaultFilters);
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

  const sortOptions = [
    { value: "recommended", label: "Recommended" },
    { value: "salary-high", label: "Salary: High to Low" },
    { value: "salary-low", label: "Salary: Low to High" },
    { value: "distance", label: "Distance" },
    { value: "urgent", label: "Urgent First" },
  ];

  const distanceOptions = [
    { value: "all", label: "Any Distance" },
    { value: "5", label: "Within 5 km" },
    { value: "10", label: "Within 10 km" },
    { value: "25", label: "Within 25 km" },
    { value: "50", label: "Within 50 km" },
  ];

  // Apply filters to jobs
  const filteredJobs = sampleJobs
    .filter((job) => {
      // Search filter
      const matchesSearch =
        job.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        job.employer.toLowerCase().includes(searchQuery.toLowerCase()) ||
        job.location.toLowerCase().includes(searchQuery.toLowerCase());

      // Additional preferences (urgent)
      const matchesAdditional = filters.additional === "all" || 
        (filters.additional === "urgent" && job.urgent);

      // Employment type
      const matchesEmploymentType = filters.employmentType === "all" ||
        filters.employmentType.split(',').includes(job.jobType || "");

      // Job category
      const matchesJobType = filters.jobType === "all" ||
        filters.jobType.split(',').some(cat => job.category?.toLowerCase().includes(cat.toLowerCase()));

      // Employer
      const matchesEmployer = filters.employer === "all" ||
        filters.employer.split(',').includes(job.employer);

      // Distance
      const matchesDistance = filters.distance === "all" || (() => {
        const distance = parseFloat(job.distance?.replace(" km", "") || "999");
        const maxDistance = parseFloat(filters.distance);
        return distance <= maxDistance;
      })();

      // Distance from quick filter
      const matchesQuickDistance = distanceFilter === "all" || (() => {
        const distance = parseFloat(job.distance?.replace(" km", "") || "999");
        const maxDistance = parseFloat(distanceFilter);
        return distance <= maxDistance;
      })();

      return matchesSearch && matchesAdditional && matchesEmploymentType && 
             matchesJobType && matchesEmployer && matchesDistance && matchesQuickDistance;
    })
    .sort((a, b) => {
      // Sort by quick sort selector
      if (sortBy === "salary-high") return b.salary - a.salary;
      if (sortBy === "salary-low") return a.salary - b.salary;
      if (sortBy === "distance") {
        const distA = parseFloat(a.distance?.replace(" km", "") || "999");
        const distB = parseFloat(b.distance?.replace(" km", "") || "999");
        return distA - distB;
      }
      if (sortBy === "urgent") {
        if (a.urgent && !b.urgent) return -1;
        if (!a.urgent && b.urgent) return 1;
        return 0;
      }
      // Sort by filters.sortBy if set
      if (filters.sortBy === "salary-high") return b.salary - a.salary;
      if (filters.sortBy === "salary-low") return a.salary - b.salary;
      if (filters.sortBy === "date-nearest") return 0;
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

  const activeFilterCount = Object.values(filters).filter(v => v !== "all").length;

  return (
    <div className="min-h-screen bg-gradient-to-b from-background via-background to-accent/5 pb-20">
      <div className="container mx-auto px-4 py-6 space-y-6 max-w-2xl">
        {/* Header with modern gradient */}
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-pink-500 via-purple-500 to-indigo-600 p-6 shadow-2xl animate-fade-in">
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
                <Sparkles className="h-8 w-8 text-white drop-shadow-lg" />
              </div>
              <div className="flex-1">
                <h1 className="text-3xl font-bold text-white drop-shadow-md">Personalized for You</h1>
                <p className="text-sm text-white/90 font-medium">AI-powered recommendations</p>
              </div>
            </div>
          </div>
        </div>

        {/* Modern Search Bar with shadow */}
        <div className="relative group animate-fade-in" style={{ animationDelay: '0.1s' }}>
          <div className="absolute inset-0 bg-gradient-to-r from-pink-500/20 via-purple-500/20 to-indigo-500/20 rounded-2xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
          <div className="relative">
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-muted-foreground h-5 w-5 transition-colors group-hover:text-primary" />
            <AnimatedInput
              placeholderTexts={placeholderTexts.personal}
              className="pl-12 h-14 text-base rounded-2xl border-2 hover:border-primary/50 focus:border-primary transition-all duration-300 bg-background shadow-lg"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
        </div>

        {/* Modern Quick Filters with gradient accents */}
        <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-hide animate-fade-in" style={{ animationDelay: '0.2s' }}>
          <Button 
            variant="outline" 
            size="sm" 
            className="rounded-2xl h-12 px-5 shrink-0 font-semibold border-2 hover:border-primary/50 hover:bg-accent/50 transition-all duration-300 shadow-md hover:shadow-lg hover:scale-105 relative overflow-hidden group"
            onClick={() => setShowFilters(true)}
          >
            <div className="absolute inset-0 bg-gradient-to-r from-pink-500/10 to-purple-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            <SlidersHorizontal className="h-4 w-4 mr-2 relative z-10" />
            <span className="relative z-10">Filters</span>
            {activeFilterCount > 0 && (
              <Badge variant="default" className="ml-2 rounded-full px-2.5 py-0.5 bg-gradient-to-r from-pink-500 to-purple-500 border-0 relative z-10 shadow-lg">
                {activeFilterCount}
              </Badge>
            )}
          </Button>
          
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button 
                variant="outline" 
                size="sm" 
                className="rounded-2xl whitespace-nowrap h-12 px-5 text-sm shrink-0 font-semibold border-2 hover:border-primary/50 hover:bg-accent/50 transition-all duration-300 shadow-md hover:shadow-lg hover:scale-105"
              >
                Sort <ChevronDown className="h-4 w-4 ml-1.5" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent className="w-56 z-50 rounded-2xl bg-background/95 backdrop-blur-xl border-2 shadow-2xl p-2">
              {sortOptions.map((option) => (
                <DropdownMenuItem 
                  key={option.value}
                  onClick={() => setSortBy(option.value)}
                  className={cn(
                    "py-3.5 px-4 text-sm rounded-xl transition-all duration-200 cursor-pointer",
                    sortBy === option.value 
                      ? "bg-gradient-to-r from-pink-500/20 to-purple-500/20 font-bold text-foreground shadow-md" 
                      : "hover:bg-accent/80"
                  )}
                >
                  {option.label}
                </DropdownMenuItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>

          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button 
                variant="outline" 
                size="sm" 
                className="rounded-2xl whitespace-nowrap h-12 px-5 text-sm shrink-0 font-semibold border-2 hover:border-primary/50 hover:bg-accent/50 transition-all duration-300 shadow-md hover:shadow-lg hover:scale-105"
              >
                Distance <ChevronDown className="h-4 w-4 ml-1.5" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent className="w-56 z-50 rounded-2xl bg-background/95 backdrop-blur-xl border-2 shadow-2xl p-2">
              {distanceOptions.map((option) => (
                <DropdownMenuItem 
                  key={option.value}
                  onClick={() => setDistanceFilter(option.value)}
                  className={cn(
                    "py-3.5 px-4 text-sm rounded-xl transition-all duration-200 cursor-pointer",
                    distanceFilter === option.value 
                      ? "bg-gradient-to-r from-pink-500/20 to-purple-500/20 font-bold text-foreground shadow-md" 
                      : "hover:bg-accent/80"
                  )}
                >
                  {option.label}
                </DropdownMenuItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>
        </div>

        {/* Modern Date Selector with glassmorphism */}
        <div className="flex gap-3 items-center animate-fade-in" style={{ animationDelay: '0.3s' }}>
          <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-hide flex-1">
            {/* All Dates Option */}
            <button
              onClick={() => {
                setSelectedDate(null);
                setSelectedDates(undefined);
              }}
              className={cn(
                "flex flex-col items-center min-w-[68px] px-4 py-3 rounded-2xl transition-all duration-300 shrink-0 border-2 shadow-md hover:shadow-lg",
                selectedDate === null && !selectedDates
                  ? 'bg-gradient-to-br from-pink-500 to-purple-500 text-white border-transparent shadow-2xl scale-105'
                  : 'bg-card border-border hover:border-primary/50 hover:scale-105'
              )}
            >
              <span className="text-[11px] font-semibold mb-1">All</span>
              <span className="text-sm font-bold">Dates</span>
            </button>
            
            {nextDays.map((day, index) => (
              <button
                key={index}
                onClick={() => {
                  setSelectedDate(index);
                  setSelectedDates(undefined);
                }}
                className={cn(
                  "flex flex-col items-center min-w-[62px] px-4 py-3 rounded-2xl transition-all duration-300 shrink-0 border-2 shadow-md hover:shadow-lg",
                  selectedDate === index && !selectedDates
                    ? 'bg-gradient-to-br from-pink-500 to-purple-500 text-white border-transparent shadow-2xl scale-105'
                    : 'bg-card border-border hover:border-primary/50 hover:scale-105'
                )}
              >
                <span className="text-[11px] font-semibold mb-1">{day.label}</span>
                <span className="text-base font-bold">{day.date}</span>
              </button>
            ))}
          </div>

          {/* Modern Calendar Picker */}
          <Popover>
            <PopoverTrigger asChild>
              <Button 
                variant={selectedDates ? "default" : "outline"} 
                className={cn(
                  "h-12 w-12 rounded-2xl shrink-0 relative border-2 shadow-md hover:shadow-lg transition-all duration-300 hover:scale-105",
                  selectedDates && "bg-gradient-to-br from-pink-500 to-purple-500 border-transparent shadow-2xl"
                )}
              >
                <CalendarIcon className="h-5 w-5" />
                {selectedDates && selectedDates.length > 0 && (
                  <Badge className="absolute -top-1 -right-1 h-5 w-5 flex items-center justify-center p-0 text-[10px] bg-gradient-to-br from-orange-500 to-red-500 border-2 border-background shadow-lg">
                    {selectedDates.length}
                  </Badge>
                )}
              </Button>
            </PopoverTrigger>
            <PopoverContent className="w-auto p-0 z-50 rounded-2xl border-2 shadow-2xl" align="end">
              <Calendar
                mode="multiple"
                selected={selectedDates}
                onSelect={(dates) => {
                  setSelectedDates(dates);
                  setSelectedDate(null);
                }}
                initialFocus
                className={cn("p-4 pointer-events-auto rounded-2xl")}
              />
            </PopoverContent>
          </Popover>
        </div>

        {/* Filter Sheet */}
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

        {/* Modern Results Count with gradient */}
        {!isLoading && (
          <div className="flex justify-between items-center px-1 animate-fade-in" style={{ animationDelay: '0.4s' }}>
            <div className="flex items-center gap-2">
              <div className="h-2 w-2 rounded-full bg-gradient-to-r from-pink-500 to-purple-500 animate-pulse" />
              <p className="text-foreground font-semibold text-base">
                <span className="text-lg font-bold bg-gradient-to-r from-pink-500 to-purple-500 bg-clip-text text-transparent">
                  {filteredJobs.length}
                </span>{" "}
                {filteredJobs.length === 1 ? "job" : "jobs"} curated for you
              </p>
            </div>
          </div>
        )}

        {/* Job Listings with loading skeletons */}
        <div className="space-y-4">
          {isLoading ? (
            // Show skeleton loaders
            Array.from({ length: 6 }).map((_, index) => (
              <div
                key={`skeleton-${index}`}
                className="animate-fade-in"
                style={{ animationDelay: `${index * 0.05}s` }}
              >
                <JobCardSkeleton />
              </div>
            ))
          ) : (
            // Show actual job cards
            <>
              {filteredJobs.map((job, index) => (
                <div
                  key={job.id}
                  className="animate-fade-in hover:scale-[1.02] transition-transform duration-300"
                  style={{ animationDelay: `${0.1 + index * 0.05}s` }}
                >
                  <JobCard
                    job={job}
                    onClick={() => setSelectedJob(job)}
                    viewMode="grid"
                    isSaved={savedJobs.includes(job.id)}
                    onToggleSave={() => toggleSaveJob(job.id)}
                  />
                </div>
              ))}
              {filteredJobs.length === 0 && (
                <div className="text-center py-16 animate-fade-in">
                  <div className="relative inline-block mb-6">
                    <div className="absolute inset-0 bg-gradient-to-r from-pink-500 to-purple-500 rounded-full blur-2xl opacity-20 animate-pulse" />
                    <Sparkles className="h-20 w-20 mx-auto text-muted-foreground relative z-10" />
                  </div>
                  <p className="text-foreground text-xl font-bold mb-2">No personalized jobs found</p>
                  <p className="text-sm text-muted-foreground mt-2 max-w-sm mx-auto">
                    Try adjusting your filters or search criteria to discover more opportunities
                  </p>
                </div>
              )}
            </>
          )}
        </div>
      </div>

      {/* Job Detail Modal */}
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

export default PersonalJobs;
