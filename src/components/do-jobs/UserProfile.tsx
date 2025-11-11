import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { 
  User, Mail, Phone, MapPin, Star, Award, 
  Briefcase, TrendingUp, Clock, Bell, Shield, 
  FileText, LogOut, Edit 
} from "lucide-react";

export default function UserProfile() {
  const user = {
    name: "Dev Worker",
    title: "Event Staff & Retail Specialist",
    email: "dev@example.com",
    phone: "+65 9876 5432",
    location: "Singapore",
    rating: 4.8,
    jobsCompleted: 42,
    onTimePercentage: 98,
    avgRating: 4.8,
    skills: ["Event Management", "Customer Service", "Food Handling", "Inventory"],
    certifications: ["Food Safety", "First Aid", "Forklift License"],
  };

  return (
    <div className="space-y-6">
      {/* Profile Header */}
      <Card className="border-0 shadow-xl bg-gradient-to-br from-purple-600 via-purple-700 to-purple-800 text-white overflow-hidden relative">
        <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -mr-32 -mt-32" />
        <CardContent className="pt-8 pb-6 relative">
          <div className="flex items-start gap-4 mb-6">
            <Avatar className="h-24 w-24 border-4 border-white/20">
              <AvatarFallback className="text-3xl font-bold bg-gradient-to-br from-purple-400 to-purple-600">
                {user.name.split(' ').map(n => n[0]).join('')}
              </AvatarFallback>
            </Avatar>
            <div className="flex-1">
              <h2 className="text-2xl font-bold mb-1">{user.name}</h2>
              <p className="text-sm text-purple-100 mb-3">{user.title}</p>
              <div className="flex items-center gap-2">
                <div className="flex items-center gap-1 bg-white/20 backdrop-blur-sm px-3 py-1 rounded-full">
                  <Star className="h-4 w-4 fill-yellow-300 text-yellow-300" />
                  <span className="font-semibold">{user.rating}</span>
                </div>
                <Badge className="bg-white/20 backdrop-blur-sm border-white/30">
                  <Award className="h-3 w-3 mr-1" />
                  Top Performer
                </Badge>
              </div>
            </div>
            <Button
              variant="ghost"
              size="sm"
              className="text-white hover:bg-white/20"
            >
              <Edit className="h-4 w-4 mr-2" />
              Edit Profile
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="border-0 shadow-lg bg-gradient-to-br from-blue-50 to-white">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground mb-1">Jobs Done</p>
                <p className="text-3xl font-bold text-blue-700">{user.jobsCompleted}</p>
              </div>
              <div className="h-14 w-14 rounded-2xl bg-gradient-to-br from-blue-600 to-blue-700 flex items-center justify-center">
                <Briefcase className="h-7 w-7 text-white" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border-0 shadow-lg bg-gradient-to-br from-green-50 to-white">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground mb-1">Avg Rating</p>
                <p className="text-3xl font-bold text-green-700">{user.avgRating}</p>
              </div>
              <div className="h-14 w-14 rounded-2xl bg-gradient-to-br from-green-600 to-green-700 flex items-center justify-center">
                <TrendingUp className="h-7 w-7 text-white" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border-0 shadow-lg bg-gradient-to-br from-orange-50 to-white">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground mb-1">On-Time</p>
                <p className="text-3xl font-bold text-orange-700">{user.onTimePercentage}%</p>
              </div>
              <div className="h-14 w-14 rounded-2xl bg-gradient-to-br from-orange-600 to-orange-700 flex items-center justify-center">
                <Clock className="h-7 w-7 text-white" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Contact Information */}
      <Card className="border-0 shadow-lg">
        <CardHeader>
          <CardTitle className="text-xl flex items-center gap-2">
            <User className="h-5 w-5 text-purple-600" />
            Contact Information
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center gap-3 p-3 rounded-xl bg-gradient-to-r from-gray-50 to-white">
            <div className="h-10 w-10 rounded-xl bg-gradient-to-br from-purple-100 to-purple-200 flex items-center justify-center">
              <Mail className="h-5 w-5 text-purple-700" />
            </div>
            <div>
              <p className="text-xs text-muted-foreground">Email</p>
              <p className="font-medium">{user.email}</p>
            </div>
          </div>

          <div className="flex items-center gap-3 p-3 rounded-xl bg-gradient-to-r from-gray-50 to-white">
            <div className="h-10 w-10 rounded-xl bg-gradient-to-br from-blue-100 to-blue-200 flex items-center justify-center">
              <Phone className="h-5 w-5 text-blue-700" />
            </div>
            <div>
              <p className="text-xs text-muted-foreground">Phone</p>
              <p className="font-medium">{user.phone}</p>
            </div>
          </div>

          <div className="flex items-center gap-3 p-3 rounded-xl bg-gradient-to-r from-gray-50 to-white">
            <div className="h-10 w-10 rounded-xl bg-gradient-to-br from-green-100 to-green-200 flex items-center justify-center">
              <MapPin className="h-5 w-5 text-green-700" />
            </div>
            <div>
              <p className="text-xs text-muted-foreground">Location</p>
              <p className="font-medium">{user.location}</p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Skills & Certifications */}
      <Card className="border-0 shadow-lg">
        <CardHeader>
          <CardTitle className="text-xl flex items-center gap-2">
            <Award className="h-5 w-5 text-purple-600" />
            Skills & Certifications
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <p className="text-sm font-medium mb-3">Skills</p>
            <div className="flex flex-wrap gap-2">
              {user.skills.map((skill) => (
                <Badge key={skill} className="bg-gradient-to-r from-purple-100 to-purple-200 text-purple-700 border-0">
                  {skill}
                </Badge>
              ))}
            </div>
          </div>

          <div>
            <p className="text-sm font-medium mb-3">Certifications</p>
            <div className="flex flex-wrap gap-2">
              {user.certifications.map((cert) => (
                <Badge key={cert} className="bg-gradient-to-r from-green-100 to-green-200 text-green-700 border-0">
                  <Award className="h-3 w-3 mr-1" />
                  {cert}
                </Badge>
              ))}
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Settings */}
      <Card className="border-0 shadow-lg">
        <CardHeader>
          <CardTitle className="text-xl">Settings</CardTitle>
        </CardHeader>
        <CardContent className="space-y-2">
          <Button variant="ghost" className="w-full justify-start h-14 text-base hover:bg-purple-50">
            <Bell className="h-5 w-5 mr-3 text-purple-600" />
            Notifications
          </Button>
          <Button variant="ghost" className="w-full justify-start h-14 text-base hover:bg-purple-50">
            <Shield className="h-5 w-5 mr-3 text-purple-600" />
            Privacy & Security
          </Button>
          <Button variant="ghost" className="w-full justify-start h-14 text-base hover:bg-purple-50">
            <FileText className="h-5 w-5 mr-3 text-purple-600" />
            Documents
          </Button>
          <Button variant="ghost" className="w-full justify-start h-14 text-base text-red-600 hover:bg-red-50">
            <LogOut className="h-5 w-5 mr-3" />
            Log Out
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
