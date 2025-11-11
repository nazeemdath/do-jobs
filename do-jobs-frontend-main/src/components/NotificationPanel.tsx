import { useState } from "react";
import { Sheet, SheetContent, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { MessageCircle, Briefcase, Bell, BellOff, Clock, MapPin, TrendingUp, CheckCircle2, XCircle, AlertCircle } from "lucide-react";
import { ScrollArea } from "@/components/ui/scroll-area";

interface NotificationPanelProps {
  open: boolean;
  onClose: () => void;
}

const NotificationPanel = ({ open, onClose }: NotificationPanelProps) => {
  const [jobAlertsMuted, setJobAlertsMuted] = useState(false);
  const [notificationsMuted, setNotificationsMuted] = useState(false);

  // Sample data
  const chatMessages = [
    { id: 1, name: "Sarah Chen", message: "Thanks for your interest!", time: "2m ago", unread: true },
    { id: 2, name: "John Smith", message: "Interview scheduled for tomorrow", time: "1h ago", unread: true },
    { id: 3, name: "Emma Wilson", message: "Application received", time: "3h ago", unread: false },
  ];

  const jobAlerts = [
    { id: 1, title: "New shift available at Starbucks", location: "Downtown", time: "5m ago", urgent: true },
    { id: 2, title: "Last minute opening - Warehouse", location: "Industrial Area", time: "15m ago", urgent: false },
    { id: 3, title: "Premium shift - Hotel Reception", location: "City Center", time: "1h ago", urgent: false },
  ];

  const jobUpdates = [
    { id: 1, title: "Application Accepted", message: "Your application for Barista at Starbucks has been accepted", time: "10m ago", status: "success", icon: CheckCircle2 },
    { id: 2, title: "Shift Rescheduled", message: "Your shift on Dec 28 has been moved to Dec 29", time: "45m ago", status: "warning", icon: AlertCircle },
    { id: 3, title: "Application Rejected", message: "Unfortunately, your application for Warehouse Assistant was not successful", time: "2h ago", status: "error", icon: XCircle },
    { id: 4, title: "Payment Processed", message: "$180 payment for your last shift is being processed", time: "3h ago", status: "info", icon: TrendingUp },
    { id: 5, title: "New Job Match", message: "A new job matching your preferences is available", time: "5h ago", status: "success", icon: Briefcase },
  ];

  const notifications = [
    { id: 1, title: "Shift confirmed", message: "Your shift at McDonald's is confirmed", time: "30m ago", type: "success" },
    { id: 2, title: "Payment received", message: "$250 has been credited to your wallet", time: "2h ago", type: "info" },
    { id: 3, title: "Review reminder", message: "Please review your last shift", time: "4h ago", type: "reminder" },
  ];

  return (
    <Sheet open={open} onOpenChange={onClose}>
      <SheetContent side="right" className="w-full sm:max-w-md p-0">
        <SheetHeader className="p-4 pb-2 border-b">
          <SheetTitle>Notifications</SheetTitle>
        </SheetHeader>

        <Tabs defaultValue="chat" className="w-full">
          <TabsList className="grid w-full grid-cols-4 mx-4 my-2">
            <TabsTrigger value="chat" className="text-xs">
              <MessageCircle className="h-3.5 w-3.5 mr-1" />
              Chat
              {chatMessages.filter(m => m.unread).length > 0 && (
                <Badge variant="destructive" className="ml-1 h-4 w-4 p-0 text-[9px] flex items-center justify-center">
                  {chatMessages.filter(m => m.unread).length}
                </Badge>
              )}
            </TabsTrigger>
            <TabsTrigger value="jobs" className="text-xs">
              <Briefcase className="h-3.5 w-3.5 mr-1" />
              Jobs
            </TabsTrigger>
            <TabsTrigger value="updates" className="text-xs">
              <TrendingUp className="h-3.5 w-3.5 mr-1" />
              Updates
              {jobUpdates.filter(u => u.status === 'success' || u.status === 'warning').length > 0 && (
                <Badge variant="secondary" className="ml-1 h-4 w-4 p-0 text-[9px] flex items-center justify-center">
                  {jobUpdates.filter(u => u.status === 'success' || u.status === 'warning').length}
                </Badge>
              )}
            </TabsTrigger>
            <TabsTrigger value="notifications" className="text-xs">
              <Bell className="h-3.5 w-3.5 mr-1" />
              All
            </TabsTrigger>
          </TabsList>

          <ScrollArea className="h-[calc(100vh-140px)]">
            {/* Chat Tab */}
            <TabsContent value="chat" className="mt-0 px-4">
              <div className="space-y-2">
                {chatMessages.map((chat) => (
                  <div
                    key={chat.id}
                    className={`p-3 rounded-lg border cursor-pointer hover:bg-muted/50 transition-colors ${
                      chat.unread ? 'bg-primary/5 border-primary/20' : 'bg-background'
                    }`}
                  >
                    <div className="flex items-start justify-between mb-1">
                      <h4 className="text-sm font-semibold">{chat.name}</h4>
                      <span className="text-[10px] text-muted-foreground">{chat.time}</span>
                    </div>
                    <p className="text-xs text-muted-foreground line-clamp-1">{chat.message}</p>
                    {chat.unread && (
                      <Badge variant="default" className="mt-1.5 h-4 text-[9px]">New</Badge>
                    )}
                  </div>
                ))}
              </div>
            </TabsContent>

            {/* Job Alerts Tab */}
            <TabsContent value="jobs" className="mt-0 px-4">
              <div className="space-y-3">
                <div className="flex items-center justify-between p-3 bg-muted/30 rounded-lg">
                  <div className="flex items-center gap-2">
                    {jobAlertsMuted ? (
                      <BellOff className="h-4 w-4 text-muted-foreground" />
                    ) : (
                      <Bell className="h-4 w-4 text-primary" />
                    )}
                    <Label htmlFor="job-alerts" className="text-xs cursor-pointer">
                      Job Alerts
                    </Label>
                  </div>
                  <Switch
                    id="job-alerts"
                    checked={!jobAlertsMuted}
                    onCheckedChange={(checked) => setJobAlertsMuted(!checked)}
                  />
                </div>

                <div className="space-y-2">
                  {jobAlerts.map((alert) => (
                    <div
                      key={alert.id}
                      className={`p-3 rounded-lg border cursor-pointer hover:bg-muted/50 transition-colors ${
                        alert.urgent ? 'bg-destructive/5 border-destructive/20' : 'bg-background'
                      }`}
                    >
                      <div className="flex items-start justify-between mb-1">
                        <h4 className="text-sm font-semibold flex-1">{alert.title}</h4>
                        {alert.urgent && (
                          <Badge variant="destructive" className="h-4 text-[9px] ml-2">Urgent</Badge>
                        )}
                      </div>
                      <div className="flex items-center gap-3 text-xs text-muted-foreground">
                        <span className="flex items-center gap-1">
                          <MapPin className="h-3 w-3" />
                          {alert.location}
                        </span>
                        <span className="flex items-center gap-1">
                          <Clock className="h-3 w-3" />
                          {alert.time}
                        </span>
                      </div>
                      <Button size="sm" className="w-full mt-2 h-7 text-xs">
                        View Details
                      </Button>
                    </div>
                  ))}
                </div>
              </div>
            </TabsContent>

            {/* Job Updates Tab */}
            <TabsContent value="updates" className="mt-0 px-4">
              <div className="space-y-2">
                {jobUpdates.map((update) => {
                  const StatusIcon = update.icon;
                  const statusColors = {
                    success: 'text-green-500',
                    warning: 'text-orange-500',
                    error: 'text-red-500',
                    info: 'text-blue-500',
                  };
                  const bgColors = {
                    success: 'bg-green-500/5 border-green-500/20',
                    warning: 'bg-orange-500/5 border-orange-500/20',
                    error: 'bg-red-500/5 border-red-500/20',
                    info: 'bg-blue-500/5 border-blue-500/20',
                  };

                  return (
                    <div
                      key={update.id}
                      className={`p-3 rounded-lg border cursor-pointer hover:bg-muted/50 transition-colors ${bgColors[update.status as keyof typeof bgColors]}`}
                    >
                      <div className="flex items-start gap-2">
                        <StatusIcon className={`h-4 w-4 mt-0.5 flex-shrink-0 ${statusColors[update.status as keyof typeof statusColors]}`} />
                        <div className="flex-1 min-w-0">
                          <div className="flex items-start justify-between mb-1">
                            <h4 className="text-sm font-semibold">{update.title}</h4>
                            <span className="text-[10px] text-muted-foreground ml-2 flex-shrink-0">{update.time}</span>
                          </div>
                          <p className="text-xs text-muted-foreground">{update.message}</p>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </TabsContent>

            {/* All Notifications Tab */}
            <TabsContent value="notifications" className="mt-0 px-4">
              <div className="space-y-3">
                <div className="flex items-center justify-between p-3 bg-muted/30 rounded-lg">
                  <div className="flex items-center gap-2">
                    {notificationsMuted ? (
                      <BellOff className="h-4 w-4 text-muted-foreground" />
                    ) : (
                      <Bell className="h-4 w-4 text-primary" />
                    )}
                    <Label htmlFor="notifications" className="text-xs cursor-pointer">
                      All Notifications
                    </Label>
                  </div>
                  <Switch
                    id="notifications"
                    checked={!notificationsMuted}
                    onCheckedChange={(checked) => setNotificationsMuted(!checked)}
                  />
                </div>

                <div className="space-y-2">
                  {notifications.map((notif) => (
                    <div
                      key={notif.id}
                      className="p-3 rounded-lg border bg-background cursor-pointer hover:bg-muted/50 transition-colors"
                    >
                      <div className="flex items-start justify-between mb-1">
                        <h4 className="text-sm font-semibold">{notif.title}</h4>
                        <span className="text-[10px] text-muted-foreground">{notif.time}</span>
                      </div>
                      <p className="text-xs text-muted-foreground">{notif.message}</p>
                    </div>
                  ))}
                </div>
              </div>
            </TabsContent>
          </ScrollArea>
        </Tabs>
      </SheetContent>
    </Sheet>
  );
};

export default NotificationPanel;
