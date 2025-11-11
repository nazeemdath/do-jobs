import { useState } from "react";
import { Link } from "react-router-dom";
import { ChevronLeft, LayoutGrid, List, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import JobCard from "@/components/JobCard";
import JobDetailModal from "@/components/JobDetailModal";
import FilterBar from "@/components/FilterBar";
import { sampleJobs } from "@/data/sampleJobs";
import { Job } from "@/types/job";

const AiSuggested = () => {
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [selectedJob, setSelectedJob] = useState<Job | null>(null);
  const [savedJobs, setSavedJobs] = useState<string[]>([]);

  const toggleSaveJob = (jobId: string) => {
    setSavedJobs(prev =>
      prev.includes(jobId)
        ? prev.filter(id => id !== jobId)
        : [...prev, jobId]
    );
  };

  const [dateFilter, setDateFilter] = useState('all');

  const handleFilterChange = (key: string, value: string) => {
    if (key === 'date') {
      setDateFilter(value);
    }
  };

  const handleResetFilters = () => {
    setDateFilter('all');
  };

  // AI suggested jobs (for now, showing all jobs as suggested)
  const suggestedJobs = sampleJobs;

  return (
    <div className="min-h-screen bg-background pb-16">
      <div className="max-w-7xl mx-auto p-4 md:p-6 space-y-4">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Button variant="ghost" size="icon" className="h-9 w-9" asChild>
              <Link to="/">
                <ChevronLeft className="h-5 w-5" />
              </Link>
            </Button>
            <div>
              <h1 className="text-xl font-bold flex items-center gap-2">
                <Sparkles className="h-5 w-5 text-primary" />
                AI Suggested Jobs
              </h1>
              <p className="text-xs text-muted-foreground">
                {suggestedJobs.length} personalized recommendations
              </p>
            </div>
          </div>
          <div className="flex gap-1 bg-muted rounded-lg p-0.5">
            <Button
              variant={viewMode === 'grid' ? 'default' : 'ghost'}
              size="icon"
              onClick={() => setViewMode('grid')}
              className="h-7 w-7"
            >
              <LayoutGrid className="h-3.5 w-3.5" />
            </Button>
            <Button
              variant={viewMode === 'list' ? 'default' : 'ghost'}
              size="icon"
              onClick={() => setViewMode('list')}
              className="h-7 w-7"
            >
              <List className="h-3.5 w-3.5" />
            </Button>
          </div>
        </div>

        {/* Info Banner */}
        <div className="bg-primary/10 border border-primary/20 rounded-lg p-3">
          <p className="text-xs text-foreground">
            These jobs are personalized based on your profile, work history, and preferences.
          </p>
        </div>

        {/* Filters */}
        <FilterBar 
          filters={{ date: dateFilter }}
          onFilterChange={handleFilterChange}
          onResetFilters={handleResetFilters}
          simplified
        />

        {/* Jobs Grid/List */}
        <div className={viewMode === 'grid' ? "grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3" : "space-y-3"}>
          {suggestedJobs.map((job) => (
            <JobCard 
              key={job.id}
              job={job}
              onClick={() => setSelectedJob(job)}
              viewMode={viewMode}
              isSaved={savedJobs.includes(job.id)}
              onToggleSave={() => toggleSaveJob(job.id)}
            />
          ))}
        </div>

        {suggestedJobs.length === 0 && (
          <div className="text-center py-12">
            <p className="text-muted-foreground text-base">No suggestions available</p>
            <p className="text-muted-foreground mt-2 text-sm">Complete your profile to get personalized recommendations</p>
          </div>
        )}

        <JobDetailModal 
          job={selectedJob}
          open={!!selectedJob}
          onClose={() => setSelectedJob(null)}
          isSaved={selectedJob ? savedJobs.includes(selectedJob.id) : false}
          onToggleSave={() => selectedJob && toggleSaveJob(selectedJob.id)}
        />
      </div>
    </div>
  );
};

export default AiSuggested;
