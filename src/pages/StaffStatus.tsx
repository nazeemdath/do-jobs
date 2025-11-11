import { useState } from "react";
import { ChevronLeft, ChevronRight, MessageCircle, Bell, MapPin, User2, Clock, CheckCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { mockShifts, generateDateRange } from "@/lib/mockData";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import { Separator } from "@/components/ui/separator";
import { ScrollArea } from "@/components/ui/scroll-area";

export default function StaffStatus() {
  const { toast } = useToast();
  const [selectedDateIndex, setSelectedDateIndex] = useState(3); // Today is index 3
  const [showMoreDates, setShowMoreDates] = useState(false);
  const [selectedShift, setSelectedShift] = useState<any>(null);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [statusUpdateType, setStatusUpdateType] = useState<'message' | 'location' | null>(null);
  const [messageContent, setMessageContent] = useState("");
  const [locationData, setLocationData] = useState({ latitude: "", longitude: "", address: "" });
  
  const dateRange = generateDateRange(3, showMoreDates ? 10 : 5);
  const selectedDate = dateRange[selectedDateIndex];
  
  const shiftsForDate = mockShifts.filter(s => s.date === selectedDate);
  
  // Get unique shift times for this date
  const uniqueShiftTimes = Array.from(
    new Set(shiftsForDate.map(s => `${s.startTime} - ${s.endTime}`))
  );

  const handlePing = (staffName: string) => {
    toast({
      title: "DOER Pinged",
      description: `Notification sent to ${staffName}`,
    });
  };

  const handleMessage = (staffName: string) => {
    toast({
      title: "Opening Chat",
      description: `Starting conversation with ${staffName}`,
    });
  };

  const handleShiftClick = (shift: any) => {
    setSelectedShift(shift);
    setDialogOpen(true);
    setStatusUpdateType(null);
    setMessageContent("");
    setLocationData({ latitude: "", longitude: "", address: "" });
  };

  const handleStatusUpdate = () => {
    if (statusUpdateType === 'message') {
      toast({
        title: "Status Updated",
        description: `Message response recorded for ${selectedShift.staffName}`,
      });
    } else if (statusUpdateType === 'location') {
      toast({
        title: "Status Updated",
        description: `Location response recorded for ${selectedShift.staffName}`,
      });
    }
    setDialogOpen(false);
  };

  const getStatusBadgeColor = (status: string) => {
    const colors: Record<string, string> = {
      "no-response": "bg-gray-400 text-white",
      "accepted": "bg-blue-500 text-white",
      "waiting-list": "bg-yellow-500 text-white",
      "confirmed": "bg-primary text-white",
      "cancelled": "bg-red-500 text-white",
      "replaced": "bg-purple-500 text-white",
      "on-the-way": "bg-cyan-500 text-white",
      "late": "bg-orange-500 text-white",
      "nearby": "bg-teal-500 text-white",
      "reported": "bg-indigo-500 text-white",
      "working": "bg-success text-white",
      "completed": "bg-green-700 text-white",
      "absent": "bg-destructive text-white",
    };
    return colors[status] || "bg-muted";
  };

  const getStatusTooltip = (status: string, checkIn?: string) => {
    const tooltips: Record<string, string> = {
      "no-response": "DOER has not responded to the shift request",
      "accepted": "DOER has accepted the shift offer",
      "waiting-list": "DOER is on the waiting list",
      "confirmed": "Shift is confirmed with the DOER",
      "cancelled": "Shift has been cancelled",
      "replaced": "DOER has been replaced",
      "on-the-way": "DOER is on their way to the location",
      "late": "DOER is running late",
      "nearby": "DOER is nearby the location",
      "reported": "DOER has reported for duty",
      "working": checkIn ? `Working - clocked in at ${checkIn}` : "Currently working",
      "completed": "Shift completed successfully",
      "absent": "DOER did not show up",
    };
    return tooltips[status] || status;
  };

  const formatDate = (dateStr: string) => {
    const date = new Date(dateStr);
    const today = new Date();
    const yesterday = new Date(today);
    yesterday.setDate(yesterday.getDate() - 1);
    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);

    if (dateStr === today.toISOString().split('T')[0]) return "Today";
    if (dateStr === yesterday.toISOString().split('T')[0]) return "Yesterday";
    if (dateStr === tomorrow.toISOString().split('T')[0]) return "Tomorrow";
    
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
  };

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Header Section */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-4xl font-bold tracking-tight bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent">
            DOER Status
          </h1>
          <p className="text-muted-foreground mt-2">Monitor DOER attendance and shift status in real-time</p>
        </div>
      </div>

      {/* Enhanced Date Selector */}
      <Card className="border-2 shadow-lg">
        <CardContent className="p-6">
          <div className="flex items-center gap-3">
            <Button
              variant="outline"
              size="icon"
              onClick={() => setSelectedDateIndex(Math.max(0, selectedDateIndex - 1))}
              disabled={selectedDateIndex === 0}
              className="h-12 w-12 rounded-xl"
            >
              <ChevronLeft className="h-5 w-5" />
            </Button>
            
            <ScrollArea className="flex-1">
              <div className="flex gap-3">
                {dateRange.map((date, index) => (
                  <Button
                    key={date}
                    variant={selectedDateIndex === index ? "default" : "outline"}
                    onClick={() => setSelectedDateIndex(index)}
                    className={`whitespace-nowrap h-12 px-6 rounded-xl font-medium transition-all ${
                      selectedDateIndex === index ? "shadow-md scale-105" : ""
                    }`}
                  >
                    {formatDate(date)}
                  </Button>
                ))}
                {!showMoreDates && (
                  <Button 
                    variant="outline" 
                    onClick={() => setShowMoreDates(true)}
                    className="h-12 px-6 rounded-xl"
                  >
                    + more
                  </Button>
                )}
              </div>
            </ScrollArea>

            <Button
              variant="outline"
              size="icon"
              onClick={() => setSelectedDateIndex(Math.min(dateRange.length - 1, selectedDateIndex + 1))}
              disabled={selectedDateIndex === dateRange.length - 1}
              className="h-12 w-12 rounded-xl"
            >
              <ChevronRight className="h-5 w-5" />
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Enhanced Shift Tabs */}
      {uniqueShiftTimes.length > 0 && (
        <Tabs defaultValue={uniqueShiftTimes[0]} className="space-y-6">
          <TabsList className={`grid w-full grid-cols-${Math.min(uniqueShiftTimes.length, 4)} h-14 p-1 bg-muted/50 rounded-xl`}>
            {uniqueShiftTimes.map(time => (
              <TabsTrigger 
                key={time} 
                value={time}
                className="rounded-lg font-medium data-[state=active]:shadow-md"
              >
                <Clock className="h-4 w-4 mr-2" />
                {time}
              </TabsTrigger>
            ))}
          </TabsList>

          {uniqueShiftTimes.map(shiftTime => {
            const shiftsForType = shiftsForDate.filter(s => `${s.startTime} - ${s.endTime}` === shiftTime);
          
            return (
              <TabsContent key={shiftTime} value={shiftTime} className="space-y-6">
                {shiftsForType.length > 0 ? (
                <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                  {shiftsForType.map(shift => (
                    <Card 
                      key={shift.id} 
                      className="group cursor-pointer transition-all duration-300 hover:shadow-xl hover:scale-[1.02] hover:border-primary/50 bg-card"
                      onClick={() => handleShiftClick(shift)}
                    >
                      <CardHeader className="pb-4">
                        <div className="flex items-start justify-between gap-3">
                          <div className="flex items-center gap-3">
                            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-primary/20 to-primary/10 group-hover:from-primary/30 group-hover:to-primary/20 transition-all">
                              <User2 className="h-7 w-7 text-primary" />
                            </div>
                            <div>
                              <CardTitle className="text-lg font-bold">{shift.staffName}</CardTitle>
                              <div className="flex items-center gap-1 text-sm text-muted-foreground mt-1">
                                {shift.gender === "M" ? "Male" : "Female"}
                              </div>
                            </div>
                          </div>
                          <Tooltip>
                            <TooltipTrigger>
                              <Badge className={`${getStatusBadgeColor(shift.status)} px-3 py-1 font-semibold shadow-sm`}>
                                {shift.status.replace(/-/g, ' ')}
                              </Badge>
                            </TooltipTrigger>
                            <TooltipContent className="max-w-xs">
                              {getStatusTooltip(shift.status, shift.checkIn)}
                            </TooltipContent>
                          </Tooltip>
                        </div>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <div className="space-y-3 text-sm">
                          <div className="flex items-center gap-3 p-2 rounded-lg bg-muted/50">
                            <Clock className="h-4 w-4 text-primary" />
                            <span className="font-medium">{shift.startTime} - {shift.endTime}</span>
                          </div>
                          <div className="flex items-center gap-3 p-2 rounded-lg bg-muted/50">
                            <MapPin className="h-4 w-4 text-primary" />
                            <span className="font-medium">{shift.location}</span>
                          </div>
                          {shift.station && (
                            <div className="px-2 py-1 text-sm">
                              <span className="text-muted-foreground">Station:</span> <span className="font-medium">{shift.station}</span>
                            </div>
                          )}
                          {shift.manager && (
                            <div className="px-2 py-1 text-sm">
                              <span className="text-muted-foreground">Manager:</span> <span className="font-medium">{shift.manager}</span>
                            </div>
                          )}
                          {shift.notes && (
                            <div className="p-3 rounded-lg bg-accent/50 text-sm italic border-l-4 border-primary">
                              {shift.notes}
                            </div>
                          )}
                          {shift.checkIn && (
                            <div className="flex items-center gap-2 p-2 rounded-lg bg-success/10 border border-success/20">
                              <CheckCircle className="h-4 w-4 text-success" />
                              <span className="text-sm font-medium text-success">Scanned In: {shift.checkIn}</span>
                            </div>
                          )}
                          {shift.checkOut && (
                            <div className="px-2 py-1 text-sm">
                              <span className="text-muted-foreground">Scanned Out:</span> <span className="font-medium">{shift.checkOut}</span>
                            </div>
                          )}
                        </div>
                        
                        <Separator />
                        
                        <div className="flex gap-2">
                          <Button 
                            size="sm" 
                            variant="outline" 
                            className="flex-1 h-10 rounded-lg font-medium hover:bg-primary hover:text-primary-foreground transition-all"
                            onClick={(e) => {
                              e.stopPropagation();
                              handlePing(shift.staffName);
                            }}
                          >
                            <Bell className="mr-2 h-4 w-4" />
                            Ping
                          </Button>
                          <Button 
                            size="sm" 
                            variant="outline" 
                            className="flex-1 h-10 rounded-lg font-medium hover:bg-primary hover:text-primary-foreground transition-all"
                            onClick={(e) => {
                              e.stopPropagation();
                              handleMessage(shift.staffName);
                            }}
                          >
                            <MessageCircle className="mr-2 h-4 w-4" />
                            Message
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
                ) : (
                  <Card className="border-2 border-dashed">
                    <CardContent className="py-16 text-center">
                      <Clock className="h-12 w-12 mx-auto text-muted-foreground mb-3 opacity-50" />
                      <p className="text-muted-foreground font-medium">No shifts scheduled for this time slot</p>
                    </CardContent>
                  </Card>
                )}
              </TabsContent>
            );
          })}
        </Tabs>
      )}

      {uniqueShiftTimes.length === 0 && (
        <Card className="border-2 border-dashed">
          <CardContent className="py-20 text-center">
            <Clock className="h-16 w-16 mx-auto text-muted-foreground mb-4 opacity-50" />
            <h3 className="text-lg font-semibold mb-2">No Shifts Scheduled</h3>
            <p className="text-muted-foreground">There are no shifts scheduled for this date</p>
          </CardContent>
        </Card>
      )}

      {/* Status Update Dialog */}
      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="text-2xl font-bold">DOER Status Details</DialogTitle>
            <DialogDescription>View and update DOER status information</DialogDescription>
          </DialogHeader>
          
          {selectedShift && (
            <div className="space-y-6">
              {/* Staff Info Card */}
              <Card className="border-2">
                <CardContent className="pt-6">
                  <div className="flex items-center gap-4 mb-4">
                    <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-primary/20 to-primary/10">
                      <User2 className="h-8 w-8 text-primary" />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-xl font-bold">{selectedShift.staffName}</h3>
                      <p className="text-sm text-muted-foreground">
                        {selectedShift.gender === "M" ? "Male" : "Female"}
                      </p>
                    </div>
                    <Badge className={`${getStatusBadgeColor(selectedShift.status)} px-4 py-2 text-sm font-semibold`}>
                      {selectedShift.status.replace(/-/g, ' ')}
                    </Badge>
                  </div>

                  <Separator className="my-4" />

                  <div className="grid gap-3">
                    <div className="flex items-center gap-3 p-3 rounded-lg bg-muted/50">
                      <Clock className="h-5 w-5 text-primary" />
                      <div>
                        <span className="text-xs text-muted-foreground">Shift Time</span>
                        <p className="font-medium">{selectedShift.startTime} - {selectedShift.endTime}</p>
                      </div>
                    </div>
                    
                    <div className="flex items-center gap-3 p-3 rounded-lg bg-muted/50">
                      <MapPin className="h-5 w-5 text-primary" />
                      <div>
                        <span className="text-xs text-muted-foreground">Location</span>
                        <p className="font-medium">{selectedShift.location}</p>
                      </div>
                    </div>

                    {selectedShift.station && (
                      <div className="flex items-center justify-between p-3 rounded-lg bg-muted/50">
                        <span className="text-sm text-muted-foreground">Station</span>
                        <span className="font-medium">{selectedShift.station}</span>
                      </div>
                    )}

                    {selectedShift.manager && (
                      <div className="flex items-center justify-between p-3 rounded-lg bg-muted/50">
                        <span className="text-sm text-muted-foreground">Manager</span>
                        <span className="font-medium">{selectedShift.manager}</span>
                      </div>
                    )}

                    {selectedShift.checkIn && (
                      <div className="flex items-center gap-2 p-3 rounded-lg bg-success/10 border border-success/20">
                        <CheckCircle className="h-5 w-5 text-success" />
                        <div>
                          <span className="text-xs text-muted-foreground">Check In</span>
                          <p className="font-medium text-success">{selectedShift.checkIn}</p>
                        </div>
                      </div>
                    )}

                    {selectedShift.notes && (
                      <div className="p-3 rounded-lg bg-accent/50 text-sm italic border-l-4 border-primary">
                        <span className="text-xs text-muted-foreground block mb-1">Notes</span>
                        {selectedShift.notes}
                      </div>
                    )}
                  </div>
                </CardContent>
              </Card>

              {/* Status Update Section */}
              <Card className="border-2">
                <CardHeader>
                  <CardTitle className="text-lg">Update Status</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-2 gap-3">
                    <Button
                      variant={statusUpdateType === 'message' ? 'default' : 'outline'}
                      className="h-20 flex-col gap-2"
                      onClick={() => setStatusUpdateType('message')}
                    >
                      <MessageCircle className="h-6 w-6" />
                      <span className="font-semibold">Message Response</span>
                    </Button>
                    <Button
                      variant={statusUpdateType === 'location' ? 'default' : 'outline'}
                      className="h-20 flex-col gap-2"
                      onClick={() => setStatusUpdateType('location')}
                    >
                      <MapPin className="h-6 w-6" />
                      <span className="font-semibold">Location Response</span>
                    </Button>
                  </div>

                  {statusUpdateType === 'message' && (
                    <div className="space-y-3 animate-fade-in">
                      <div>
                        <label className="text-sm font-medium mb-2 block">Message Content</label>
                        <Textarea
                          placeholder="Enter staff response or message..."
                          value={messageContent}
                          onChange={(e) => setMessageContent(e.target.value)}
                          className="min-h-[120px]"
                        />
                      </div>
                    </div>
                  )}

                  {statusUpdateType === 'location' && (
                    <div className="space-y-3 animate-fade-in">
                      <div className="grid grid-cols-2 gap-3">
                        <div>
                          <label className="text-sm font-medium mb-2 block">Latitude</label>
                          <Input
                            type="text"
                            placeholder="e.g., 40.7128"
                            value={locationData.latitude}
                            onChange={(e) => setLocationData({ ...locationData, latitude: e.target.value })}
                          />
                        </div>
                        <div>
                          <label className="text-sm font-medium mb-2 block">Longitude</label>
                          <Input
                            type="text"
                            placeholder="e.g., -74.0060"
                            value={locationData.longitude}
                            onChange={(e) => setLocationData({ ...locationData, longitude: e.target.value })}
                          />
                        </div>
                      </div>
                      <div>
                        <label className="text-sm font-medium mb-2 block">Address</label>
                        <Textarea
                          placeholder="Enter current address or location details..."
                          value={locationData.address}
                          onChange={(e) => setLocationData({ ...locationData, address: e.target.value })}
                          className="min-h-[100px]"
                        />
                      </div>
                    </div>
                  )}

                  {statusUpdateType && (
                    <div className="flex gap-3 pt-4">
                      <Button
                        variant="outline"
                        className="flex-1"
                        onClick={() => {
                          setStatusUpdateType(null);
                          setMessageContent("");
                          setLocationData({ latitude: "", longitude: "", address: "" });
                        }}
                      >
                        Cancel
                      </Button>
                      <Button
                        className="flex-1"
                        onClick={handleStatusUpdate}
                      >
                        Update Status
                      </Button>
                    </div>
                  )}
                </CardContent>
              </Card>

              {/* Action Buttons */}
              <div className="flex gap-3">
                <Button 
                  variant="outline"
                  className="flex-1 h-12"
                  onClick={() => {
                    handlePing(selectedShift.staffName);
                    setDialogOpen(false);
                  }}
                >
                  <Bell className="mr-2 h-5 w-5" />
                  Send Ping
                </Button>
                <Button 
                  variant="outline"
                  className="flex-1 h-12"
                  onClick={() => {
                    handleMessage(selectedShift.staffName);
                    setDialogOpen(false);
                  }}
                >
                  <MessageCircle className="mr-2 h-5 w-5" />
                  Send Message
                </Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
