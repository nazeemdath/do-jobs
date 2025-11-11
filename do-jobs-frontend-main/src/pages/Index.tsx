import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";
import banner1 from "@/assets/banner-1.jpg";
import banner2 from "@/assets/banner-2.jpg";
import banner3 from "@/assets/banner-3.jpg";
import banner4 from "@/assets/banner-4.jpg";
import banner5 from "@/assets/banner-5.jpg";
import { DemoBanner } from "@/components/auth/DemoBanner";
import FilterBar from "@/components/FilterBar";
import JobCard from "@/components/JobCard";
import JobDetailModal from "@/components/JobDetailModal";
import NotificationPanel from "@/components/NotificationPanel";
import LocationSelector from "@/components/LocationSelector";
import { sampleJobs } from "@/data/sampleJobs";
import { Job } from "@/types/job";
import { AnimatedInput } from "@/components/ui/animated-input";
import { placeholderTexts } from "@/data/placeholderTexts";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Sheet, SheetContent, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import { Search, SlidersHorizontal, ChevronDown, Clock, MapPin, DollarSign, ThumbsUp, Flame, UtensilsCrossed, ShoppingBag, Truck, Sparkles, Briefcase, Building2, Calendar as CalendarIcon, Bell, ChevronRight, LayoutGrid, List, Bookmark, Heart, FileText, Trophy } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { cn } from "@/lib/utils";
import { calculateTier } from "@/lib/rewardsUtils";

