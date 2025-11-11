import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { AnimatedInput } from "@/components/ui/animated-input";
import { placeholderTexts } from "@/data/placeholderTexts";
import { Search, MapPin, ArrowLeft } from "lucide-react";
import { Link } from "react-router-dom";
import JobCard from "@/components/JobCard";
import JobDetailModal from "@/components/JobDetailModal";
import { sampleJobs } from "@/data/sampleJobs";
import type { Job } from "@/types/job";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import FilterBar from "@/components/FilterBar";
import { Badge } from "@/components/ui/badge";

const STORAGE_KEY = "locationJobs_filters";

const LocationJobs = () => {
  const [selectedJob, setSelectedJob] = useState<Job | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [savedJobs, setSavedJobs] = useState<string[]>([]);
  const [showFilters, setShowFilters] = useState(false);
  
  const [filters, setFilters] = useState(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved) : {
      date: "all", location: "all", employer: "all", salaryRange: "all",
      jobType: "all", sortBy: "distance", distance: "25", shiftTiming: "all",
      totalPay: "all", employmentType: "all", additional: "all",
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

  const handleFilterChange = (key: string, value: string) => {
    setFilters(prev => ({ ...prev, [key]: value }));
  };

  const handleResetFilters = () => {
    const defaultFilters = {
      date: "all", location: "all", employer: "all", salaryRange: "all",
      jobType: "all", sortBy: "distance", distance: "25", shiftTiming: "all",
      totalPay: "all", employmentType: "all", additional: "all",
    };
    setFilters(defaultFilters);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(defaultFilters));
  };

  const filteredJobs = sampleJobs
    .filter(job => {
      const matchesSearch =
        job.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        job.employer.toLowerCase().includes(searchQuery.toLowerCase()) ||
        job.location.toLowerCase().includes(searchQuery.toLowerCase());

      const distance = parseFloat(job.distance?.replace(" km", "") || "999");
      const maxDistance = filters.distance === "all" ? 999 : parseFloat(filters.distance);
      const matchesDistance = distance <= maxDistance;

      const hasDistance = job.distance && job.distance !== "Varies";

      return matchesSearch && matchesDistance && hasDistance;
    })
    .sort((a, b) => {
      const distA = parseFloat(a.distance?.replace(" km", "") || "999");
      const distB = parseFloat(b.distance?.replace(" km", "") || "999");
      
      if (filters.sortBy === "distance") return distA - distB;
      if (filters.sortBy === "salary-high") return b.salary - a.salary;
      if (filters.sortBy === "salary-low") return a.salary - b.salary;
      return 0;
    });

  const activeFilterCount = Object.values(filters).filter(v => v !== "all" && v !== "distance" && v !== "25").length;

  return (
    <div className="min-h-screen bg-background pb-20">
      <div className="container mx-auto px-4 py-6 space-y-6 max-w-2xl">
        <div className="flex items-center gap-4 mb-6">
          <Link to="/">
            <Button variant="ghost" size="icon" className="h-12 w-12">
              <ArrowLeft className="h-6 w-6" />
            </Button>
          </Link>
          <div className="flex items-center gap-3">
            <div className="bg-purple-500/10 p-3 rounded-full">
              <MapPin className="h-7 w-7 text-purple-500" />
            </div>
            <div>
              <h1 className="text-3xl font-bold">Nearby Jobs</h1>
              <p className="text-sm text-muted-foreground">Sorted by distance</p>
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

        <Sheet open={showFilters} onOpenChange={setShowFilters}>
          <SheetTrigger asChild>
            <Button variant="outline" className="w-full h-12 rounded-xl">
              <MapPin className="h-5 w-5 mr-2" />
              Filters
              {activeFilterCount > 0 && (
                <Badge variant="default" className="ml-2 rounded-full px-2 py-0.5">
                  {activeFilterCount}
                </Badge>
              )}
            </Button>
          </SheetTrigger>
          <SheetContent side="bottom" className="p-0 h-[90vh]">
            <FilterBar
              filters={filters}
              onFilterChange={handleFilterChange}
              onResetFilters={handleResetFilters}
              onClose={() => setShowFilters(false)}
            />
          </SheetContent>
        </Sheet>

        <div className="flex justify-between items-center px-1">
          <p className="text-muted-foreground text-base">
            {filteredJobs.length} {filteredJobs.length === 1 ? "job" : "jobs"} nearby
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
          {filteredJobs.length === 0 && (
            <div className="text-center py-12">
              <MapPin className="h-16 w-16 mx-auto mb-4 text-muted-foreground" />
              <p className="text-muted-foreground text-lg">No nearby jobs found</p>
              <p className="text-sm text-muted-foreground mt-2">
                Try adjusting the distance filter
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

export default LocationJobs;
