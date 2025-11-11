import { useState } from "react";
import { Building2, Mail, Phone, MapPin, Bell, Lock, Save, Edit2, Star, Shield, Users, CheckCircle, MessageCircle, PhoneCall } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { Switch } from "@/components/ui/switch";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { useToast } from "@/hooks/use-toast";
import { mockFeedback } from "@/lib/mockData";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

type UserRole = "main_manager" | "admin" | "others";

export default function EnhancedProfile() {
  const [isEditing, setIsEditing] = useState(false);
  const [currentRole, setCurrentRole] = useState<UserRole>("admin");
  const [notifications, setNotifications] = useState({
    shiftConfirmations: true,
    lateArrivals: true,
    invoiceReminders: true,
    weeklyReports: false,
    sendAttendanceEmails: true,
    sendInvoiceEmails: true,
  });
  const { toast } = useToast();

  const roleInfo = {
    main_manager: {
      label: "Main Manager",
      color: "bg-primary text-primary-foreground",
      description: "Full system access with all permissions",
      permissions: [
        "Manage all staff and shifts",
        "Access financial reports and invoices",
        "Configure system settings",
        "Manage user roles and permissions",
        "View and edit all data",
        "Approve/reject all requests"
      ]
    },
    admin: {
      label: "Admin",
      color: "bg-secondary text-secondary-foreground",
      description: "Administrative access with most permissions",
      permissions: [
        "Manage staff and shifts",
        "View financial reports",
        "Handle attendance and rosters",
        "Process staff requests",
        "Generate reports",
        "Limited settings access"
      ]
    },
    others: {
      label: "Staff",
      color: "bg-muted text-muted-foreground",
      description: "Basic access for viewing and updates",
      permissions: [
        "View assigned shifts",
        "Update personal information",
        "Submit availability",
        "View own attendance",
        "Receive notifications"
      ]
    }
  };

  const handleSaveProfile = () => {
    setIsEditing(false);
    toast({
      title: "Profile Updated",
      description: "Your company information has been saved successfully.",
    });
  };

  const handleNotificationChange = (key: keyof typeof notifications, value: boolean) => {
    setNotifications(prev => ({ ...prev, [key]: value }));
    toast({
      title: "Notification Setting Updated",
      description: `${key.replace(/([A-Z])/g, ' $1').trim()} ${value ? 'enabled' : 'disabled'}`,
    });
  };

  const feedbackByCategory = mockFeedback.reduce((acc, feedback) => {
    if (!acc[feedback.category]) {
      acc[feedback.category] = [];
    }
    acc[feedback.category].push(feedback);
    return acc;
  }, {} as Record<string, typeof mockFeedback>);

  const getAverageRating = (category: string) => {
    const items = feedbackByCategory[category] || [];
    if (items.length === 0) return 0;
    return items.reduce((sum, item) => sum + item.rating, 0) / items.length;
  };

  const categories = [
    { key: "staff", label: "Staff Feedback", icon: "👥" },
    { key: "location", label: "Location Feedback", icon: "📍" },
    { key: "event", label: "Event Feedback", icon: "🎉" },
    { key: "station", label: "Station Feedback", icon: "🏢" },
    { key: "environment", label: "Environment Feedback", icon: "🌍" },
    { key: "transport", label: "Transport Feedback", icon: "🚗" },
    { key: "canteen", label: "Canteen Feedback", icon: "🍽️" },
  ];

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Profile</h1>
          <p className="text-muted-foreground">Manage your company profile and settings</p>
        </div>
        <Badge className={`${roleInfo[currentRole].color} text-sm px-4 py-2`}>
          <Shield className="mr-2 h-4 w-4" />
          {roleInfo[currentRole].label}
        </Badge>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2 space-y-6">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <div>
                <CardTitle>Company Information</CardTitle>
                <CardDescription>Update your company details</CardDescription>
              </div>
              <Button 
                variant="outline" 
                size="sm"
                onClick={() => setIsEditing(!isEditing)}
              >
                <Edit2 className="mr-2 h-4 w-4" />
                {isEditing ? 'Cancel' : 'Edit'}
              </Button>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center gap-4">
                <Avatar className="h-20 w-20">
                  <AvatarFallback className="bg-primary text-2xl text-primary-foreground">
                    DC
                  </AvatarFallback>
                </Avatar>
                <div>
                  <Button variant="outline" size="sm">
                    Change Logo
                  </Button>
                  <p className="mt-1 text-xs text-muted-foreground">
                    PNG, JPG up to 2MB
                  </p>
                </div>
              </div>

              <Separator />

              <div className="grid gap-4 md:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="company-name">Company Name</Label>
                  <div className="relative">
                    <Building2 className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                    <Input 
                      id="company-name" 
                      className="pl-9" 
                      defaultValue="Acme Corporation" 
                      disabled={!isEditing}
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="company-email">Email</Label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                    <Input
                      id="company-email"
                      type="email"
                      className="pl-9"
                      defaultValue="contact@acme.com"
                      disabled={!isEditing}
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="company-phone">Phone</Label>
                  <div className="relative">
                    <Phone className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                    <Input
                      id="company-phone"
                      className="pl-9"
                      defaultValue="+1 (555) 123-4567"
                      disabled={!isEditing}
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="company-address">Address</Label>
                  <div className="relative">
                    <MapPin className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                    <Input
                      id="company-address"
                      className="pl-9"
                      defaultValue="123 Business St, City"
                      disabled={!isEditing}
                    />
                  </div>
                </div>
              </div>

              {isEditing && (
                <Button className="w-full md:w-auto" onClick={handleSaveProfile}>
                  <Save className="mr-2 h-4 w-4" />
                  Save Changes
                </Button>
              )}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Manager Feedback Summary</CardTitle>
              <CardDescription>View aggregated feedback from various categories</CardDescription>
            </CardHeader>
            <CardContent>
              <Accordion type="single" collapsible className="w-full">
                {categories.map((cat) => {
                  const avgRating = getAverageRating(cat.key);
                  const feedbackItems = feedbackByCategory[cat.key] || [];
                  
                  return (
                    <AccordionItem key={cat.key} value={cat.key}>
                      <AccordionTrigger>
                        <div className="flex items-center gap-3 w-full">
                          <span className="text-2xl">{cat.icon}</span>
                          <div className="flex-1 text-left">
                            <div className="font-medium">{cat.label}</div>
                            <div className="flex items-center gap-2 text-sm text-muted-foreground">
                              <div className="flex items-center">
                                {[...Array(5)].map((_, i) => (
                                  <Star
                                    key={i}
                                    className={`h-3 w-3 ${
                                      i < Math.round(avgRating)
                                        ? "fill-warning text-warning"
                                        : "text-muted"
                                    }`}
                                  />
                                ))}
                              </div>
                              <span>{avgRating.toFixed(1)} avg</span>
                              <span>•</span>
                              <span>{feedbackItems.length} reviews</span>
                            </div>
                          </div>
                        </div>
                      </AccordionTrigger>
                      <AccordionContent>
                        <div className="space-y-3 pt-2">
                          {feedbackItems.length > 0 ? (
                            feedbackItems.map((item) => (
                              <div key={item.id} className="rounded-lg border border-border p-3">
                                <div className="flex items-center justify-between mb-2">
                                  <div className="flex items-center gap-1">
                                    {[...Array(5)].map((_, i) => (
                                      <Star
                                        key={i}
                                        className={`h-3 w-3 ${
                                          i < item.rating
                                            ? "fill-warning text-warning"
                                            : "text-muted"
                                        }`}
                                      />
                                    ))}
                                  </div>
                                  <span className="text-xs text-muted-foreground">{item.date}</span>
                                </div>
                                <p className="text-sm">{item.comment}</p>
                              </div>
                            ))
                          ) : (
                            <p className="text-sm text-muted-foreground">No feedback yet</p>
                          )}
                        </div>
                      </AccordionContent>
                    </AccordionItem>
                  );
                })}
              </Accordion>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Notification Settings</CardTitle>
              <CardDescription>Manage how you receive notifications</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label>Shift Confirmations</Label>
                  <p className="text-sm text-muted-foreground">
                    Get notified when staff confirm shifts
                  </p>
                </div>
                <Switch 
                  checked={notifications.shiftConfirmations}
                  onCheckedChange={(value) => handleNotificationChange('shiftConfirmations', value)}
                />
              </div>

              <Separator />

              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label>Late Arrivals</Label>
                  <p className="text-sm text-muted-foreground">
                    Alert when staff are running late
                  </p>
                </div>
                <Switch 
                  checked={notifications.lateArrivals}
                  onCheckedChange={(value) => handleNotificationChange('lateArrivals', value)}
                />
              </div>

              <Separator />

              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label>Invoice Reminders</Label>
                  <p className="text-sm text-muted-foreground">
                    Reminders for pending invoices
                  </p>
                </div>
                <Switch 
                  checked={notifications.invoiceReminders}
                  onCheckedChange={(value) => handleNotificationChange('invoiceReminders', value)}
                />
              </div>

              <Separator />

              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label>Weekly Reports</Label>
                  <p className="text-sm text-muted-foreground">
                    Receive weekly performance summaries
                  </p>
                </div>
                <Switch 
                  checked={notifications.weeklyReports}
                  onCheckedChange={(value) => handleNotificationChange('weeklyReports', value)}
                />
              </div>

              <Separator />

              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label>Send Attendance Emails</Label>
                  <p className="text-sm text-muted-foreground">
                    Automatically send attendance reports via email
                  </p>
                </div>
                <Switch 
                  checked={notifications.sendAttendanceEmails}
                  onCheckedChange={(value) => handleNotificationChange('sendAttendanceEmails', value)}
                />
              </div>

              <Separator />

              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label>Send Invoice Emails</Label>
                  <p className="text-sm text-muted-foreground">
                    Automatically send invoice notifications via email
                  </p>
                </div>
                <Switch 
                  checked={notifications.sendInvoiceEmails}
                  onCheckedChange={(value) => handleNotificationChange('sendInvoiceEmails', value)}
                />
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Users className="h-5 w-5" />
                Role & Permissions
              </CardTitle>
              <CardDescription>Your current role and access level</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label className="text-sm text-muted-foreground">Current Role</Label>
                <Select value={currentRole} onValueChange={(value: UserRole) => {
                  setCurrentRole(value);
                  toast({
                    title: "Role Changed (Demo)",
                    description: `Now viewing as ${roleInfo[value].label}`,
                  });
                }}>
                  <SelectTrigger className="mt-2">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="main_manager">Main Manager</SelectItem>
                    <SelectItem value="admin">Admin</SelectItem>
                    <SelectItem value="others">Staff</SelectItem>
                  </SelectContent>
                </Select>
                <p className="text-sm text-muted-foreground mt-2">
                  {roleInfo[currentRole].description}
                </p>
              </div>

              <Separator />

              <div>
                <Label className="text-sm font-semibold mb-3 block">Permissions</Label>
                <div className="space-y-2">
                  {roleInfo[currentRole].permissions.map((permission, index) => (
                    <div key={index} className="flex items-start gap-2">
                      <CheckCircle className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" />
                      <span className="text-sm">{permission}</span>
                    </div>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Quick Stats</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <p className="text-sm text-muted-foreground">Account Type</p>
                <p className="text-lg font-semibold">Employer Pro</p>
              </div>
              <Separator />
              <div>
                <p className="text-sm text-muted-foreground">Member Since</p>
                <p className="text-lg font-semibold">January 2025</p>
              </div>
              <Separator />
              <div>
                <p className="text-sm text-muted-foreground">Total Staff Hired</p>
                <p className="text-lg font-semibold">47</p>
              </div>
              <Separator />
              <div>
                <p className="text-sm text-muted-foreground">Total Shifts</p>
                <p className="text-lg font-semibold">324</p>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Security</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <Button variant="outline" className="w-full justify-start">
                <Lock className="mr-2 h-4 w-4" />
                Change Password
              </Button>
              <Button variant="outline" className="w-full justify-start">
                <Bell className="mr-2 h-4 w-4" />
                Two-Factor Auth
              </Button>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Contact Support</CardTitle>
              <CardDescription>Get in touch with us</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              <Button 
                variant="outline" 
                className="w-full justify-start"
                onClick={() => window.open('https://wa.me/1234567890', '_blank')}
              >
                <PhoneCall className="mr-2 h-4 w-4 text-green-600" />
                WhatsApp
              </Button>
              <Button 
                variant="outline" 
                className="w-full justify-start"
                onClick={() => {
                  toast({
                    title: "Chat Support",
                    description: "Opening chat support...",
                  });
                }}
              >
                <MessageCircle className="mr-2 h-4 w-4 text-primary" />
                Chat with Us
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
