import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { Calendar, Users, Sparkles, Clock, Package, DollarSign, FileText, BarChart3, Star, TrendingUp, Award, ChefHat } from "lucide-react";
import RosterCalendar from "@/components/do-assist/RosterCalendar";
import AvailabilityManager from "@/components/do-assist/AvailabilityManager";
import EventUpdates from "@/components/do-assist/EventUpdates";
import StaffAvailabilityView from "@/components/do-assist/StaffAvailabilityView";
import InventoryManagement from "@/components/do-assist/InventoryManagement";
import FoodTagManager from "@/components/do-assist/FoodTagManager";

const promotionalPosters = [
  {
    title: "Earn More With Premium Shifts!",
    description: "Higher pay, better opportunities",
    gradient: "from-primary via-[hsl(340,95%,60%)] to-[hsl(330,95%,65%)]",
    icon: Sparkles,
  },
  {
    title: "Join Top Rated Teams!",
    description: "Work with the best employers",
    gradient: "from-[hsl(270,95%,60%)] via-[hsl(280,95%,55%)] to-[hsl(290,95%,60%)]",
    icon: Star,
  },
  {
    title: "Boost Your Career Growth!",
    description: "Access exclusive training programs",
    gradient: "from-[hsl(200,95%,50%)] via-[hsl(220,95%,55%)] to-[hsl(240,95%,60%)]",
    icon: TrendingUp,
  },
  {
    title: "Get Certified & Earn More!",
    description: "Professional certifications available",
    gradient: "from-[hsl(150,95%,45%)] via-[hsl(160,95%,50%)] to-[hsl(170,95%,55%)]",
    icon: Award,
  },
  {
    title: "Flexible Schedule Options!",
    description: "Choose shifts that fit your lifestyle",
    gradient: "from-[hsl(30,95%,55%)] via-[hsl(20,95%,60%)] to-[hsl(10,95%,65%)]",
    icon: Clock,
  },
];

