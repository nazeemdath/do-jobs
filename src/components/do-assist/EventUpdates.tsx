import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Bell, Calendar, MapPin, Clock, UserPlus, AlertCircle } from "lucide-react";
import { formatDistanceToNow } from "date-fns";

const mockEvents = [
  {
    id: 1,
    type: "roster_change",
    title: "Roster Updated for Next Week",
    description: "Your Monday shift has been moved from Mall A to Office B",
    timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000),
    icon: Calendar,
    color: "bg-blue-500",
  },
  {
    id: 2,
    type: "new_assignment",
    title: "New Assignment Added",
    description: "You've been assigned to the weekend shift at Mall A",
    timestamp: new Date(Date.now() - 5 * 60 * 60 * 1000),
    icon: UserPlus,
    color: "bg-green-500",
  },
  {
    id: 3,
    type: "location_change",
    title: "Location Change",
    description: "Friday's location changed from Office B to Mall A",
    timestamp: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000),
    icon: MapPin,
    color: "bg-orange-500",
  },
  {
    id: 4,
    type: "time_change",
    title: "Shift Time Modified",
    description: "Wednesday shift now starts at 8:00 AM instead of 9:00 AM",
    timestamp: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000),
    icon: Clock,
    color: "bg-purple-500",
  },
  {
    id: 5,
    type: "urgent",
    title: "Urgent: Staff Shortage",
    description: "Additional staff needed for Thursday evening shift",
    timestamp: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000),
    icon: AlertCircle,
    color: "bg-red-500",
  },
];

export default function EventUpdates() {
  return (
    <div className="space-y-4">
      {/* Header Stats */}
      <div className="grid grid-cols-3 gap-4">
        <Card className="p-4 text-center">
          <div className="text-2xl font-bold text-primary">12</div>
          <div className="text-sm text-muted-foreground">This Week</div>
        </Card>
        <Card className="p-4 text-center">
          <div className="text-2xl font-bold text-orange-500">3</div>
          <div className="text-sm text-muted-foreground">Unread</div>
        </Card>
        <Card className="p-4 text-center">
          <div className="text-2xl font-bold text-green-500">45</div>
          <div className="text-sm text-muted-foreground">All Time</div>
        </Card>
      </div>

      {/* Events List */}
      <div className="space-y-3">
        {mockEvents.map((event) => {
          const Icon = event.icon;
          return (
            <Card key={event.id} className="p-4 hover:shadow-md transition-shadow">
              <div className="flex gap-4">
                <div className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg ${event.color}`}>
                  <Icon className="h-5 w-5 text-white" />
                </div>
                
                <div className="flex-1 space-y-1">
                  <div className="flex items-start justify-between gap-2">
                    <h4 className="font-semibold">{event.title}</h4>
                    <Badge variant="outline" className="text-xs shrink-0">
                      {formatDistanceToNow(event.timestamp, { addSuffix: true })}
                    </Badge>
                  </div>
                  <p className="text-sm text-muted-foreground">
                    {event.description}
                  </p>
                </div>
              </div>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
