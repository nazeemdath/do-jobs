import { useState } from "react";
import { Calendar as CalendarIcon, Clock, MapPin, DollarSign, ChevronLeft, ChevronRight, Check, X, Briefcase, Star, MessageSquare, ThumbsUp, CreditCard, ChevronDown, ChevronUp, Bus, Utensils, Home, Award, Sparkles, QrCode, LogIn, LogOut, UserCheck, Heart } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Textarea } from "@/components/ui/textarea";
import { Slider } from "@/components/ui/slider";
import { Separator } from "@/components/ui/separator";
import { cn } from "@/lib/utils";
import { useToast } from "@/hooks/use-toast";
import JobDetailModal from "@/components/JobDetailModal";
import { sampleJobs } from "@/data/sampleJobs";
import { Job } from "@/types/job";

interface JobSlot {
  id: string;
  date: string;
  title: string;
  employer: string;
  time: string;
  location: string;
  salary: number;
  status: "upcoming" | "completed";
  scanStatus?: "not_scanned" | "scanned_in" | "scanned_out";
  actualHoursWorked?: number;
  totalPayment?: number;
  paymentStatus?: "pending" | "processing" | "paid";
  employerFeedback?: {
    rating: number;
    comment: string;
  };
  userFeedback?: {
    locationTransportRating: number;
    mealProvidedRating: number;
    inchargeBehaviourRating: number;
    workAgainRating: number;
    otherFacilitiesRating: number;
    comment: string;
  };
}

interface AvailabilitySlot {
  date: string;
  timeSlots: number[]; // Array of hour indices (0-23)
}

const hours = Array.from({ length: 48 }, (_, i) => i); // 0-47 for current day + next day

