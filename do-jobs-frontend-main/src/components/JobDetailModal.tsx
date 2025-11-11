import { useState, useEffect } from "react";
import { MapPin, Clock, DollarSign, Calendar, Share2, Bookmark, Bell, ExternalLink, ImageIcon, Video, CheckCircle2, MessageCircle, AlertCircle, Bus, Navigation, ChevronLeft, ChevronRight, HelpCircle, MessageSquare, Star, ThumbsUp, CheckCircle, Filter, Briefcase, Building2, Users, Award, TrendingUp } from "lucide-react";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Checkbox } from "@/components/ui/checkbox";
import { Job, Shift, JobFeedback } from "@/types/job";
import { toast } from "sonner";
import { cn } from "@/lib/utils";
import JobChatDialog from "./JobChatDialog";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { sampleFeedbacks } from "@/data/sampleFeedbacks";

interface JobDetailModalProps {
  job: Job | null;
  open: boolean;
  onClose: () => void;
  isSaved?: boolean;
  onToggleSave?: () => void;
  isSubscribed?: boolean;
  onToggleSubscribe?: () => void;
  relatedJobs?: Job[];
  onJobClick?: (job: Job) => void;
}

const JobDetailModal = ({ job, open, onClose, isSaved, onToggleSave, isSubscribed, onToggleSubscribe, relatedJobs, onJobClick }: JobDetailModalProps) => {
  const [selectedShifts, setSelectedShifts] = useState<string[]>([]);
  const [activeTab, setActiveTab] = useState("description");
  const [chatOpen, setChatOpen] = useState(false);
  const [faqsOpen, setFaqsOpen] = useState(false);
  const [feedbacksOpen, setFeedbacksOpen] = useState(false);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [carouselApi, setCarouselApi] = useState<any>(null);
  const [feedbackFilter, setFeedbackFilter] = useState<"all" | "5" | "4" | "3">("all");
  const [feedbackSort, setFeedbackSort] = useState<"recent" | "helpful">("recent");

  const jobImages = job?.images && job.images.length > 0 ? job.images : job?.image ? [job.image] : [];

  // Auto-rotate carousel images every 4 seconds
  useEffect(() => {
    if (!carouselApi || jobImages.length <= 1) return;

    const interval = setInterval(() => {
      carouselApi.scrollNext();
    }, 4000);

    return () => clearInterval(interval);
  }, [carouselApi, jobImages.length]);

  // Track current slide
  useEffect(() => {
    if (!carouselApi) return;

    carouselApi.on("select", () => {
      setCurrentImageIndex(carouselApi.selectedScrollSnap());
    });
  }, [carouselApi]);

  if (!job) return null;

  const isFullTimeJob = job.category === 'full-time' || job.jobType === 'full-time';

  // Auto-select current viewing slot
  const currentShiftId = job.shifts?.[0]?.id || job.id;
  if (open && selectedShifts.length === 0 && !selectedShifts.includes(currentShiftId)) {
    setSelectedShifts([currentShiftId]);
  }

  const handleToggleShift = (shiftId: string) => {
    setSelectedShifts(prev =>
      prev.includes(shiftId)
        ? prev.filter(id => id !== shiftId)
        : [...prev, shiftId]
    );
  };

  const handleSelectAll = () => {
    if (job.shifts) {
      const allIds = job.shifts.map(s => s.id);
      setSelectedShifts(allIds);
    } else {
      setSelectedShifts([job.id]);
    }
  };

  const handleBookNow = () => {
    if (selectedShifts.length === 0) {
      toast.error("Please select at least one shift");
      return;
    }
    
    const selectedShiftDetails = shiftsToDisplay.filter(s => selectedShifts.includes(s.id));
    const allSlotsFullyBooked = selectedShiftDetails.every(s => s.vacancies === 0);
    
    if (allSlotsFullyBooked) {
      toast.success(`Joined waiting list for ${selectedShifts.length} shift${selectedShifts.length > 1 ? 's' : ''}!`, {
        description: `You'll be notified if a spot opens up for ${job.title}`
      });
    } else {
      toast.success(`Applied for ${selectedShifts.length} shift${selectedShifts.length > 1 ? 's' : ''}!`, {
        description: `Application submitted for ${job.title}`
      });
    }
    setSelectedShifts([]);
    onClose();
  };

  const handleShare = () => {
    toast.success("Job link copied to clipboard!");
  };

  const handleSave = () => {
    onToggleSave?.();
    toast.success(isSaved ? "Removed from saved" : "Saved successfully");
  };

  const handleSubscribe = () => {
    onToggleSubscribe?.();
    toast.success(isSubscribed ? `Unsubscribed from ${job.employer}` : `Subscribed to ${job.employer}`);
  };

  const openMap = () => {
    const url = `https://maps.google.com/?q=${job.mapLocation.lat},${job.mapLocation.lng}`;
    window.open(url, '_blank');
  };

  // Feedback helper functions
  const getEmployerFeedbacks = () => {
    return sampleFeedbacks.filter(
      fb => fb.employerName === job.employer && fb.outletName === job.outlet
    );
  };

  const getFilteredFeedbacks = () => {
    let feedbacks = getEmployerFeedbacks();
    
    if (feedbackFilter !== "all") {
      const minRating = parseInt(feedbackFilter);
      feedbacks = feedbacks.filter(fb => fb.rating >= minRating);
    }
    
    if (feedbackSort === "recent") {
      feedbacks.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
    } else {
      feedbacks.sort((a, b) => b.helpful - a.helpful);
    }
    
    return feedbacks.slice(0, 10);
  };

  const getAverageRating = () => {
    const feedbacks = getEmployerFeedbacks();
    if (feedbacks.length === 0) return "0.0";
    const sum = feedbacks.reduce((acc, fb) => acc + fb.rating, 0);
    return (sum / feedbacks.length).toFixed(1);
  };

  const renderStars = (rating: number, size: "sm" | "md" | "lg" = "sm") => {
    const sizeClass = size === "sm" ? "h-3 w-3" : size === "md" ? "h-4 w-4" : "h-5 w-5";
    return (
      <div className="flex items-center gap-0.5">
        {[1, 2, 3, 4, 5].map((star) => (
          <Star
            key={star}
            className={cn(
              sizeClass,
              star <= rating
                ? "fill-amber-400 text-amber-400"
                : "fill-muted text-muted"
            )}
          />
        ))}
      </div>
    );
  };

  const getRatingDistribution = () => {
    const feedbacks = getEmployerFeedbacks();
    const distribution = { 5: 0, 4: 0, 3: 0, 2: 0, 1: 0 };
    feedbacks.forEach(fb => {
      distribution[fb.rating as keyof typeof distribution]++;
    });
    return distribution;
  };

  const shiftsToDisplay = job.shifts || [{
    id: job.id,
    date: job.date,
    startTime: job.startTime,
    endTime: job.endTime,
    payRate: job.salary,
    expectedPay: job.totalPay,
    vacancies: job.vacancies
  }];

  const totalSelectedPay = shiftsToDisplay
    .filter(s => selectedShifts.includes(s.id))
    .reduce((sum, s) => sum + s.expectedPay, 0);

  const selectedShiftDetails = shiftsToDisplay.filter(s => selectedShifts.includes(s.id));
  const allSlotsFullyBooked = selectedShiftDetails.length > 0 && selectedShiftDetails.every(s => s.vacancies === 0);

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-lg w-full max-h-[95vh] overflow-hidden p-0">
        {/* Hero Image Carousel */}
        <div className="relative h-56 w-full bg-muted overflow-hidden">
          {jobImages.length > 0 && (
            <>
              <Carousel className="w-full h-full" setApi={setCarouselApi} opts={{ loop: true }}>
                <CarouselContent className="h-56">
                  {jobImages.map((image, index) => (
                    <CarouselItem key={index} className="h-56">
                      <div className="relative h-56 w-full">
                        <img
                          src={image}
                          alt={`${job.employer} - Image ${index + 1}`}
                          className="w-full h-full object-cover"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent pointer-events-none" />
                      </div>
                    </CarouselItem>
                  ))}
                </CarouselContent>
              </Carousel>
              
              {/* Carousel Indicators */}
              {jobImages.length > 1 && (
                <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-1.5 z-20">
                  {jobImages.map((_, index) => (
                    <div
                      key={index}
                      className={cn(
                        "h-1.5 rounded-full transition-all",
                        index === currentImageIndex
                          ? "w-6 bg-primary-foreground"
                          : "w-1.5 bg-primary-foreground/40"
                      )}
                    />
                  ))}
                </div>
              )}
              
              {/* Right Side Action Buttons */}
              <div className="absolute top-3 right-3 flex gap-2 z-20">
                <Button
                  variant="secondary"
                  size="icon"
                  className="h-8 w-8 bg-background/80 backdrop-blur rounded-full"
                  onClick={() => setFeedbacksOpen(true)}
                >
                  <Star className="h-4 w-4" />
                </Button>
                <Button
                  variant="secondary"
                  size="icon"
                  className="h-8 w-8 bg-background/80 backdrop-blur rounded-full"
                  onClick={() => setFaqsOpen(true)}
                >
                  <HelpCircle className="h-4 w-4" />
                </Button>
                <Button
                  variant="secondary"
                  size="icon"
                  className="h-8 w-8 bg-background/80 backdrop-blur rounded-full"
                  onClick={handleSave}
                >
                  <Bookmark className={`h-4 w-4 ${isSaved ? 'fill-primary text-primary' : ''}`} />
                </Button>
                <Button
                  variant="secondary"
                  size="icon"
                  className="h-8 w-8 bg-background/80 backdrop-blur rounded-full"
                  onClick={handleSubscribe}
                >
                  <Bell className={`h-4 w-4 ${isSubscribed ? 'fill-primary text-primary' : ''}`} />
                </Button>
              </div>
              
              {/* Job Info Overlay */}
              <div className="absolute bottom-3 left-3 right-3 z-20 pointer-events-none">
                <h2 className="text-base font-bold text-primary-foreground mb-1 drop-shadow-lg">{job.title}</h2>
                <p className="text-sm font-medium text-primary-foreground drop-shadow-lg">{job.employer}</p>
                <p className="text-xs text-primary-foreground/90 drop-shadow-lg">{job.outlet}</p>
              </div>
            </>
          )}
        </div>

        {/* Date and Time Section */}
        {!isFullTimeJob ? (
          <div className="grid grid-cols-2 gap-3 px-4 pt-3">
            <div className="bg-card border rounded-lg p-3">
              <div className="flex items-center gap-2 mb-1">
                <Calendar className="h-3.5 w-3.5 text-primary" />
                <p className="text-[10px] text-muted-foreground">Date</p>
              </div>
              <p className="text-sm font-semibold">{new Date(job.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', weekday: 'short' })}</p>
            </div>
            <div className="bg-card border rounded-lg p-3">
              <div className="flex items-center gap-2 mb-1">
                <Clock className="h-3.5 w-3.5 text-primary" />
                <p className="text-[10px] text-muted-foreground">Shift Hours</p>
              </div>
              <p className="text-sm font-semibold">{job.startTime} - {job.endTime}</p>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-3 px-4 pt-3">
            <div className="bg-card border rounded-lg p-3">
              <div className="flex items-center gap-2 mb-1">
                <DollarSign className="h-3.5 w-3.5 text-emerald-600" />
                <p className="text-[10px] text-muted-foreground">Annual Salary</p>
              </div>
              <p className="text-sm font-semibold text-emerald-600">
                ${(job.salary * 12).toLocaleString()}/year
              </p>
            </div>
            <div className="bg-card border rounded-lg p-3">
              <div className="flex items-center gap-2 mb-1">
                <Briefcase className="h-3.5 w-3.5 text-primary" />
                <p className="text-[10px] text-muted-foreground">Employment Type</p>
              </div>
              <p className="text-sm font-semibold capitalize">{job.jobType}</p>
            </div>
          </div>
        )}

        {/* Scrollable Content */}
        <div className="overflow-y-auto max-h-[calc(95vh-14rem)] px-4 pb-20">
          {/* Payment Breakdown */}
          {!isFullTimeJob ? (
            <div className="bg-muted/50 rounded-lg p-3 mb-3 mt-3 space-y-2">
              <div className="flex justify-between items-center">
                <span className="text-xs text-muted-foreground">Hourly Rate</span>
                <span className="text-sm font-semibold">${job.salary}/hr</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-xs text-muted-foreground">Duration</span>
                <span className="text-xs font-medium">{job.duration}</span>
              </div>
              {job.platformFee && job.platformFee > 0 && (
                <div className="flex justify-between items-center">
                  <span className="text-xs text-muted-foreground">Platform Fee</span>
                  <span className="text-xs font-medium text-destructive">-${job.platformFee.toFixed(2)}</span>
                </div>
              )}
              {job.serviceFee && job.serviceFee > 0 && (
                <div className="flex justify-between items-center">
                  <span className="text-xs text-muted-foreground">Service Fee</span>
                  <span className="text-xs font-medium text-destructive">-${job.serviceFee.toFixed(2)}</span>
                </div>
              )}
              <Separator className="my-1" />
              <div className="flex justify-between items-center">
                <span className="text-sm font-semibold">Expected Payout</span>
                <span className="text-base font-bold text-primary">${job.totalPay}</span>
              </div>
            </div>
          ) : (
            <div className="bg-gradient-to-br from-emerald-500/10 to-teal-500/10 border border-emerald-500/20 rounded-lg p-4 mb-3 mt-3 space-y-2">
              <div className="flex justify-between items-center">
                <span className="text-xs text-muted-foreground">Monthly Salary</span>
                <span className="text-sm font-semibold text-emerald-600">${job.salary.toLocaleString()}/mo</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-xs text-muted-foreground">Annual Package</span>
                <span className="text-xs font-medium">${(job.salary * 12).toLocaleString()}/year</span>
              </div>
              {job.totalPay !== job.salary && (
                <div className="flex justify-between items-center">
                  <span className="text-xs text-muted-foreground">+ Benefits</span>
                  <span className="text-xs font-medium text-emerald-600">
                    ${(job.totalPay - job.salary).toLocaleString()}/mo
                  </span>
                </div>
              )}
              <Separator className="my-1" />
              <div className="flex justify-between items-center">
                <span className="text-sm font-semibold">Total Package</span>
                <span className="text-base font-bold text-emerald-600">
                  ${(job.totalPay * 12).toLocaleString()}/year
                </span>
              </div>
            </div>
          )}

          {/* Location & Reporting */}
          <div className="bg-card border rounded-lg p-3 mb-3 space-y-3">
            <div className="flex items-start gap-2">
              <MapPin className="h-4 w-4 text-primary flex-shrink-0 mt-0.5" />
              <div className="flex-1 min-w-0">
                <p className="text-xs font-semibold mb-0.5">Location</p>
                <p className="text-xs text-muted-foreground">{job.location}</p>
                {job.detailedAddress && (
                  <p className="text-xs text-muted-foreground mt-1">{job.detailedAddress}</p>
                )}
              </div>
            </div>

            {job.reportingInstructions && (
              <div className="space-y-2 pt-2 border-t">
                <p className="text-xs font-semibold">How to Get There</p>
                {job.reportingInstructions.nearestMRT && (
                  <div className="flex items-start gap-2">
                    <Navigation className="h-3.5 w-3.5 text-primary flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="text-[10px] text-muted-foreground">Nearest MRT</p>
                      <p className="text-xs">{job.reportingInstructions.nearestMRT}</p>
                    </div>
                  </div>
                )}
                {job.reportingInstructions.busStops && job.reportingInstructions.busStops.length > 0 && (
                  <div className="flex items-start gap-2">
                    <Bus className="h-3.5 w-3.5 text-primary flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="text-[10px] text-muted-foreground">Bus Stops</p>
                      <p className="text-xs">{job.reportingInstructions.busStops.join(', ')}</p>
                    </div>
                  </div>
                )}
                {job.reportingInstructions.landmarks && job.reportingInstructions.landmarks.length > 0 && (
                  <div className="flex items-start gap-2">
                    <MapPin className="h-3.5 w-3.5 text-primary flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="text-[10px] text-muted-foreground">Nearby Landmarks</p>
                      <p className="text-xs">{job.reportingInstructions.landmarks.join(' • ')}</p>
                    </div>
                  </div>
                )}
              </div>
            )}

            <Button
              variant="outline"
              size="sm"
              className="w-full text-xs h-8"
              onClick={openMap}
            >
              <MapPin className="h-3 w-3 mr-2" />
              Open in Maps
              <ExternalLink className="h-3 w-3 ml-2" />
            </Button>
          </div>

          <Separator className="my-3" />

          {/* Tabs */}
          <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
            <TabsList className={cn(
              "grid w-full h-8",
              isFullTimeJob ? "grid-cols-2" : "grid-cols-3"
            )}>
              <TabsTrigger value="description" className="text-xs">Description</TabsTrigger>
              {isFullTimeJob ? (
                <TabsTrigger value="employer" className="text-xs">About Employer</TabsTrigger>
              ) : (
                <>
                  <TabsTrigger value="attire" className="text-xs">Attire</TabsTrigger>
                  <TabsTrigger value="report" className="text-xs">How to Report</TabsTrigger>
                </>
              )}
            </TabsList>

            <TabsContent value="description" className="space-y-3 mt-3">
              <div>
                <h3 className="font-semibold text-sm mb-2">About the Role</h3>
                <p className="text-xs text-muted-foreground leading-relaxed">{job.description}</p>
              </div>

              {job.importantNotes && job.importantNotes.length > 0 && (
                <div className="bg-amber-500/10 border border-amber-500/20 rounded-lg p-3">
                  <div className="flex items-start gap-2">
                    <AlertCircle className="h-4 w-4 text-amber-600 flex-shrink-0 mt-0.5" />
                    <div>
                      <h3 className="font-semibold text-sm mb-1.5 text-amber-900 dark:text-amber-100">Important Notes</h3>
                      <ul className="space-y-1">
                        {job.importantNotes.map((note, index) => (
                          <li key={index} className="text-xs text-amber-800 dark:text-amber-200">
                            • {note}
                          </li>
                        ))}
                        <li className="text-xs text-amber-800 dark:text-amber-200">
                          • Dress Code: {job.dressCode}
                        </li>
                      </ul>
                    </div>
                  </div>
                </div>
              )}

              <div>
                <h3 className="font-semibold text-sm mb-2">Requirements</h3>
                <ul className="space-y-1.5">
                  {job.requirements.map((req, index) => (
                    <li key={index} className="flex items-start gap-2 text-xs text-muted-foreground">
                      <CheckCircle2 className="h-3.5 w-3.5 text-primary flex-shrink-0 mt-0.5" />
                      {req}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="bg-card border rounded-lg p-3">
                <h3 className="font-semibold text-xs mb-1.5">Break Time</h3>
                <p className="text-xs text-muted-foreground">{job.breakTime}</p>
                <p className="text-xs text-muted-foreground mt-1">- Free meals provided</p>
              </div>
            </TabsContent>

            {isFullTimeJob ? (
              <TabsContent value="employer" className="space-y-3 mt-3">
                {/* Company Overview Card */}
                <div className="bg-gradient-to-br from-emerald-500/5 to-teal-500/5 border border-emerald-500/20 rounded-xl p-4">
                  <div className="flex items-start gap-3 mb-3">
                    <div className="bg-emerald-500/10 p-2.5 rounded-lg">
                      <Building2 className="h-5 w-5 text-emerald-600" />
                    </div>
                    <div className="flex-1">
                      <h3 className="font-bold text-base mb-1">{job.employer}</h3>
                      <p className="text-xs text-muted-foreground">{job.outlet}</p>
                    </div>
                    <Badge variant="secondary" className="bg-emerald-100 text-emerald-800 border-emerald-300 dark:bg-emerald-900 dark:text-emerald-100">
                      <CheckCircle2 className="h-3 w-3 mr-1" />
                      Verified
                    </Badge>
                  </div>

                  {/* Company Stats Grid */}
                  <div className="grid grid-cols-3 gap-2 mb-3">
                    <div className="bg-background/80 rounded-lg p-2 text-center">
                      <Users className="h-4 w-4 text-emerald-600 mx-auto mb-1" />
                      <p className="text-xs font-semibold">500+</p>
                      <p className="text-[10px] text-muted-foreground">Employees</p>
                    </div>
                    <div className="bg-background/80 rounded-lg p-2 text-center">
                      <Briefcase className="h-4 w-4 text-emerald-600 mx-auto mb-1" />
                      <p className="text-xs font-semibold">12</p>
                      <p className="text-[10px] text-muted-foreground">Open Roles</p>
                    </div>
                    <div className="bg-background/80 rounded-lg p-2 text-center">
                      <Award className="h-4 w-4 text-emerald-600 mx-auto mb-1" />
                      <p className="text-xs font-semibold">4.5★</p>
                      <p className="text-[10px] text-muted-foreground">Rating</p>
                    </div>
                  </div>

                  <p className="text-xs text-muted-foreground leading-relaxed">
                    {job.employer} is a leading company committed to innovation and employee development. 
                    We offer competitive benefits, career growth opportunities, and a supportive work environment.
                  </p>
                </div>

                {/* Benefits Section */}
                <div className="bg-card border rounded-lg p-3">
                  <h3 className="font-semibold text-sm mb-2 flex items-center gap-2">
                    <Award className="h-4 w-4 text-emerald-600" />
                    Benefits & Perks
                  </h3>
                  <ul className="space-y-1.5">
                    <li className="flex items-start gap-2 text-xs text-muted-foreground">
                      <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600 flex-shrink-0 mt-0.5" />
                      Medical, dental & vision insurance
                    </li>
                    <li className="flex items-start gap-2 text-xs text-muted-foreground">
                      <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600 flex-shrink-0 mt-0.5" />
                      Annual leave & public holidays
                    </li>
                    <li className="flex items-start gap-2 text-xs text-muted-foreground">
                      <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600 flex-shrink-0 mt-0.5" />
                      Performance bonuses
                    </li>
                    <li className="flex items-start gap-2 text-xs text-muted-foreground">
                      <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600 flex-shrink-0 mt-0.5" />
                      Professional development programs
                    </li>
                    <li className="flex items-start gap-2 text-xs text-muted-foreground">
                      <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600 flex-shrink-0 mt-0.5" />
                      Flexible working arrangements
                    </li>
                  </ul>
                </div>

                {/* Working Hours */}
                <div className="bg-card border rounded-lg p-3">
                  <h3 className="font-semibold text-sm mb-2 flex items-center gap-2">
                    <Clock className="h-4 w-4 text-emerald-600" />
                    Working Hours
                  </h3>
                  <p className="text-xs text-muted-foreground">
                    Monday to Friday, 9:00 AM - 6:00 PM
                  </p>
                  <p className="text-xs text-muted-foreground mt-1">
                    {job.breakTime || "1 hour lunch break"}
                  </p>
                </div>
              </TabsContent>
            ) : (
              <>
                <TabsContent value="attire" className="mt-3">
                  <div className="bg-card border rounded-lg p-3 mb-3">
                    <h3 className="font-semibold text-sm mb-2">Attire Standards</h3>
                    <p className="text-xs text-muted-foreground leading-relaxed">{job.dressCode}</p>
                  </div>
                  
                  <h3 className="font-semibold text-sm mb-2">Reference Photos</h3>
                  {job.attireImages && job.attireImages.length > 0 ? (
                    <div className="space-y-2">
                      {/* Main featured image */}
                      <div className="aspect-video rounded-lg overflow-hidden border border-border">
                        <img 
                          src={job.attireImages[0]} 
                          alt="Main attire" 
                          className="w-full h-full object-cover hover:scale-105 transition-transform duration-300" 
                        />
                      </div>
                      
                      {/* Additional images grid */}
                      {job.attireImages.length > 1 && (
                        <div className={cn(
                          "grid gap-2",
                          job.attireImages.length === 2 ? "grid-cols-2" :
                          job.attireImages.length === 3 ? "grid-cols-3" :
                          job.attireImages.length >= 4 ? "grid-cols-3" : "grid-cols-2"
                        )}>
                          {job.attireImages.slice(1, 7).map((img, index) => (
                            <div 
                              key={index} 
                              className="aspect-square rounded-lg overflow-hidden border border-border relative group"
                            >
                              <img 
                                src={img} 
                                alt={`Attire ${index + 2}`} 
                                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" 
                              />
                              {index === 5 && job.attireImages.length > 7 && (
                                <div className="absolute inset-0 bg-black/60 flex items-center justify-center">
                                  <span className="text-white font-bold text-lg">
                                    +{job.attireImages.length - 7}
                                  </span>
                                </div>
                              )}
                            </div>
                          ))}
                        </div>
                      )}
                      
                      {job.attireImages.length > 1 && (
                        <p className="text-xs text-muted-foreground text-center">
                          {job.attireImages.length} reference {job.attireImages.length === 1 ? 'photo' : 'photos'} available
                        </p>
                      )}
                    </div>
                  ) : (
                    <div className="aspect-video rounded-lg border-2 border-dashed border-border flex flex-col items-center justify-center text-muted-foreground">
                      <ImageIcon className="h-8 w-8 mb-2" />
                      <p className="text-xs">No attire images available</p>
                    </div>
                  )}
                </TabsContent>

                <TabsContent value="report" className="mt-3">
                  <h3 className="font-semibold text-sm mb-2">Reporting Instructions</h3>
                  {job.videoGuideUrl ? (
                    <div className="space-y-3">
                      <div className="aspect-video rounded-lg overflow-hidden bg-muted">
                        <iframe
                          width="100%"
                          height="100%"
                          src={job.videoGuideUrl.replace('watch?v=', 'embed/')}
                          title="Reporting Guide"
                          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                          allowFullScreen
                          className="w-full h-full"
                        />
                      </div>
                      
                      <Button
                        variant="outline"
                        size="sm"
                        className="w-full text-xs h-8"
                        onClick={() => window.open(job.videoGuideUrl, '_blank')}
                      >
                        <Video className="h-3 w-3 mr-2" />
                        Open on YouTube
                      </Button>
                      
                      <div className="bg-card border rounded-lg p-3">
                        <h4 className="font-semibold text-xs mb-1.5">How to Report for Your Shift</h4>
                        <p className="text-xs text-muted-foreground leading-relaxed">
                          Please watch the video guide above for detailed reporting instructions. Arrive 10 minutes early, check in at the designated counter, and present your digital ID to the supervisor on duty.
                        </p>
                      </div>
                      
                      <Button
                        variant="default"
                        size="sm"
                        className="w-full text-xs h-9 bg-[#25D366] hover:bg-[#20BA5A] text-white gap-2"
                        onClick={() => window.open(`https://wa.me/${job.employer.replace(/\s+/g, '')}`, '_blank')}
                      >
                        <MessageCircle className="h-4 w-4" />
                        Contact on WhatsApp
                      </Button>
                    </div>
                  ) : (
                    <div className="aspect-video rounded-lg border-2 border-dashed border-border flex flex-col items-center justify-center text-muted-foreground">
                      <Video className="h-8 w-8 mb-2" />
                      <p className="text-xs">No video guide available</p>
                    </div>
                  )}
                </TabsContent>
              </>
            )}
          </Tabs>

          <Separator className="my-3" />

          {/* Shifts Selector - Only for part-time jobs */}
          {!isFullTimeJob && (
            <div className="bg-gradient-to-br from-primary/5 to-accent/5 rounded-lg p-3 border border-primary/20">
              <div className="flex items-center justify-between mb-2">
                <div>
                  <h3 className="font-semibold text-sm">Available Shifts</h3>
                  <p className="text-[10px] text-muted-foreground mt-0.5">Select shifts to apply</p>
                </div>
                {shiftsToDisplay.length > 1 && (
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={handleSelectAll}
                    className="h-7 text-[10px] text-primary hover:bg-primary/10 px-2"
                  >
                    Select All
                  </Button>
                )}
              </div>
              <div className="space-y-1.5">
                {shiftsToDisplay.map((shift) => {
                  const isSelected = selectedShifts.includes(shift.id);
                  const vacancyWarning = shift.vacancies <= 3;
                  const vacancyFull = shift.vacancies === 0;
                  return (
                    <div
                      key={shift.id}
                      className={cn(
                        "border rounded-lg p-2 cursor-pointer transition-all bg-background",
                        isSelected ? "border-primary shadow-sm ring-1 ring-primary/20" : "border-border hover:border-primary/50",
                        vacancyFull && "opacity-60"
                      )}
                      onClick={() => handleToggleShift(shift.id)}
                    >
                      <div className="flex items-start gap-2">
                        <Checkbox
                          checked={isSelected}
                          onCheckedChange={() => handleToggleShift(shift.id)}
                          className="mt-0.5 h-3.5 w-3.5"
                        />
                        <div className="flex-1 min-w-0">
                          <div className="flex items-start justify-between gap-2 mb-1.5">
                            <div className="flex-1 min-w-0">
                              <p className="text-xs font-semibold leading-tight">
                                {new Date(shift.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', weekday: 'short' })}
                              </p>
                              <div className="flex items-center gap-1 mt-0.5">
                                <Clock className="h-2.5 w-2.5 text-primary flex-shrink-0" />
                                <p className="text-[10px] font-medium text-muted-foreground">
                                  {shift.startTime} - {shift.endTime}
                                </p>
                              </div>
                            </div>
                            <Badge
                              variant={vacancyFull ? "destructive" : vacancyWarning ? "secondary" : "default"}
                              className="text-[9px] h-4 px-1.5 whitespace-nowrap font-semibold"
                            >
                              {vacancyFull ? "Full" : `${shift.vacancies} left`}
                            </Badge>
                          </div>
                          <div className="flex items-center justify-between pt-1.5 border-t border-border/50">
                            <div className="bg-accent/20 rounded px-2 py-0.5">
                              <p className="text-[9px] text-muted-foreground font-medium">Hourly</p>
                              <p className="text-xs font-bold text-primary">${shift.payRate}/hr</p>
                            </div>
                            <div className="text-right bg-primary/10 rounded px-2 py-0.5">
                              <p className="text-[9px] text-muted-foreground font-medium">Total</p>
                              <p className="text-sm font-bold text-primary">${shift.expectedPay}</p>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* Related Jobs Section - Only for full-time jobs */}
          {isFullTimeJob && relatedJobs && relatedJobs.length > 0 && (
            <>
              <Separator className="my-3" />
              
              <div className="bg-gradient-to-br from-emerald-500/5 to-teal-500/5 border border-emerald-500/20 rounded-xl p-4">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="font-semibold text-sm flex items-center gap-2">
                    <TrendingUp className="h-4 w-4 text-emerald-600" />
                    More from {job.employer}
                  </h3>
                  <Badge variant="secondary" className="text-xs">
                    {relatedJobs.length} {relatedJobs.length === 1 ? 'job' : 'jobs'}
                  </Badge>
                </div>

                <div className="space-y-2">
                  {relatedJobs.slice(0, 3).map((relatedJob) => (
                    <div
                      key={relatedJob.id}
                      className="bg-background border rounded-lg p-3 hover:border-emerald-500/50 hover:shadow-md transition-all cursor-pointer group"
                      onClick={() => onJobClick?.(relatedJob)}
                    >
                      <div className="flex items-start justify-between gap-2 mb-2">
                        <div className="flex-1 min-w-0">
                          <h4 className="font-semibold text-sm mb-1 group-hover:text-emerald-600 transition-colors line-clamp-1">
                            {relatedJob.title}
                          </h4>
                          <div className="flex items-center gap-2 text-xs text-muted-foreground">
                            <MapPin className="h-3 w-3" />
                            <span>{relatedJob.location}</span>
                          </div>
                        </div>
                        <div className="text-right">
                          <p className="text-sm font-bold text-emerald-600">
                            ${relatedJob.salary.toLocaleString()}/mo
                          </p>
                          <p className="text-[10px] text-muted-foreground capitalize">
                            {relatedJob.jobType}
                          </p>
                        </div>
                      </div>
                      
                      {relatedJob.tags && relatedJob.tags.length > 0 && (
                        <div className="flex flex-wrap gap-1">
                          {relatedJob.tags.slice(0, 3).map((tag) => (
                            <Badge key={tag} variant="outline" className="text-[10px] h-5">
                              {tag}
                            </Badge>
                          ))}
                        </div>
                      )}
                    </div>
                  ))}

                  {relatedJobs.length > 3 && (
                    <Button
                      variant="outline"
                      size="sm"
                      className="w-full text-xs h-8 text-emerald-600 border-emerald-500/20 hover:bg-emerald-500/10"
                    >
                      View All {relatedJobs.length} Jobs from {job.employer}
                      <ExternalLink className="h-3 w-3 ml-2" />
                    </Button>
                  )}
                </div>
              </div>
            </>
          )}
        </div>

        {/* Sticky Footer */}
        <div className="absolute bottom-0 left-0 right-0 bg-background/95 backdrop-blur-lg border-t border-border p-3 space-y-2 shadow-xl">
          {isFullTimeJob ? (
            // Full-time job footer
            <>
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs text-muted-foreground">Annual Package</p>
                  <p className="text-xl font-bold text-emerald-600">
                    ${(job.totalPay * 12).toLocaleString()}/year
                  </p>
                </div>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={handleShare}
                  className="h-10 w-10"
                >
                  <Share2 className="h-4 w-4" />
                </Button>
              </div>
              
              <Button
                className="w-full h-12 text-base font-semibold bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700"
                onClick={() => {
                  toast.success("Application Submitted!", {
                    description: `Your application for ${job.title} has been sent to ${job.employer}`
                  });
                  onClose();
                }}
              >
                Apply for this Position
              </Button>
            </>
          ) : (
            // Part-time job footer with shift selection
            <>
              {selectedShifts.length > 0 && (
                <div className="flex items-center justify-between bg-primary/5 rounded-lg p-2">
                  <span className="text-xs font-medium text-muted-foreground">
                    {selectedShifts.length} shift{selectedShifts.length > 1 ? 's' : ''} selected
                  </span>
                  <span className="font-bold text-primary text-base">${totalSelectedPay}</span>
                </div>
              )}
              <div className="flex gap-2">
                <Button
                  onClick={() => setChatOpen(true)}
                  variant="outline"
                  size="icon"
                  className="h-10 w-10"
                >
                  <MessageCircle className="h-4 w-4" />
                </Button>
                <Button
                  onClick={handleBookNow}
                  className="flex-1 h-10 text-sm font-semibold"
                  disabled={selectedShifts.length === 0}
                >
                  {allSlotsFullyBooked ? 'Join Waiting List' : 'Apply Now'} {selectedShifts.length > 0 && `(${selectedShifts.length})`}
                </Button>
                <Button
                  onClick={handleShare}
                  variant="outline"
                  size="icon"
                  className="h-10 w-10"
                >
                  <Share2 className="h-4 w-4" />
                </Button>
              </div>
            </>
          )}
        </div>

        {/* Chat Dialog */}
        <JobChatDialog 
          open={chatOpen}
          onClose={() => setChatOpen(false)}
          jobTitle={job.title}
          employerName={job.employer}
        />

        {/* Feedbacks Dialog */}
        <Dialog open={feedbacksOpen} onOpenChange={setFeedbacksOpen}>
          <DialogContent className="max-w-2xl max-h-[90vh] overflow-hidden flex flex-col">
            <div className="space-y-4">
              <div>
                <h2 className="text-xl font-bold mb-1 flex items-center gap-2">
                  <Star className="h-5 w-5 text-amber-500" />
                  DOER Feedbacks
                </h2>
                <p className="text-sm text-muted-foreground">Reviews and ratings from DOERs at {job.employer}</p>
              </div>

              <Separator />

              {/* Rating Summary */}
              <div className="bg-gradient-to-br from-amber-50 to-orange-50 dark:from-amber-950 dark:to-orange-950 rounded-xl p-4 border border-amber-200 dark:border-amber-800">
                <div className="flex items-start gap-6">
                  <div className="text-center">
                    <div className="text-4xl font-bold text-amber-600 dark:text-amber-400">
                      {getAverageRating()}
                    </div>
                    <div className="flex items-center justify-center mt-1 mb-1">
                      {renderStars(Math.round(parseFloat(getAverageRating())), "md")}
                    </div>
                    <div className="text-xs text-muted-foreground">
                      {getEmployerFeedbacks().length} reviews
                    </div>
                  </div>

                  <div className="flex-1 space-y-1">
                    {[5, 4, 3, 2, 1].map((rating) => {
                      const distribution = getRatingDistribution();
                      const count = distribution[rating as keyof typeof distribution];
                      const percentage = getEmployerFeedbacks().length > 0
                        ? (count / getEmployerFeedbacks().length) * 100
                        : 0;
                      
                      return (
                        <div key={rating} className="flex items-center gap-2">
                          <span className="text-xs w-8">{rating} ⭐</span>
                          <div className="flex-1 h-2 bg-muted rounded-full overflow-hidden">
                            <div
                              className="h-full bg-amber-400 transition-all"
                              style={{ width: `${percentage}%` }}
                            />
                          </div>
                          <span className="text-xs text-muted-foreground w-8">
                            {count}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* Filter Controls */}
              <div className="flex items-center gap-2 flex-wrap">
                <Select value={feedbackFilter} onValueChange={(value: any) => setFeedbackFilter(value)}>
                  <SelectTrigger className="w-[140px] h-8 text-xs">
                    <Filter className="h-3 w-3 mr-2" />
                    <SelectValue placeholder="All ratings" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Ratings</SelectItem>
                    <SelectItem value="5">5 Stars</SelectItem>
                    <SelectItem value="4">4+ Stars</SelectItem>
                    <SelectItem value="3">3+ Stars</SelectItem>
                  </SelectContent>
                </Select>

                <Select value={feedbackSort} onValueChange={(value: any) => setFeedbackSort(value)}>
                  <SelectTrigger className="w-[140px] h-8 text-xs">
                    <SelectValue placeholder="Sort by" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="recent">Most Recent</SelectItem>
                    <SelectItem value="helpful">Most Helpful</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {/* Feedback Cards */}
              <div className="space-y-3 max-h-[45vh] overflow-y-auto pr-2">
                {getFilteredFeedbacks().length > 0 ? (
                  getFilteredFeedbacks().map((feedback) => (
                    <div
                      key={feedback.id}
                      className="bg-card border rounded-lg p-4 space-y-3 hover:shadow-md transition-shadow"
                    >
                      <div className="flex items-start justify-between gap-3">
                        <div className="flex items-start gap-3 flex-1">
                          <Avatar className="h-10 w-10">
                            <AvatarImage src={feedback.workerAvatar} />
                            <AvatarFallback className="bg-primary/10 text-primary font-semibold">
                              {feedback.workerName.charAt(0)}
                            </AvatarFallback>
                          </Avatar>
                          
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center gap-2 flex-wrap">
                              <span className="font-semibold text-sm">
                                {feedback.workerName}
                              </span>
                              {feedback.verifiedWorker && (
                                <Badge variant="secondary" className="text-[10px] h-4 px-1.5">
                                  <CheckCircle className="h-2.5 w-2.5 mr-1" />
                                  Verified
                                </Badge>
                              )}
                            </div>
                            
                            <div className="flex items-center gap-2 mt-0.5">
                              {renderStars(feedback.rating, "sm")}
                              <span className="text-xs text-muted-foreground">
                                {feedback.rating}.0
                              </span>
                            </div>
                            
                            <p className="text-xs text-muted-foreground mt-1">
                              {feedback.position} • {new Date(feedback.workDate).toLocaleDateString('en-US', { month: 'short', year: 'numeric' })}
                            </p>
                          </div>
                        </div>
                        
                        <span className="text-xs text-muted-foreground whitespace-nowrap">
                          {new Date(feedback.createdAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                        </span>
                      </div>

                      <p className="text-sm text-foreground leading-relaxed">
                        {feedback.comment}
                      </p>

                      {feedback.tags && feedback.tags.length > 0 && (
                        <div className="flex flex-wrap gap-1.5">
                          {feedback.tags.map((tag, index) => (
                            <Badge
                              key={index}
                              variant="outline"
                              className="text-xs h-5 px-2 bg-primary/5"
                            >
                              {tag}
                            </Badge>
                          ))}
                        </div>
                      )}

                      <div className="flex items-center justify-between pt-2 border-t">
                        <Button
                          variant="ghost"
                          size="sm"
                          className="h-7 text-xs gap-1.5 text-muted-foreground hover:text-foreground"
                        >
                          <ThumbsUp className="h-3 w-3" />
                          Helpful ({feedback.helpful})
                        </Button>
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="text-center py-8 text-muted-foreground">
                    <Star className="h-12 w-12 mx-auto mb-3 text-muted" />
                    <p className="text-sm font-medium">No reviews yet</p>
                    <p className="text-xs mt-1">Be the first to share your experience!</p>
                  </div>
                )}
              </div>

              <div className="pt-3 border-t">
                <Button
                  variant="outline"
                  size="sm"
                  className="w-full text-sm h-9"
                  onClick={() => {
                    setFeedbacksOpen(false);
                    setChatOpen(true);
                  }}
                >
                  <MessageSquare className="h-4 w-4 mr-2" />
                  Share Your Experience
                </Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>

        {/* FAQs Dialog */}
        <Dialog open={faqsOpen} onOpenChange={setFaqsOpen}>
          <DialogContent className="max-w-2xl max-h-[90vh] overflow-hidden flex flex-col">
            <div className="space-y-4">
              <div>
                <h2 className="text-xl font-bold mb-1 flex items-center gap-2">
                  <HelpCircle className="h-5 w-5 text-primary" />
                  Frequently Asked Questions
                </h2>
                <p className="text-sm text-muted-foreground">Common questions about working at {job.employer}</p>
              </div>

              <Separator />

              <div className="space-y-3 max-h-[60vh] overflow-y-auto pr-2">
                <div className="bg-muted/50 rounded-lg p-3">
                  <div className="flex items-start gap-2">
                    <HelpCircle className="h-4 w-4 text-primary flex-shrink-0 mt-0.5" />
                    <div>
                      <h4 className="font-semibold text-sm mb-1">What should I bring on my first day?</h4>
                      <p className="text-xs text-muted-foreground leading-relaxed">Please bring a valid ID, any required certifications, and wear the specified dress code. Arrive 10 minutes early for orientation.</p>
                    </div>
                  </div>
                </div>

                <div className="bg-muted/50 rounded-lg p-3">
                  <div className="flex items-start gap-2">
                    <HelpCircle className="h-4 w-4 text-primary flex-shrink-0 mt-0.5" />
                    <div>
                      <h4 className="font-semibold text-sm mb-1">How do I get paid?</h4>
                      <p className="text-xs text-muted-foreground leading-relaxed">Payment is processed within 3-5 business days after shift completion via bank transfer or digital wallet.</p>
                    </div>
                  </div>
                </div>

                <div className="bg-muted/50 rounded-lg p-3">
                  <div className="flex items-start gap-2">
                    <HelpCircle className="h-4 w-4 text-primary flex-shrink-0 mt-0.5" />
                    <div>
                      <h4 className="font-semibold text-sm mb-1">Can I cancel my shift?</h4>
                      <p className="text-xs text-muted-foreground leading-relaxed">Cancellations must be made at least 24 hours in advance. Late cancellations may affect your rating.</p>
                    </div>
                  </div>
                </div>

                <div className="bg-muted/50 rounded-lg p-3">
                  <div className="flex items-start gap-2">
                    <HelpCircle className="h-4 w-4 text-primary flex-shrink-0 mt-0.5" />
                    <div>
                      <h4 className="font-semibold text-sm mb-1">What if I need help during my shift?</h4>
                      <p className="text-xs text-muted-foreground leading-relaxed">Contact your supervisor or use the in-app chat feature to get immediate assistance.</p>
                    </div>
                  </div>
                </div>

                <div className="bg-muted/50 rounded-lg p-3">
                  <div className="flex items-start gap-2">
                    <HelpCircle className="h-4 w-4 text-primary flex-shrink-0 mt-0.5" />
                    <div>
                      <h4 className="font-semibold text-sm mb-1">Is training provided?</h4>
                      <p className="text-xs text-muted-foreground leading-relaxed">Yes, comprehensive on-the-job training is provided for all positions. You&apos;ll be paired with an experienced team member.</p>
                    </div>
                  </div>
                </div>

                <div className="bg-muted/50 rounded-lg p-3">
                  <div className="flex items-start gap-2">
                    <HelpCircle className="h-4 w-4 text-primary flex-shrink-0 mt-0.5" />
                    <div>
                      <h4 className="font-semibold text-sm mb-1">What are the break policies?</h4>
                      <p className="text-xs text-muted-foreground leading-relaxed">Break times are specified for each shift. Paid breaks are provided according to labor regulations.</p>
                    </div>
                  </div>
                </div>
              </div>

              <Separator />

              <div>
                <h3 className="font-semibold text-sm mb-2">Have a Question?</h3>
                <Button
                  variant="outline"
                  size="sm"
                  className="w-full text-sm h-9"
                  onClick={() => {
                    setFaqsOpen(false);
                    setChatOpen(true);
                  }}
                >
                  <MessageSquare className="h-4 w-4 mr-2" />
                  Ask a Question
                </Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      </DialogContent>
    </Dialog>
  );
};

export default JobDetailModal;
