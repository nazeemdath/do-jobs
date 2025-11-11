import { useState } from "react";
import { Building2, Mail, Phone, Upload, Settings, LogOut, CheckCircle, Clock, Award, Globe } from "lucide-react";
import { useAuth } from "@/contexts/AuthContext";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { Progress } from "@/components/ui/progress";
import { DocumentUploadCard } from "@/components/DocumentUploadCard";
import { toast } from "sonner";

const ServiceProviderProfile = () => {
  const { signOut } = useAuth();
  const [profileCompletion] = useState(45);
  
  const [companyInfo, setCompanyInfo] = useState({
    companyName: "ABC Cleaning Services Pte Ltd",
    businessReg: "202301234A",
    companySize: "11-50",
    yearEstablished: "2020",
    website: "www.abccleaning.sg",
    contactPerson: "John Tan",
    contactPhone: "+65 9123 4567",
  });

  const [serviceCategories, setServiceCategories] = useState<string[]>(["cleaning", "pest-control"]);
  const [description, setDescription] = useState("Professional cleaning services for commercial and residential properties.");

  const categories = [
    { id: "cleaning", label: "Cleaning Services" },
    { id: "pest-control", label: "Pest Control" },
    { id: "maintenance", label: "Maintenance" },
    { id: "security", label: "Security" },
    { id: "landscaping", label: "Landscaping" },
    { id: "hvac", label: "HVAC" },
    { id: "plumbing", label: "Plumbing" },
    { id: "electrical", label: "Electrical" },
  ];

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-5xl mx-auto p-4 md:p-6 lg:p-8 space-y-6">
        {/* Header */}
        <div className="bg-gradient-to-r from-primary to-accent text-primary-foreground p-6 rounded-2xl">
          <div className="flex items-center justify-between">
            <div className="flex-1">
              <h1 className="text-3xl font-bold mb-2">Company Profile</h1>
              <p className="text-primary-foreground/80 mb-4">Manage your business information and documents</p>
              <div className="space-y-2">
                <div className="flex items-center justify-between text-sm">
                  <span className="font-medium">Profile Completion</span>
                  <span className="font-bold">{profileCompletion}%</span>
                </div>
                <Progress value={profileCompletion} className="h-2 bg-primary-foreground/20" />
              </div>
            </div>
            <Badge className="bg-green-600 text-white">
              <CheckCircle className="h-3 w-3 mr-1" />
              Verified
            </Badge>
          </div>
        </div>

        {/* Company Information */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Building2 className="h-5 w-5 text-primary" />
              Company Information
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <Label>Company Name</Label>
                <Input value={companyInfo.companyName} readOnly />
              </div>
              <div>
                <Label>Business Registration</Label>
                <Input value={companyInfo.businessReg} readOnly />
              </div>
              <div>
                <Label>Company Size</Label>
                <Select value={companyInfo.companySize}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="1-10">1-10 employees</SelectItem>
                    <SelectItem value="11-50">11-50 employees</SelectItem>
                    <SelectItem value="51-200">51-200 employees</SelectItem>
                    <SelectItem value="200+">200+ employees</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label>Year Established</Label>
                <Input value={companyInfo.yearEstablished} />
              </div>
              <div>
                <Label>Website</Label>
                <Input value={companyInfo.website} placeholder="www.yourcompany.com" />
              </div>
              <div>
                <Label>Contact Person</Label>
                <Input value={companyInfo.contactPerson} />
              </div>
            </div>
            <div>
              <Label>Company Description</Label>
              <Textarea value={description} onChange={(e) => setDescription(e.target.value)} rows={4} />
            </div>
          </CardContent>
        </Card>

        {/* Service Categories */}
        <Card>
          <CardHeader>
            <CardTitle>Service Categories</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
              {categories.map((cat) => (
                <div key={cat.id} className="flex items-center space-x-2">
                  <Checkbox
                    id={cat.id}
                    checked={serviceCategories.includes(cat.id)}
                    onCheckedChange={(checked) => {
                      if (checked) {
                        setServiceCategories([...serviceCategories, cat.id]);
                      } else {
                        setServiceCategories(serviceCategories.filter(c => c !== cat.id));
                      }
                    }}
                  />
                  <Label htmlFor={cat.id} className="cursor-pointer">{cat.label}</Label>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Documents */}
        <div className="space-y-4">
          <h2 className="text-xl font-bold">Business Documents</h2>
          <DocumentUploadCard
            label="Business Registration Document"
            description="Upload your company registration certificate"
            required
            status="verified"
            fileName="business-registration.pdf"
          />
          <DocumentUploadCard
            label="Business License"
            description="Upload your business operating license"
            required
            status="verified"
            fileName="business-license.pdf"
            expiryDate="2025-12-31"
          />
        </div>

        {/* Actions */}
        <div className="flex gap-4">
          <Button className="flex-1" onClick={() => toast.success("Profile saved!")}>
            Save Changes
          </Button>
          <Button variant="outline" onClick={signOut}>
            <LogOut className="h-4 w-4 mr-2" />
            Sign Out
          </Button>
        </div>
      </div>
    </div>
  );
};

export default ServiceProviderProfile;