const Calendar = () => {
  const { toast } = useToast();
  const [currentDate, setCurrentDate] = useState(new Date());
  const [availabilityData, setAvailabilityData] = useState<AvailabilitySlot[]>([
    {
      date: "2025-11-10",
      timeSlots: [9, 10, 11, 12, 13, 14, 15, 16, 17], // 9 AM - 6 PM
    },
    {
      date: "2025-11-12",
      timeSlots: [6, 7, 8, 9, 10, 11, 12, 13], // 6 AM - 2 PM
    },
    {
      date: "2025-11-15",
      timeSlots: Array.from({ length: 24 }, (_, i) => i), // Full day
    },
    {
      date: "2025-11-18",
      timeSlots: [17, 18, 19, 20, 21, 22, 23], // 5 PM - 12 AM
    },
    {
      date: "2025-11-22",
      timeSlots: [7, 8, 9, 10, 11, 12], // 7 AM - 1 PM
    },
    {
      date: "2025-12-05",
      timeSlots: [10, 11, 12, 13, 14, 15, 16, 17, 18], // 10 AM - 7 PM
    },
    {
      date: "2025-12-08",
      timeSlots: [8, 9, 10, 11, 12, 13, 14, 15], // 8 AM - 4 PM
    },
  ]);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [selectedDate, setSelectedDate] = useState<string>("");
  const [selectedTimeSlots, setSelectedTimeSlots] = useState<number[]>([]);
  const [selectedJob, setSelectedJob] = useState<Job | null>(null);
  const [jobModalOpen, setJobModalOpen] = useState(false);
  const [savedJobs, setSavedJobs] = useState<string[]>([]);
  const [expandedJobId, setExpandedJobId] = useState<string | null>(null);
  const [feedbackDialogOpen, setFeedbackDialogOpen] = useState(false);
  const [feedbackJobId, setFeedbackJobId] = useState<string>("");
  const [locationTransportRating, setLocationTransportRating] = useState(0);
  const [mealProvidedRating, setMealProvidedRating] = useState(0);
  const [inchargeBehaviourRating, setInchargeBehaviourRating] = useState(0);
  const [workAgainRating, setWorkAgainRating] = useState(0);
  const [otherFacilitiesRating, setOtherFacilitiesRating] = useState(0);
  const [feedbackComment, setFeedbackComment] = useState("");
  const [shiftTimeRange, setShiftTimeRange] = useState([0, 1440]); // 0 to 1440 minutes (12 AM to 12 AM next day)

  const shiftPresets = [
    { label: "Early Morning Shift", hours: Array.from({ length: 12 }, (_, i) => i + 5) }, // 5 AM - 5 PM
    { label: "Morning Shift", hours: Array.from({ length: 8 }, (_, i) => i + 10) }, // 10 AM - 6 PM
    { label: "Evening Shift", hours: Array.from({ length: 7 }, (_, i) => i + 17) }, // 5 PM - 12 AM
    { label: "Late Night Shift", hours: [...Array.from({ length: 7 }, (_, i) => i + 17), ...Array.from({ length: 4 }, (_, i) => i + 24)] }, // 5 PM - 3 AM (next day)
    { label: "Full Day", hours: Array.from({ length: 24 }, (_, i) => i) }, // 12 AM - 11:59 PM
  ];

  const [appliedJobs, setAppliedJobs] = useState<JobSlot[]>([
    // Upcoming jobs
    {
      id: "1",
      date: "2025-11-05",
      title: "Retail Sales Associate",
      employer: "Fashion Outlet",
      time: "09:00 AM - 05:00 PM",
      location: "Downtown",
      salary: 18.50,
      status: "upcoming",
      scanStatus: "not_scanned",
    },
    {
      id: "2",
      date: "2025-11-08",
      title: "Event Staff",
      employer: "Premier Events",
      time: "06:00 PM - 11:00 PM",
      location: "Convention Center",
      salary: 25.00,
      status: "upcoming",
      scanStatus: "not_scanned",
    },
    {
      id: "5",
      date: "2025-11-12",
      title: "Restaurant Server",
      employer: "Fine Dining Co",
      time: "05:00 PM - 11:00 PM",
      location: "Marina Bay",
      salary: 22.00,
      status: "upcoming",
      scanStatus: "not_scanned",
    },
    {
      id: "6",
      date: "2025-11-15",
      title: "Warehouse Packer",
      employer: "Mega Logistics",
      time: "07:00 AM - 03:00 PM",
      location: "Tuas Industrial",
      salary: 17.50,
      status: "upcoming",
      scanStatus: "not_scanned",
    },
    {
      id: "7",
      date: "2025-11-18",
      title: "Cashier",
      employer: "SuperMart",
      time: "10:00 AM - 06:00 PM",
      location: "Tampines Mall",
      salary: 15.00,
      status: "upcoming",
      scanStatus: "not_scanned",
    },
    {
      id: "8",
      date: "2025-11-22",
      title: "Delivery Driver",
      employer: "QuickDeliver",
      time: "08:00 AM - 04:00 PM",
      location: "Central District",
      salary: 20.00,
      status: "upcoming",
      scanStatus: "not_scanned",
    },
    {
      id: "9",
      date: "2025-11-25",
      title: "Hotel Receptionist",
      employer: "Grand Hotel",
      time: "07:00 AM - 03:00 PM",
      location: "Orchard Road",
      salary: 19.00,
      status: "upcoming",
      scanStatus: "not_scanned",
    },
    {
      id: "10",
      date: "2025-11-28",
      title: "Kitchen Helper",
      employer: "Golden Restaurant",
      time: "11:00 AM - 09:00 PM",
      location: "Chinatown",
      salary: 16.50,
      status: "upcoming",
      scanStatus: "not_scanned",
    },
    {
      id: "11",
      date: "2025-12-02",
      title: "Promoter",
      employer: "Tech Gadgets Inc",
      time: "10:00 AM - 08:00 PM",
      location: "Bugis Junction",
      salary: 21.00,
      status: "upcoming",
      scanStatus: "not_scanned",
    },
    {
      id: "12",
      date: "2025-12-05",
      title: "Cleaning Staff",
      employer: "CleanPro Services",
      time: "06:00 AM - 02:00 PM",
      location: "Office Tower",
      salary: 14.50,
      status: "upcoming",
      scanStatus: "not_scanned",
    },
    {
      id: "13",
      date: "2025-12-08",
      title: "Security Guard",
      employer: "SecureWatch",
      time: "08:00 PM - 08:00 AM",
      location: "Shopping Complex",
      salary: 18.00,
      status: "upcoming",
      scanStatus: "not_scanned",
    },
    {
      id: "14",
      date: "2025-12-12",
      title: "Event Coordinator",
      employer: "Party Planners",
      time: "02:00 PM - 10:00 PM",
      location: "Sentosa",
      salary: 28.00,
      status: "upcoming",
      scanStatus: "not_scanned",
    },
    // Completed jobs with full details
    {
      id: "3",
      date: "2025-10-28",
      title: "Barista",
      employer: "City Cafe",
      time: "07:00 AM - 03:00 PM",
      location: "Main Street",
      salary: 16.00,
      status: "completed",
      actualHoursWorked: 8,
      totalPayment: 128.00,
      paymentStatus: "paid",
      employerFeedback: {
        rating: 5,
        comment: "Excellent work! Very professional and punctual. Customers loved their service.",
      },
      userFeedback: {
        locationTransportRating: 5,
        mealProvidedRating: 4,
        inchargeBehaviourRating: 5,
        workAgainRating: 5,
        otherFacilitiesRating: 4,
        comment: "Great experience overall. The management was supportive and the work environment was pleasant.",
      },
    },
    {
      id: "4",
      date: "2025-10-20",
      title: "Warehouse Assistant",
      employer: "QuickShip Logistics",
      time: "08:00 AM - 04:00 PM",
      location: "Industrial Zone",
      salary: 19.50,
      status: "completed",
      actualHoursWorked: 8.5,
      totalPayment: 165.75,
      paymentStatus: "processing",
      employerFeedback: {
        rating: 4,
        comment: "Good job handling the inventory. Would hire again.",
      },
    },
    {
      id: "15",
      date: "2025-10-15",
      title: "Food Packer",
      employer: "Fresh Foods Ltd",
      time: "06:00 AM - 02:00 PM",
      location: "Jurong",
      salary: 15.50,
      status: "completed",
      actualHoursWorked: 8,
      totalPayment: 124.00,
      paymentStatus: "paid",
      employerFeedback: {
        rating: 5,
        comment: "Fast and efficient! Great attention to detail.",
      },
      userFeedback: {
        locationTransportRating: 3,
        mealProvidedRating: 5,
        inchargeBehaviourRating: 4,
        workAgainRating: 5,
        otherFacilitiesRating: 4,
        comment: "Good workplace. Management was fair and meals were provided on time.",
      },
    },
    {
      id: "16",
      date: "2025-10-10",
      title: "Retail Assistant",
      employer: "Fashion Trends",
      time: "11:00 AM - 07:00 PM",
      location: "Orchard",
      salary: 17.00,
      status: "completed",
      actualHoursWorked: 8,
      totalPayment: 136.00,
      paymentStatus: "paid",
      employerFeedback: {
        rating: 4,
        comment: "Handled customers well and maintained the store nicely.",
      },
      userFeedback: {
        locationTransportRating: 5,
        mealProvidedRating: 3,
        inchargeBehaviourRating: 4,
        workAgainRating: 4,
        otherFacilitiesRating: 4,
        comment: "Nice location, easy to get to. Would work here again.",
      },
    },
    {
      id: "17",
      date: "2025-10-05",
      title: "Event Setup Crew",
      employer: "Events Plus",
      time: "02:00 PM - 10:00 PM",
      location: "Expo",
      salary: 20.00,
      status: "completed",
      actualHoursWorked: 8.5,
      totalPayment: 170.00,
      paymentStatus: "processing",
      employerFeedback: {
        rating: 5,
        comment: "Outstanding teamwork and dedication. Set up was flawless!",
      },
      userFeedback: {
        locationTransportRating: 4,
        mealProvidedRating: 5,
        inchargeBehaviourRating: 5,
        workAgainRating: 5,
        otherFacilitiesRating: 5,
        comment: "Excellent team environment. The coordinator was very helpful and organized.",
      },
    },
    {
      id: "18",
      date: "2025-09-28",
      title: "Delivery Assistant",
      employer: "FastTrack Delivery",
      time: "09:00 AM - 05:00 PM",
      location: "Islandwide",
      salary: 18.00,
      status: "completed",
      actualHoursWorked: 8,
      totalPayment: 144.00,
      paymentStatus: "paid",
      employerFeedback: {
        rating: 4,
        comment: "Reliable and punctual. All deliveries completed on time.",
      },
    },
    {
      id: "19",
      date: "2025-09-20",
      title: "Admin Support",
      employer: "Corporate Solutions",
      time: "09:00 AM - 06:00 PM",
      location: "CBD",
      salary: 16.00,
      status: "completed",
      actualHoursWorked: 9,
      totalPayment: 144.00,
      paymentStatus: "paid",
      employerFeedback: {
        rating: 5,
        comment: "Very organized and helped us tremendously with the backlog!",
      },
      userFeedback: {
        locationTransportRating: 5,
        mealProvidedRating: 4,
        inchargeBehaviourRating: 5,
        workAgainRating: 4,
        otherFacilitiesRating: 5,
        comment: "Professional office environment. Great experience working with the team.",
      },
    },
    {
      id: "20",
      date: "2025-09-15",
      title: "Banquet Server",
      employer: "Luxury Hotels Group",
      time: "05:00 PM - 12:00 AM",
      location: "Marina Bay",
      salary: 24.00,
      status: "completed",
      actualHoursWorked: 7,
      totalPayment: 168.00,
      paymentStatus: "paid",
      employerFeedback: {
        rating: 5,
        comment: "Exceptional service! Guests complimented the staff.",
      },
      userFeedback: {
        locationTransportRating: 5,
        mealProvidedRating: 5,
        inchargeBehaviourRating: 5,
        workAgainRating: 5,
        otherFacilitiesRating: 5,
        comment: "Amazing venue and great tips! Management treated staff very well.",
      },
    },
    {
      id: "21",
      date: "2025-09-08",
      title: "Merchandiser",
      employer: "Consumer Brands Co",
      time: "08:00 AM - 04:00 PM",
      location: "Various Outlets",
      salary: 19.00,
      status: "completed",
      actualHoursWorked: 8,
      totalPayment: 152.00,
      paymentStatus: "pending",
      employerFeedback: {
        rating: 4,
        comment: "Good work across all locations. Well done!",
      },
    },
  ]);

  const getDaysInMonth = (date: Date) => {
    const year = date.getFullYear();
    const month = date.getMonth();
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const daysInMonth = lastDay.getDate();
    const startingDayOfWeek = firstDay.getDay();
    
    return { daysInMonth, startingDayOfWeek, year, month };
  };

  const { daysInMonth, startingDayOfWeek } = getDaysInMonth(currentDate);

  const handlePrevMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() - 1));
  };

  const handleNextMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + 1));
  };

  const minutesToTimeDisplay = (minutes: number) => {
    const hours = Math.floor(minutes / 60);
    const mins = minutes % 60;
    const displayHours = hours >= 24 ? hours - 24 : hours;
    const isNextDay = minutes >= 1440; // 1440 minutes = 24 hours
    return `${displayHours.toString().padStart(2, '0')}:${mins.toString().padStart(2, '0')}${isNextDay ? ' +1' : ''}`;
  };

  const openAvailabilityDialog = (date: string) => {
    setSelectedDate(date);
    const existing = availabilityData.find(a => a.date === date);
    
    if (existing && existing.timeSlots.length > 0) {
      // Load existing time slots
      setSelectedTimeSlots(existing.timeSlots);
      
      // Set slider to match existing selection
      const sortedSlots = [...existing.timeSlots].sort((a, b) => a - b);
      const startHour = sortedSlots[0];
      const endHour = sortedSlots[sortedSlots.length - 1];
      setShiftTimeRange([startHour * 60, (endHour + 1) * 60]);
    } else {
      // Reset to defaults for new availability
      setSelectedTimeSlots([]);
      setShiftTimeRange([0, 1440]);
    }
    
    setDialogOpen(true);
  };

  const selectShiftPreset = (hours: number[]) => {
    setSelectedTimeSlots(prev => {
      // Check if all hours from this preset are already selected
      const allSelected = hours.every(h => prev.includes(h));
      
      if (allSelected) {
        // Unselect: remove all hours from this preset
        return prev.filter(h => !hours.includes(h));
      } else {
        // Select: combine and deduplicate
        const combined = [...new Set([...prev, ...hours])];
        return combined.sort((a, b) => a - b);
      }
    });
  };

  const toggleTimeSlot = (hour: number) => {
    setSelectedTimeSlots(prev =>
      prev.includes(hour) 
        ? prev.filter(h => h !== hour) 
        : [...prev, hour].sort((a, b) => a - b)
    );
  };

  const formatHour = (hour: number, includeDay = false) => {
    const actualHour = hour % 24;
    const isNextDay = hour >= 24;
    let timeStr = "";
    
    if (actualHour === 0) timeStr = "12 AM";
    else if (actualHour === 12) timeStr = "12 PM";
    else timeStr = actualHour < 12 ? `${actualHour} AM` : `${actualHour - 12} PM`;
    
    if (includeDay && isNextDay) {
      return `${timeStr} (next day)`;
    }
    return timeStr;
  };

  const getTimeRangeLabel = (hours: number[]) => {
    if (hours.length === 0) return "";
    
    const sortedHours = [...hours].sort((a, b) => a - b);
    
    // Separate current day and next day hours
    const currentDayHours = sortedHours.filter(h => h < 24);
    const nextDayHours = sortedHours.filter(h => h >= 24).map(h => h - 24);
    
    const formatRange = (hrs: number[]) => {
      if (hrs.length === 0) return "";
      if (hrs.length === 24) return "12 AM - 11:59 PM";
      
      const ranges: string[] = [];
      let start = hrs[0];
      let end = hrs[0];
      
      for (let i = 1; i <= hrs.length; i++) {
        if (i === hrs.length || hrs[i] !== end + 1) {
          const endTime = end === 23 ? "11:59 PM" : formatHour((end + 1) % 24);
          ranges.push(`${formatHour(start)} - ${endTime}`);
          if (i < hrs.length) {
            start = hrs[i];
            end = hrs[i];
          }
        } else {
          end = hrs[i];
        }
      }
      
      return ranges.join(", ");
    };
    
    const parts: string[] = [];
    if (currentDayHours.length > 0) {
      parts.push(formatRange(currentDayHours));
    }
    if (nextDayHours.length > 0) {
      parts.push(`Next day: ${formatRange(nextDayHours)}`);
    }
    
    return parts.join(" | ");
  };

  const handleConfirmAvailability = () => {
    if (selectedTimeSlots.length === 0) {
      // Remove availability if no slots selected
      setAvailabilityData(prev => prev.filter(a => a.date !== selectedDate));
    } else {
      // Split slots into current day and next day
      const currentDaySlots = selectedTimeSlots.filter(h => h < 24);
      const nextDaySlots = selectedTimeSlots.filter(h => h >= 24).map(h => h - 24);
      
      setAvailabilityData(prev => {
        let filtered = prev.filter(a => a.date !== selectedDate);
        
        // Add current day availability
        if (currentDaySlots.length > 0) {
          filtered = [...filtered, { date: selectedDate, timeSlots: currentDaySlots }];
        }
        
        // Add next day availability if any
        if (nextDaySlots.length > 0) {
          const currentDateObj = new Date(selectedDate + 'T00:00:00');
          currentDateObj.setDate(currentDateObj.getDate() + 1);
          const nextDateStr = `${currentDateObj.getFullYear()}-${String(currentDateObj.getMonth() + 1).padStart(2, '0')}-${String(currentDateObj.getDate()).padStart(2, '0')}`;
          
          // Merge with existing next day slots
          const existingNextDay = filtered.find(a => a.date === nextDateStr);
          filtered = filtered.filter(a => a.date !== nextDateStr);
          const mergedNextDaySlots = existingNextDay 
            ? [...new Set([...existingNextDay.timeSlots, ...nextDaySlots])].sort((a, b) => a - b)
            : nextDaySlots;
          filtered = [...filtered, { date: nextDateStr, timeSlots: mergedNextDaySlots }];
        }
        
        return filtered;
      });
    }
    setDialogOpen(false);
    toast({
      title: selectedTimeSlots.length > 0 ? "Availability Updated" : "Availability Removed",
      description: selectedTimeSlots.length > 0 
        ? `Available: ${getTimeRangeLabel(selectedTimeSlots)} on ${formatDate(selectedDate)}`
        : `Availability removed for ${formatDate(selectedDate)}`,
    });
  };

  const formatDate = (dateStr: string) => {
    return new Date(dateStr + 'T00:00:00').toLocaleDateString('en-US', { 
      month: 'short', 
      day: 'numeric',
      year: 'numeric'
    });
  };

  const hasJobOnDate = (day: number) => {
    const dateStr = `${currentDate.getFullYear()}-${String(currentDate.getMonth() + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
    return appliedJobs.some(job => job.date === dateStr);
  };

  const hasAvailability = (day: number) => {
    const dateStr = `${currentDate.getFullYear()}-${String(currentDate.getMonth() + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
    return availabilityData.some(a => a.date === dateStr);
  };

  const getAvailabilitySlotsCount = (day: number) => {
    const dateStr = `${currentDate.getFullYear()}-${String(currentDate.getMonth() + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
    const availability = availabilityData.find(a => a.date === dateStr);
    return availability?.timeSlots.length || 0;
  };

  const handleJobClick = (jobSlot: JobSlot) => {
    const fullJob = sampleJobs.find(j => j.id === jobSlot.id);
    if (fullJob) {
      setSelectedJob(fullJob);
      setJobModalOpen(true);
    }
  };

  const handleToggleSave = () => {
    if (!selectedJob) return;
    setSavedJobs(prev =>
      prev.includes(selectedJob.id)
        ? prev.filter(id => id !== selectedJob.id)
        : [...prev, selectedJob.id]
    );
  };

  const openFeedbackDialog = (jobId: string) => {
    setFeedbackJobId(jobId);
    const job = appliedJobs.find(j => j.id === jobId);
    if (job?.userFeedback) {
      setLocationTransportRating(job.userFeedback.locationTransportRating);
      setMealProvidedRating(job.userFeedback.mealProvidedRating);
      setInchargeBehaviourRating(job.userFeedback.inchargeBehaviourRating);
      setWorkAgainRating(job.userFeedback.workAgainRating);
      setOtherFacilitiesRating(job.userFeedback.otherFacilitiesRating);
      setFeedbackComment(job.userFeedback.comment);
    } else {
      setLocationTransportRating(0);
      setMealProvidedRating(0);
      setInchargeBehaviourRating(0);
      setWorkAgainRating(0);
      setOtherFacilitiesRating(0);
      setFeedbackComment("");
    }
    setFeedbackDialogOpen(true);
  };

  const handleScanIn = (jobId: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setAppliedJobs(prev => prev.map(job => 
      job.id === jobId ? { ...job, scanStatus: "scanned_in" as const } : job
    ));
    toast({
      title: "Scanned In Successfully! ✓",
      description: "Your shift has started. Remember to scan out when you finish.",
    });
  };

  const handleScanOut = (jobId: string, e: React.MouseEvent) => {
    e.stopPropagation();
    const job = appliedJobs.find(j => j.id === jobId);
    if (!job) return;

    // Move job to completed
    setAppliedJobs(prev => prev.map(j => 
      j.id === jobId 
        ? { 
            ...j, 
            status: "completed" as const, 
            scanStatus: "scanned_out" as const,
            actualHoursWorked: 8,
            totalPayment: j.salary * 8,
            paymentStatus: "pending" as const
          } 
        : j
    ));

    // Open feedback dialog
    setTimeout(() => {
      openFeedbackDialog(jobId);
    }, 500);

    toast({
      title: "Scanned Out Successfully! ✓",
      description: "Your shift is complete. Please provide your feedback.",
    });
  };

  const handleSubmitFeedback = () => {
    // Check if user has actually provided ratings
    const hasProvidedFeedback = 
      locationTransportRating > 0 || 
      mealProvidedRating > 0 || 
      inchargeBehaviourRating > 0 || 
      workAgainRating > 0 || 
      otherFacilitiesRating > 0 || 
      feedbackComment.trim().length > 0;

    if (!hasProvidedFeedback) {
      toast({
        title: "Please provide feedback",
        description: "Please rate at least one category or leave a comment",
        variant: "destructive"
      });
      return;
    }

    // Update the job with feedback
    setAppliedJobs(prev => prev.map(job => 
      job.id === feedbackJobId 
        ? { 
            ...job, 
            userFeedback: {
              locationTransportRating,
              mealProvidedRating,
              inchargeBehaviourRating,
              workAgainRating,
              otherFacilitiesRating,
              comment: feedbackComment
            }
          } 
        : job
    ));

    // Award points for submitting feedback
    const pointsEarned = 5;
    
    toast({
      title: "Feedback Submitted! 🎉",
      description: `Thank you for your feedback! You earned +${pointsEarned} DOER Points! 💰`,
    });
    
    setFeedbackDialogOpen(false);
  };

  const renderStars = (rating: number, setRating: (rating: number) => void, category: string) => {
    return (
      <div className="flex gap-1">
        {[1, 2, 3, 4, 5].map((star) => (
          <button
            key={star}
            type="button"
            onClick={() => setRating(star)}
            className="transition-transform hover:scale-110"
          >
            <Star
              className={cn(
                "h-6 w-6 transition-colors",
                star <= rating ? "fill-yellow-400 text-yellow-400" : "text-muted-foreground"
              )}
            />
          </button>
        ))}
      </div>
    );
  };

  const getPaymentStatusColor = (status: string) => {
    switch (status) {
      case "paid":
        return "bg-green-500/10 text-green-700 dark:text-green-400 border-green-500/20";
      case "processing":
        return "bg-yellow-500/10 text-yellow-700 dark:text-yellow-400 border-yellow-500/20";
      case "pending":
        return "bg-orange-500/10 text-orange-700 dark:text-orange-400 border-orange-500/20";
      default:
        return "bg-muted text-muted-foreground";
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-7xl mx-auto p-4 md:p-6 lg:p-8 space-y-6">
        {/* Header */}
        <div className="relative overflow-hidden bg-gradient-to-br from-primary via-accent to-primary text-primary-foreground p-8 rounded-3xl shadow-[0_8px_30px_rgb(0,0,0,0.12)] animate-fade-in">
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
          <div className="absolute bottom-0 left-0 w-48 h-48 bg-white/10 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2" />
          <div className="relative">
            <div className="flex items-center gap-3 mb-2">
              <Briefcase className="h-8 w-8" />
              <h1 className="text-4xl font-bold">My Schedule</h1>
            </div>
            <p className="text-primary-foreground/90 text-lg">Track your jobs and set your availability</p>
          </div>
        </div>

        <Tabs defaultValue="upcoming" className="space-y-6">
          <TabsList className="grid w-full grid-cols-2 max-w-md h-12 bg-secondary/50">
            <TabsTrigger value="upcoming" className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">
              <Star className="h-4 w-4 mr-2" />
              Upcoming Jobs
            </TabsTrigger>
            <TabsTrigger value="completed" className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">
              Completed Jobs
            </TabsTrigger>
          </TabsList>

          <TabsContent value="upcoming" className="space-y-6">
            {/* Upcoming Jobs List */}
            <div className="space-y-4">
              <div className="flex items-center gap-2 mb-4">
                <h2 className="text-2xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">Upcoming Shifts</h2>
                <Badge className="bg-primary text-primary-foreground">
                  {appliedJobs.filter(job => job.status === "upcoming").length}
                </Badge>
              </div>
              {appliedJobs
                .filter(job => job.status === "upcoming")
                .map(job => (
                  <Card 
                    key={job.id} 
                    className="group cursor-pointer transition-all duration-300 hover:shadow-[0_8px_30px_rgba(165,80,240,0.25)] hover:-translate-y-1 border-l-4 border-l-primary bg-gradient-to-br from-card to-secondary/20 animate-fade-in overflow-hidden"
                    onClick={() => handleJobClick(job)}
                  >
                    <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-full blur-2xl group-hover:bg-primary/10 transition-colors" />
                    <CardContent className="p-5 relative">
                      <div className="flex items-start justify-between gap-4">
                        <div className="space-y-3 flex-1">
                          <div className="flex items-center gap-3">
                            <div className="p-2 bg-primary/10 rounded-xl group-hover:bg-primary/20 transition-colors">
                              <Briefcase className="h-5 w-5 text-primary" />
                            </div>
                            <div>
                              <h3 className="font-bold text-lg group-hover:text-primary transition-colors">{job.title}</h3>
                              <p className="text-sm text-muted-foreground font-medium">{job.employer}</p>
                            </div>
                            <Badge className="ml-auto bg-primary/20 text-primary border-primary/30 hover:bg-primary/30">
                              {job.status}
                            </Badge>
                          </div>
                          <div className="flex flex-wrap gap-4 text-sm pl-14">
                            <div className="flex items-center gap-2 text-muted-foreground bg-background/50 px-3 py-1.5 rounded-lg">
                              <CalendarIcon className="h-4 w-4 text-primary" />
                              <span className="font-medium">{formatDate(job.date)}</span>
                            </div>
                            <div className="flex items-center gap-2 text-muted-foreground bg-background/50 px-3 py-1.5 rounded-lg">
                              <Clock className="h-4 w-4 text-primary" />
                              <span className="font-medium">{job.time}</span>
                            </div>
                            <div className="flex items-center gap-2 text-muted-foreground bg-background/50 px-3 py-1.5 rounded-lg">
                              <MapPin className="h-4 w-4 text-primary" />
                              <span className="font-medium">{job.location}</span>
                            </div>
                            <div className="flex items-center gap-2 text-primary font-bold bg-primary/10 px-3 py-1.5 rounded-lg ml-auto">
                              <DollarSign className="h-4 w-4" />
                              ${job.salary}/hr
                            </div>
                          </div>
                        </div>
                        <div className="flex flex-col gap-2" onClick={(e) => e.stopPropagation()}>
                          {(!job.scanStatus || job.scanStatus === "not_scanned") && (
                            <Button
                              onClick={(e) => handleScanIn(job.id, e)}
                              variant="default"
                              size="sm"
                              className="bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white shadow-md"
                            >
                              <LogIn className="h-4 w-4 mr-1" />
                              Scan In
                            </Button>
                          )}
                          {job.scanStatus === "scanned_in" && (
                            <>
                              <Badge className="bg-green-500/20 text-green-700 dark:text-green-400 border-green-500/30 mb-1">
                                <Check className="h-3 w-3 mr-1" />
                                Scanned In
                              </Badge>
                              <Button
                                onClick={(e) => handleScanOut(job.id, e)}
                                variant="default"
                                size="sm"
                                className="bg-gradient-to-r from-orange-500 to-red-600 hover:from-orange-600 hover:to-red-700 text-white shadow-md"
                              >
                                <LogOut className="h-4 w-4 mr-1" />
                                Scan Out
                              </Button>
                            </>
                          )}
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
            </div>

            {/* Calendar View */}
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle>
                    {currentDate.toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}
                  </CardTitle>
                  <div className="flex gap-2">
                    <Button variant="outline" size="icon" onClick={handlePrevMonth}>
                      <ChevronLeft className="h-4 w-4" />
                    </Button>
                    <Button variant="outline" size="icon" onClick={handleNextMonth}>
                      <ChevronRight className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
                <CardDescription>Click dates to set your available time slots</CardDescription>
              </CardHeader>
              <CardContent>
                {availabilityData.length > 0 && (
                  <div className="mb-4 bg-gradient-to-r from-green-50 to-green-100 dark:from-green-950/30 dark:to-green-900/30 border-2 border-green-500 p-4 rounded-lg animate-fade-in">
                    <div className="flex items-center gap-2 mb-3">
                      <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                      <p className="text-sm font-bold text-green-700 dark:text-green-300">
                        ✓ You have marked your availability for {availabilityData.length} day{availabilityData.length !== 1 ? 's' : ''}
                      </p>
                    </div>
                    <div className="flex flex-wrap gap-2 mt-2">
                      {availabilityData.slice(0, 3).map((av) => (
                        <Badge key={av.date} className="bg-green-600 hover:bg-green-700 text-white text-xs">
                          {formatDate(av.date)} ({av.timeSlots.length}h)
                        </Badge>
                      ))}
                      {availabilityData.length > 3 && (
                        <Badge variant="outline" className="text-xs border-green-600 text-green-700 dark:text-green-300">
                          +{availabilityData.length - 3} more
                        </Badge>
                      )}
                    </div>
                  </div>
                )}
                <div className="grid grid-cols-7 gap-2 mb-2">
                  {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(day => (
                    <div key={day} className="text-center text-sm font-medium text-muted-foreground p-2">
                      {day}
                    </div>
                  ))}
                </div>
                <div className="grid grid-cols-7 gap-2">
                  {Array.from({ length: startingDayOfWeek }).map((_, i) => (
                    <div key={`empty-${i}`} />
                  ))}
                  {Array.from({ length: daysInMonth }).map((_, i) => {
                    const day = i + 1;
                    const dateStr = `${currentDate.getFullYear()}-${String(currentDate.getMonth() + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
                    const hasJob = hasJobOnDate(day);
                    const hasAvail = hasAvailability(day);
                    const slotsCount = getAvailabilitySlotsCount(day);
                    const jobsForDay = appliedJobs.filter(job => job.date === dateStr);
                    
                    return (
                      <button
                        key={day}
                        onClick={() => openAvailabilityDialog(dateStr)}
                        className={cn(
                          "min-h-[120px] p-3 rounded-xl text-sm transition-all relative group hover:scale-[1.02] flex flex-col",
                          hasJob && "bg-gradient-to-br from-blue-500 to-blue-600 text-white font-bold shadow-lg",
                          hasAvail && !hasJob && "bg-gradient-to-br from-green-400 to-green-500 text-white font-semibold shadow-md",
                          !hasJob && !hasAvail && "hover:bg-accent/50 hover:border-2 hover:border-dashed hover:border-primary/30 bg-muted/50"
                        )}
                      >
                        <span className="relative z-10 font-bold text-lg mb-2">{day}</span>
                        
                        {/* Job Information */}
                        {hasJob && jobsForDay.length > 0 && (
                          <div className="space-y-1 text-xs">
                            {jobsForDay.slice(0, 1).map((job) => (
                              <div key={job.id} className="bg-white/20 rounded px-2 py-1 backdrop-blur-sm">
                                <div className="font-semibold truncate">{job.title}</div>
                                <div className="text-[10px] opacity-90">{job.time}</div>
                              </div>
                            ))}
                            {jobsForDay.length > 1 && (
                              <div className="text-[10px] text-center opacity-90">
                                +{jobsForDay.length - 1} more
                              </div>
                            )}
                          </div>
                        )}
                        
                        {/* Availability Dots */}
                        {hasAvail && !hasJob && (
                          <div className="mt-auto">
                            <div className="flex justify-center gap-1 mb-1">
                              {Array.from({ length: Math.min(slotsCount, 4) }).map((_, idx) => (
                                <div key={idx} className="w-2 h-2 bg-white rounded-full shadow-sm" />
                              ))}
                            </div>
                            <div className="text-[10px] text-center font-medium">
                              {slotsCount}h available
                            </div>
                          </div>
                        )}
                        
                        {/* Empty state hint */}
                        {!hasJob && !hasAvail && (
                          <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                            <span className="text-xs text-muted-foreground">Click to set</span>
                          </div>
                        )}
                      </button>
                    );
                  })}
                </div>
                <div className="mt-6 p-4 bg-muted/50 rounded-lg">
                  <h3 className="text-sm font-semibold mb-3">Calendar Legend</h3>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-sm">
                    <div className="flex items-center gap-2 p-2 rounded bg-background">
                      <div className="w-6 h-6 rounded bg-gradient-to-br from-blue-500 to-blue-600 shadow-lg flex-shrink-0" />
                      <span className="font-medium">Upcoming Job Scheduled</span>
                    </div>
                    <div className="flex items-center gap-2 p-2 rounded bg-background">
                      <div className="w-6 h-6 rounded bg-gradient-to-br from-green-400 to-green-500 shadow-md flex-shrink-0" />
                      <span className="font-medium">Availability Marked</span>
                    </div>
                    <div className="flex items-center gap-2 p-2 rounded bg-background">
                      <div className="w-6 h-6 rounded border-2 border-dashed border-primary/30 bg-muted/50 flex-shrink-0" />
                      <span className="font-medium">Click to Mark Available</span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="completed" className="space-y-4">
            <div className="flex items-center gap-2 mb-4">
              <h2 className="text-2xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">Completed Shifts</h2>
              <Badge className="bg-secondary text-secondary-foreground">
                {appliedJobs.filter(job => job.status === "completed").length}
              </Badge>
            </div>
            {appliedJobs
              .filter(job => job.status === "completed")
              .map(job => {
                const isExpanded = expandedJobId === job.id;
                return (
                  <Card 
                    key={job.id}
                    className="transition-all duration-300 hover:shadow-lg border-l-4 border-l-green-500 bg-gradient-to-br from-card to-muted/20 animate-fade-in"
                  >
                    <CardContent className="p-5 space-y-4">
                      {/* Main Job Info */}
                      <div className="flex items-start justify-between">
                        <div className="space-y-3 flex-1">
                          <div className="flex items-center gap-3">
                            <div className="p-2 bg-green-500/20 rounded-xl">
                              <Check className="h-5 w-5 text-green-600 dark:text-green-400" />
                            </div>
                            <div>
                              <h3 className="font-bold text-lg">{job.title}</h3>
                              <p className="text-sm text-muted-foreground font-medium">{job.employer}</p>
                            </div>
                            <Badge variant="secondary" className="ml-auto">
                              Completed
                            </Badge>
                          </div>
                          <div className="flex flex-wrap gap-3 text-sm pl-14">
                            <div className="flex items-center gap-2 text-muted-foreground bg-background/50 px-3 py-1.5 rounded-lg">
                              <CalendarIcon className="h-4 w-4" />
                              <span className="font-medium">{formatDate(job.date)}</span>
                            </div>
                            <div className="flex items-center gap-2 text-muted-foreground bg-background/50 px-3 py-1.5 rounded-lg">
                              <Clock className="h-4 w-4" />
                              <span className="font-medium">{job.time}</span>
                            </div>
                            <div className="flex items-center gap-2 text-muted-foreground bg-background/50 px-3 py-1.5 rounded-lg">
                              <MapPin className="h-4 w-4" />
                              <span className="font-medium">{job.location}</span>
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* Payment Summary */}
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-3 pl-14">
                        <div className="bg-primary/5 p-3 rounded-lg border border-primary/20">
                          <div className="text-xs text-muted-foreground mb-1">Hours Worked</div>
                          <div className="font-bold text-lg">{job.actualHoursWorked || "N/A"} hrs</div>
                        </div>
                        <div className="bg-green-500/10 p-3 rounded-lg border border-green-500/20">
                          <div className="text-xs text-muted-foreground mb-1">Total Payment</div>
                          <div className="font-bold text-lg text-green-600 dark:text-green-400">
                            ${job.totalPayment?.toFixed(2) || "0.00"}
                          </div>
                        </div>
                        <div className={cn("p-3 rounded-lg border", getPaymentStatusColor(job.paymentStatus || "pending"))}>
                          <div className="text-xs mb-1 opacity-70">Payment Status</div>
                          <div className="font-bold text-sm capitalize flex items-center gap-2">
                            <CreditCard className="h-4 w-4" />
                            {job.paymentStatus || "Pending"}
                          </div>
                        </div>
                      </div>

                      {/* Employer Feedback */}
                      {job.employerFeedback && (
                        <div className="bg-blue-50 dark:bg-blue-950/30 p-4 rounded-lg border border-blue-200 dark:border-blue-800 pl-14">
                          <div className="flex items-start gap-3">
                            <ThumbsUp className="h-5 w-5 text-blue-600 dark:text-blue-400 mt-1" />
                            <div className="flex-1">
                              <div className="flex items-center gap-2 mb-2">
                                <span className="font-semibold text-blue-900 dark:text-blue-100">Employer Feedback</span>
                                <div className="flex gap-0.5">
                                  {Array.from({ length: 5 }).map((_, i) => (
                                    <Star
                                      key={i}
                                      className={cn(
                                        "h-3.5 w-3.5",
                                        i < job.employerFeedback!.rating
                                          ? "fill-yellow-400 text-yellow-400"
                                          : "text-gray-300"
                                      )}
                                    />
                                  ))}
                                </div>
                              </div>
                              <p className="text-sm text-blue-800 dark:text-blue-200">{job.employerFeedback.comment}</p>
                            </div>
                          </div>
                        </div>
                      )}

                      {/* User Feedback Section */}
                      {job.userFeedback && (
                        <div className="bg-purple-50 dark:bg-purple-950/30 p-4 rounded-lg border border-purple-200 dark:border-purple-800 pl-14">
                            <div className="flex items-start gap-3">
                              <MessageSquare className="h-5 w-5 text-purple-600 dark:text-purple-400 mt-1" />
                              <div className="flex-1">
                                <div className="font-semibold text-purple-900 dark:text-purple-100 mb-3">Your Feedback</div>
                                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3 mb-3">
                                  <div className="text-center">
                                    <div className="text-xs text-muted-foreground mb-1">Location</div>
                                    <div className="flex justify-center gap-0.5">
                                      {Array.from({ length: 5 }).map((_, i) => (
                                        <Star
                                          key={i}
                                          className={cn(
                                            "h-3 w-3",
                                            i < job.userFeedback!.locationTransportRating
                                              ? "fill-yellow-400 text-yellow-400"
                                              : "text-gray-300"
                                          )}
                                        />
                                      ))}
                                    </div>
                                  </div>
                                  <div className="text-center">
                                    <div className="text-xs text-muted-foreground mb-1">Meals</div>
                                    <div className="flex justify-center gap-0.5">
                                      {Array.from({ length: 5 }).map((_, i) => (
                                        <Star
                                          key={i}
                                          className={cn(
                                            "h-3 w-3",
                                            i < job.userFeedback!.mealProvidedRating
                                              ? "fill-yellow-400 text-yellow-400"
                                              : "text-gray-300"
                                          )}
                                        />
                                      ))}
                                    </div>
                                  </div>
                                  <div className="text-center">
                                    <div className="text-xs text-muted-foreground mb-1">Supervisor</div>
                                    <div className="flex justify-center gap-0.5">
                                      {Array.from({ length: 5 }).map((_, i) => (
                                        <Star
                                          key={i}
                                          className={cn(
                                            "h-3 w-3",
                                            i < job.userFeedback!.inchargeBehaviourRating
                                              ? "fill-yellow-400 text-yellow-400"
                                              : "text-gray-300"
                                          )}
                                        />
                                      ))}
                                    </div>
                                  </div>
                                  <div className="text-center">
                                    <div className="text-xs text-muted-foreground mb-1">Work Again</div>
                                    <div className="flex justify-center gap-0.5">
                                      {Array.from({ length: 5 }).map((_, i) => (
                                        <Star
                                          key={i}
                                          className={cn(
                                            "h-3 w-3",
                                            i < job.userFeedback!.workAgainRating
                                              ? "fill-yellow-400 text-yellow-400"
                                              : "text-gray-300"
                                          )}
                                        />
                                      ))}
                                    </div>
                                  </div>
                                  <div className="text-center">
                                    <div className="text-xs text-muted-foreground mb-1">Facilities</div>
                                    <div className="flex justify-center gap-0.5">
                                      {Array.from({ length: 5 }).map((_, i) => (
                                        <Star
                                          key={i}
                                          className={cn(
                                            "h-3 w-3",
                                            i < job.userFeedback!.otherFacilitiesRating
                                              ? "fill-yellow-400 text-yellow-400"
                                              : "text-gray-300"
                                          )}
                                        />
                                      ))}
                                    </div>
                                  </div>
                                </div>
                                {job.userFeedback.comment && (
                                  <p className="text-sm text-purple-800 dark:text-purple-200">{job.userFeedback.comment}</p>
                                )}
                              </div>
                            </div>
                        </div>
                      )}

                      {/* Action Buttons */}
                      <div className="flex gap-2 pl-14">
                        {!job.userFeedback && (
                          <Button
                            onClick={() => openFeedbackDialog(job.id)}
                            className="flex-1 gap-2"
                            variant="default"
                          >
                            <Star className="h-4 w-4" />
                            Rate & Review
                            <Badge className="ml-1 bg-amber-500 text-white hover:bg-amber-600">
                              +5 pts
                            </Badge>
                          </Button>
                        )}
                        {job.userFeedback && (
                          <Button
                            onClick={() => openFeedbackDialog(job.id)}
                            variant="outline"
                            className="flex-1"
                          >
                            <MessageSquare className="h-4 w-4 mr-2" />
                            Edit Feedback
                          </Button>
                        )}
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
          </TabsContent>
        </Tabs>

        {/* Time Slot Selection Dialog */}
        <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
          <DialogContent className="sm:max-w-2xl max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>Set Availability</DialogTitle>
              <DialogDescription>
                Select preset shifts or individual hours for {selectedDate && formatDate(selectedDate)}
              </DialogDescription>
            </DialogHeader>
            <div className="py-4 space-y-4">
              {selectedTimeSlots.length > 0 && (
                <div className="p-3 bg-primary/10 border border-primary rounded-lg">
                  <div className="text-sm font-semibold text-primary mb-1">Selected Time Range:</div>
                  <div className="text-sm text-foreground">{getTimeRangeLabel(selectedTimeSlots)}</div>
                </div>
              )}

              {/* Shift Presets */}
              <div className="space-y-2">
                <div className="text-xs font-medium text-muted-foreground mb-2">Quick Select Shifts (click multiple to combine)</div>
                <div className="grid grid-cols-2 gap-2">
                  {shiftPresets.map((preset) => {
                    const firstHour = preset.hours[0];
                    const lastHour = preset.hours[preset.hours.length - 1];
                    const isSelected = preset.hours.every(h => selectedTimeSlots.includes(h));
                    
                    // Special handling for time display
                    let endDisplay;
                    if (preset.label === "Evening Shift") {
                      endDisplay = "12 AM (next day)";
                    } else if (preset.label === "Full Day") {
                      endDisplay = "12 AM";
                    } else {
                      // Check if shift crosses midnight
                      const crossesMidnight = firstHour > lastHour;
                      endDisplay = crossesMidnight 
                        ? `${formatHour((lastHour + 1) % 24)} (next day)`
                        : lastHour === 23 
                          ? "11:59 PM"
                          : formatHour((lastHour + 1) % 24);
                    }
                    
                    return (
                      <button
                        key={preset.label}
                        onClick={() => selectShiftPreset(preset.hours)}
                        className={cn(
                          "p-3 rounded-lg border-2 transition-all text-left hover:border-primary",
                          isSelected 
                            ? "bg-primary text-primary-foreground border-primary" 
                            : "border-border hover:bg-accent"
                        )}
                      >
                        <div className="font-semibold text-sm">{preset.label}</div>
                        <div className={cn(
                          "text-xs mt-1",
                          isSelected ? "text-primary-foreground/80" : "text-muted-foreground"
                        )}>
                          {formatHour(firstHour)} - {endDisplay}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Shift Time Slider */}
              <div className="bg-gradient-to-br from-indigo-500/10 via-purple-500/5 to-transparent rounded-xl p-4 border border-indigo-500/20">
                <div className="flex items-center gap-2 mb-3">
                  <Clock className="h-4 w-4 text-indigo-600 dark:text-indigo-400" />
                  <span className="font-semibold text-sm">Shift Time Selector</span>
                </div>
                
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-medium text-muted-foreground">Available From - To</span>
                    <span className="text-xs font-bold text-indigo-700 dark:text-indigo-400">
                      {shiftTimeRange[0] === 0 && shiftTimeRange[1] === 1440 
                        ? 'Drag to select' 
                        : `${minutesToTimeDisplay(shiftTimeRange[0])} - ${minutesToTimeDisplay(shiftTimeRange[1])}`}
                    </span>
                  </div>
                  <Slider
                    value={shiftTimeRange}
                    onValueChange={(value) => {
                      setShiftTimeRange(value);
                      
                      // Convert time range (in minutes) to hour slots
                      const startMinutes = value[0];
                      const endMinutes = value[1];
                      const startHour = Math.floor(startMinutes / 60);
                      let endHour = Math.floor(endMinutes / 60);
                      
                      // If endMinutes is exactly on the hour, include that hour
                      // Otherwise, include up to the hour before
                      if (endMinutes % 60 === 0 && endMinutes > 0) {
                        endHour = endHour - 1;
                      }
                      
                      // Generate hour slots based on the range
                      const slots: number[] = [];
                      
                      if (endHour >= startHour) {
                        // Same day range (doesn't cross midnight)
                        for (let h = startHour; h <= endHour; h++) {
                          slots.push(h);
                        }
                      } else {
                        // Crosses midnight - goes into next day
                        // Add hours from start to end of day
                        for (let h = startHour; h < 24; h++) {
                          slots.push(h);
                        }
                        // Add hours from start of next day to end time
                        for (let h = 0; h <= endHour; h++) {
                          slots.push(h + 24);
                        }
                      }
                      
                      setSelectedTimeSlots(slots.length > 0 ? slots : []);
                    }}
                    min={0}
                    max={1440}
                    step={60}
                    className="w-full mb-1"
                  />
                  <div className="flex justify-between text-xs text-muted-foreground">
                    <span>12:00 AM</span>
                    <span>12:00 AM (next day)</span>
                  </div>
                  <div className="mt-2 text-xs text-muted-foreground">
                    💡 Drag the slider to set your available hours, or use preset shifts above
                  </div>
                </div>
              </div>
            </div>
            <DialogFooter className="gap-2">
              {selectedTimeSlots.length > 0 && (
                <Button
                  variant="outline"
                  onClick={() => setSelectedTimeSlots([])}
                >
                  <X className="h-4 w-4 mr-2" />
                  Clear All
                </Button>
              )}
              <Button onClick={handleConfirmAvailability}>
                <Check className="h-4 w-4 mr-2" />
                Confirm
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>

        {/* Job Detail Modal */}
        <JobDetailModal
          job={selectedJob}
          open={jobModalOpen}
          onClose={() => setJobModalOpen(false)}
          isSaved={selectedJob ? savedJobs.includes(selectedJob.id) : false}
          onToggleSave={handleToggleSave}
        />

        {/* Feedback Dialog */}
        <Dialog open={feedbackDialogOpen} onOpenChange={setFeedbackDialogOpen}>
          <DialogContent className="sm:max-w-2xl max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>Rate Your Experience</DialogTitle>
              <DialogDescription>
                Please share your feedback about this job
                <span className="block mt-1 text-amber-600 dark:text-amber-400 font-semibold text-sm">
                  💡 Earn 5 DOER Points by submitting your review!
                </span>
              </DialogDescription>
            </DialogHeader>
            
            {/* Reward Points Banner */}
            <div className="bg-gradient-to-r from-amber-50 to-yellow-50 dark:from-amber-950/20 dark:to-yellow-950/20 border-2 border-amber-300 dark:border-amber-700 rounded-xl p-4 -mt-2">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-amber-500/20 rounded-lg">
                  <Award className="h-6 w-6 text-amber-600" />
                </div>
                <div>
                  <p className="font-bold text-amber-900 dark:text-amber-100">
                    Earn 5 DOER Points! 💰
                  </p>
                  <p className="text-sm text-amber-700 dark:text-amber-300">
                    Share your honest feedback about this employer
                  </p>
                </div>
              </div>
            </div>

            <div className="py-4 space-y-6">
              {/* Location & Transport Rating */}
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <MapPin className="h-5 w-5 text-primary" />
                  <label className="font-semibold">Location & Transport</label>
                </div>
                <p className="text-xs text-muted-foreground">Rate the accessibility and transport convenience</p>
                {renderStars(locationTransportRating, setLocationTransportRating, "locationTransport")}
              </div>

              {/* Meal Provided Rating */}
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <Utensils className="h-5 w-5 text-primary" />
                  <label className="font-semibold">Meal Provided</label>
                </div>
                <p className="text-xs text-muted-foreground">Rate the quality and availability of meals</p>
                {renderStars(mealProvidedRating, setMealProvidedRating, "mealProvided")}
              </div>

              {/* In-Charge Behaviour Rating */}
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <UserCheck className="h-5 w-5 text-primary" />
                  <label className="font-semibold">Supervisor Behaviour</label>
                </div>
                <p className="text-xs text-muted-foreground">Rate the supervisor's professionalism and support</p>
                {renderStars(inchargeBehaviourRating, setInchargeBehaviourRating, "inchargeBehaviour")}
              </div>

              {/* Would Work Again Rating */}
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <Heart className="h-5 w-5 text-primary" />
                  <label className="font-semibold">Would Work Again?</label>
                </div>
                <p className="text-xs text-muted-foreground">Would you consider working with this employer again?</p>
                {renderStars(workAgainRating, setWorkAgainRating, "workAgain")}
              </div>

              {/* Other Facilities Rating */}
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <Home className="h-5 w-5 text-primary" />
                  <label className="font-semibold">Other Facilities</label>
                </div>
                <p className="text-xs text-muted-foreground">Rate the workplace facilities and amenities</p>
                {renderStars(otherFacilitiesRating, setOtherFacilitiesRating, "otherFacilities")}
              </div>

              {/* Comment */}
              <div className="space-y-2">
                <label className="font-semibold flex items-center gap-2">
                  <MessageSquare className="h-5 w-5 text-primary" />
                  Additional Comments
                </label>
                <Textarea
                  value={feedbackComment}
                  onChange={(e) => setFeedbackComment(e.target.value)}
                  placeholder="Share your experience, suggestions, or any other feedback..."
                  className="min-h-[120px]"
                />
              </div>
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => setFeedbackDialogOpen(false)}>
                Cancel
              </Button>
              <Button onClick={handleSubmitFeedback}>
                <Check className="h-4 w-4 mr-2" />
                Submit Feedback
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>
    </div>
  );
};

export default Calendar;
