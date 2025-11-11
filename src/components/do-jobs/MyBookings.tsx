import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Calendar, Clock, MapPin, CheckCircle, Circle, DollarSign } from "lucide-react";
import { mockBookings, mockApplications } from "@/lib/jobMockData";

export default function MyBookings() {
  return (
    <div className="space-y-4">
      {/* Stats Overview */}
      <div className="grid grid-cols-2 gap-3">
        <Card className="bg-gradient-to-br from-purple-500/10 to-purple-500/5">
          <CardContent className="p-4">
            <div className="flex items-center gap-2 mb-2">
              <CheckCircle className="h-5 w-5 text-purple-600" />
              <span className="text-sm text-muted-foreground">Confirmed</span>
            </div>
            <p className="text-3xl font-bold">{mockBookings.length}</p>
          </CardContent>
        </Card>
        <Card className="bg-gradient-to-br from-purple-500/10 to-purple-500/5">
          <CardContent className="p-4">
            <div className="flex items-center gap-2 mb-2">
              <Circle className="h-5 w-5 text-purple-600" />
              <span className="text-sm text-muted-foreground">Applied</span>
            </div>
            <p className="text-3xl font-bold">{mockApplications.length}</p>
          </CardContent>
        </Card>
      </div>

      {/* Upcoming Bookings */}
      <Card className="bg-card/50 backdrop-blur-sm">
        <CardHeader>
          <CardTitle className="text-lg">Upcoming Shifts</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          {mockBookings.map((booking) => (
            <Card
              key={booking.id}
              className="bg-background/50 border-border/50 hover:shadow-lg transition-all hover-scale"
            >
              <CardContent className="p-4 space-y-3">
                <div className="flex items-start justify-between">
                  <div>
                    <h3 className="font-semibold">{booking.jobTitle}</h3>
                    <p className="text-sm text-muted-foreground">{booking.company}</p>
                  </div>
                  <Badge variant="outline" className="bg-green-500/10 border-green-500/20 text-green-600">
                    {booking.status}
                  </Badge>
                </div>

                <div className="space-y-2 text-sm">
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <Calendar className="h-4 w-4" />
                    <span>{booking.date}</span>
                  </div>
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <Clock className="h-4 w-4" />
                    <span>{booking.time}</span>
                  </div>
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <MapPin className="h-4 w-4" />
                    <span>{booking.location}</span>
                  </div>
                  <div className="flex items-center gap-2 text-purple-600 font-semibold">
                    <DollarSign className="h-4 w-4" />
                    <span>{booking.earnings}</span>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2 pt-2">
                  <Button size="sm" variant="outline">
                    Check In
                  </Button>
                  <Button size="sm" variant="outline">
                    View Details
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </CardContent>
      </Card>

      {/* Applications */}
      <Card className="bg-card/50 backdrop-blur-sm">
        <CardHeader>
          <CardTitle className="text-lg">My Applications</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          {mockApplications.map((app) => (
            <Card
              key={app.id}
              className="bg-background/50 border-border/50 hover:shadow-lg transition-all"
            >
              <CardContent className="p-4">
                <div className="flex items-start justify-between mb-2">
                  <div>
                    <h3 className="font-semibold">{app.jobTitle}</h3>
                    <p className="text-sm text-muted-foreground">{app.company}</p>
                  </div>
                  <Badge
                    variant={app.status === "accepted" ? "default" : "secondary"}
                    className={
                      app.status === "accepted"
                        ? "bg-green-500/10 border-green-500/20 text-green-600"
                        : ""
                    }
                  >
                    {app.status}
                  </Badge>
                </div>
                <div className="flex items-center justify-between text-sm text-muted-foreground">
                  <span>Applied: {app.appliedDate}</span>
                  <span>Job Date: {app.date}</span>
                </div>
              </CardContent>
            </Card>
          ))}
        </CardContent>
      </Card>
    </div>
  );
}
