import { useState } from "react";
import { Bell, FileText, Briefcase, UserCheck, Clock, X, CheckCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Sheet, SheetContent, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import { cn } from "@/lib/utils";
import { formatDistanceToNow } from "date-fns";
import NotificationSettings from "./NotificationSettings";

interface Notification {
  id: string;
  type: "invoice" | "job" | "status" | "slot";
  title: string;
  message: string;
  timestamp: Date;
  read: boolean;
  priority: "high" | "medium" | "low";
  actionUrl?: string;
}

const mockNotifications: Notification[] = [
  {
    id: "1",
    type: "invoice",
    title: "Invoice Overdue",
    message: "Invoice #INV-2024-001 from Marriott Hotel is 5 days overdue",
    timestamp: new Date(Date.now() - 1000 * 60 * 60 * 24 * 5),
    read: false,
    priority: "high",
  },
  {
    id: "2",
    type: "invoice",
    title: "Payment Received",
    message: "₹45,000 payment received for Invoice #INV-2024-002",
    timestamp: new Date(Date.now() - 1000 * 60 * 60 * 2),
    read: false,
    priority: "medium",
  },
  {
    id: "3",
    type: "job",
    title: "New Job Applications",
    message: "12 new applications for Kitchen Manager position",
    timestamp: new Date(Date.now() - 1000 * 60 * 30),
    read: false,
    priority: "high",
  },
  {
    id: "4",
    type: "job",
    title: "Interview Scheduled",
    message: "Interview confirmed with Sarah Kumar for Chef position on Jan 28",
    timestamp: new Date(Date.now() - 1000 * 60 * 60 * 4),
    read: true,
    priority: "medium",
  },
  {
    id: "5",
    type: "status",
    title: "DOER Availability Change",
    message: "Raj Kumar marked unavailable for next week shifts",
    timestamp: new Date(Date.now() - 1000 * 60 * 45),
    read: false,
    priority: "high",
  },
  {
    id: "6",
    type: "status",
    title: "Attendance Issue",
    message: "3 DOERs marked late today at Grand Hotel event",
    timestamp: new Date(Date.now() - 1000 * 60 * 60 * 1),
    read: false,
    priority: "medium",
  },
  {
    id: "7",
    type: "slot",
    title: "Urgent Slot Unfilled",
    message: "Event tomorrow at Royal Palace still needs 2 DOERs",
    timestamp: new Date(Date.now() - 1000 * 60 * 15),
    read: false,
    priority: "high",
  },
  {
    id: "8",
    type: "slot",
    title: "Slot Fully Staffed",
    message: "All positions filled for Taj Hotel event on Jan 30",
    timestamp: new Date(Date.now() - 1000 * 60 * 60 * 3),
    read: true,
    priority: "low",
  },
];

interface NotificationPanelProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export default function NotificationPanel({ open, onOpenChange }: NotificationPanelProps) {
  const [notifications, setNotifications] = useState(mockNotifications);
  const [activeTab, setActiveTab] = useState("all");

  const unreadCount = notifications.filter(n => !n.read).length;

  const getIcon = (type: Notification["type"]) => {
    switch (type) {
      case "invoice":
        return <FileText className="h-4 w-4" />;
      case "job":
        return <Briefcase className="h-4 w-4" />;
      case "status":
        return <UserCheck className="h-4 w-4" />;
      case "slot":
        return <Clock className="h-4 w-4" />;
    }
  };

  const getPriorityColor = (priority: Notification["priority"]) => {
    switch (priority) {
      case "high":
        return "text-destructive";
      case "medium":
        return "text-warning";
      case "low":
        return "text-muted-foreground";
    }
  };

  const filterNotifications = (type?: string) => {
    if (!type || type === "all") return notifications;
    return notifications.filter(n => n.type === type);
  };

  const markAsRead = (id: string) => {
    setNotifications(prev =>
      prev.map(n => (n.id === id ? { ...n, read: true } : n))
    );
  };

  const markAllAsRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, read: true })));
  };

  const deleteNotification = (id: string) => {
    setNotifications(prev => prev.filter(n => n.id !== id));
  };

  const getCategoryCount = (type: string) => {
    if (type === "all") return notifications.length;
    return notifications.filter(n => n.type === type).length;
  };

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent className="w-full sm:max-w-lg" role="dialog" aria-labelledby="notification-title">
        <SheetHeader className="space-y-4">
          <div className="flex items-center justify-between">
            <SheetTitle id="notification-title" className="flex items-center gap-2">
              <Bell className="h-5 w-5" aria-hidden="true" />
              Notifications
              {unreadCount > 0 && (
                <Badge variant="destructive" className="ml-2" aria-label={`${unreadCount} unread notifications`}>
                  {unreadCount}
                </Badge>
              )}
            </SheetTitle>
            <div className="flex items-center gap-2">
              {unreadCount > 0 && (
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={markAllAsRead}
                  className="text-xs"
                  aria-label="Mark all notifications as read"
                >
                  <CheckCheck className="h-4 w-4 mr-1" aria-hidden="true" />
                  Mark all read
                </Button>
              )}
              <NotificationSettings />
            </div>
          </div>
        </SheetHeader>

        <Tabs value={activeTab} onValueChange={setActiveTab} className="mt-6">
          <TabsList className="grid w-full grid-cols-5" role="tablist" aria-label="Notification categories">
            <TabsTrigger value="all" className="text-xs" role="tab" aria-label="All notifications">
              All
              <Badge variant="secondary" className="ml-1 h-5 w-5 p-0 text-xs" aria-label={`${getCategoryCount("all")} total`}>
                {getCategoryCount("all")}
              </Badge>
            </TabsTrigger>
            <TabsTrigger value="invoice" className="text-xs" role="tab" aria-label="Invoice notifications">
              <FileText className="h-3 w-3" aria-hidden="true" />
            </TabsTrigger>
            <TabsTrigger value="job" className="text-xs" role="tab" aria-label="Job notifications">
              <Briefcase className="h-3 w-3" aria-hidden="true" />
            </TabsTrigger>
            <TabsTrigger value="status" className="text-xs" role="tab" aria-label="Status notifications">
              <UserCheck className="h-3 w-3" aria-hidden="true" />
            </TabsTrigger>
            <TabsTrigger value="slot" className="text-xs" role="tab" aria-label="Slot notifications">
              <Clock className="h-3 w-3" aria-hidden="true" />
            </TabsTrigger>
          </TabsList>

          {["all", "invoice", "job", "status", "slot"].map(tab => (
            <TabsContent key={tab} value={tab} className="mt-4">
              <ScrollArea className="h-[calc(100vh-220px)]">
                <div className="space-y-2 pr-4">
                  {filterNotifications(tab === "all" ? undefined : tab).length === 0 ? (
                    <div className="text-center py-8 text-muted-foreground">
                      <Bell className="h-12 w-12 mx-auto mb-2 opacity-50" />
                      <p>No notifications</p>
                    </div>
                  ) : (
                    filterNotifications(tab === "all" ? undefined : tab).map(notification => (
                      <div
                        key={notification.id}
                        className={cn(
                          "p-4 rounded-lg border transition-colors group relative",
                          !notification.read
                            ? "bg-accent/50 border-accent"
                            : "bg-card border-border hover:bg-accent/20"
                        )}
                        onClick={() => !notification.read && markAsRead(notification.id)}
                      >
                        <Button
                          variant="ghost"
                          size="icon"
                          className="absolute top-2 right-2 h-6 w-6 opacity-0 group-hover:opacity-100 transition-opacity"
                          onClick={(e) => {
                            e.stopPropagation();
                            deleteNotification(notification.id);
                          }}
                        >
                          <X className="h-3 w-3" />
                        </Button>

                        <div className="flex gap-3">
                          <div className={cn(
                            "mt-1 p-2 rounded-full bg-background",
                            getPriorityColor(notification.priority)
                          )}>
                            {getIcon(notification.type)}
                          </div>
                          <div className="flex-1 space-y-1 min-w-0">
                            <div className="flex items-start justify-between gap-2">
                              <h4 className="font-semibold text-sm leading-tight">
                                {notification.title}
                              </h4>
                              {!notification.read && (
                                <div className="h-2 w-2 rounded-full bg-primary flex-shrink-0 mt-1" />
                              )}
                            </div>
                            <p className="text-sm text-muted-foreground leading-relaxed">
                              {notification.message}
                            </p>
                            <p className="text-xs text-muted-foreground">
                              {formatDistanceToNow(notification.timestamp, { addSuffix: true })}
                            </p>
                          </div>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </ScrollArea>
            </TabsContent>
          ))}
        </Tabs>
      </SheetContent>
    </Sheet>
  );
}
