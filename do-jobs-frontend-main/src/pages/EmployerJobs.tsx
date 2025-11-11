import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Building2, ArrowLeft, Search, ChevronDown, SlidersHorizontal, Heart } from "lucide-react";
import { Link } from "react-router-dom";
import EmployerTile from "@/components/EmployerTile";
import EmployerTileSkeleton from "@/components/EmployerTileSkeleton";
import JobDetailModal from "@/components/JobDetailModal";
import { sampleJobs } from "@/data/sampleJobs";
import type { Job } from "@/types/job";
import { Badge } from "@/components/ui/badge";
import { Sheet, SheetContent } from "@/components/ui/sheet";
import FilterBar from "@/components/FilterBar";
import { AnimatedInput } from "@/components/ui/animated-input";
import { placeholderTexts } from "@/data/placeholderTexts";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { cn } from "@/lib/utils";
import { MultiSelectDropdown } from "@/components/MultiSelectDropdown";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";

const STORAGE_KEY = "employerJobs_filters";

const EmployerJobs = () => {
  const [selectedJob, setSelectedJob] = useState<Job | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  const [selectedEmployers, setSelectedEmployers] = useState<string[]>([]);
  const [selectedBranches, setSelectedBranches] = useState<string[]>([]);
  const [savedJobs, setSavedJobs] = useState<string[]>([]);
  const [showFilters, setShowFilters] = useState(false);
  const [wishlistedEmployers, setWishlistedEmployers] = useState<string[]>(() => {
    const saved = localStorage.getItem('wishlistedEmployers');
    return saved ? JSON.parse(saved) : [];
  });
  const [showWishlistedOnly, setShowWishlistedOnly] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  
  const [filters, setFilters] = useState(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved) : {
      date: "all", location: "all", employer: "all", salaryRange: "all",
      jobType: "all", sortBy: "all", distance: "all", shiftTiming: "all",
      totalPay: "all", employmentType: "all", additional: "all",
    };
  });

  useEffect(() => {
    setIsLoading(true);
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 800);
    return () => clearTimeout(timer);
  }, [searchQuery, filters, selectedCategories, selectedEmployers, selectedBranches, showWishlistedOnly]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(filters));
  }, [filters]);

  const toggleSaveJob = (jobId: string) => {
    setSavedJobs(prev =>
      prev.includes(jobId) ? prev.filter(id => id !== jobId) : [...prev, jobId]
    );
  };

  const handleFilterChange = (key: string, value: string) => {
    setFilters(prev => ({ ...prev, [key]: value }));
  };

  const handleResetFilters = () => {
    const defaultFilters = {
      date: "all", location: "all", employer: "all", salaryRange: "all",
      jobType: "all", sortBy: "all", distance: "all", shiftTiming: "all",
      totalPay: "all", employmentType: "all", additional: "all",
    };
    setFilters(defaultFilters);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(defaultFilters));
  };

  const toggleWishlistEmployer = (employer: string) => {
    setWishlistedEmployers(prev => {
      const newList = prev.includes(employer) 
        ? prev.filter(e => e !== employer) 
        : [...prev, employer];
      localStorage.setItem('wishlistedEmployers', JSON.stringify(newList));
      return newList;
    });
  };



  // Get unique categories with counts
  const categoryOptions = Array.from(new Set(sampleJobs.map(job => job.category)))
    .filter(Boolean)
    .map(category => ({
      value: category!,
      label: category!.charAt(0).toUpperCase() + category!.slice(1).replace('-', ' & '),
      count: sampleJobs.filter(job => job.category === category).length
    }));

  // Filter employers based on selected categories
  const employerOptions = Array.from(new Set(sampleJobs
    .filter((job) => {
      if (selectedCategories.length > 0) {
        return selectedCategories.includes(job.category || "");
      }
      return true;
    })
    .map((job) => job.employer)))
    .map((employer) => ({
      value: employer,
      label: employer,
      count: sampleJobs.filter((job) => {
        const matchesEmployer = job.employer === employer;
        const matchesCategory = selectedCategories.length === 0 || 
          selectedCategories.includes(job.category || "");
        return matchesEmployer && matchesCategory;
      }).length,
    }));

  // Filter branches based on selected categories and employers
  const branchOptions = Array.from(new Set(sampleJobs
    .filter((job) => {
      const matchesCategory = selectedCategories.length === 0 || 
        selectedCategories.includes(job.category || "");
      const matchesEmployer = selectedEmployers.length === 0 || 
        selectedEmployers.includes(job.employer);
      return matchesCategory && matchesEmployer && job.outlet;
    })
    .map((job) => job.outlet!)))
    .map((outlet) => ({
      value: outlet,
      label: outlet,
      count: sampleJobs.filter((job) => {
        const matchesOutlet = job.outlet === outlet;
        const matchesCategory = selectedCategories.length === 0 || 
          selectedCategories.includes(job.category || "");
        const matchesEmployer = selectedEmployers.length === 0 || 
          selectedEmployers.includes(job.employer);
        return matchesOutlet && matchesCategory && matchesEmployer;
      }).length,
    }));

  const filteredJobs = sampleJobs.filter((job) => {
    const matchesSearch =
      job.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      job.employer.toLowerCase().includes(searchQuery.toLowerCase()) ||
      job.location.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesCategory = selectedCategories.length === 0 || 
      selectedCategories.includes(job.category || "");

    const matchesEmployer = selectedEmployers.length === 0 || 
      selectedEmployers.includes(job.employer);

    const matchesBranch = selectedBranches.length === 0 || 
      selectedBranches.includes(job.outlet || "");

    const matchesAdditional = filters.additional === "all" || 
      (filters.additional === "urgent" && job.urgent);

    const matchesEmploymentType = filters.employmentType === "all" ||
      filters.employmentType.split(',').includes(job.jobType || "");

    const matchesJobType = filters.jobType === "all" ||
      filters.jobType.split(',').some(cat => job.category?.toLowerCase().includes(cat.toLowerCase()));

    const matchesEmployerFilter = filters.employer === "all" ||
      filters.employer.split(',').includes(job.employer);

    const matchesDistance = filters.distance === "all" || (() => {
      const distance = parseFloat(job.distance?.replace(" km", "") || "999");
      const maxDistance = parseFloat(filters.distance);
      return distance <= maxDistance;
    })();

    const matchesWishlist = !showWishlistedOnly || wishlistedEmployers.includes(job.employer);

    return matchesSearch && matchesCategory && matchesEmployer && matchesBranch && 
           matchesAdditional && matchesEmploymentType && matchesJobType && 
           matchesEmployerFilter && matchesDistance && matchesWishlist;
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
    if (a.urgent && !b.urgent) return -1;
    if (!a.urgent && b.urgent) return 1;
    return b.salary - a.salary;
  });

  // Group jobs by employer
  const groupedByEmployer = filteredJobs.reduce((acc, job) => {
    if (!acc[job.employer]) {
      acc[job.employer] = [];
    }
    acc[job.employer].push(job);
    return acc;
  }, {} as Record<string, Job[]>);

  const employerEntries = Object.entries(groupedByEmployer);

  const activeFilterCount = Object.values(filters).filter(v => v !== "all").length;

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-accent/5 to-primary/5 pb-20">
      <div className="container mx-auto px-4 py-6 space-y-7 max-w-2xl">
        {/* Enhanced Header with floating effect */}
        <div className="relative overflow-hidden rounded-[28px] bg-gradient-to-br from-yellow-500 via-orange-500 to-amber-600 p-6 shadow-2xl animate-fade-in hover:shadow-[0_20px_60px_rgba(251,146,60,0.4)] transition-all duration-500">
          {/* Animated background pattern */}
          <div className="absolute inset-0 bg-grid-white/[0.08] bg-[size:20px_20px] animate-pulse" style={{ animationDuration: '3s' }} />
          
          {/* Gradient orbs for depth */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-br from-yellow-300/30 to-transparent rounded-full blur-3xl" />
          <div className="absolute bottom-0 left-0 w-48 h-48 bg-gradient-to-tr from-orange-400/30 to-transparent rounded-full blur-3xl" />
          
          <div className="relative flex items-center gap-4">
            <Link to="/">
              <Button 
                variant="ghost" 
                size="icon" 
                className="h-12 w-12 rounded-full bg-white/25 backdrop-blur-md hover:bg-white/35 transition-all duration-300 text-white border-2 border-white/30 hover:scale-110 hover:rotate-12 shadow-lg"
              >
                <ArrowLeft className="h-5 w-5 stroke-[2.5]" />
              </Button>
            </Link>
            <div className="flex items-center gap-4 flex-1">
              <div className="bg-white/25 backdrop-blur-md p-3 rounded-2xl border-2 border-white/30 shadow-xl hover:scale-105 transition-transform duration-300">
                <Building2 className="h-8 w-8 text-white drop-shadow-lg stroke-[2]" />
              </div>
              <div className="flex-1">
                <h1 className="text-3xl font-bold text-white drop-shadow-lg tracking-tight">Browse by Employer</h1>
                <p className="text-sm text-white/95 font-semibold mt-1">
                  {employerEntries.length} employers • {filteredJobs.length} shifts available
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Enhanced search bar with glow effect */}
        <div className="flex gap-3 items-center animate-fade-in" style={{ animationDelay: '0.1s' }}>
          <div className="relative group flex-1">
            {/* Animated glow effect */}
            <div className="absolute inset-0 bg-gradient-to-r from-yellow-500/30 via-orange-500/30 to-amber-500/30 rounded-[20px] blur-xl opacity-0 group-focus-within:opacity-100 transition-opacity duration-700" />
            <div className="relative">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-muted-foreground h-5 w-5 transition-all duration-300 group-focus-within:text-primary group-focus-within:scale-110" />
              <AnimatedInput
                placeholderTexts={placeholderTexts.employer}
                className="pl-12 h-14 text-base rounded-[20px] border-2 hover:border-primary/40 focus:border-primary focus:shadow-[0_8px_30px_rgba(251,146,60,0.15)] transition-all duration-300 bg-card/80 backdrop-blur-sm font-medium placeholder:text-muted-foreground/60"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
          </div>
          <Button
            variant={showWishlistedOnly ? "default" : "outline"}
            size="icon"
            className={cn(
              "h-14 w-14 rounded-[20px] shrink-0 border-2 shadow-lg transition-all duration-300 hover:scale-105 active:scale-95",
              showWishlistedOnly 
                ? "bg-gradient-to-br from-red-500 to-pink-500 border-transparent hover:from-red-600 hover:to-pink-600 shadow-[0_8px_25px_rgba(239,68,68,0.3)]" 
                : "hover:border-red-300 hover:bg-red-50/50"
            )}
            onClick={() => setShowWishlistedOnly(!showWishlistedOnly)}
          >
            <Heart className={cn("h-6 w-6 transition-all duration-300", showWishlistedOnly && "fill-current scale-110")} />
          </Button>
        </div>

        {/* Enhanced filter row with better visual hierarchy */}
        <div className="flex gap-2.5 overflow-x-auto pb-2 scrollbar-hide animate-fade-in" style={{ animationDelay: '0.2s' }}>
          <MultiSelectDropdown
            label="Category"
            options={categoryOptions}
            selectedValues={selectedCategories}
            onChange={(values) => {
              setSelectedCategories(values);
              setSelectedEmployers([]);
              setSelectedBranches([]);
            }}
            placeholder="All Categories"
          />

          <MultiSelectDropdown
            label="Employer"
            options={employerOptions}
            selectedValues={selectedEmployers}
            onChange={(values) => {
              setSelectedEmployers(values);
              setSelectedBranches([]);
            }}
            placeholder="All Employers"
            disabled={employerOptions.length === 0}
          />

          <MultiSelectDropdown
            label="Branch"
            options={branchOptions}
            selectedValues={selectedBranches}
            onChange={setSelectedBranches}
            placeholder="All Branches"
            disabled={branchOptions.length === 0}
          />

          {/* Filter button with inline badge */}
          <TooltipProvider>
            <Tooltip>
              <TooltipTrigger asChild>
                <Button 
                  variant="outline" 
                  size="sm" 
                  className="rounded-[18px] h-12 px-4 gap-2 font-semibold border-2 hover:border-primary/50 hover:bg-accent/50 transition-all duration-300 shadow-md hover:shadow-xl hover:scale-105 relative overflow-hidden group shrink-0"
                  onClick={() => setShowFilters(true)}
                >
                  <div className="absolute inset-0 bg-gradient-to-r from-yellow-500/10 to-orange-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  <SlidersHorizontal className="h-4 w-4 relative z-10" />
                  {activeFilterCount > 0 && (
                    <div className="relative ml-1">
                      {/* Ping animation ring */}
                      <span className="absolute inset-0 rounded-full bg-gradient-to-r from-yellow-500 to-orange-500 animate-ping opacity-75" />
                      {/* Badge with hover scale */}
                      <Badge 
                        variant="default" 
                        className="relative rounded-full px-2 min-w-[20px] h-[20px] flex items-center justify-center bg-gradient-to-r from-yellow-500 to-orange-500 border-2 border-background shadow-lg text-xs font-bold animate-scale-in transition-transform duration-200 group-hover:scale-110"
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


        {/* Enhanced results indicator */}
        {!isLoading && (
          <div className="flex items-center gap-3 px-1 animate-fade-in">
            <div className="relative">
              <div className="h-2.5 w-2.5 rounded-full bg-gradient-to-r from-yellow-500 to-orange-500 animate-pulse" />
              <div className="absolute inset-0 h-2.5 w-2.5 rounded-full bg-gradient-to-r from-yellow-500 to-orange-500 animate-ping opacity-75" />
            </div>
            <p className="text-base font-bold bg-gradient-to-r from-yellow-600 via-orange-600 to-amber-600 bg-clip-text text-transparent">
              {employerEntries.length} {employerEntries.length === 1 ? "employer" : "employers"} • {filteredJobs.length} total shifts
            </p>
          </div>
        )}

        {/* Enhanced employer tiles grid */}
        <div className="space-y-5">
          {isLoading ? (
            <>
              {Array.from({ length: 4 }).map((_, index) => (
                <div 
                  key={index} 
                  className="animate-fade-in"
                  style={{ animationDelay: `${index * 0.08}s` }}
                >
                  <EmployerTileSkeleton />
                </div>
              ))}
            </>
          ) : (
            <>
              {employerEntries.map(([employer, jobs], index) => (
                <div 
                  key={employer} 
                  className="animate-fade-in hover:scale-[1.01] transition-transform duration-300"
                  style={{ animationDelay: `${index * 0.05}s` }}
                >
                  <EmployerTile
                    employer={employer}
                    jobs={jobs}
                    onShiftClick={(job) => setSelectedJob(job)}
                    isWishlisted={wishlistedEmployers.includes(employer)}
                    onToggleWishlist={toggleWishlistEmployer}
                  />
                </div>
              ))}
              {employerEntries.length === 0 && (
                <div className="text-center py-20 animate-fade-in">
                  <div className="relative inline-block mb-8">
                    <div className="absolute inset-0 bg-gradient-to-r from-yellow-500/25 to-orange-500/25 blur-3xl rounded-full animate-pulse" />
                    <div className="relative bg-gradient-to-br from-accent/20 to-primary/10 p-8 rounded-3xl border-2 border-border/50">
                      <Building2 className="h-20 w-20 mx-auto text-muted-foreground" strokeWidth={1.5} />
                    </div>
                  </div>
                  <p className="text-foreground text-2xl font-bold mb-3">No employers found</p>
                  {(selectedEmployers.length > 0 || selectedCategories.length > 0) && (
                    <p className="text-base text-muted-foreground font-medium">
                      Try selecting different {selectedEmployers.length > 0 ? 'employers' : 'categories'} or adjusting filters
                    </p>
                  )}
                </div>
              )}
            </>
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

export default EmployerJobs;