export default function DOAssist() {
  const [activeTab, setActiveTab] = useState("roster");
  const [currentPoster, setCurrentPoster] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentPoster((prev) => (prev + 1) % promotionalPosters.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center gap-3">
        <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-gradient-to-br from-primary to-primary/80">
          <Sparkles className="h-6 w-6 text-primary-foreground" />
        </div>
        <div>
          <h1 className="text-3xl font-bold text-foreground">DO Assist AI</h1>
          <p className="text-muted-foreground">AI-powered roster planning and team management</p>
        </div>
      </div>

      {/* Promotional Banner Carousel */}
      <div className="relative overflow-hidden rounded-2xl shadow-lg">
        <div 
          className="flex transition-transform duration-500 ease-in-out"
          style={{ transform: `translateX(-${currentPoster * 100}%)` }}
        >
          {promotionalPosters.map((poster, index) => {
            const IconComponent = poster.icon;
            return (
              <div 
                key={index}
                className={`min-w-full relative overflow-hidden rounded-2xl bg-gradient-to-r ${poster.gradient} p-8`}
              >
                <div className="relative z-10">
                  <h2 className="text-3xl font-bold text-white mb-2">
                    {poster.title}
                  </h2>
                  <p className="text-white/90 mb-6 text-lg">
                    {poster.description}
                  </p>
                  <Button 
                    variant="secondary" 
                    size="lg"
                    className="bg-white hover:bg-white/90 text-primary font-semibold"
                  >
                    Learn more
                  </Button>
                </div>
                
                {/* Decorative Elements */}
                <div className="absolute right-8 top-1/2 -translate-y-1/2 flex gap-4 opacity-30">
                  <div className="h-16 w-16 rounded-full bg-white/40" />
                  <div className="h-16 w-16 rounded-full bg-white/40" />
                  <div className="h-16 w-16 rounded-full bg-white" />
                </div>
                <div className="absolute right-32 top-8 opacity-20">
                  <IconComponent className="h-24 w-24 text-white" />
                </div>
              </div>
            );
          })}
        </div>
        
        {/* Carousel Indicators */}
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2 z-20">
          {promotionalPosters.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentPoster(index)}
              className={`h-2 rounded-full transition-all ${
                index === currentPoster 
                  ? "w-8 bg-white" 
                  : "w-2 bg-white/50 hover:bg-white/75"
              }`}
              aria-label={`Go to poster ${index + 1}`}
            />
          ))}
        </div>
      </div>

      {/* Main Tabs */}
      <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
        <TabsList className="grid w-full grid-cols-3 lg:grid-cols-7 h-auto flex-wrap gap-2 p-2">
          <TabsTrigger value="roster" className="gap-2">
            <Calendar className="h-4 w-4" />
            <span>Roster Planning</span>
          </TabsTrigger>
          <TabsTrigger value="availability" className="gap-2">
            <Clock className="h-4 w-4" />
            <span>Availability</span>
          </TabsTrigger>
          <TabsTrigger value="events" className="gap-2">
            <Users className="h-4 w-4" />
            <span>Event Updates</span>
          </TabsTrigger>
          <TabsTrigger value="inventory" className="gap-2">
            <Package className="h-4 w-4" />
            <span>Inventory</span>
          </TabsTrigger>
          <TabsTrigger value="menu" className="gap-2">
            <ChefHat className="h-4 w-4" />
            <span>Menu</span>
          </TabsTrigger>
          <TabsTrigger value="payroll" className="gap-2">
            <DollarSign className="h-4 w-4" />
            <span>Payroll</span>
          </TabsTrigger>
          <TabsTrigger value="reports" className="gap-2">
            <BarChart3 className="h-4 w-4" />
            <span>Reports</span>
          </TabsTrigger>
        </TabsList>

        <TabsContent value="roster" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Weekly Roster Calendar</CardTitle>
              <CardDescription>
                View and manage weekly rosters for all full-time DOER (Monday - Sunday)
              </CardDescription>
            </CardHeader>
            <CardContent>
              <RosterCalendar />
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="availability" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>DOER Availability Overview</CardTitle>
              <CardDescription>
                View all DOER availability to efficiently plan roster assignments
              </CardDescription>
            </CardHeader>
            <CardContent>
              <StaffAvailabilityView />
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader>
              <CardTitle>Mark Your Availability</CardTitle>
              <CardDescription>
                Update your own availability for upcoming shifts
              </CardDescription>
            </CardHeader>
            <CardContent>
              <AvailabilityManager />
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="events" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Event Updates</CardTitle>
              <CardDescription>
                Stay updated with roster changes and upcoming events
              </CardDescription>
            </CardHeader>
            <CardContent>
              <EventUpdates />
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="inventory" className="space-y-6">
          <InventoryManagement />
        </TabsContent>

        <TabsContent value="menu" className="space-y-6">
          <FoodTagManager />
        </TabsContent>

        <TabsContent value="payroll" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Payroll Management</CardTitle>
              <CardDescription>
                Manage DOER payments, hours, and salary processing
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="rounded-lg border border-border p-4">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="font-semibold">This Month's Summary</h3>
                    <DollarSign className="h-5 w-5 text-muted-foreground" />
                  </div>
                  <div className="grid gap-4 md:grid-cols-2">
                    <div className="p-4 rounded-md bg-primary/10">
                      <p className="text-sm text-muted-foreground">Total Payroll</p>
                      <p className="text-2xl font-bold text-foreground">$45,250</p>
                    </div>
                    <div className="p-4 rounded-md bg-primary/10">
                      <p className="text-sm text-muted-foreground">DOER Paid</p>
                      <p className="text-2xl font-bold text-foreground">42/47</p>
                    </div>
                  </div>
                  <div className="mt-4 space-y-2">
                    <h4 className="font-medium text-sm">Pending Payments</h4>
                    {[
                      { name: "John Smith", amount: "$1,250", hours: "40 hrs" },
                      { name: "Sarah Johnson", amount: "$980", hours: "35 hrs" },
                      { name: "Mike Wilson", amount: "$1,100", hours: "38 hrs" },
                    ].map((payment) => (
                      <div key={payment.name} className="flex items-center justify-between p-3 rounded-md bg-muted/50">
                        <div>
                          <p className="font-medium">{payment.name}</p>
                          <p className="text-sm text-muted-foreground">{payment.hours}</p>
                        </div>
                        <p className="font-semibold text-primary">{payment.amount}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="reports" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Analytics & Reports</CardTitle>
              <CardDescription>
                View insights, analytics, and generate custom reports
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="grid gap-4 md:grid-cols-3">
                  <div className="p-4 rounded-lg border border-border bg-card">
                    <div className="flex items-center gap-2 mb-2">
                      <Users className="h-4 w-4 text-primary" />
                      <h4 className="font-semibold text-sm">DOER Performance</h4>
                    </div>
                    <p className="text-2xl font-bold">92%</p>
                    <p className="text-xs text-muted-foreground">Average rating</p>
                  </div>
                  <div className="p-4 rounded-lg border border-border bg-card">
                    <div className="flex items-center gap-2 mb-2">
                      <Calendar className="h-4 w-4 text-primary" />
                      <h4 className="font-semibold text-sm">Attendance Rate</h4>
                    </div>
                    <p className="text-2xl font-bold">96.5%</p>
                    <p className="text-xs text-muted-foreground">This month</p>
                  </div>
                  <div className="p-4 rounded-lg border border-border bg-card">
                    <div className="flex items-center gap-2 mb-2">
                      <BarChart3 className="h-4 w-4 text-primary" />
                      <h4 className="font-semibold text-sm">Shifts Completed</h4>
                    </div>
                    <p className="text-2xl font-bold">324</p>
                    <p className="text-xs text-muted-foreground">Last 30 days</p>
                  </div>
                </div>
                <div className="rounded-lg border border-border p-4">
                  <h4 className="font-semibold mb-3">Quick Reports</h4>
                  <div className="space-y-2">
                    {[
                      "Weekly Attendance Summary",
                      "Monthly Payroll Report",
                      "DOER Performance Review",
                      "Inventory Status Report",
                    ].map((report) => (
                      <button key={report} className="w-full text-left p-3 rounded-md bg-muted/50 hover:bg-muted transition-colors">
                        <div className="flex items-center justify-between">
                          <span className="font-medium">{report}</span>
                          <FileText className="h-4 w-4 text-muted-foreground" />
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