const Index = () => {
  const { isDemo, profile } = useAuth();
  const [searchQuery, setSearchQuery] = useState("");
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [selectedJob, setSelectedJob] = useState<Job | null>(null);
  const [selectedDate, setSelectedDate] = useState<number | null>(null); // null = All Dates
  const [selectedDates, setSelectedDates] = useState<Date[] | undefined>();
  const [currentBanner, setCurrentBanner] = useState(0);
  const [sortBy, setSortBy] = useState("recommended");
  const [locationFilter, setLocationFilter] = useState("all");
  const [distanceFilter, setDistanceFilter] = useState("all");
  const [categoryFilter, setCategoryFilter] = useState("all");
  const [savedJobs, setSavedJobs] = useState<string[]>([]);
  const [activeFilters, setActiveFilters] = useState<string[]>([]);
  const [showNotifications, setShowNotifications] = useState(false);
  const [showFilters, setShowFilters] = useState(false);
  const [showSavedJobs, setShowSavedJobs] = useState(false);
  const [showCategoryView, setShowCategoryView] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<string>("");
  const [currentUserLocation, setCurrentUserLocation] = useState<string>("");
  const [filters, setFilters] = useState({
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
    additional: "all"
  });

  // Tier/Rewards data
  const doRewardPoints = 3450;
  const currentTier = calculateTier(doRewardPoints);

  const toggleSaveJob = (jobId: string) => {
    setSavedJobs(prev =>
      prev.includes(jobId)
        ? prev.filter(id => id !== jobId)
        : [...prev, jobId]
    );
  };

  const toggleFilter = (filter: string) => {
    setActiveFilters(prev =>
      prev.includes(filter)
        ? prev.filter(f => f !== filter)
        : [...prev, filter]
    );
  };

  const savedJobsList = sampleJobs.filter(job => savedJobs.includes(job.id));

  const handleCategoryClick = (category: string) => {
    setSelectedCategory(category);
    setShowCategoryView(true);
  };

  const getCategoryJobs = (category: string) => {
    switch (category) {
      case "f&b":
        return filteredJobs.filter(job => job.category?.toLowerCase().includes("food") || job.category?.toLowerCase().includes("beverage"));
      case "retail":
        return filteredJobs.filter(job => job.category?.toLowerCase().includes("retail"));
      case "logistics":
        return filteredJobs.filter(job => job.category?.toLowerCase().includes("logistics") || job.category?.toLowerCase().includes("warehouse"));
      case "fulltime":
        return filteredJobs.filter(job => job.jobType === "full-time");
      case "blogs":
        return filteredJobs.filter(job => job.distance && job.distance !== "Varies");
      case "employer":
        return filteredJobs; // Can be filtered by specific employers
      case "personal":
        return filteredJobs.filter(job => job.urgent);
      case "saved":
        return savedJobsList;
      case "subscribe":
        return filteredJobs; // Jobs user is subscribed to
      case "regular":
        return filteredJobs.filter(job => job.jobType === "part-time" || job.isRegularShift);
      default:
        return filteredJobs;
    }
  };

  const getCategoryTitle = (category: string) => {
    switch (category) {
      case "f&b":
        return "Food & Beverage Jobs";
      case "retail":
        return "Retail Jobs";
      case "logistics":
        return "Logistics Jobs";
      case "fulltime":
        return "Full Time Jobs";
      case "blogs":
        return "Career Blogs & Tips";
      case "employer":
        return "Browse by Employer";
      case "personal":
        return "Personalized for You";
      case "saved":
        return "Saved Jobs";
      case "subscribe":
        return "Subscribed Jobs";
      case "regular":
        return "Regular Part-Time Jobs";
      default:
        return "Jobs";
    }
  };

  const sortOptions = [
    { value: "recommended", label: "Recommended" },
    { value: "salary-high", label: "Salary: High to Low" },
    { value: "salary-low", label: "Salary: Low to High" },
    { value: "distance", label: "Distance" },
    { value: "newest", label: "Newest First" },
  ];

  const locationOptions = [
    { value: "all", label: "All Locations" },
    { value: "downtown", label: "Downtown" },
    { value: "industrial", label: "Industrial Area" },
    { value: "suburban", label: "Suburban" },
    { value: "remote", label: "Remote" },
  ];

  const distanceOptions = [
    { value: "all", label: "Any Distance" },
    { value: "1km", label: "Within 1 km" },
    { value: "5km", label: "Within 5 km" },
    { value: "10km", label: "Within 10 km" },
    { value: "25km", label: "Within 25 km" },
  ];

  const categoryOptions = [
    { value: "all", label: "All Categories" },
    { value: "retail", label: "Retail" },
    { value: "warehouse", label: "Warehouse" },
    { value: "food-service", label: "Food Service" },
    { value: "healthcare", label: "Healthcare" },
    { value: "security", label: "Security" },
    { value: "delivery", label: "Delivery" },
  ];

  const banners = [
    {
      title: "Join Our Growing Team!",
      subtitle: "Thousands of opportunities across industries",
      image: banner1
    },
    {
      title: "Find Your Perfect Shift Today!",
      subtitle: "Retail positions available near you",
      image: banner2
    },
    {
      title: "Start Your Career in Logistics!",
      subtitle: "Competitive pay and flexible schedules",
      image: banner3
    },
    {
      title: "Food Service Opportunities!",
      subtitle: "Work in top restaurants and cafes",
      image: banner4
    },
    {
      title: "Upskill Today, Get Hired Tomorrow!",
      subtitle: "Powered by EduQuest × Flexii",
      image: banner5
    }
  ];

  // Auto-rotate banners
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentBanner((prev) => (prev + 1) % banners.length);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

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

  const handleFilterChange = (key: string, value: string) => {
    setFilters(prev => ({ ...prev, [key]: value }));
  };

  const handleResetFilters = () => {
    setFilters({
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
      additional: "all"
    });
    setSearchQuery("");
  };

  const filteredJobs = sampleJobs.filter(job => {
    const matchesSearch = 
      job.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      job.employer.toLowerCase().includes(searchQuery.toLowerCase()) ||
      job.location.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesJobType = filters.jobType === "all" || job.jobType === filters.jobType;
    
    const matchesSalary = 
      filters.salaryRange === "all" ||
      (filters.salaryRange === "15-18" && job.salary >= 15 && job.salary < 18) ||
      (filters.salaryRange === "18-22" && job.salary >= 18 && job.salary < 22) ||
      (filters.salaryRange === "22+" && job.salary >= 22) ||
      (filters.salaryRange === "fixed" && job.salaryType === "fixed");

    return matchesSearch && matchesJobType && matchesSalary;
  });

  // Hot shifts are jobs with urgent status or high salary
  const hotShifts = filteredJobs.filter(job => job.urgent || job.salary >= 20).slice(0, 4);

  // Category jobs for expanded view
  const categoryJobs = getCategoryJobs(selectedCategory);

  // Nearby jobs are sorted by distance (closest first)
  const nearbyJobs = filteredJobs
    .filter(job => job.distance && job.distance !== "0 km" && job.distance !== "Varies")
    .sort((a, b) => {
      const distA = parseFloat(a.distance?.replace(' km', '') || '999');
      const distB = parseFloat(b.distance?.replace(' km', '') || '999');
      return distA - distB;
    })
    .slice(0, 6);

  return (
    <div className="min-h-screen bg-background pb-20">
      {isDemo && <DemoBanner />}
      <div className="max-w-7xl mx-auto p-4 md:p-6 space-y-4">
        {/* Logo Header - Mobile Optimized */}
        <div className="flex items-center justify-between py-2">
          <div className="flex items-center gap-2 flex-wrap">
            <div className="flex items-center gap-2">
              <div className="bg-gradient-to-br from-primary to-accent text-primary-foreground px-3 py-2 rounded-xl font-bold text-lg shadow-md">
                DO
              </div>
              <span className="font-bold text-lg">Jobs</span>
            </div>
            {profile && (
              <span className="text-sm text-muted-foreground">
                Hello ! <span className="font-semibold text-foreground">{profile.fullName}</span>
              </span>
            )}
          </div>
          <div className="flex items-center gap-2">
            {/* Tier Status Badge */}
            <Link to="/wallet">
              <Button
                variant="ghost"
                className="h-11 px-3 rounded-full touch-target hover:bg-accent/50 gap-2"
                title={`${currentTier.name} Tier - ${doRewardPoints.toLocaleString()} points`}
              >
                <div className="relative">
                  <Trophy className="h-5 w-5 text-primary" />
                  <div 
                    className="absolute -top-0.5 -right-0.5 h-2.5 w-2.5 rounded-full border-2 border-background"
                    style={{ 
                      background: `linear-gradient(135deg, ${currentTier.color}80, ${currentTier.color})`
                    }}
                  />
                </div>
                <div className="flex flex-col items-start">
                  <span className="text-xs font-bold leading-none">{currentTier.name}</span>
                  <span className="text-[10px] text-muted-foreground leading-none">{doRewardPoints.toLocaleString()}</span>
                </div>
              </Button>
            </Link>
            
            {/* Notification Bell */}
            <Button 
              variant="ghost" 
              size="icon" 
              className="h-11 w-11 rounded-full touch-target hover:bg-accent/50" 
              onClick={() => setShowNotifications(true)}
            >
              <Bell className="h-5 w-5" />
              <span className="absolute top-2 right-2 h-2.5 w-2.5 bg-destructive rounded-full ring-2 ring-background"></span>
            </Button>
          </div>
        </div>

        {/* Location Selector */}
        <LocationSelector onLocationChange={setCurrentUserLocation} />

        {/* Search Bar - Mobile Optimized */}
        <div className="flex gap-3 items-center">
          <div className="relative flex-1">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
            <AnimatedInput
              placeholderTexts={placeholderTexts.general}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-12 h-12 rounded-2xl text-base border-2 focus:border-primary"
              style={{ boxShadow: 'var(--shadow-sm)' }}
            />
          </div>
          <Button 
            variant={savedJobs.length > 0 ? "default" : "outline"}
            size="icon" 
            className="h-12 w-12 rounded-2xl shrink-0 touch-target border-2 relative"
            style={{ boxShadow: 'var(--shadow-sm)' }}
            onClick={() => setShowSavedJobs(true)}
          >
            <Bookmark className="h-5 w-5" />
            {savedJobs.length > 0 && (
              <Badge className="absolute -top-1 -right-1 h-5 w-5 flex items-center justify-center p-0 text-xs">
                {savedJobs.length}
              </Badge>
            )}
          </Button>
        </div>

        {/* Quick Filters - Mobile Optimized with larger touch targets */}
        <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
          <Button 
            variant="outline" 
            size="sm" 
            className="rounded-2xl h-11 px-4 shrink-0 touch-target font-medium"
            onClick={() => setShowFilters(true)}
          >
            <SlidersHorizontal className="h-4 w-4 mr-2" />
            Filters
          </Button>
          
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline" size="sm" className="rounded-2xl whitespace-nowrap h-11 px-4 text-sm shrink-0 touch-target font-medium">
                Sort <ChevronDown className="h-4 w-4 ml-1.5" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent className="w-56 z-50 rounded-2xl">
              {sortOptions.map((option) => (
                <DropdownMenuItem 
                  key={option.value}
                  onClick={() => setSortBy(option.value)}
                  className={cn("py-3 text-sm rounded-xl", sortBy === option.value && "bg-accent font-semibold")}
                >
                  {option.label}
                </DropdownMenuItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>

          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline" size="sm" className="rounded-2xl whitespace-nowrap h-11 px-4 text-sm shrink-0 touch-target font-medium">
                Distance <ChevronDown className="h-4 w-4 ml-1.5" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent className="w-56 z-50 rounded-2xl">
              {distanceOptions.map((option) => (
                <DropdownMenuItem 
                  key={option.value}
                  onClick={() => setDistanceFilter(option.value)}
                  className={cn("py-3 text-sm rounded-xl", distanceFilter === option.value && "bg-accent font-semibold")}
                >
                  {option.label}
                </DropdownMenuItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>
        </div>

        {/* Date Selector - Mobile Optimized with Calendar Picker */}
        <div className="flex gap-2 items-center">
          <div className="flex gap-1.5 overflow-x-auto pb-1 scrollbar-hide flex-1">
            {/* All Dates Option */}
            <button
              onClick={() => {
                setSelectedDate(null);
                setSelectedDates(undefined);
              }}
              className={cn(
                "flex flex-col items-center min-w-[60px] px-3 py-2 rounded-xl transition-all shrink-0",
                selectedDate === null && !selectedDates
                  ? 'bg-primary text-primary-foreground shadow-lg'
                  : 'bg-muted hover:bg-muted/80'
              )}
            >
              <span className="text-[10px] font-medium mb-0.5">All</span>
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
                  "flex flex-col items-center min-w-[55px] px-3 py-2 rounded-xl transition-all shrink-0",
                  selectedDate === index && !selectedDates
                    ? 'bg-primary text-primary-foreground shadow-lg'
                    : 'bg-muted hover:bg-muted/80'
                )}
              >
                <span className="text-[10px] font-medium mb-0.5">{day.label}</span>
                <span className="text-base font-bold">{day.date}</span>
              </button>
            ))}
          </div>

          {/* Calendar Picker for Multiple Dates */}
          <Popover>
            <PopoverTrigger asChild>
              <Button 
                variant={selectedDates ? "default" : "outline"} 
                className={cn(
                  "h-10 w-10 rounded-xl shrink-0 relative",
                  selectedDates && "shadow-lg"
                )}
              >
                <CalendarIcon className="h-4 w-4" />
                {selectedDates && selectedDates.length > 0 && (
                  <Badge className="absolute -top-1 -right-1 h-4 w-4 flex items-center justify-center p-0 text-[10px]">
                    {selectedDates.length}
                  </Badge>
                )}
              </Button>
            </PopoverTrigger>
            <PopoverContent className="w-auto p-0 z-50" align="end">
              <Calendar
                mode="multiple"
                selected={selectedDates}
                onSelect={(dates) => {
                  setSelectedDates(dates);
                  setSelectedDate(null);
                }}
                initialFocus
                className="rounded-xl border pointer-events-auto"
              />
              {selectedDates && selectedDates.length > 0 && (
                <div className="p-2 border-t">
                  <Button 
                    variant="ghost" 
                    size="sm" 
                    className="w-full text-xs"
                    onClick={() => setSelectedDates(undefined)}
                  >
                    Clear Selection
                  </Button>
                </div>
              )}
            </PopoverContent>
          </Popover>
        </div>

        {/* Hot Shifts Section - Mobile Optimized */}
        {hotShifts.length > 0 && (
          <div className="space-y-4">
            <div className="flex items-center justify-between px-1">
              <h2 className="text-lg font-bold flex items-center gap-2">
                🔥 Hot Shifts
              </h2>
              <Button variant="ghost" size="sm" className="text-sm h-10 text-primary font-semibold touch-target" asChild>
                <Link to="/hot-shifts">
                  View All <ChevronRight className="h-4 w-4 ml-1" />
                </Link>
              </Button>
            </div>
            
            <div className="flex gap-4 overflow-x-auto pb-3 scrollbar-hide -mx-4 px-4">
              {hotShifts.map((job) => (
                <div key={job.id} className="min-w-[280px] flex-shrink-0">
                  <JobCard
                    job={job}
                    onClick={() => setSelectedJob(job)}
                    viewMode="grid"
                    isSaved={savedJobs.includes(job.id)}
                    onToggleSave={() => toggleSaveJob(job.id)}
                  />
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Hero Banner - Modern & Professional with Sliding Images */}
        <div className="relative rounded-2xl overflow-hidden h-[160px]" style={{ boxShadow: 'var(--shadow-lg)' }}>
          {banners.map((banner, index) => (
            <div
              key={index}
              className={`absolute inset-0 transition-opacity duration-1000 ${
                index === currentBanner ? 'opacity-100' : 'opacity-0'
              }`}
            >
              {/* Background Image */}
              <div 
                className="absolute inset-0 bg-cover bg-center"
                style={{ backgroundImage: `url(${banner.image})` }}
              />
              
              {/* Dark Overlay for Text Readability */}
              <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/50 to-transparent"></div>
              
              <div className="relative h-full flex items-center justify-between px-6 md:px-8">
                {/* Left Content */}
                <div className="flex-1 space-y-3">
                  <div className="space-y-1.5">
                    <h2 className="text-xl md:text-2xl font-bold text-white leading-tight">
                      {banner.title}
                    </h2>
                    <p className="text-sm text-white/90 font-medium">
                      {banner.subtitle}
                    </p>
                  </div>

                  <div className="flex items-center gap-4">
                    <Button 
                      size="sm"
                      className="bg-white text-primary hover:bg-white/95 rounded-full h-9 px-5 font-semibold shadow-md hover:shadow-lg transition-all text-sm"
                      asChild
                    >
                      <Link to="/hot-shifts">
                        Explore Now
                      </Link>
                    </Button>
                    
                    {/* Compact Stats */}
                    <div className="hidden sm:flex items-center gap-3 text-white/90">
                      <div className="flex items-center gap-1.5 text-xs font-medium">
                        <Building2 className="h-3.5 w-3.5" />
                        <span>500+</span>
                      </div>
                      <div className="w-1 h-1 rounded-full bg-white/40"></div>
                      <div className="flex items-center gap-1.5 text-xs font-medium">
                        <Briefcase className="h-3.5 w-3.5" />
                        <span>2,340</span>
                      </div>
                      <div className="w-1 h-1 rounded-full bg-white/40"></div>
                      <div className="flex items-center gap-1.5 text-xs font-medium">
                        <Clock className="h-3.5 w-3.5" />
                        <span>24/7</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Right Decorative Element */}
                <div className="hidden md:block">
                  <div className="relative w-24 h-24">
                    <div className="absolute inset-0 bg-white/10 backdrop-blur-sm rounded-2xl rotate-6"></div>
                    <div className="absolute inset-0 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center">
                      {index === 0 && <Sparkles className="h-10 w-10 text-white" />}
                      {index === 1 && <Briefcase className="h-10 w-10 text-white" />}
                      {index === 2 && <Flame className="h-10 w-10 text-white" />}
                    </div>
                  </div>
                </div>
              </div>

              {/* Minimal Banner Indicators */}
              <div className="absolute bottom-3 right-6 flex gap-1.5">
                {banners.map((_, idx) => (
                  <button
                    key={idx}
                    onClick={() => setCurrentBanner(idx)}
                    className={`h-1 rounded-full transition-all ${
                      idx === currentBanner 
                        ? 'w-6 bg-white' 
                        : 'w-1 bg-white/40 hover:bg-white/60'
                    }`}
                    aria-label={`Banner ${idx + 1}`}
                  />
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* AI Suggested Jobs Section */}
        {filteredJobs.length > 0 && (
          <div className="space-y-3">
            <div className="flex items-center justify-between px-0.5">
              <h2 className="text-base font-bold flex items-center gap-1.5">
                <Sparkles className="h-4 w-4 text-primary" />
                AI Suggested Jobs
              </h2>
              <Button variant="ghost" size="sm" className="text-xs h-7 text-primary" asChild>
                <Link to="/ai-suggested">
                  View All <ChevronRight className="h-3.5 w-3.5 ml-0.5" />
                </Link>
              </Button>
            </div>
            
            <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-hide">
              {filteredJobs.slice(0, 4).map((job) => (
                <div key={job.id} className="min-w-[240px] flex-shrink-0">
                  <JobCard
                    job={job}
                    onClick={() => setSelectedJob(job)}
                    viewMode="grid"
                    isSaved={savedJobs.includes(job.id)}
                    onToggleSave={() => toggleSaveJob(job.id)}
                  />
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Category Filter Chips - Two Rows with Icons */}
        <div className="space-y-3">
          {/* First Row */}
          <div className="flex gap-2.5 overflow-x-auto pb-1 scrollbar-hide">
            <Link to="/food-beverage" className="shrink-0">
              <div className="flex flex-col items-center gap-1.5 min-w-[58px]">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-orange-400 to-red-500 flex items-center justify-center shadow-sm hover:shadow-md transition-all hover:scale-105">
                  <UtensilsCrossed className="h-5 w-5 text-white" />
                </div>
                <span className="text-[10px] font-medium text-foreground">F&B</span>
              </div>
            </Link>
            
            <Link to="/retail" className="shrink-0">
              <div className="flex flex-col items-center gap-1.5 min-w-[58px]">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-400 to-cyan-500 flex items-center justify-center shadow-sm hover:shadow-md transition-all hover:scale-105">
                  <ShoppingBag className="h-5 w-5 text-white" />
                </div>
                <span className="text-[10px] font-medium text-foreground">Retail</span>
              </div>
            </Link>
            
            <Link to="/logistics" className="shrink-0">
              <div className="flex flex-col items-center gap-1.5 min-w-[58px]">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-purple-400 to-pink-500 flex items-center justify-center shadow-sm hover:shadow-md transition-all hover:scale-105">
                  <Truck className="h-5 w-5 text-white" />
                </div>
                <span className="text-[10px] font-medium text-foreground">Logistics</span>
              </div>
            </Link>
            
            <Link to="/full-time" className="shrink-0">
              <div className="flex flex-col items-center gap-1.5 min-w-[58px]">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-green-400 to-emerald-500 flex items-center justify-center shadow-sm hover:shadow-md transition-all hover:scale-105">
                  <Briefcase className="h-5 w-5 text-white" />
                </div>
                <span className="text-[10px] font-medium text-foreground">Full Time</span>
              </div>
            </Link>
            
            <Link to="/blogs" className="shrink-0">
              <div className="flex flex-col items-center gap-1.5 min-w-[58px]">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-indigo-400 to-purple-500 flex items-center justify-center shadow-sm hover:shadow-md transition-all hover:scale-105">
                  <FileText className="h-5 w-5 text-white" />
                </div>
                <span className="text-[10px] font-medium text-foreground">Blogs</span>
              </div>
            </Link>
          </div>

          {/* Second Row */}
          <div className="flex gap-2.5 overflow-x-auto pb-1 scrollbar-hide">
            <Link to="/employer" className="shrink-0">
              <div className="flex flex-col items-center gap-1.5 min-w-[58px]">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-amber-400 to-yellow-500 flex items-center justify-center shadow-sm hover:shadow-md transition-all hover:scale-105">
                  <Building2 className="h-5 w-5 text-white" />
                </div>
                <span className="text-[10px] font-medium text-foreground">Employer</span>
              </div>
            </Link>
            
            <Link to="/personal" className="shrink-0">
              <div className="flex flex-col items-center gap-1.5 min-w-[58px]">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-pink-400 to-rose-500 flex items-center justify-center shadow-sm hover:shadow-md transition-all hover:scale-105">
                  <Flame className="h-5 w-5 text-white" />
                </div>
                <span className="text-[10px] font-medium text-foreground">Personal</span>
              </div>
            </Link>
            
            <Link to="/saved" className="shrink-0">
              <div className="flex flex-col items-center gap-1.5 min-w-[58px]">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-red-400 to-pink-500 flex items-center justify-center shadow-sm hover:shadow-md transition-all hover:scale-105">
                  <Bookmark className="h-5 w-5 text-white" />
                </div>
                <span className="text-[10px] font-medium text-foreground">Saved</span>
              </div>
            </Link>
            
            <Link to="/subscribed" className="shrink-0">
              <div className="flex flex-col items-center gap-1.5 min-w-[58px]">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-teal-400 to-cyan-500 flex items-center justify-center shadow-sm hover:shadow-md transition-all hover:scale-105">
                  <Bell className="h-5 w-5 text-white" />
                </div>
                <span className="text-[10px] font-medium text-foreground">Subscribe</span>
              </div>
            </Link>
            
            <Link to="/regular" className="shrink-0">
              <div className="flex flex-col items-center gap-1.5 min-w-[58px]">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-violet-400 to-purple-500 flex items-center justify-center shadow-sm hover:shadow-md transition-all hover:scale-105">
                  <Clock className="h-5 w-5 text-white" />
                </div>
                <span className="text-[10px] font-medium text-foreground">Regular</span>
              </div>
            </Link>
          </div>
        </div>

        {/* Nearby Jobs Section */}
        {nearbyJobs.length > 0 && (
          <div className="space-y-4">
            <div className="flex items-center justify-between px-1">
              <h2 className="text-lg font-bold flex items-center gap-2">
                📍 Nearby Jobs
              </h2>
            </div>
            
            <div className="grid grid-cols-2 gap-3">
              {nearbyJobs.map((job) => (
                <JobCard
                  key={job.id}
                  job={job}
                  onClick={() => setSelectedJob(job)}
                  viewMode="grid"
                  isSaved={savedJobs.includes(job.id)}
                  onToggleSave={() => toggleSaveJob(job.id)}
                />
              ))}
            </div>
          </div>
        )}


        {/* All Jobs Section - Mobile Optimized */}
        <div className="space-y-3">
          <div className="flex items-center justify-between px-0.5">
            <div className="flex items-center gap-2">
              <h2 className="text-base font-bold">All Jobs</h2>
              <p className="text-muted-foreground text-xs">
                {filteredJobs.length} {filteredJobs.length === 1 ? 'job' : 'jobs'}
              </p>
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

          <div className={viewMode === 'grid' ? "grid grid-cols-2 md:grid-cols-2 lg:grid-cols-3 gap-3" : "space-y-3"}>
            {filteredJobs.map((job) => (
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

          {filteredJobs.length === 0 && (
            <div className="text-center py-12">
              <p className="text-muted-foreground text-base">No jobs found matching your criteria</p>
              <p className="text-muted-foreground mt-2 text-sm">Try adjusting your filters</p>
            </div>
          )}
        </div>

        <JobDetailModal
          job={selectedJob}
          open={!!selectedJob}
          onClose={() => setSelectedJob(null)}
          isSaved={selectedJob ? savedJobs.includes(selectedJob.id) : false}
          onToggleSave={() => selectedJob && toggleSaveJob(selectedJob.id)}
        />

        {/* Notification Panel */}
        <NotificationPanel 
          open={showNotifications}
          onClose={() => setShowNotifications(false)}
        />

        {/* Filter Panel */}
        {showFilters && (
          <div className="fixed inset-0 z-50">
            <div className="absolute inset-0 bg-background/80 backdrop-blur-sm" onClick={() => setShowFilters(false)} />
            <div className="absolute inset-x-0 bottom-0">
              <FilterBar 
                filters={filters}
                onFilterChange={handleFilterChange}
                onResetFilters={handleResetFilters}
              />
            </div>
          </div>
        )}

        {/* Saved Jobs Sheet */}
        <Sheet open={showSavedJobs} onOpenChange={setShowSavedJobs}>
          <SheetContent side="bottom" className="h-[85vh] rounded-t-3xl">
            <SheetHeader>
              <SheetTitle className="flex items-center gap-2">
                <Heart className="h-5 w-5 text-primary fill-primary" />
                Saved Jobs ({savedJobs.length})
              </SheetTitle>
            </SheetHeader>
            
            <div className="mt-6 space-y-4 overflow-y-auto h-[calc(100%-60px)] pb-6">
              {savedJobsList.length === 0 ? (
                <div className="text-center py-16">
                  <Bookmark className="h-16 w-16 mx-auto text-muted-foreground/50 mb-4" />
                  <p className="text-lg font-semibold mb-2">No Saved Jobs Yet</p>
                  <p className="text-sm text-muted-foreground">
                    Tap the bookmark icon on jobs you're interested in
                  </p>
                </div>
              ) : (
                <div className="grid gap-3">
                  {savedJobsList.map((job) => (
                    <JobCard
                      key={job.id}
                      job={job}
                      onClick={() => {
                        setSelectedJob(job);
                        setShowSavedJobs(false);
                      }}
                      viewMode="list"
                      isSaved={true}
                      onToggleSave={() => toggleSaveJob(job.id)}
                    />
                  ))}
                </div>
              )}
            </div>
          </SheetContent>
        </Sheet>

        {/* Category Jobs Sheet */}
        <Sheet open={showCategoryView} onOpenChange={setShowCategoryView}>
          <SheetContent side="bottom" className="h-[85vh] rounded-t-3xl">
            <SheetHeader>
              <SheetTitle className="flex items-center justify-between">
                <span>{getCategoryTitle(selectedCategory)}</span>
                <Badge variant="secondary" className="text-sm">
                  {categoryJobs.length} {categoryJobs.length === 1 ? 'job' : 'jobs'}
                </Badge>
              </SheetTitle>
            </SheetHeader>
            
            <div className="mt-6 space-y-4 overflow-y-auto h-[calc(100%-60px)] pb-6">
              {categoryJobs.length === 0 ? (
                <div className="text-center py-16">
                  <div className="w-16 h-16 rounded-full bg-muted/50 flex items-center justify-center mx-auto mb-4">
                    <Briefcase className="h-8 w-8 text-muted-foreground/50" />
                  </div>
                  <p className="text-lg font-semibold mb-2">No Jobs Found</p>
                  <p className="text-sm text-muted-foreground">
                    Check back later for new opportunities in this category
                  </p>
                </div>
              ) : (
                <div className="grid gap-3">
                  {categoryJobs.map((job) => (
                    <JobCard
                      key={job.id}
                      job={job}
                      onClick={() => {
                        setSelectedJob(job);
                        setShowCategoryView(false);
                      }}
                      viewMode="list"
                      isSaved={savedJobs.includes(job.id)}
                      onToggleSave={() => toggleSaveJob(job.id)}
                    />
                  ))}
                </div>
              )}
            </div>
          </SheetContent>
        </Sheet>
      </div>
    </div>
  );
};

export default Index;
