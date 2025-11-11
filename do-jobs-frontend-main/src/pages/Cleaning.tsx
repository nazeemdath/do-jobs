import { useState } from "react";
import { Calendar } from "@/components/ui/calendar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { AnimatedInput } from "@/components/ui/animated-input";
import { placeholderTexts } from "@/data/placeholderTexts";
import { Search, Calendar as CalendarIcon, Sparkles, ArrowLeft } from "lucide-react";
import { Link } from "react-router-dom";
import JobCard from "@/components/JobCard";
import { sampleJobs } from "@/data/sampleJobs";
import type { Job } from "@/types/job";

const Cleaning = () => {
  const [selectedJob, setSelectedJob] = useState<Job | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedDates, setSelectedDates] = useState<Date[]>([]);
  const [showCalendar, setShowCalendar] = useState(false);

  const filteredJobs = sampleJobs.filter(
    (job) =>
      job.title.toLowerCase().includes("cleaning") ||
      job.title.toLowerCase().includes("housekeeping") ||
      job.title.toLowerCase().includes("janitor") ||
      job.title.toLowerCase().includes("custodian") ||
      job.employer.toLowerCase().includes("cleaning")
  ).filter((job) =>
    job.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    job.employer.toLowerCase().includes(searchQuery.toLowerCase()) ||
    job.location.toLowerCase().includes(searchQuery.toLowerCase())
  );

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
            <div className="bg-primary/10 p-3 rounded-full">
              <Sparkles className="h-7 w-7 text-primary" />
            </div>
            <h1 className="text-3xl font-bold">Cleaning Jobs</h1>
          </div>
        </div>

        <div className="relative">
          <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-muted-foreground h-6 w-6" />
          <AnimatedInput
            placeholderTexts={placeholderTexts.cleaning}
            className="pl-14 h-14 text-lg rounded-2xl"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>

        <div className="flex gap-3">
          <Button
            variant="outline"
            size="lg"
            className="flex-1 h-12 gap-2 text-base"
            onClick={() => setShowCalendar(!showCalendar)}
          >
            <CalendarIcon className="h-5 w-5" />
            Date
            {selectedDates.length > 0 && (
              <Badge variant="secondary" className="ml-2">
                {selectedDates.length}
              </Badge>
            )}
          </Button>

          {selectedDates.length > 0 && (
            <Button
              variant="ghost"
              size="lg"
              className="h-12"
              onClick={() => setSelectedDates([])}
            >
              Clear
            </Button>
          )}
        </div>

        {showCalendar && (
          <div className="bg-card border rounded-2xl p-4 shadow-lg">
            <Calendar
              mode="multiple"
              selected={selectedDates}
              onSelect={(dates) => setSelectedDates(dates || [])}
              className="rounded-xl"
            />
          </div>
        )}

        <div className="flex justify-between items-center px-1">
          <p className="text-muted-foreground text-base">
            {filteredJobs.length} {filteredJobs.length === 1 ? 'job' : 'jobs'} available
          </p>
        </div>

        <div className="space-y-4">
          {filteredJobs.map((job) => (
            <JobCard key={job.id} job={job} onClick={() => setSelectedJob(job)} viewMode="grid" />
          ))}
          {filteredJobs.length === 0 && (
            <div className="text-center py-12">
              <p className="text-muted-foreground text-lg">No cleaning jobs found</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Cleaning;
