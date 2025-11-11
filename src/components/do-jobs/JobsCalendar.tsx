import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Calendar, Clock, MapPin, DollarSign, CheckCircle2, CalendarDays } from "lucide-react";
import { mockBookings, mockCompletedJobs } from "@/lib/jobMockData";
import { toast } from "sonner";

const timeSlots = [
  { id: 'morning', label: 'Morning', time: '6AM - 12PM' },
  { id: 'afternoon', label: 'Afternoon', time: '12PM - 6PM' },
  { id: 'evening', label: 'Evening', time: '6PM - 12AM' },
];

export default function JobsCalendar() {
  const [selectedDates, setSelectedDates] = useState<Set<string>>(new Set());
  const [selectedTimeSlots, setSelectedTimeSlots] = useState<Record<string, string[]>>({});

  const toggleDate = (date: string) => {
    const newDates = new Set(selectedDates);
    if (newDates.has(date)) {
      newDates.delete(date);
      const newSlots = { ...selectedTimeSlots };
      delete newSlots[date];
      setSelectedTimeSlots(newSlots);
    } else {
      newDates.add(date);
    }
    setSelectedDates(newDates);
  };

  const toggleTimeSlot = (date: string, slotId: string) => {
    const currentSlots = selectedTimeSlots[date] || [];
    const newSlots = currentSlots.includes(slotId)
      ? currentSlots.filter(id => id !== slotId)
      : [...currentSlots, slotId];
    
    setSelectedTimeSlots({
      ...selectedTimeSlots,
      [date]: newSlots,
    });
  };

  const formatDate = (dateStr: string) => {
    const date = new Date(dateStr);
    return {
      day: date.getDate(),
      weekday: date.toLocaleDateString('en-US', { weekday: 'short' }),
      month: date.toLocaleDateString('en-US', { month: 'short' }),
    };
  };

  const generateDates = () => {
    const dates = [];
    const today = new Date();
    for (let i = 0; i < 14; i++) {
      const date = new Date(today);
      date.setDate(today.getDate() + i);
      dates.push(date.toISOString().split('T')[0]);
    }
    return dates;
  };

  const getJobsForDate = (date: string) => {
    return mockBookings.filter(booking => booking.date === date);
  };

  const dates = generateDates();
  const upcomingJobsCount = mockBookings.length;
  const completedJobsCount = mockCompletedJobs.length;
  const totalEarnings = mockCompletedJobs.reduce((sum, job) => sum + parseFloat(job.earnings.replace('$', '')), 0);

  const handleSaveAvailability = () => {
    toast.success("Availability saved successfully!");
  };

  return (
    <div className="space-y-6">
      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="border-0 shadow-lg bg-gradient-to-br from-purple-50 to-white">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground mb-1">Upcoming Jobs</p>
                <p className="text-3xl font-bold text-purple-700">{upcomingJobsCount}</p>
              </div>
              <div className="h-14 w-14 rounded-2xl bg-gradient-to-br from-purple-600 to-purple-700 flex items-center justify-center">
                <Calendar className="h-7 w-7 text-white" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border-0 shadow-lg bg-gradient-to-br from-green-50 to-white">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground mb-1">Completed</p>
                <p className="text-3xl font-bold text-green-700">{completedJobsCount}</p>
              </div>
              <div className="h-14 w-14 rounded-2xl bg-gradient-to-br from-green-600 to-green-700 flex items-center justify-center">
                <CheckCircle2 className="h-7 w-7 text-white" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border-0 shadow-lg bg-gradient-to-br from-blue-50 to-white">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground mb-1">Total Earnings</p>
                <p className="text-3xl font-bold text-blue-700">${totalEarnings}</p>
              </div>
              <div className="h-14 w-14 rounded-2xl bg-gradient-to-br from-blue-600 to-blue-700 flex items-center justify-center">
                <DollarSign className="h-7 w-7 text-white" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Tabs for Calendar, Upcoming, and Completed */}
      <Tabs defaultValue="calendar" className="w-full">
        <TabsList className="grid w-full grid-cols-3 h-auto p-2 bg-white rounded-2xl shadow-lg border-0">
          <TabsTrigger value="calendar" className="rounded-xl data-[state=active]:bg-gradient-to-br data-[state=active]:from-purple-600 data-[state=active]:to-purple-700 data-[state=active]:text-white">
            <CalendarDays className="mr-2 h-4 w-4" />
            Calendar
          </TabsTrigger>
          <TabsTrigger value="upcoming" className="rounded-xl data-[state=active]:bg-gradient-to-br data-[state=active]:from-purple-600 data-[state=active]:to-purple-700 data-[state=active]:text-white">
            Upcoming ({upcomingJobsCount})
          </TabsTrigger>
          <TabsTrigger value="completed" className="rounded-xl data-[state=active]:bg-gradient-to-br data-[state=active]:from-purple-600 data-[state=active]:to-purple-700 data-[state=active]:text-white">
            Completed ({completedJobsCount})
          </TabsTrigger>
        </TabsList>

        <TabsContent value="calendar" className="mt-6 space-y-6">
          {/* Add Availability Button */}
          <Dialog>
            <DialogTrigger asChild>
              <Button className="w-full bg-gradient-to-r from-purple-600 to-purple-700 hover:from-purple-700 hover:to-purple-800 h-12 rounded-xl">
                <Calendar className="mr-2 h-5 w-5" />
                Set Your Availability
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-4xl max-h-[80vh] overflow-y-auto">
              <DialogHeader>
                <DialogTitle className="text-2xl">Set Your Availability</DialogTitle>
              </DialogHeader>
              <div className="space-y-6 py-4">
                {/* Summary Card */}
                <Card className="bg-gradient-to-br from-purple-50 to-white border-0">
                  <CardContent className="pt-6">
                    <div className="grid grid-cols-2 gap-4 text-center">
                      <div>
                        <p className="text-3xl font-bold text-purple-700">{selectedDates.size}</p>
                        <p className="text-sm text-muted-foreground">Days Available</p>
                      </div>
                      <div>
                        <p className="text-3xl font-bold text-purple-700">
                          {Object.values(selectedTimeSlots).flat().length}
                        </p>
                        <p className="text-sm text-muted-foreground">Time Slots</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Date Grid */}
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
                  {dates.map((date) => {
                    const { day, weekday, month } = formatDate(date);
                    const isSelected = selectedDates.has(date);
                    
                    return (
                      <div key={date} className="space-y-2">
                        <Card
                          className={`cursor-pointer transition-all ${
                            isSelected
                              ? 'bg-gradient-to-br from-purple-600 to-purple-700 text-white border-0'
                              : 'hover:shadow-md border-0 shadow-sm'
                          }`}
                          onClick={() => toggleDate(date)}
                        >
                          <CardContent className="p-4 text-center">
                            <p className={`text-sm mb-1 ${isSelected ? 'text-purple-100' : 'text-muted-foreground'}`}>
                              {weekday}
                            </p>
                            <p className="text-3xl font-bold mb-1">{day}</p>
                            <p className={`text-xs ${isSelected ? 'text-purple-100' : 'text-muted-foreground'}`}>
                              {month}
                            </p>
                          </CardContent>
                        </Card>

                        {isSelected && (
                          <div className="space-y-2">
                            {timeSlots.map((slot) => {
                              const isSlotSelected = selectedTimeSlots[date]?.includes(slot.id);
                              return (
                                <Button
                                  key={slot.id}
                                  variant={isSlotSelected ? "default" : "outline"}
                                  size="sm"
                                  className={`w-full text-xs ${
                                    isSlotSelected
                                      ? 'bg-gradient-to-r from-purple-600 to-purple-700'
                                      : ''
                                  }`}
                                  onClick={() => toggleTimeSlot(date, slot.id)}
                                >
                                  <Clock className="mr-1 h-3 w-3" />
                                  {slot.label}
                                </Button>
                              );
                            })}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>

                <Button 
                  className="w-full h-12 bg-gradient-to-r from-purple-600 to-purple-700 hover:from-purple-700 hover:to-purple-800"
                  onClick={handleSaveAvailability}
                >
                  Save Availability
                </Button>
              </div>
            </DialogContent>
          </Dialog>

          {/* Calendar View */}
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {dates.map((date) => {
              const { day, weekday, month } = formatDate(date);
              const jobsOnDate = getJobsForDate(date);
              const hasJobs = jobsOnDate.length > 0;
              
              return (
                <Card 
                  key={date}
                  className={`border-0 shadow-md hover:shadow-xl transition-shadow ${
                    hasJobs ? 'bg-gradient-to-br from-purple-50 to-white' : ''
                  }`}
                >
                  <CardContent className="p-4">
                    <div className="text-center mb-3">
                      <p className="text-sm text-muted-foreground mb-1">{weekday}</p>
                      <p className="text-3xl font-bold text-purple-700 mb-1">{day}</p>
                      <p className="text-xs text-muted-foreground">{month}</p>
                    </div>
                    
                    {hasJobs ? (
                      <div className="space-y-2">
                        <Badge className="w-full justify-center bg-gradient-to-r from-purple-600 to-purple-700">
                          {jobsOnDate.length} {jobsOnDate.length === 1 ? 'Job' : 'Jobs'}
                        </Badge>
                        <div className="space-y-1 text-xs">
                          {jobsOnDate.map((job) => (
                            <div key={job.id} className="p-2 bg-white rounded-lg">
                              <p className="font-semibold truncate">{job.jobTitle}</p>
                              <p className="text-muted-foreground truncate">{job.time}</p>
                            </div>
                          ))}
                        </div>
                      </div>
                    ) : (
                      <p className="text-xs text-center text-muted-foreground">No jobs</p>
                    )}
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </TabsContent>

        <TabsContent value="upcoming" className="mt-6 space-y-4">
          {mockBookings.map((booking) => (
            <Card key={booking.id} className="border-0 shadow-lg hover:shadow-xl transition-shadow">
              <CardContent className="p-6">
                <div className="flex items-start gap-4">
                  <div className="h-14 w-14 rounded-2xl bg-gradient-to-br from-purple-500 to-purple-700 flex items-center justify-center text-white text-xl font-bold flex-shrink-0">
                    {booking.company[0]}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-start justify-between mb-3">
                      <div>
                        <h3 className="font-bold text-lg mb-1">{booking.jobTitle}</h3>
                        <p className="text-sm text-muted-foreground">{booking.company}</p>
                      </div>
                      <Badge className="bg-gradient-to-r from-purple-600 to-purple-700 text-white">
                        {booking.status}
                      </Badge>
                    </div>

                    <div className="grid grid-cols-2 gap-3 mb-4">
                      <div className="flex items-center gap-2 text-sm">
                        <MapPin className="h-4 w-4 text-purple-600" />
                        <span>{booking.location}</span>
                      </div>
                      <div className="flex items-center gap-2 text-sm">
                        <Calendar className="h-4 w-4 text-purple-600" />
                        <span>{booking.date}</span>
                      </div>
                      <div className="flex items-center gap-2 text-sm">
                        <Clock className="h-4 w-4 text-purple-600" />
                        <span>{booking.time}</span>
                      </div>
                      <div className="flex items-center gap-2 text-sm">
                        <DollarSign className="h-4 w-4 text-purple-600" />
                        <span className="font-semibold text-purple-700">{booking.earnings}</span>
                      </div>
                    </div>

                    <div className="flex gap-2">
                      <Button className="flex-1 bg-gradient-to-r from-purple-600 to-purple-700 hover:from-purple-700 hover:to-purple-800">
                        View Details
                      </Button>
                      <Button variant="outline">
                        Contact
                      </Button>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </TabsContent>

        <TabsContent value="completed" className="mt-6 space-y-4">
          {mockCompletedJobs.map((job) => (
            <Card key={job.id} className="border-0 shadow-lg">
              <CardContent className="p-6">
                <div className="flex items-start gap-4">
                  <div className="h-14 w-14 rounded-2xl bg-gradient-to-br from-green-500 to-green-700 flex items-center justify-center text-white flex-shrink-0">
                    <CheckCircle2 className="h-7 w-7" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-start justify-between mb-3">
                      <div>
                        <h3 className="font-bold text-lg mb-1">{job.jobTitle}</h3>
                        <p className="text-sm text-muted-foreground">{job.company}</p>
                      </div>
                      <Badge className="bg-gradient-to-r from-green-600 to-green-700 text-white">
                        Completed
                      </Badge>
                    </div>

                    <div className="grid grid-cols-2 gap-3 mb-4">
                      <div className="flex items-center gap-2 text-sm">
                        <MapPin className="h-4 w-4 text-green-600" />
                        <span>{job.location}</span>
                      </div>
                      <div className="flex items-center gap-2 text-sm">
                        <Calendar className="h-4 w-4 text-green-600" />
                        <span>{job.date}</span>
                      </div>
                      <div className="flex items-center gap-2 text-sm">
                        <Clock className="h-4 w-4 text-green-600" />
                        <span>{job.time}</span>
                      </div>
                      <div className="flex items-center gap-2 text-sm">
                        <DollarSign className="h-4 w-4 text-green-600" />
                        <span className="font-semibold text-green-700">{job.earnings}</span>
                      </div>
                    </div>

                    <Button variant="outline" className="w-full">
                      View Receipt
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </TabsContent>
      </Tabs>
    </div>
  );
}
