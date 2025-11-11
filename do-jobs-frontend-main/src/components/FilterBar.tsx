import { CalendarIcon, MapPin, Building, DollarSign, Briefcase, Clock, ArrowUpDown, X, ChevronDown, Filter, Sparkles, Zap, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { SlidersHorizontal } from "lucide-react";
import { cn } from "@/lib/utils";
import { Slider } from "@/components/ui/slider";
import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { format } from "date-fns";
import { useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

interface FilterBarProps {
  filters: {
    date: string;
    location?: string;
    employer?: string;
    salaryRange?: string;
    jobType?: string;
    sortBy?: string;
    distance?: string;
    shiftTiming?: string;
    totalPay?: string;
    employmentType?: string;
    additional?: string;
    branch?: string;
    position?: string;
  };
  onFilterChange: (key: string, value: string) => void;
  onResetFilters: () => void;
  simplified?: boolean;
  onClose?: () => void;
  excludeFilters?: string[];
  branchOptions?: Array<{ value: string; label: string; count: number }>;
  positionOptions?: Array<{ value: string; label: string; count: number }>;
}

const FilterBar = ({ filters, onFilterChange, onResetFilters, simplified = false, onClose, excludeFilters = [], branchOptions = [], positionOptions = [] }: FilterBarProps) => {
  const [shiftTimeRange, setShiftTimeRange] = useState([240, 1800]); // 4am to 6am next day
  const [salaryRange, setSalaryRange] = useState([10, 100]);
  const [totalPayRange, setTotalPayRange] = useState([50, 500]);
  const [distanceRange, setDistanceRange] = useState([0, 100]);
  const [workDurationRange, setWorkDurationRange] = useState([0, 12]); // 0 to 12 hours
  const [selectedDate, setSelectedDate] = useState<Date>();
  
  // Multi-select state
  const [selectedLocations, setSelectedLocations] = useState<string[]>([]);
  const [selectedJobTypes, setSelectedJobTypes] = useState<string[]>([]);
  const [selectedEmploymentTypes, setSelectedEmploymentTypes] = useState<string[]>([]);
  const [selectedEmployers, setSelectedEmployers] = useState<string[]>([]);
  const [selectedPreferences, setSelectedPreferences] = useState<string[]>([]);
  const [selectedShifts, setSelectedShifts] = useState<string[]>([]);
  const [selectedBranches, setSelectedBranches] = useState<string[]>([]);
  const [selectedPositions, setSelectedPositions] = useState<string[]>([]);
  
  const minutesToTime = (minutes: number) => {
    const hours = Math.floor(minutes / 60);
    const mins = minutes % 60;
    const displayHours = hours >= 24 ? hours - 24 : hours;
    const isNextDay = minutes >= 1440; // 1440 minutes = 24 hours
    return `${displayHours.toString().padStart(2, '0')}:${mins.toString().padStart(2, '0')}${isNextDay ? ' (next day)' : ''}`;
  };

  const minutesToTimeDisplay = (minutes: number) => {
    const hours = Math.floor(minutes / 60);
    const mins = minutes % 60;
    const displayHours = hours >= 24 ? hours - 24 : hours;
    const isNextDay = minutes >= 1440; // 1440 minutes = 24 hours
    return `${displayHours.toString().padStart(2, '0')}:${mins.toString().padStart(2, '0')}${isNextDay ? ' +1' : ''}`;
  };

  const toggleMultiSelect = (
    array: string[],
    setter: React.Dispatch<React.SetStateAction<string[]>>,
    value: string,
    filterKey: string
  ) => {
    let newArray: string[];
    if (array.includes(value)) {
      newArray = array.filter(item => item !== value);
    } else {
      newArray = [...array, value];
    }
    setter(newArray);
    onFilterChange(filterKey, newArray.length > 0 ? newArray.join(',') : 'all');
  };

  // Get active filters for display
  const getActiveFilters = () => {
    const active: { key: string; label: string; value: string }[] = [];
    
    if (filters.sortBy && filters.sortBy !== 'all') {
      const sortLabels: Record<string, string> = {
        'salary-high': 'Highest Pay',
        'salary-low': 'Lowest Pay',
        'date-nearest': 'Nearest Date',
        'distance': 'Closest',
        'newest': 'Newly Posted',
        'urgent': 'Urgent Jobs',
      };
      active.push({ key: 'sortBy', label: 'Sort', value: sortLabels[filters.sortBy] || filters.sortBy });
    }
    
    if (selectedLocations.length > 0) {
      active.push({ key: 'location', label: 'Locations', value: `${selectedLocations.length} selected` });
    }
    
    if (distanceRange[1] < 25) {
      active.push({ key: 'distance', label: 'Distance', value: `${distanceRange[1]} km` });
    }
    
    if (selectedJobTypes.length > 0) {
      active.push({ key: 'jobType', label: 'Categories', value: `${selectedJobTypes.length} selected` });
    }
    
    if (selectedEmploymentTypes.length > 0) {
      active.push({ key: 'employmentType', label: 'Types', value: `${selectedEmploymentTypes.length} selected` });
    }
    
    if (selectedPreferences.length > 0) {
      active.push({ key: 'additional', label: 'Preferences', value: `${selectedPreferences.length} selected` });
    }
    
    if (selectedShifts.length > 0) {
      active.push({ key: 'shiftTiming', label: 'Shifts', value: `${selectedShifts.length} selected` });
    }
    
    if (selectedBranches.length > 0) {
      active.push({ key: 'branch', label: 'Branches', value: `${selectedBranches.length} selected` });
    }
    
    if (selectedPositions.length > 0) {
      active.push({ key: 'position', label: 'Positions', value: `${selectedPositions.length} selected` });
    }
    
    return active;
  };

  const activeFilters = getActiveFilters();
  const activeFilterCount = activeFilters.length;

  const removeFilter = (key: string) => {
    if (key === 'location') {
      setSelectedLocations([]);
      onFilterChange('location', 'all');
    } else if (key === 'jobType') {
      setSelectedJobTypes([]);
      onFilterChange('jobType', 'all');
    } else if (key === 'employmentType') {
      setSelectedEmploymentTypes([]);
      onFilterChange('employmentType', 'all');
    } else if (key === 'additional') {
      setSelectedPreferences([]);
      onFilterChange('additional', 'all');
    } else if (key === 'distance') {
      setDistanceRange([0, 25]);
      onFilterChange('distance', 'all');
    } else if (key === 'shiftTiming') {
      setSelectedShifts([]);
      onFilterChange('shiftTiming', 'all');
    } else if (key === 'branch') {
      setSelectedBranches([]);
      onFilterChange('branch', 'all');
    } else if (key === 'position') {
      setSelectedPositions([]);
      onFilterChange('position', 'all');
    } else {
      onFilterChange(key, 'all');
    }
  };


  // Quick filter presets
  const quickFilters = [
    { icon: Zap, label: 'Urgent', value: 'urgent', color: 'from-red-500 to-orange-500' },
    { icon: Sparkles, label: 'High Pay', value: 'salary-high', color: 'from-green-500 to-emerald-500' },
    { icon: MapPin, label: 'Nearby', value: 'distance', color: 'from-blue-500 to-cyan-500' },
  ];

  const locationOptions = [
    { value: 'downtown', label: 'Downtown' },
    { value: 'industrial', label: 'Industrial Park' },
    { value: 'waterfront', label: 'Waterfront' },
    { value: 'business', label: 'Business District' },
    { value: 'suburban', label: 'Suburban' },
    { value: 'remote', label: 'Remote' },
  ];

  const jobTypeOptions = [
    { value: 'food-beverage', label: '🍽️ Food & Beverage' },
    { value: 'retail', label: '🛍️ Retail' },
    { value: 'logistics', label: '📦 Logistics & Warehouse' },
    { value: 'cleaning', label: '🧹 Cleaning & Maintenance' },
    { value: 'full-time', label: '💼 Professional / Full-Time' },
    { value: 'customer-service', label: '📞 Customer Service' },
    { value: 'delivery', label: '🚚 Delivery & Transport' },
  ];

  const employmentTypeOptions = [
    { value: 'full-time', label: 'Full-Time' },
    { value: 'part-time', label: 'Part-Time' },
    { value: 'contract', label: 'Contract' },
    { value: 'temporary', label: 'Temporary / One-Day' },
  ];

  const employerOptions = [
    { value: 'fashion', label: 'Fashion Outlet Mall' },
    { value: 'quickship', label: 'QuickShip Logistics' },
    { value: 'cafe', label: 'City Center Cafe' },
    { value: 'events', label: 'Premier Events Co' },
    { value: 'tech', label: 'TechHelp Solutions' },
    { value: 'fasttrack', label: 'FastTrack Delivery' },
    { value: 'riverside', label: 'Riverside Hotel & Suites' },
    { value: 'metro', label: 'Metro Records Management' },
  ];

  const preferenceOptions = [
    { value: 'urgent', label: '⚡ Urgent Jobs Only' },
    { value: 'near-mrt', label: '🚇 Near MRT' },
    { value: 'uniform-provided', label: '👔 Uniform Provided' },
    { value: 'beginner-friendly', label: '✨ Beginner Friendly' },
    { value: 'regular-shifts', label: '🔄 Regular Shifts' },
    { value: 'same-day-pay', label: '💵 Same Day Payment' },
  ];

  const shiftOptions = [
    { value: 'early-morning', label: 'Early Morning Shift', time: '5 AM - 5 PM' },
    { value: 'morning', label: 'Morning Shift', time: '10 AM - 6 PM' },
    { value: 'evening', label: 'Evening Shift', time: '5 PM - 12 AM (next day)' },
    { value: 'late-night', label: 'Late Night Shift', time: '5 PM - 4 AM' },
    { value: '12hr-shift', label: '12 Hr Shift', time: '12 Hour Shift' },
  ];

  if (simplified) {
    const getNextDays = () => {
      const days = [];
      const today = new Date();
      for (let i = 0; i < 14; i++) {
        const date = new Date(today);
        date.setDate(today.getDate() + i);
        days.push({
          label: date.toLocaleDateString('en-US', { weekday: 'short' }),
          date: date.getDate(),
          value: date.toISOString().split('T')[0],
          fullDate: date
        });
      }
      return days;
    };

    const days = getNextDays();

    return (
      <div className="mb-4">
        <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
          <button
            onClick={() => onFilterChange('date', 'all')}
            className={cn(
              "px-4 py-2 rounded-full whitespace-nowrap text-sm font-medium transition-all flex-shrink-0",
              filters.date === 'all'
                ? "bg-primary text-primary-foreground shadow-md scale-105"
                : "bg-muted text-muted-foreground hover:bg-muted/80"
            )}
          >
            All Dates
          </button>
          {days.map((day) => (
            <button
              key={day.value}
              onClick={() => onFilterChange('date', day.value)}
              className={cn(
                "px-4 py-2.5 rounded-xl whitespace-nowrap text-sm font-medium transition-all flex-shrink-0 flex flex-col items-center min-w-[70px]",
                filters.date === day.value
                  ? "bg-primary text-primary-foreground shadow-md scale-105"
                  : "bg-muted text-muted-foreground hover:bg-muted/80 hover:scale-102"
              )}
            >
              <span className="text-xs">{day.label}</span>
              <span className="text-lg font-bold">{day.date}</span>
            </button>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="bg-background rounded-t-3xl shadow-2xl animate-slide-up max-h-[90vh] flex flex-col">
      {/* Header with Active Filters */}
      <div className="sticky top-0 bg-gradient-to-b from-background via-background to-background/95 backdrop-blur-xl z-10 border-b shadow-sm">
        <div className="p-5">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-xl bg-primary/10">
                <Filter className="h-5 w-5 text-primary" />
              </div>
              <div>
                <h2 className="text-xl font-bold tracking-tight">Filters</h2>
                {activeFilterCount > 0 && (
                  <p className="text-xs text-muted-foreground">{activeFilterCount} active</p>
                )}
              </div>
            </div>
            <Button 
              variant="ghost" 
              size="sm" 
              onClick={onResetFilters}
              disabled={activeFilterCount === 0}
              className="text-xs font-medium hover:bg-destructive/10 hover:text-destructive transition-colors"
            >
              Clear All
            </Button>
          </div>
          
          {/* Active Filter Chips */}
          {activeFilters.length > 0 && (
            <div className="flex flex-wrap gap-2 animate-fade-in">
              {activeFilters.map((filter) => (
                <Badge
                  key={filter.key}
                  variant="secondary"
                  className="pl-3 pr-2 py-1.5 gap-2 animate-scale-in hover:bg-secondary/80 transition-colors"
                >
                  <span className="text-xs font-medium">{filter.label}: {filter.value}</span>
                  <button
                    onClick={() => removeFilter(filter.key)}
                    className="ml-1 hover:bg-destructive/20 rounded-full p-0.5 transition-colors"
                  >
                    <X className="h-3.5 w-3.5" />
                  </button>
                </Badge>
              ))}
            </div>
          )}
        </div>

        {/* Quick Filter Presets */}
        <div className="px-5 pb-4">
          <p className="text-xs font-semibold text-muted-foreground mb-2 uppercase tracking-wide">Quick Filters</p>
          <div className="flex gap-2.5 overflow-x-auto scrollbar-hide pb-1">
            {quickFilters.map((preset) => {
              const Icon = preset.icon;
              const isActive = 
                (preset.value === 'urgent' && filters.additional === 'urgent') ||
                (preset.value === 'salary-high' && filters.sortBy === 'salary-high') ||
                (preset.value === 'distance' && filters.sortBy === 'distance');
              
              return (
                <button
                  key={preset.value}
                  onClick={() => {
                    if (preset.value === 'urgent') {
                      onFilterChange('additional', isActive ? 'all' : 'urgent');
                    } else {
                      onFilterChange('sortBy', isActive ? 'all' : preset.value);
                    }
                  }}
                  className={cn(
                    "flex items-center gap-2.5 px-5 py-3 rounded-2xl text-sm font-semibold transition-all whitespace-nowrap shadow-sm active:scale-95",
                    isActive
                      ? `bg-gradient-to-r ${preset.color} text-white shadow-lg scale-105`
                      : "bg-card text-muted-foreground hover:bg-accent hover:text-accent-foreground border"
                  )}
                >
                  <Icon className="h-4 w-4" />
                  {preset.label}
                </button>
              );
            })}
          </div>
        </div>
      </div>
      
      {/* Filter Content - Compact View */}
      <div className="flex-1 overflow-y-auto p-5 space-y-3">
        {/* Accordion Filters */}
        <Accordion type="multiple" className="space-y-2">
          {/* Employment Type */}
          {!excludeFilters.includes('employmentType') && (
            <AccordionItem value="employment" className="border rounded-xl bg-card shadow-sm">
              <AccordionTrigger className="px-4 py-3 hover:no-underline">
                <div className="flex items-center justify-between w-full pr-8">
                  <div className="flex items-center gap-2">
                    <Briefcase className="h-4 w-4 text-primary" />
                    <span className="font-semibold text-sm">Employment Type</span>
                  </div>
                  {selectedEmploymentTypes.length > 0 && (
                    <div className="flex items-center gap-1.5">
                      <Badge variant="secondary" className="text-xs px-2 py-0.5">
                        {selectedEmploymentTypes.length}
                      </Badge>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          setSelectedEmploymentTypes([]);
                          onFilterChange('employmentType', 'all');
                        }}
                        className="h-6 w-6 rounded-full flex items-center justify-center bg-muted hover:bg-destructive hover:text-destructive-foreground transition-all"
                        aria-label="Clear employment type filters"
                      >
                        <X className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  )}
                </div>
              </AccordionTrigger>
              <AccordionContent className="px-4 pb-4">
                <div className="space-y-2">
                  {employmentTypeOptions.map((option) => (
                    <label
                      key={option.value}
                      className={cn(
                        "flex items-center gap-2 p-2.5 rounded-lg cursor-pointer transition-all",
                        selectedEmploymentTypes.includes(option.value)
                          ? "bg-primary/10 border border-primary/30"
                          : "bg-muted/40 hover:bg-muted/60 border border-transparent"
                      )}
                    >
                      <Checkbox
                        checked={selectedEmploymentTypes.includes(option.value)}
                        onCheckedChange={() => toggleMultiSelect(selectedEmploymentTypes, setSelectedEmploymentTypes, option.value, 'employmentType')}
                      />
                      <span className="text-xs">{option.label}</span>
                    </label>
                  ))}
                </div>
              </AccordionContent>
            </AccordionItem>
          )}

          {/* Job Category */}
          {!excludeFilters.includes('jobType') && (
            <AccordionItem value="category" className="border rounded-xl bg-card shadow-sm">
              <AccordionTrigger className="px-4 py-3 hover:no-underline">
                <div className="flex items-center justify-between w-full pr-8">
                  <div className="flex items-center gap-2">
                    <Briefcase className="h-4 w-4 text-orange-600 dark:text-orange-400" />
                    <span className="font-semibold text-sm">Job Category</span>
                  </div>
                  {selectedJobTypes.length > 0 && (
                    <div className="flex items-center gap-1.5">
                      <Badge className="bg-orange-500/10 text-orange-700 dark:text-orange-400 border-orange-500/20 text-xs px-2 py-0.5">
                        {selectedJobTypes.length}
                      </Badge>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          setSelectedJobTypes([]);
                          onFilterChange('jobType', 'all');
                        }}
                        className="h-6 w-6 rounded-full flex items-center justify-center bg-muted hover:bg-destructive hover:text-destructive-foreground transition-all"
                        aria-label="Clear job category filters"
                      >
                        <X className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  )}
                </div>
              </AccordionTrigger>
              <AccordionContent className="px-4 pb-4">
                <div className="space-y-2">
                  {jobTypeOptions.map((option) => (
                    <label
                      key={option.value}
                      className={cn(
                        "flex items-center gap-2 p-2.5 rounded-lg cursor-pointer transition-all",
                        selectedJobTypes.includes(option.value)
                          ? "bg-orange-500/10 border border-orange-500/30"
                          : "bg-muted/40 hover:bg-muted/60 border border-transparent"
                      )}
                    >
                      <Checkbox
                        checked={selectedJobTypes.includes(option.value)}
                        onCheckedChange={() => toggleMultiSelect(selectedJobTypes, setSelectedJobTypes, option.value, 'jobType')}
                      />
                      <span className="text-xs">{option.label}</span>
                    </label>
                  ))}
                </div>
              </AccordionContent>
            </AccordionItem>
          )}

          {/* Employer */}
          <AccordionItem value="employer" className="border rounded-xl bg-card shadow-sm">
            <AccordionTrigger className="px-4 py-3 hover:no-underline">
              <div className="flex items-center justify-between w-full pr-8">
                <div className="flex items-center gap-2">
                  <Building className="h-4 w-4 text-primary" />
                  <span className="font-semibold text-sm">Employer</span>
                </div>
                {selectedEmployers.length > 0 && (
                  <div className="flex items-center gap-1.5">
                    <Badge variant="secondary" className="text-xs px-2 py-0.5">
                      {selectedEmployers.length}
                    </Badge>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        setSelectedEmployers([]);
                        onFilterChange('employer', 'all');
                      }}
                      className="h-6 w-6 rounded-full flex items-center justify-center bg-muted hover:bg-destructive hover:text-destructive-foreground transition-all"
                      aria-label="Clear employer filters"
                    >
                      <X className="h-3.5 w-3.5" />
                    </button>
                  </div>
                )}
              </div>
            </AccordionTrigger>
            <AccordionContent className="px-4 pb-4">
              <div className="space-y-2 max-h-52 overflow-y-auto">
                {employerOptions.map((option) => (
                  <label
                    key={option.value}
                    className={cn(
                      "flex items-center gap-2 p-2.5 rounded-lg cursor-pointer transition-all",
                      selectedEmployers.includes(option.value)
                        ? "bg-primary/10 border border-primary/30"
                        : "bg-muted/40 hover:bg-muted/60 border border-transparent"
                    )}
                  >
                    <Checkbox
                      checked={selectedEmployers.includes(option.value)}
                      onCheckedChange={() => toggleMultiSelect(selectedEmployers, setSelectedEmployers, option.value, 'employer')}
                    />
                    <span className="text-xs">{option.label}</span>
                  </label>
                ))}
              </div>
            </AccordionContent>
          </AccordionItem>

          {/* Branch */}
          {!excludeFilters.includes('branch') && branchOptions.length > 0 && (
            <AccordionItem value="branch" className="border rounded-xl bg-card shadow-sm">
              <AccordionTrigger className="px-4 py-3 hover:no-underline">
                <div className="flex items-center justify-between w-full pr-8">
                  <div className="flex items-center gap-2">
                    <Building className="h-4 w-4 text-indigo-600 dark:text-indigo-400" />
                    <span className="font-semibold text-sm">Branch</span>
                  </div>
                  {selectedBranches.length > 0 && (
                    <div className="flex items-center gap-1.5">
                      <Badge className="bg-indigo-500/10 text-indigo-700 dark:text-indigo-400 border-indigo-500/20 text-xs px-2 py-0.5">
                        {selectedBranches.length}
                      </Badge>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          setSelectedBranches([]);
                          onFilterChange('branch', 'all');
                        }}
                        className="h-6 w-6 rounded-full flex items-center justify-center bg-muted hover:bg-destructive hover:text-destructive-foreground transition-all"
                        aria-label="Clear branch filters"
                      >
                        <X className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  )}
                </div>
              </AccordionTrigger>
              <AccordionContent className="px-4 pb-4">
                <div className="space-y-2 max-h-52 overflow-y-auto">
                  {branchOptions.map((option) => (
                    <label
                      key={option.value}
                      className={cn(
                        "flex items-center justify-between gap-2 p-2.5 rounded-lg cursor-pointer transition-all",
                        selectedBranches.includes(option.value)
                          ? "bg-indigo-500/10 border border-indigo-500/30"
                          : "bg-muted/40 hover:bg-muted/60 border border-transparent"
                      )}
                    >
                      <div className="flex items-center gap-2">
                        <Checkbox
                          checked={selectedBranches.includes(option.value)}
                          onCheckedChange={() => toggleMultiSelect(selectedBranches, setSelectedBranches, option.value, 'branch')}
                        />
                        <span className="text-xs">{option.label}</span>
                      </div>
                      <Badge variant="outline" className="text-[10px] px-1.5 py-0">
                        {option.count}
                      </Badge>
                    </label>
                  ))}
                </div>
              </AccordionContent>
            </AccordionItem>
          )}

          {/* Position */}
          {!excludeFilters.includes('position') && positionOptions.length > 0 && (
            <AccordionItem value="position" className="border rounded-xl bg-card shadow-sm">
              <AccordionTrigger className="px-4 py-3 hover:no-underline">
                <div className="flex items-center justify-between w-full pr-8">
                  <div className="flex items-center gap-2">
                    <Briefcase className="h-4 w-4 text-purple-600 dark:text-purple-400" />
                    <span className="font-semibold text-sm">Position</span>
                  </div>
                  {selectedPositions.length > 0 && (
                    <div className="flex items-center gap-1.5">
                      <Badge className="bg-purple-500/10 text-purple-700 dark:text-purple-400 border-purple-500/20 text-xs px-2 py-0.5">
                        {selectedPositions.length}
                      </Badge>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          setSelectedPositions([]);
                          onFilterChange('position', 'all');
                        }}
                        className="h-6 w-6 rounded-full flex items-center justify-center bg-muted hover:bg-destructive hover:text-destructive-foreground transition-all"
                        aria-label="Clear position filters"
                      >
                        <X className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  )}
                </div>
              </AccordionTrigger>
              <AccordionContent className="px-4 pb-4">
                <div className="space-y-2 max-h-52 overflow-y-auto">
                  {positionOptions.map((option) => (
                    <label
                      key={option.value}
                      className={cn(
                        "flex items-center justify-between gap-2 p-2.5 rounded-lg cursor-pointer transition-all",
                        selectedPositions.includes(option.value)
                          ? "bg-purple-500/10 border border-purple-500/30"
                          : "bg-muted/40 hover:bg-muted/60 border border-transparent"
                      )}
                    >
                      <div className="flex items-center gap-2">
                        <Checkbox
                          checked={selectedPositions.includes(option.value)}
                          onCheckedChange={() => toggleMultiSelect(selectedPositions, setSelectedPositions, option.value, 'position')}
                        />
                        <span className="text-xs">{option.label}</span>
                      </div>
                      <Badge variant="outline" className="text-[10px] px-1.5 py-0">
                        {option.count}
                      </Badge>
                    </label>
                  ))}
                </div>
              </AccordionContent>
            </AccordionItem>
          )}

          {/* Location */}
          <AccordionItem value="location" className="border rounded-xl bg-card shadow-sm">
            <AccordionTrigger className="px-4 py-3 hover:no-underline">
              <div className="flex items-center justify-between w-full pr-8">
                <div className="flex items-center gap-2">
                  <MapPin className="h-4 w-4 text-blue-600 dark:text-blue-400" />
                  <span className="font-semibold text-sm">Location</span>
                </div>
                {selectedLocations.length > 0 && (
                  <div className="flex items-center gap-1.5">
                    <Badge className="bg-blue-500/10 text-blue-700 dark:text-blue-400 border-blue-500/20 text-xs px-2 py-0.5">
                      {selectedLocations.length}
                    </Badge>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        setSelectedLocations([]);
                        onFilterChange('location', 'all');
                      }}
                      className="h-6 w-6 rounded-full flex items-center justify-center bg-muted hover:bg-destructive hover:text-destructive-foreground transition-all"
                      aria-label="Clear location filters"
                    >
                      <X className="h-3.5 w-3.5" />
                    </button>
                  </div>
                )}
              </div>
            </AccordionTrigger>
            <AccordionContent className="px-4 pb-4">
              <div className="grid grid-cols-2 gap-2">
                {locationOptions.map((option) => (
                  <label
                    key={option.value}
                    className={cn(
                      "flex items-center gap-2 p-2.5 rounded-lg cursor-pointer transition-all text-sm",
                      selectedLocations.includes(option.value)
                        ? "bg-blue-500/10 border border-blue-500/30"
                        : "bg-muted/40 hover:bg-muted/60 border border-transparent"
                    )}
                  >
                    <Checkbox
                      checked={selectedLocations.includes(option.value)}
                      onCheckedChange={() => toggleMultiSelect(selectedLocations, setSelectedLocations, option.value, 'location')}
                    />
                    <span className="text-xs">{option.label}</span>
                  </label>
                ))}
              </div>
            </AccordionContent>
          </AccordionItem>
        </Accordion>

        {/* Distance - Always Visible */}
        <div className="bg-gradient-to-br from-cyan-500/10 via-blue-500/5 to-transparent rounded-xl p-4 border border-cyan-500/20">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              <MapPin className="h-4 w-4 text-cyan-600 dark:text-cyan-400" />
              <span className="font-semibold text-sm">Distance</span>
            </div>
            <span className="text-xs font-bold text-cyan-700 dark:text-cyan-400">
              {distanceRange[0] === 0 && distanceRange[1] === 100 ? 'No limit' : `${distanceRange[0]} - ${distanceRange[1]} km`}
            </span>
          </div>
          <Slider
            value={distanceRange}
            onValueChange={(value) => {
              setDistanceRange(value);
              onFilterChange('distance', `${value[0]}-${value[1]}km`);
            }}
            min={0}
            max={100}
            step={1}
            className="w-full mb-2"
          />
          <div className="flex justify-between text-xs text-muted-foreground">
            <span>0 km</span>
            <span>100 km</span>
          </div>
        </div>

        {/* Salary Range - Always Visible */}
        <div className="bg-gradient-to-br from-green-500/10 via-emerald-500/5 to-transparent rounded-xl p-4 border border-green-500/20">
          <div className="flex items-center gap-2 mb-3">
            <DollarSign className="h-4 w-4 text-green-600 dark:text-green-400" />
            <span className="font-semibold text-sm">Salary Range</span>
          </div>
          
          <div className="space-y-4">
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-medium text-muted-foreground">Hourly Rate</span>
                <span className="text-xs font-bold text-green-700 dark:text-green-400">
                  {salaryRange[0] === 10 && salaryRange[1] === 100 ? 'No limit' : `$${salaryRange[0]} - $${salaryRange[1]}`}
                </span>
              </div>
              <Slider
                value={salaryRange}
                onValueChange={(value) => {
                  setSalaryRange(value);
                  onFilterChange('salaryRange', `${value[0]}-${value[1]}`);
                }}
                min={10}
                max={100}
                step={1}
                className="w-full mb-1"
              />
              <div className="flex justify-between text-xs text-muted-foreground">
                <span>$10</span>
                <span>$100+</span>
              </div>
            </div>
            
            <Separator className="bg-border/30" />
            
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-medium text-muted-foreground">Total Pay</span>
                <span className="text-xs font-bold text-green-700 dark:text-green-400">
                  {totalPayRange[0] === 50 && totalPayRange[1] === 500 ? 'No limit' : `$${totalPayRange[0]} - $${totalPayRange[1]}`}
                </span>
              </div>
              <Slider
                value={totalPayRange}
                onValueChange={(value) => {
                  setTotalPayRange(value);
                  onFilterChange('totalPay', `${value[0]}-${value[1]}`);
                }}
                min={50}
                max={500}
                step={10}
                className="w-full mb-1"
              />
              <div className="flex justify-between text-xs text-muted-foreground">
                <span>$50</span>
                <span>$500+</span>
              </div>
            </div>
          </div>
        </div>

        {/* Time Range - Always Visible */}
        <div className="bg-gradient-to-br from-indigo-500/10 via-purple-500/5 to-transparent rounded-xl p-4 border border-indigo-500/20">
          <div className="flex items-center gap-2 mb-3">
            <Clock className="h-4 w-4 text-indigo-600 dark:text-indigo-400" />
            <span className="font-semibold text-sm">Time Range</span>
          </div>
          
          <div className="space-y-4">
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-medium text-muted-foreground">Duration</span>
                <span className="text-xs font-bold text-indigo-700 dark:text-indigo-400">
                  {workDurationRange[0] === 0 && workDurationRange[1] === 12 ? 'No limit' : `${workDurationRange[0]}h - ${workDurationRange[1]}h`}
                </span>
              </div>
              <Slider
                value={workDurationRange}
                onValueChange={(value) => {
                  setWorkDurationRange(value);
                  onFilterChange('workDuration', `${value[0]}-${value[1]}hrs`);
                }}
                min={0}
                max={12}
                step={1}
                className="w-full mb-1"
              />
              <div className="flex justify-between text-xs text-muted-foreground">
                <span>0 hrs</span>
                <span>12 hrs</span>
              </div>
            </div>
            
            <Separator className="bg-border/30" />
            
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-medium text-muted-foreground">Shift Time</span>
                <span className="text-xs font-bold text-indigo-700 dark:text-indigo-400">
                  {shiftTimeRange[0] === 240 && shiftTimeRange[1] === 1800 ? 'No limit' : `${minutesToTimeDisplay(shiftTimeRange[0])} - ${minutesToTimeDisplay(shiftTimeRange[1])}`}
                </span>
              </div>
              <Slider
                value={shiftTimeRange}
                onValueChange={(value) => {
                  setShiftTimeRange(value);
                  onFilterChange('shiftTiming', `${minutesToTime(value[0])}-${minutesToTime(value[1])}`);
                }}
                min={240}
                max={1800}
                step={30}
                className="w-full mb-1"
              />
              <div className="flex justify-between text-xs text-muted-foreground">
                <span>4:00 AM</span>
                <span>6:00 AM (next day)</span>
              </div>
            </div>
          </div>
        </div>

        {/* Additional Accordion Filters */}
        <Accordion type="multiple" className="space-y-2">
          {/* Shift Options */}
          <AccordionItem value="shift" className="border rounded-xl bg-card shadow-sm">
            <AccordionTrigger className="px-4 py-3 hover:no-underline">
              <div className="flex items-center justify-between w-full pr-8">
                <div className="flex items-center gap-2">
                  <Clock className="h-4 w-4 text-purple-600 dark:text-purple-400" />
                  <span className="font-semibold text-sm">Shift Options</span>
                </div>
                {selectedShifts.length > 0 && (
                  <div className="flex items-center gap-1.5">
                    <Badge className="bg-purple-500/10 text-purple-700 dark:text-purple-400 border-purple-500/20 text-xs px-2 py-0.5">
                      {selectedShifts.length}
                    </Badge>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        setSelectedShifts([]);
                        onFilterChange('shiftTiming', 'all');
                      }}
                      className="h-6 w-6 rounded-full flex items-center justify-center bg-muted hover:bg-destructive hover:text-destructive-foreground transition-all"
                      aria-label="Clear shift filters"
                    >
                      <X className="h-3.5 w-3.5" />
                    </button>
                  </div>
                )}
              </div>
            </AccordionTrigger>
            <AccordionContent className="px-4 pb-4">
              <div className="space-y-2">
                {shiftOptions.map((option) => (
                  <label
                    key={option.value}
                    className={cn(
                      "flex items-center gap-2 p-2.5 rounded-lg cursor-pointer transition-all",
                      selectedShifts.includes(option.value)
                        ? "bg-purple-500/10 border border-purple-500/30"
                        : "bg-muted/40 hover:bg-muted/60 border border-transparent"
                    )}
                  >
                    <Checkbox
                      checked={selectedShifts.includes(option.value)}
                      onCheckedChange={() => toggleMultiSelect(selectedShifts, setSelectedShifts, option.value, 'shiftTiming')}
                    />
                    <div className="flex-1 min-w-0">
                      <div className="text-xs font-semibold">{option.label}</div>
                      <div className="text-xs text-muted-foreground truncate">{option.time}</div>
                    </div>
                  </label>
                ))}
              </div>
            </AccordionContent>
          </AccordionItem>

          {/* Special Preferences */}
          <AccordionItem value="preferences" className="border rounded-xl bg-card shadow-sm">
            <AccordionTrigger className="px-4 py-3 hover:no-underline">
              <div className="flex items-center justify-between w-full pr-8">
                <div className="flex items-center gap-2">
                  <Sparkles className="h-4 w-4 text-primary" />
                  <span className="font-semibold text-sm">Special Preferences</span>
                </div>
                {selectedPreferences.length > 0 && (
                  <div className="flex items-center gap-1.5">
                    <Badge variant="secondary" className="text-xs px-2 py-0.5">
                      {selectedPreferences.length}
                    </Badge>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        setSelectedPreferences([]);
                        onFilterChange('additional', 'all');
                      }}
                      className="h-6 w-6 rounded-full flex items-center justify-center bg-muted hover:bg-destructive hover:text-destructive-foreground transition-all"
                      aria-label="Clear preference filters"
                    >
                      <X className="h-3.5 w-3.5" />
                    </button>
                  </div>
                )}
              </div>
            </AccordionTrigger>
            <AccordionContent className="px-4 pb-4">
              <div className="space-y-2">
                {preferenceOptions.map((option) => (
                  <label
                    key={option.value}
                    className={cn(
                      "flex items-center gap-2 p-2.5 rounded-lg cursor-pointer transition-all",
                      selectedPreferences.includes(option.value)
                        ? "bg-primary/10 border border-primary/30"
                        : "bg-muted/40 hover:bg-muted/60 border border-transparent"
                    )}
                  >
                    <Checkbox
                      checked={selectedPreferences.includes(option.value)}
                      onCheckedChange={() => toggleMultiSelect(selectedPreferences, setSelectedPreferences, option.value, 'additional')}
                    />
                    <span className="text-xs">{option.label}</span>
                  </label>
                ))}
              </div>
            </AccordionContent>
          </AccordionItem>

          {/* Specific Date */}
          <AccordionItem value="date" className="border rounded-xl bg-card shadow-sm">
            <AccordionTrigger className="px-4 py-3 hover:no-underline">
              <div className="flex items-center justify-between w-full pr-8">
                <div className="flex items-center gap-2">
                  <CalendarIcon className="h-4 w-4 text-primary" />
                  <span className="font-semibold text-sm">Specific Date</span>
                </div>
                {selectedDate && (
                  <div className="flex items-center gap-1.5">
                    <Badge variant="secondary" className="text-xs px-2 py-0.5">
                      {format(selectedDate, "MMM dd")}
                    </Badge>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        setSelectedDate(undefined);
                        onFilterChange('date', 'all');
                      }}
                      className="h-6 w-6 rounded-full flex items-center justify-center bg-muted hover:bg-destructive hover:text-destructive-foreground transition-all"
                      aria-label="Clear date filter"
                    >
                      <X className="h-3.5 w-3.5" />
                    </button>
                  </div>
                )}
              </div>
            </AccordionTrigger>
            <AccordionContent className="px-4 pb-4">
              <Popover>
                <PopoverTrigger asChild>
                  <Button
                    variant="outline"
                    className={cn(
                      "w-full justify-start text-left font-normal h-10",
                      !selectedDate && "text-muted-foreground"
                    )}
                  >
                    <CalendarIcon className="mr-2 h-4 w-4" />
                    {selectedDate ? format(selectedDate, "PPP") : <span>Pick a date</span>}
                  </Button>
                </PopoverTrigger>
                <PopoverContent className="w-auto p-0 z-[100] bg-background" align="start">
                  <Calendar
                    mode="single"
                    selected={selectedDate}
                    onSelect={(date) => {
                      setSelectedDate(date);
                      if (date) {
                        onFilterChange('date', date.toISOString().split('T')[0]);
                      }
                    }}
                    initialFocus
                    className="pointer-events-auto"
                  />
                </PopoverContent>
              </Popover>
            </AccordionContent>
          </AccordionItem>
        </Accordion>
      </div>
      
      {/* Apply Button - Sticky Footer */}
      <div className="sticky bottom-0 p-5 border-t bg-gradient-to-t from-background via-background to-background/95 backdrop-blur-xl shadow-2xl">
        <Button 
          onClick={onClose} 
          className="w-full h-14 bg-gradient-to-r from-primary via-primary to-accent hover:opacity-90 text-white font-bold text-base shadow-lg rounded-2xl transition-all active:scale-95 hover:shadow-xl"
        >
          Apply Filters {activeFilterCount > 0 && `(${activeFilterCount})`}
        </Button>
      </div>
    </div>
  );
};

export default FilterBar;
