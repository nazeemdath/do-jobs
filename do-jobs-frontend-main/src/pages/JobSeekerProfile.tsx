import { useState, useRef, useEffect } from "react";
import { User, Mail, Phone, MapPin, Briefcase, GraduationCap, Upload, Settings, LogOut, Trash2, FileText, Calendar, AlertCircle, CheckCircle, Clock, XCircle, Heart, ChevronDown, Award, Link2, Car, Users, Folder, Star, BookOpen, TrendingUp, Download, Eye, Shield, QrCode } from "lucide-react";
import { useAuth } from "@/contexts/AuthContext";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Badge } from "@/components/ui/badge";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Dialog, DialogContent, DialogTrigger } from "@/components/ui/dialog";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Switch } from "@/components/ui/switch";
import { toast } from "sonner";
import SignatureCanvas from "react-signature-canvas";
import { DigitalUserID } from "@/components/profile/DigitalUserID";

type ProfileStatus = "pending" | "submitted" | "verified" | "expired";

const Profile = () => {
  const { signOut } = useAuth();
  const signatureRef = useRef<SignatureCanvas>(null);
  
  // Profile Picture
  const [profilePicture, setProfilePicture] = useState<string | null>(null);
  
  // Basic Info (auto-fetched from registration)
  const [basicInfo] = useState({
    name: "Sarah Johnson",
    contactNum: "+65 9123 4567",
    whatsappNum: "+65 9123 4567",
    email: "sarah.johnson@email.com",
  });

  const [sameAsContact, setSameAsContact] = useState(true);
  const [whatsappNum, setWhatsappNum] = useState(basicInfo.whatsappNum);

  // Personal Details
  const [personalDetails, setPersonalDetails] = useState({
    fullNameAsPerNric: "Sarah Johnson",
    gender: "female",
    dateOfBirth: "1995-06-15",
    nationality: "Singaporean",
    race: "Chinese",
    address: {
      zipcode: "123456",
      street: "Orchard Road",
      blockNo: "123",
      city: "Singapore",
      unitNum: "#12-34",
    },
    emergencyContact: {
      name: "John Johnson",
      relation: "Father",
      contact: "+65 9876 5432",
    },
    residentialStatus: "singaporean",
    nricNo: "S1234567A",
  });

  // Document Uploads & Expiry Dates
  const [documents, setDocuments] = useState({
    nricFront: null as File | null,
    nricBack: null as File | null,
    studentPass: null as File | null,
    collegeCard: null as File | null,
    schoolOfferLetter: null as File | null,
    ltvp: null as File | null,
    ploc: null as File | null,
  });

  const [studentPassExpiry, setStudentPassExpiry] = useState("2025-12-31");
  const [plocExpiry, setPlocExpiry] = useState("2024-10-01"); // This one is expired
  const [selectedCollege, setSelectedCollege] = useState("");

  const colleges = [
    "National University of Singapore",
    "Nanyang Technological University",
    "Singapore Management University",
    "Singapore Institute of Technology",
    "Singapore University of Technology and Design",
  ];

  // Bank Details
  const [bankDetails, setBankDetails] = useState({
    paynowNum: "+65 9123 4567",
    accountNum: "123-456789-0",
    bankName: "DBS Bank",
  });

  // Languages
  const [languages, setLanguages] = useState(["english", "chinese"]);
  
  // Medical & Criminal
  const [hasCriminalRecord, setHasCriminalRecord] = useState<"yes" | "no">("no");
  const [criminalRecordDetails, setCriminalRecordDetails] = useState("");
  const [hasMedicalCondition, setHasMedicalCondition] = useState<"yes" | "no">("no");
  const [medicalConditionDetails, setMedicalConditionDetails] = useState("");

  // Authorizations
  const [authorizeBackgroundCheck, setAuthorizeBackgroundCheck] = useState(false);
  const [agreeTerms, setAgreeTerms] = useState(false);

  // Bio & Resume
  const [bio, setBio] = useState("Experienced retail and customer service professional seeking flexible opportunities.");
  const [resume, setResume] = useState<File | null>(null);

  // Job Preferences
  const [jobPreferences, setJobPreferences] = useState({
    expectedSalary: "$15-20/hour",
    roles: "Retail, Food & Beverage, Customer Service",
    startingDate: "2024-11-01",
  });

  // Job Types Looking For
  const [jobTypesLookingFor, setJobTypesLookingFor] = useState<string[]>(["part-time", "work-from-home"]);
  
  // Digital ID Dialog
  const [showDigitalID, setShowDigitalID] = useState(false);
  
  // Full-Time Jobs Only Toggle
  const [fullTimeJobsOnly, setFullTimeJobsOnly] = useState(false);
  
  // Mock verification statuses
  const [verificationStatus] = useState({
    personalDetailsVerified: true,
    emailVerified: true,
  });

  // Skills
  const [skills] = useState([
    "Customer Service",
    "Cash Handling",
    "Inventory Management",
    "Team Leadership",
    "Point of Sale Systems",
    "Problem Solving",
  ]);

  // Education
  const [education] = useState([
    {
      degree: "Bachelor of Business Administration",
      institution: "State University",
      year: "2020",
    },
    {
      degree: "High School Diploma",
      institution: "Central High School",
      year: "2016",
    },
  ]);

  // Work Experience
  const [workExperience] = useState([
    {
      position: "Senior Sales Associate",
      company: "Retail Store XYZ",
      period: "2020 - Present",
      description: "Led team of 5 sales associates, managed inventory and customer relations",
    },
    {
      position: "Sales Associate",
      company: "Fashion Boutique ABC",
      period: "2018 - 2020",
      description: "Provided excellent customer service and achieved top sales performance",
    },
  ]);

  // Certifications
  const [certifications] = useState([
    {
      name: "Food Safety Certification",
      issuer: "Singapore Food Agency",
      expiry: "2025-12-31",
    },
  ]);

  // References
  const [references] = useState([
    {
      name: "John Doe",
      position: "Store Manager",
      company: "Retail Store XYZ",
      contact: "+65 9123 0000",
      email: "john.doe@retailxyz.com",
    },
  ]);

  // Availability & Schedule
  const [availability, setAvailability] = useState({
    startDate: "2024-11-01",
    workDays: ["monday", "tuesday", "wednesday", "thursday", "friday"],
    preferredShift: "flexible",
    hoursPerWeek: "20-30",
  });

  // Transportation
  const [transportation, setTransportation] = useState({
    method: "public",
    hasLicense: false,
    hasVehicle: false,
    willingToTravel: true,
  });

  // Professional Links
  const [professionalLinks, setProfessionalLinks] = useState({
    linkedin: "",
    portfolio: "",
    github: "",
  });

  // Portfolio Projects
  const [projects] = useState([
    {
      title: "Customer Service Excellence",
      description: "Implemented new customer service protocols that increased satisfaction by 25%",
      date: "2023",
    },
  ]);

  // Training & Certificates
  const [trainingCourses] = useState([
    {
      id: "1",
      title: "Food Safety & Hygiene Level 1",
      provider: "SkillsFuture",
      status: "completed",
      progress: 100,
      startDate: "2024-01-15",
      completedDate: "2024-02-20",
      certificate: true,
      duration: "8 hours",
      description: "Basic food safety practices and hygiene standards"
    },
    {
      id: "2",
      title: "Customer Service Excellence",
      provider: "NTUC LearningHub",
      status: "in-progress",
      progress: 65,
      startDate: "2024-09-01",
      completedDate: null,
      certificate: false,
      duration: "12 hours",
      description: "Advanced customer service techniques and communication"
    },
    {
      id: "3",
      title: "Basic Barista Skills",
      provider: "WSQ Certified",
      status: "completed",
      progress: 100,
      startDate: "2024-06-01",
      completedDate: "2024-07-15",
      certificate: true,
      duration: "16 hours",
      description: "Coffee preparation, espresso machines, latte art basics"
    },
    {
      id: "4",
      title: "First Aid & CPR Certification",
      provider: "Singapore Red Cross",
      status: "available",
      progress: 0,
      startDate: null,
      completedDate: null,
      certificate: false,
      duration: "6 hours",
      description: "Emergency response and basic life support"
    },
  ]);

  const [uploadedCertificates, setUploadedCertificates] = useState([
    {
      id: "1",
      name: "Food Safety Certificate",
      issuer: "Singapore Food Agency",
      issueDate: "2024-02-20",
      expiryDate: "2027-02-20",
      file: null,
      status: "valid"
    },
    {
      id: "2",
      name: "Barista Certification",
      issuer: "WSQ",
      issueDate: "2024-07-15",
      expiryDate: "2026-07-15",
      file: null,
      status: "valid"
    },
    {
      id: "3",
      name: "Retail Management Certificate",
      issuer: "Singapore Retail Association",
      issueDate: "2023-03-10",
      expiryDate: "2024-03-10",
      file: null,
      status: "expired"
    }
  ]);

  const [achievements] = useState([
    { id: "1", name: "Quick Learner", description: "Completed 3 courses in 6 months", icon: "⚡" },
    { id: "2", name: "Perfect Attendance", description: "100% attendance in all training", icon: "🎯" },
    { id: "3", name: "Top Performer", description: "Scored above 90% in all assessments", icon: "🏆" },
  ]);

  // Calculate status based on expiry dates
  const calculateStatus = (): ProfileStatus => {
    const today = new Date();
    
    if (personalDetails.residentialStatus === "student") {
      const expiryDate = new Date(studentPassExpiry);
      if (expiryDate < today) return "expired";
    }
    
    if (personalDetails.residentialStatus === "ltvp") {
      const expiryDate = new Date(plocExpiry);
      if (expiryDate < today) return "expired";
    }

    // Mock logic: if all required fields are filled and authorized
    if (authorizeBackgroundCheck && agreeTerms) {
      return "verified";
    } else if (personalDetails.fullNameAsPerNric && personalDetails.nricNo) {
      return "submitted";
    }
    
    return "pending";
  };

  const [profileStatus, setProfileStatus] = useState<ProfileStatus>(calculateStatus());

  // Calculate profile completion percentage
  const calculateProfileCompletion = (): number => {
    let completed = 0;
    let total = 10; // Total sections to complete

    // Personal Details
    if (profilePicture) completed++;
    if (personalDetails.fullNameAsPerNric && personalDetails.nricNo) completed++;
    if (personalDetails.address.zipcode && personalDetails.address.street) completed++;
    
    // Documents based on residential status
    if (personalDetails.residentialStatus === "singaporean" || personalDetails.residentialStatus === "pr") {
      if (documents.nricFront && documents.nricBack) completed++;
    } else if (personalDetails.residentialStatus === "student") {
      if (documents.studentPass && documents.collegeCard && documents.schoolOfferLetter) completed++;
    } else if (personalDetails.residentialStatus === "ltvp") {
      if (documents.ltvp && documents.ploc) completed++;
    } else {
      completed++; // No documents required
    }

    // Bank Details
    if (bankDetails.accountNum && bankDetails.bankName) completed++;
    
    // Languages
    if (languages.length > 0) completed++;
    
    // Bio & Resume
    if (bio) completed++;
    if (resume) completed++;
    
    // Authorizations
    if (authorizeBackgroundCheck && agreeTerms) completed++;
    
    // Signature
    if (signatureRef.current && !signatureRef.current.isEmpty()) completed++;

    return Math.round((completed / total) * 100);
  };

  const [profileCompletion, setProfileCompletion] = useState(calculateProfileCompletion());

  // Update status and completion when relevant fields change
  useEffect(() => {
    setProfileStatus(calculateStatus());
    setProfileCompletion(calculateProfileCompletion());
  }, [studentPassExpiry, plocExpiry, authorizeBackgroundCheck, agreeTerms, personalDetails, documents, bankDetails, languages, bio, resume, profilePicture]);

  const getStatusBadge = (status: ProfileStatus) => {
    const statusConfig = {
      pending: { icon: Clock, color: "bg-yellow-500", text: "Pending" },
      submitted: { icon: AlertCircle, color: "bg-blue-500", text: "Submitted" },
      verified: { icon: CheckCircle, color: "bg-green-500", text: "Verified" },
      expired: { icon: XCircle, color: "bg-red-500", text: "Expired" },
    };

    const config = statusConfig[status];
    const Icon = config.icon;

    return (
      <Badge className={`${config.color} text-white`}>
        <Icon className="h-3 w-3 mr-1" />
        {config.text}
      </Badge>
    );
  };

  const handleProfilePictureUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setProfilePicture(reader.result as string);
        toast.success("Profile picture uploaded!");
      };
      reader.readAsDataURL(file);
    }
  };

  const handleDocumentUpload = (docType: keyof typeof documents) => (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setDocuments({ ...documents, [docType]: file });
      toast.success(`${docType} uploaded!`);
    }
  };

  const handleSubmit = () => {
    if (!authorizeBackgroundCheck || !agreeTerms) {
      toast.error("Please complete all required authorizations");
      return;
    }
    toast.success("Profile submitted successfully!");
  };

  const clearSignature = () => {
    signatureRef.current?.clear();
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-5xl mx-auto p-4 md:p-6 lg:p-8 space-y-6">
        {/* Header */}
        <div className="bg-gradient-to-r from-primary to-accent text-primary-foreground p-6 rounded-2xl">
          <div className="flex items-center justify-between">
            <div className="flex-1">
              <div className="flex items-center gap-3 mb-2">
                <h1 className="text-3xl font-bold">My Profile</h1>
                <Dialog open={showDigitalID} onOpenChange={setShowDigitalID}>
                  <DialogTrigger asChild>
                    <Button 
                      variant="ghost" 
                      size="icon" 
                      className="h-8 w-8 rounded-full bg-primary-foreground/10 hover:bg-primary-foreground/20 text-primary-foreground"
                    >
                      <QrCode className="h-4 w-4" />
                    </Button>
                  </DialogTrigger>
                  <DialogContent className="max-w-md">
                    <DigitalUserID
                      userId="DOER-SJ2024-8547"
                      userName={basicInfo.name}
                      memberSince="Nov 2024"
                      verificationStatus={profileStatus === "verified" ? "verified" : profileStatus === "submitted" ? "pending" : "unverified"}
                      profilePicture={profilePicture}
                    />
                  </DialogContent>
                </Dialog>
              </div>
              <p className="text-primary-foreground/80 mb-4">Manage your personal information and documents</p>
              
              {/* Profile Completion */}
              <div className="space-y-2">
                <div className="flex items-center justify-between text-sm">
                  <span className="font-medium">Profile Completion</span>
                  <span className="font-bold">{profileCompletion}%</span>
                </div>
                <Progress value={profileCompletion} className="h-2 bg-primary-foreground/20" />
              </div>
            </div>
            <div className="ml-4">
              {getStatusBadge(profileStatus)}
            </div>
          </div>
        </div>

        {/* Job Types I'm Looking For - Standalone */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Briefcase className="h-5 w-5 text-primary" />
              Job Types I'm Looking For
            </CardTitle>
            <CardDescription>
              Select the types of jobs you're interested in. Some require verification to unlock.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Part-Time */}
              <div className="group relative overflow-hidden border-2 border-border rounded-xl p-4 hover:border-primary transition-all cursor-pointer">
                <div className="flex items-start gap-3">
                  <Checkbox
                    id="job-type-part-time"
                    checked={jobTypesLookingFor.includes("part-time")}
                    onCheckedChange={(checked) => {
                      if (checked) {
                        setJobTypesLookingFor([...jobTypesLookingFor, "part-time"]);
                        toast.success("Part-time jobs added to your preferences");
                      } else {
                        setJobTypesLookingFor(jobTypesLookingFor.filter((type) => type !== "part-time"));
                        toast.info("Part-time jobs removed from preferences");
                      }
                    }}
                    className="mt-1"
                  />
                  <label htmlFor="job-type-part-time" className="flex-1 cursor-pointer space-y-2">
                    <div className="flex items-center justify-between">
                      <h3 className="font-semibold text-base">Part-Time Jobs</h3>
                      {verificationStatus.personalDetailsVerified ? (
                        <Badge variant="outline" className="text-green-600 border-green-600">
                          <CheckCircle className="h-3 w-3 mr-1" />
                          Verified
                        </Badge>
                      ) : (
                        <Badge variant="outline" className="text-yellow-600 border-yellow-600">
                          <AlertCircle className="h-3 w-3 mr-1" />
                          Needs Verification
                        </Badge>
                      )}
                    </div>
                    <p className="text-sm text-muted-foreground">
                      Flexible hours, ideal for students and those with other commitments
                    </p>
                    {!verificationStatus.personalDetailsVerified && (
                      <div className="text-xs text-yellow-600 bg-yellow-50 dark:bg-yellow-950/20 p-2 rounded flex items-start gap-2">
                        <AlertCircle className="h-3 w-3 mt-0.5 flex-shrink-0" />
                        <span>Personal details verification required</span>
                      </div>
                    )}
                  </label>
                </div>
              </div>

              {/* Full-Time */}
              <div className="group relative overflow-hidden border-2 border-border rounded-xl p-4 hover:border-primary transition-all cursor-pointer">
                <div className="flex items-start gap-3">
                  <Checkbox
                    id="job-type-full-time"
                    checked={jobTypesLookingFor.includes("full-time")}
                    onCheckedChange={(checked) => {
                      if (checked) {
                        setJobTypesLookingFor([...jobTypesLookingFor, "full-time"]);
                        toast.success("Full-time jobs added to your preferences");
                      } else {
                        setJobTypesLookingFor(jobTypesLookingFor.filter((type) => type !== "full-time"));
                        toast.info("Full-time jobs removed from preferences");
                      }
                    }}
                    className="mt-1"
                  />
                  <label htmlFor="job-type-full-time" className="flex-1 cursor-pointer space-y-2">
                    <div className="flex items-center justify-between">
                      <h3 className="font-semibold text-base">Full-Time Jobs</h3>
                      {verificationStatus.emailVerified ? (
                        <Badge variant="outline" className="text-green-600 border-green-600">
                          <CheckCircle className="h-3 w-3 mr-1" />
                          Verified
                        </Badge>
                      ) : (
                        <Badge variant="outline" className="text-yellow-600 border-yellow-600">
                          <AlertCircle className="h-3 w-3 mr-1" />
                          Needs Verification
                        </Badge>
                      )}
                    </div>
                    <p className="text-sm text-muted-foreground">
                      Permanent positions with full benefits and career growth
                    </p>
                    {!verificationStatus.emailVerified && (
                      <div className="text-xs text-yellow-600 bg-yellow-50 dark:bg-yellow-950/20 p-2 rounded flex items-start gap-2">
                        <AlertCircle className="h-3 w-3 mt-0.5 flex-shrink-0" />
                        <span>Email verification required</span>
                      </div>
                    )}
                  </label>
                </div>
              </div>

              {/* Work From Home */}
              <div className="group relative overflow-hidden border-2 border-border rounded-xl p-4 hover:border-primary transition-all cursor-pointer">
                <div className="flex items-start gap-3">
                  <Checkbox
                    id="job-type-wfh"
                    checked={jobTypesLookingFor.includes("work-from-home")}
                    onCheckedChange={(checked) => {
                      if (checked) {
                        setJobTypesLookingFor([...jobTypesLookingFor, "work-from-home"]);
                        toast.success("Work from home jobs added to your preferences");
                      } else {
                        setJobTypesLookingFor(jobTypesLookingFor.filter((type) => type !== "work-from-home"));
                        toast.info("Work from home jobs removed from preferences");
                      }
                    }}
                    className="mt-1"
                  />
                  <label htmlFor="job-type-wfh" className="flex-1 cursor-pointer space-y-2">
                    <div className="flex items-center justify-between">
                      <h3 className="font-semibold text-base">Work From Home</h3>
                      <Badge variant="outline" className="text-blue-600 border-blue-600">
                        <CheckCircle className="h-3 w-3 mr-1" />
                        Ready to Apply
                      </Badge>
                    </div>
                    <p className="text-sm text-muted-foreground">
                      Remote opportunities you can do from anywhere
                    </p>
                  </label>
                </div>
              </div>

              {/* Others */}
              <div className="group relative overflow-hidden border-2 border-border rounded-xl p-4 hover:border-primary transition-all cursor-pointer">
                <div className="flex items-start gap-3">
                  <Checkbox
                    id="job-type-others"
                    checked={jobTypesLookingFor.includes("others")}
                    onCheckedChange={(checked) => {
                      if (checked) {
                        setJobTypesLookingFor([...jobTypesLookingFor, "others"]);
                        toast.success("Other job types added to your preferences");
                      } else {
                        setJobTypesLookingFor(jobTypesLookingFor.filter((type) => type !== "others"));
                        toast.info("Other job types removed from preferences");
                      }
                    }}
                    className="mt-1"
                  />
                  <label htmlFor="job-type-others" className="flex-1 cursor-pointer space-y-2">
                    <div className="flex items-center justify-between">
                      <h3 className="font-semibold text-base">Other Job Types</h3>
                      <Badge variant="outline" className="text-blue-600 border-blue-600">
                        <CheckCircle className="h-3 w-3 mr-1" />
                        Ready to Apply
                      </Badge>
                    </div>
                    <p className="text-sm text-muted-foreground">
                      Contract work, freelance, gigs, and flexible arrangements
                    </p>
                  </label>
                </div>
              </div>
            </div>

            {/* Summary */}
            {jobTypesLookingFor.length === 0 ? (
              <div className="mt-4 text-center p-4 bg-muted/50 rounded-lg">
                <Briefcase className="h-8 w-8 mx-auto text-muted-foreground mb-2" />
                <p className="text-sm text-muted-foreground">
                  Select at least one job type to start receiving relevant opportunities
                </p>
              </div>
            ) : (
              <div className="mt-4 bg-gradient-to-r from-primary/10 to-accent/10 p-4 rounded-lg border border-primary/20">
                <div className="flex items-start gap-3">
                  <CheckCircle className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="font-medium text-sm">
                      Looking for {jobTypesLookingFor.length} job type{jobTypesLookingFor.length > 1 ? 's' : ''}
                    </p>
                    <p className="text-sm text-muted-foreground mt-1">
                      {jobTypesLookingFor.map((type) => 
                        type.split('-').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ')
                      ).join(', ')}
                    </p>
                  </div>
                </div>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Personal Details - Expandable */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <User className="h-5 w-5 text-primary" />
              Personal Details
              <span className="ml-auto">{getStatusBadge(profileStatus)}</span>
            </CardTitle>
            <CardDescription>Your personal information and identification details</CardDescription>
            <Alert className="mt-4 border-blue-200 bg-blue-50 dark:border-blue-800 dark:bg-blue-950">
              <AlertCircle className="h-4 w-4 text-blue-600 dark:text-blue-400" />
              <AlertDescription className="text-blue-800 dark:text-blue-200">
                <strong>Verification Required:</strong> Personal details must be verified to apply for part-time job opportunities.
              </AlertDescription>
            </Alert>
          </CardHeader>
          <CardContent>
            <Accordion type="single" collapsible className="w-full">
              <AccordionItem value="personal-details" className="border-none">
                <AccordionTrigger className="text-base font-semibold hover:no-underline">
                  <div className="flex items-center gap-2">
                    <ChevronDown className="h-4 w-4 shrink-0 transition-transform duration-200" />
                    Click to expand and enter details
                  </div>
                </AccordionTrigger>
                <AccordionContent className="space-y-6 pt-4">
            {/* Profile Picture */}
            <div className="space-y-2">
              <Label>Profile Picture</Label>
              <div className="flex items-center gap-4">
                <div className="h-24 w-24 rounded-full bg-muted flex items-center justify-center overflow-hidden">
                  {profilePicture ? (
                    <img src={profilePicture} alt="Profile" className="h-full w-full object-cover" />
                  ) : (
                    <User className="h-12 w-12 text-muted-foreground" />
                  )}
                </div>
                <Input
                  type="file"
                  accept="image/*"
                  onChange={handleProfilePictureUpload}
                  className="max-w-xs"
                />
              </div>
            </div>

            <Separator />

            {/* Basic Info (Auto-fetched) */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Name (from registration)</Label>
                <Input value={basicInfo.name} disabled className="bg-muted" />
              </div>
              <div className="space-y-2">
                <Label>Contact Number (from registration)</Label>
                <Input value={basicInfo.contactNum} disabled className="bg-muted" />
              </div>
              <div className="space-y-2">
                <Label>WhatsApp Number</Label>
                <div className="flex items-center gap-2">
                  <Checkbox
                    checked={sameAsContact}
                    onCheckedChange={(checked) => {
                      setSameAsContact(checked as boolean);
                      if (checked) setWhatsappNum(basicInfo.contactNum);
                    }}
                  />
                  <span className="text-sm">Same as contact number</span>
                </div>
                <Input
                  value={whatsappNum}
                  onChange={(e) => setWhatsappNum(e.target.value)}
                  disabled={sameAsContact}
                />
              </div>
              <div className="space-y-2">
                <Label>Email (from registration)</Label>
                <Input value={basicInfo.email} disabled className="bg-muted" />
              </div>
            </div>

            <Separator />

            {/* Personal Details */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Full Name as per NRIC</Label>
                <Input
                  value={personalDetails.fullNameAsPerNric}
                  onChange={(e) => setPersonalDetails({ ...personalDetails, fullNameAsPerNric: e.target.value })}
                />
              </div>
              <div className="space-y-2">
                <Label>Gender</Label>
                <Select value={personalDetails.gender} onValueChange={(value) => setPersonalDetails({ ...personalDetails, gender: value })}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="male">Male</SelectItem>
                    <SelectItem value="female">Female</SelectItem>
                    <SelectItem value="other">Other</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label>Date of Birth</Label>
                <Input
                  type="date"
                  value={personalDetails.dateOfBirth}
                  onChange={(e) => setPersonalDetails({ ...personalDetails, dateOfBirth: e.target.value })}
                />
              </div>
              <div className="space-y-2">
                <Label>Nationality</Label>
                <Input
                  value={personalDetails.nationality}
                  onChange={(e) => setPersonalDetails({ ...personalDetails, nationality: e.target.value })}
                />
              </div>
              <div className="space-y-2">
                <Label>Race</Label>
                <Select value={personalDetails.race} onValueChange={(value) => setPersonalDetails({ ...personalDetails, race: value })}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Chinese">Chinese</SelectItem>
                    <SelectItem value="Malay">Malay</SelectItem>
                    <SelectItem value="Indian">Indian</SelectItem>
                    <SelectItem value="Others">Others</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <Separator />

            {/* Address */}
            <div className="space-y-2">
              <Label className="text-base font-semibold">Address</Label>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Zipcode</Label>
                  <Input
                    value={personalDetails.address.zipcode}
                    onChange={(e) => setPersonalDetails({
                      ...personalDetails,
                      address: { ...personalDetails.address, zipcode: e.target.value }
                    })}
                  />
                </div>
                <div className="space-y-2">
                  <Label>Street</Label>
                  <Input
                    value={personalDetails.address.street}
                    onChange={(e) => setPersonalDetails({
                      ...personalDetails,
                      address: { ...personalDetails.address, street: e.target.value }
                    })}
                  />
                </div>
                <div className="space-y-2">
                  <Label>Block No.</Label>
                  <Input
                    value={personalDetails.address.blockNo}
                    onChange={(e) => setPersonalDetails({
                      ...personalDetails,
                      address: { ...personalDetails.address, blockNo: e.target.value }
                    })}
                  />
                </div>
                <div className="space-y-2">
                  <Label>City</Label>
                  <Input
                    value={personalDetails.address.city}
                    onChange={(e) => setPersonalDetails({
                      ...personalDetails,
                      address: { ...personalDetails.address, city: e.target.value }
                    })}
                  />
                </div>
                <div className="space-y-2">
                  <Label>Unit Number</Label>
                  <Input
                    value={personalDetails.address.unitNum}
                    onChange={(e) => setPersonalDetails({
                      ...personalDetails,
                      address: { ...personalDetails.address, unitNum: e.target.value }
                    })}
                  />
                </div>
              </div>
            </div>

            <Separator />

            {/* Emergency Contact */}
            <div className="space-y-2">
              <Label className="text-base font-semibold">Emergency Contact</Label>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="space-y-2">
                  <Label>Name</Label>
                  <Input
                    value={personalDetails.emergencyContact.name}
                    onChange={(e) => setPersonalDetails({
                      ...personalDetails,
                      emergencyContact: { ...personalDetails.emergencyContact, name: e.target.value }
                    })}
                  />
                </div>
                <div className="space-y-2">
                  <Label>Relation</Label>
                  <Input
                    value={personalDetails.emergencyContact.relation}
                    onChange={(e) => setPersonalDetails({
                      ...personalDetails,
                      emergencyContact: { ...personalDetails.emergencyContact, relation: e.target.value }
                    })}
                  />
                </div>
                <div className="space-y-2">
                  <Label>Contact</Label>
                  <Input
                    value={personalDetails.emergencyContact.contact}
                    onChange={(e) => setPersonalDetails({
                      ...personalDetails,
                      emergencyContact: { ...personalDetails.emergencyContact, contact: e.target.value }
                    })}
                  />
                </div>
              </div>
            </div>

            <Separator />

            {/* Residential Status */}
            <div className="space-y-4">
              {/* Full-Time Jobs Only Toggle */}
              <Card className="border-primary/20 bg-primary/5">
                <CardContent className="pt-6">
                  <div className="flex items-center justify-between">
                    <div className="space-y-0.5">
                      <Label htmlFor="fulltime-toggle" className="text-base font-semibold">
                        Applying for Full-Time Jobs Only
                      </Label>
                      <p className="text-sm text-muted-foreground">
                        Only residential status is required for full-time applications
                      </p>
                    </div>
                    <Switch
                      id="fulltime-toggle"
                      checked={fullTimeJobsOnly}
                      onCheckedChange={setFullTimeJobsOnly}
                    />
                  </div>
                </CardContent>
              </Card>

              <div className="space-y-2">
                <Label>Residential Status</Label>
                <Select
                  value={personalDetails.residentialStatus}
                  onValueChange={(value) => setPersonalDetails({ ...personalDetails, residentialStatus: value })}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="singaporean">Singaporean</SelectItem>
                    <SelectItem value="pr">Singapore PR</SelectItem>
                    <SelectItem value="student">Student Pass</SelectItem>
                    <SelectItem value="ltvp">LTVP</SelectItem>
                    <SelectItem value="others">Others</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {!fullTimeJobsOnly && (
                <>
                  <div className="space-y-2">
                    <Label>
                      {personalDetails.residentialStatus === "singaporean" || personalDetails.residentialStatus === "pr"
                        ? "NRIC No."
                        : "FIN No."}
                    </Label>
                    <Input
                      value={personalDetails.nricNo}
                      onChange={(e) => setPersonalDetails({ ...personalDetails, nricNo: e.target.value })}
                    />
                  </div>

                  {/* Conditional Document Uploads */}
                  {(personalDetails.residentialStatus === "singaporean" || personalDetails.residentialStatus === "pr") && (
                    <div className="space-y-4">
                      <Label className="text-base font-semibold">Upload NRIC Documents</Label>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <Label>NRIC Front</Label>
                          <Input type="file" accept="image/*" onChange={handleDocumentUpload("nricFront")} />
                        </div>
                        <div className="space-y-2">
                          <Label>NRIC Back</Label>
                          <Input type="file" accept="image/*" onChange={handleDocumentUpload("nricBack")} />
                        </div>
                      </div>
                    </div>
                  )}

                  {personalDetails.residentialStatus === "student" && (
                    <div className="space-y-4">
                      <div className="space-y-2">
                        <Label>College</Label>
                        <Select value={selectedCollege} onValueChange={setSelectedCollege}>
                          <SelectTrigger>
                            <SelectValue placeholder="Select your college" />
                          </SelectTrigger>
                          <SelectContent>
                            {colleges.map((college) => (
                              <SelectItem key={college} value={college}>
                                {college}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>
                      <div className="space-y-2">
                        <Label>Student Pass Expiry Date</Label>
                        <Input
                          type="date"
                          value={studentPassExpiry}
                          onChange={(e) => setStudentPassExpiry(e.target.value)}
                        />
                        {new Date(studentPassExpiry) < new Date() && (
                          <p className="text-sm text-destructive flex items-center gap-1">
                            <XCircle className="h-4 w-4" />
                            Student pass has expired
                          </p>
                        )}
                      </div>
                      <Label className="text-base font-semibold">Upload Documents</Label>
                      <div className="grid grid-cols-1 gap-4">
                        <div className="space-y-2">
                          <Label>Student Pass</Label>
                          <Input type="file" accept="image/*,application/pdf" onChange={handleDocumentUpload("studentPass")} />
                        </div>
                        <div className="space-y-2">
                          <Label>College Card</Label>
                          <Input type="file" accept="image/*,application/pdf" onChange={handleDocumentUpload("collegeCard")} />
                        </div>
                        <div className="space-y-2">
                          <Label>School Offer Letter</Label>
                          <Input type="file" accept="image/*,application/pdf" onChange={handleDocumentUpload("schoolOfferLetter")} />
                        </div>
                      </div>
                    </div>
                  )}

                  {personalDetails.residentialStatus === "ltvp" && (
                    <div className="space-y-4">
                      <div className="space-y-2">
                        <Label>PLOC Expiry Date</Label>
                        <Input
                          type="date"
                          value={plocExpiry}
                          onChange={(e) => setPlocExpiry(e.target.value)}
                        />
                        {new Date(plocExpiry) < new Date() && (
                          <p className="text-sm text-destructive flex items-center gap-1">
                            <XCircle className="h-4 w-4" />
                            PLOC has expired
                          </p>
                        )}
                      </div>
                      <Label className="text-base font-semibold">Upload Documents</Label>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <Label>Long Term Visit Pass</Label>
                          <Input type="file" accept="image/*,application/pdf" onChange={handleDocumentUpload("ltvp")} />
                        </div>
                        <div className="space-y-2">
                          <Label>PLOC</Label>
                          <Input type="file" accept="image/*,application/pdf" onChange={handleDocumentUpload("ploc")} />
                        </div>
                      </div>
                    </div>
                  )}
                </>
              )}
            </div>

            <Separator />

            {/* Bank Details */}
            <div className="space-y-2">
              <Label className="text-base font-semibold">Bank Details</Label>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="space-y-2">
                  <Label>PayNow Number</Label>
                  <Input
                    value={bankDetails.paynowNum}
                    onChange={(e) => setBankDetails({ ...bankDetails, paynowNum: e.target.value })}
                  />
                </div>
                <div className="space-y-2">
                  <Label>Account Number</Label>
                  <Input
                    value={bankDetails.accountNum}
                    onChange={(e) => setBankDetails({ ...bankDetails, accountNum: e.target.value })}
                  />
                </div>
                <div className="space-y-2">
                  <Label>Name of Bank</Label>
                  <Input
                    value={bankDetails.bankName}
                    onChange={(e) => setBankDetails({ ...bankDetails, bankName: e.target.value })}
                  />
                </div>
              </div>
            </div>

            <Separator />

            {/* Languages Known */}
            <div className="space-y-2">
              <Label className="text-base font-semibold">Languages Known</Label>
              <div className="space-y-3">
                {["english", "chinese", "tamil", "malay", "others"].map((lang) => (
                  <div key={lang} className="flex items-center gap-2">
                    <Checkbox
                      checked={languages.includes(lang)}
                      onCheckedChange={(checked) => {
                        if (checked) {
                          setLanguages([...languages, lang]);
                        } else {
                          setLanguages(languages.filter((l) => l !== lang));
                        }
                      }}
                    />
                    <Label className="capitalize">{lang}</Label>
                  </div>
                ))}
              </div>
            </div>

            <Separator />

            {/* Criminal Record & Medical Condition */}
            <div className="space-y-6">
              <Label className="text-base font-semibold">Background Information</Label>
              
              <div className="space-y-3">
                <Label className="text-sm font-medium">Do you have a previous criminal record?</Label>
                <RadioGroup 
                  value={hasCriminalRecord} 
                  onValueChange={(value: "yes" | "no") => setHasCriminalRecord(value)}
                  className="flex gap-6"
                >
                  <div className="flex items-center gap-2">
                    <RadioGroupItem value="no" id="criminal-no" />
                    <Label htmlFor="criminal-no" className="font-normal cursor-pointer">No</Label>
                  </div>
                  <div className="flex items-center gap-2">
                    <RadioGroupItem value="yes" id="criminal-yes" />
                    <Label htmlFor="criminal-yes" className="font-normal cursor-pointer">Yes</Label>
                  </div>
                </RadioGroup>
                {hasCriminalRecord === "yes" && (
                  <Textarea
                    placeholder="Please provide details..."
                    value={criminalRecordDetails}
                    onChange={(e) => setCriminalRecordDetails(e.target.value)}
                    rows={3}
                    className="mt-2"
                  />
                )}
              </div>

              <div className="space-y-3">
                <Label className="text-sm font-medium">Do you have any past or present medical conditions?</Label>
                <RadioGroup 
                  value={hasMedicalCondition} 
                  onValueChange={(value: "yes" | "no") => setHasMedicalCondition(value)}
                  className="flex gap-6"
                >
                  <div className="flex items-center gap-2">
                    <RadioGroupItem value="no" id="medical-no" />
                    <Label htmlFor="medical-no" className="font-normal cursor-pointer">No</Label>
                  </div>
                  <div className="flex items-center gap-2">
                    <RadioGroupItem value="yes" id="medical-yes" />
                    <Label htmlFor="medical-yes" className="font-normal cursor-pointer">Yes</Label>
                  </div>
                </RadioGroup>
                {hasMedicalCondition === "yes" && (
                  <Textarea
                    placeholder="Please provide details..."
                    value={medicalConditionDetails}
                    onChange={(e) => setMedicalConditionDetails(e.target.value)}
                    rows={3}
                    className="mt-2"
                  />
                )}
              </div>
            </div>

            <Separator />

            {/* Authorizations */}
            <div className="space-y-3">
              <Label className="text-base font-semibold">Authorizations</Label>
              
              <div className="flex items-start gap-2">
                <Checkbox
                  checked={authorizeBackgroundCheck}
                  onCheckedChange={(checked) => setAuthorizeBackgroundCheck(checked as boolean)}
                />
                <Label className="leading-normal">
                  I authorize background check of all documents uploaded now and in the future
                </Label>
              </div>
              <div className="flex items-start gap-2">
                <Checkbox
                  checked={agreeTerms}
                  onCheckedChange={(checked) => setAgreeTerms(checked as boolean)}
                />
                <Label className="leading-normal">I agree to the terms and conditions</Label>
              </div>
            </div>

            <Separator />

            {/* Signature */}
            <div className="space-y-2">
              <Label className="text-base font-semibold">Signature</Label>
              <div className="border-2 border-border rounded-lg overflow-hidden">
                <SignatureCanvas
                  ref={signatureRef}
                  canvasProps={{
                    className: "w-full h-40 bg-background",
                  }}
                />
              </div>
              <Button variant="outline" size="sm" onClick={clearSignature}>
                Clear Signature
              </Button>
            </div>

            <Separator />

            {/* Submit Button */}
            <Button onClick={handleSubmit} className="w-full" size="lg">
              Submit Profile
            </Button>
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          </CardContent>
        </Card>


        {/* Professional Profile - Optional */}
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle className="flex items-center gap-2">
                  <User className="h-5 w-5 text-primary" />
                  Professional Profile
                  <Badge variant="outline" className="ml-2">Optional</Badge>
                </CardTitle>
                <CardDescription>Enhance your profile with professional details</CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <Accordion type="multiple" className="w-full">
              {/* Bio */}
              <AccordionItem value="bio">
                <AccordionTrigger className="hover:no-underline">
                  <div className="flex items-center gap-2">
                    <FileText className="h-4 w-4" />
                    <span className="font-medium">Bio</span>
                  </div>
                </AccordionTrigger>
                <AccordionContent className="space-y-4 pt-4">
                  <Textarea
                    value={bio}
                    onChange={(e) => setBio(e.target.value)}
                    rows={4}
                    placeholder="Tell employers about yourself, your experience, and what makes you unique..."
                  />
                </AccordionContent>
              </AccordionItem>

              {/* Job Preferences */}
              <AccordionItem value="job-preferences">
                <AccordionTrigger className="hover:no-underline">
                  <div className="flex items-center gap-2">
                    <Briefcase className="h-4 w-4" />
                    <span className="font-medium">Job Preferences</span>
                  </div>
                </AccordionTrigger>
                <AccordionContent className="space-y-4 pt-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label>Expected Salary</Label>
                      <Input
                        value={jobPreferences.expectedSalary}
                        onChange={(e) => setJobPreferences({ ...jobPreferences, expectedSalary: e.target.value })}
                        placeholder="$15-20/hour"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label>Starting Date</Label>
                      <Input
                        type="date"
                        value={jobPreferences.startingDate}
                        onChange={(e) => setJobPreferences({ ...jobPreferences, startingDate: e.target.value })}
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label>Roles Looking For</Label>
                    <Textarea
                      value={jobPreferences.roles}
                      onChange={(e) => setJobPreferences({ ...jobPreferences, roles: e.target.value })}
                      placeholder="Retail, Food & Beverage, Customer Service, etc."
                      rows={2}
                    />
                  </div>
                </AccordionContent>
              </AccordionItem>

              {/* Availability & Schedule */}
              <AccordionItem value="availability">
                <AccordionTrigger className="hover:no-underline">
                  <div className="flex items-center gap-2">
                    <Calendar className="h-4 w-4" />
                    <span className="font-medium">Availability & Schedule</span>
                  </div>
                </AccordionTrigger>
                <AccordionContent className="space-y-4 pt-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label>Available From</Label>
                      <Input
                        type="date"
                        value={availability.startDate}
                        onChange={(e) => setAvailability({ ...availability, startDate: e.target.value })}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label>Preferred Shift</Label>
                      <Select 
                        value={availability.preferredShift}
                        onValueChange={(value) => setAvailability({ ...availability, preferredShift: value })}
                      >
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="flexible">Flexible</SelectItem>
                          <SelectItem value="morning">Morning (6AM-2PM)</SelectItem>
                          <SelectItem value="afternoon">Afternoon (2PM-10PM)</SelectItem>
                          <SelectItem value="night">Night (10PM-6AM)</SelectItem>
                          <SelectItem value="weekends">Weekends Only</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label>Hours Per Week</Label>
                    <Input
                      value={availability.hoursPerWeek}
                      onChange={(e) => setAvailability({ ...availability, hoursPerWeek: e.target.value })}
                      placeholder="20-30 hours"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label>Available Days</Label>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                      {["monday", "tuesday", "wednesday", "thursday", "friday", "saturday", "sunday"].map((day) => (
                        <div key={day} className="flex items-center gap-2">
                          <Checkbox
                            checked={availability.workDays.includes(day)}
                            onCheckedChange={(checked) => {
                              if (checked) {
                                setAvailability({ ...availability, workDays: [...availability.workDays, day] });
                              } else {
                                setAvailability({ ...availability, workDays: availability.workDays.filter((d) => d !== day) });
                              }
                            }}
                          />
                          <Label className="capitalize text-sm">{day.slice(0, 3)}</Label>
                        </div>
                      ))}
                    </div>
                  </div>
                </AccordionContent>
              </AccordionItem>

              {/* Skills */}
              <AccordionItem value="skills">
                <AccordionTrigger className="hover:no-underline">
                  <div className="flex items-center gap-2">
                    <Star className="h-4 w-4" />
                    <span className="font-medium">Skills</span>
                  </div>
                </AccordionTrigger>
                <AccordionContent className="space-y-4 pt-4">
                  <div className="flex flex-wrap gap-2">
                    {skills.map((skill, index) => (
                      <Badge key={index} variant="secondary" className="px-3 py-1.5">
                        {skill}
                      </Badge>
                    ))}
                  </div>
                  <Button variant="outline" size="sm">
                    <Star className="h-4 w-4 mr-2" />
                    Add Skill
                  </Button>
                </AccordionContent>
              </AccordionItem>

              {/* Certifications */}
              <AccordionItem value="certifications">
                <AccordionTrigger className="hover:no-underline">
                  <div className="flex items-center gap-2">
                    <Award className="h-4 w-4" />
                    <span className="font-medium">Certifications & Licenses</span>
                  </div>
                </AccordionTrigger>
                <AccordionContent className="space-y-4 pt-4">
                  {certifications.map((cert, index) => (
                    <div key={index} className="p-3 border border-border rounded-lg">
                      <div className="flex items-start justify-between">
                        <div>
                          <h4 className="font-semibold">{cert.name}</h4>
                          <p className="text-sm text-muted-foreground">{cert.issuer}</p>
                          <p className="text-xs text-muted-foreground mt-1">Expires: {cert.expiry}</p>
                        </div>
                        <Badge variant="outline" className="text-green-600 border-green-600">Valid</Badge>
                      </div>
                    </div>
                  ))}
                  <Button variant="outline" size="sm">
                    <Award className="h-4 w-4 mr-2" />
                    Add Certification
                  </Button>
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          </CardContent>
        </Card>

        {/* Experience & Education - Optional */}
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle className="flex items-center gap-2">
                  <Briefcase className="h-5 w-5 text-primary" />
                  Experience & Education
                  <Badge variant="outline" className="ml-2">Optional</Badge>
                </CardTitle>
                <CardDescription>Share your background and qualifications</CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <Accordion type="multiple" className="w-full">
              {/* Work Experience */}
              <AccordionItem value="work-experience">
                <AccordionTrigger className="hover:no-underline">
                  <div className="flex items-center gap-2">
                    <Briefcase className="h-4 w-4" />
                    <span className="font-medium">Work Experience</span>
                  </div>
                </AccordionTrigger>
                <AccordionContent className="space-y-4 pt-4">
                  {workExperience.map((exp, index) => (
                    <div key={index} className="border-l-4 border-primary pl-4 py-2">
                      <h4 className="font-semibold">{exp.position}</h4>
                      <p className="text-sm text-muted-foreground">{exp.company}</p>
                      <p className="text-xs text-muted-foreground mb-2">{exp.period}</p>
                      <p className="text-sm">{exp.description}</p>
                    </div>
                  ))}
                  <Button variant="outline" size="sm">
                    <Briefcase className="h-4 w-4 mr-2" />
                    Add Experience
                  </Button>
                </AccordionContent>
              </AccordionItem>

              {/* Education */}
              <AccordionItem value="education">
                <AccordionTrigger className="hover:no-underline">
                  <div className="flex items-center gap-2">
                    <GraduationCap className="h-4 w-4" />
                    <span className="font-medium">Education</span>
                  </div>
                </AccordionTrigger>
                <AccordionContent className="space-y-4 pt-4">
                  {education.map((edu, index) => (
                    <div key={index} className="border-l-4 border-primary pl-4 py-2">
                      <h4 className="font-semibold">{edu.degree}</h4>
                      <p className="text-sm text-muted-foreground">{edu.institution}</p>
                      <p className="text-xs text-muted-foreground">{edu.year}</p>
                    </div>
                  ))}
                  <Button variant="outline" size="sm">
                    <GraduationCap className="h-4 w-4 mr-2" />
                    Add Education
                  </Button>
                </AccordionContent>
              </AccordionItem>

              {/* References */}
              <AccordionItem value="references">
                <AccordionTrigger className="hover:no-underline">
                  <div className="flex items-center gap-2">
                    <Users className="h-4 w-4" />
                    <span className="font-medium">References</span>
                  </div>
                </AccordionTrigger>
                <AccordionContent className="space-y-4 pt-4">
                  {references.map((ref, index) => (
                    <div key={index} className="p-3 border border-border rounded-lg">
                      <h4 className="font-semibold">{ref.name}</h4>
                      <p className="text-sm text-muted-foreground">{ref.position} at {ref.company}</p>
                      <div className="flex flex-col gap-1 mt-2 text-xs text-muted-foreground">
                        <span className="flex items-center gap-1">
                          <Phone className="h-3 w-3" /> {ref.contact}
                        </span>
                        <span className="flex items-center gap-1">
                          <Mail className="h-3 w-3" /> {ref.email}
                        </span>
                      </div>
                    </div>
                  ))}
                  <Button variant="outline" size="sm">
                    <Users className="h-4 w-4 mr-2" />
                    Add Reference
                  </Button>
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          </CardContent>
        </Card>

        {/* Portfolio & Links - Optional */}
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle className="flex items-center gap-2">
                  <Folder className="h-5 w-5 text-primary" />
                  Portfolio & Links
                  <Badge variant="outline" className="ml-2">Optional</Badge>
                </CardTitle>
                <CardDescription>Showcase your work and online presence</CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <Accordion type="multiple" className="w-full">
              {/* Resume */}
              <AccordionItem value="resume">
                <AccordionTrigger className="hover:no-underline">
                  <div className="flex items-center gap-2">
                    <Upload className="h-4 w-4" />
                    <span className="font-medium">Resume/CV</span>
                  </div>
                </AccordionTrigger>
                <AccordionContent className="space-y-4 pt-4">
                  <div className="border-2 border-dashed border-border rounded-lg p-6 text-center">
                    <Upload className="h-10 w-10 mx-auto text-muted-foreground mb-3" />
                    <p className="text-sm text-muted-foreground mb-3">
                      {resume ? resume.name : "Upload your resume (PDF, DOC, DOCX)"}
                    </p>
                    <Input
                      type="file"
                      accept=".pdf,.doc,.docx"
                      onChange={(e) => {
                        const file = e.target.files?.[0];
                        if (file) {
                          setResume(file);
                          toast.success("Resume uploaded!");
                        }
                      }}
                      className="max-w-xs mx-auto"
                    />
                  </div>
                </AccordionContent>
              </AccordionItem>

              {/* Projects */}
              <AccordionItem value="projects">
                <AccordionTrigger className="hover:no-underline">
                  <div className="flex items-center gap-2">
                    <Folder className="h-4 w-4" />
                    <span className="font-medium">Projects & Achievements</span>
                  </div>
                </AccordionTrigger>
                <AccordionContent className="space-y-4 pt-4">
                  {projects.map((project, index) => (
                    <div key={index} className="p-3 border border-border rounded-lg">
                      <h4 className="font-semibold">{project.title}</h4>
                      <p className="text-sm text-muted-foreground mt-1">{project.description}</p>
                      <p className="text-xs text-muted-foreground mt-2">{project.date}</p>
                    </div>
                  ))}
                  <Button variant="outline" size="sm">
                    <Folder className="h-4 w-4 mr-2" />
                    Add Project
                  </Button>
                </AccordionContent>
              </AccordionItem>

              {/* Professional Links */}
              <AccordionItem value="links">
                <AccordionTrigger className="hover:no-underline">
                  <div className="flex items-center gap-2">
                    <Link2 className="h-4 w-4" />
                    <span className="font-medium">Professional Links</span>
                  </div>
                </AccordionTrigger>
                <AccordionContent className="space-y-4 pt-4">
                  <div className="space-y-3">
                    <div className="space-y-2">
                      <Label>LinkedIn Profile</Label>
                      <Input
                        value={professionalLinks.linkedin}
                        onChange={(e) => setProfessionalLinks({ ...professionalLinks, linkedin: e.target.value })}
                        placeholder="https://linkedin.com/in/yourprofile"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label>Portfolio Website</Label>
                      <Input
                        value={professionalLinks.portfolio}
                        onChange={(e) => setProfessionalLinks({ ...professionalLinks, portfolio: e.target.value })}
                        placeholder="https://yourportfolio.com"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label>GitHub Profile</Label>
                      <Input
                        value={professionalLinks.github}
                        onChange={(e) => setProfessionalLinks({ ...professionalLinks, github: e.target.value })}
                        placeholder="https://github.com/yourusername"
                      />
                    </div>
                  </div>
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          </CardContent>
        </Card>

        {/* Training & Development - Optional */}
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle className="flex items-center gap-2">
                  <BookOpen className="h-5 w-5 text-primary" />
                  Training & Development
                  <Badge variant="outline" className="ml-2">Optional</Badge>
                </CardTitle>
                <CardDescription>Track your learning progress and professional certifications</CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <Tabs defaultValue="courses" className="w-full">
              <TabsList className="grid w-full grid-cols-4">
                <TabsTrigger value="courses">Courses</TabsTrigger>
                <TabsTrigger value="certificates">Certificates</TabsTrigger>
                <TabsTrigger value="progress">Progress</TabsTrigger>
                <TabsTrigger value="achievements">Achievements</TabsTrigger>
              </TabsList>

              {/* Courses Tab */}
              <TabsContent value="courses" className="space-y-4">
                <Tabs defaultValue="in-progress" className="w-full">
                  <TabsList className="w-full">
                    <TabsTrigger value="in-progress">In Progress</TabsTrigger>
                    <TabsTrigger value="completed">Completed</TabsTrigger>
                    <TabsTrigger value="available">Available</TabsTrigger>
                  </TabsList>

                  <TabsContent value="in-progress" className="space-y-3 mt-4">
                    {trainingCourses.filter(c => c.status === "in-progress").map((course) => (
                      <div key={course.id} className="border border-border rounded-lg p-4 space-y-3">
                        <div className="flex items-start justify-between">
                          <div className="flex-1">
                            <h4 className="font-semibold text-base">{course.title}</h4>
                            <p className="text-sm text-muted-foreground">{course.provider}</p>
                            <p className="text-xs text-muted-foreground mt-1">{course.description}</p>
                          </div>
                          <Badge variant="outline" className="text-blue-600 border-blue-600">
                            <Clock className="h-3 w-3 mr-1" />
                            In Progress
                          </Badge>
                        </div>
                        <div className="space-y-1">
                          <div className="flex items-center justify-between text-sm">
                            <span className="text-muted-foreground">Progress</span>
                            <span className="font-semibold">{course.progress}%</span>
                          </div>
                          <Progress value={course.progress} className="h-2" />
                        </div>
                        <div className="flex items-center gap-4 text-xs text-muted-foreground">
                          <span>Started: {course.startDate}</span>
                          <span>Duration: {course.duration}</span>
                        </div>
                        <Button size="sm" className="w-full">Continue Learning</Button>
                      </div>
                    ))}
                    {trainingCourses.filter(c => c.status === "in-progress").length === 0 && (
                      <p className="text-center text-muted-foreground py-8">No courses in progress</p>
                    )}
                  </TabsContent>

                  <TabsContent value="completed" className="space-y-3 mt-4">
                    {trainingCourses.filter(c => c.status === "completed").map((course) => (
                      <div key={course.id} className="border border-border rounded-lg p-4 space-y-3">
                        <div className="flex items-start justify-between">
                          <div className="flex-1">
                            <h4 className="font-semibold text-base">{course.title}</h4>
                            <p className="text-sm text-muted-foreground">{course.provider}</p>
                            <p className="text-xs text-muted-foreground mt-1">{course.description}</p>
                          </div>
                          <Badge variant="outline" className="text-green-600 border-green-600">
                            <CheckCircle className="h-3 w-3 mr-1" />
                            Completed
                          </Badge>
                        </div>
                        <div className="flex items-center gap-4 text-xs text-muted-foreground">
                          <span>Completed: {course.completedDate}</span>
                          <span>Duration: {course.duration}</span>
                        </div>
                        {course.certificate && (
                          <Button size="sm" variant="outline" className="w-full">
                            <Download className="h-4 w-4 mr-2" />
                            Download Certificate
                          </Button>
                        )}
                      </div>
                    ))}
                  </TabsContent>

                  <TabsContent value="available" className="space-y-3 mt-4">
                    {trainingCourses.filter(c => c.status === "available").map((course) => (
                      <div key={course.id} className="border border-border rounded-lg p-4 space-y-3">
                        <div className="flex items-start justify-between">
                          <div className="flex-1">
                            <h4 className="font-semibold text-base">{course.title}</h4>
                            <p className="text-sm text-muted-foreground">{course.provider}</p>
                            <p className="text-xs text-muted-foreground mt-1">{course.description}</p>
                          </div>
                          <Badge variant="outline">
                            Available
                          </Badge>
                        </div>
                        <div className="flex items-center gap-4 text-xs text-muted-foreground">
                          <span>Duration: {course.duration}</span>
                        </div>
                        <Button size="sm" variant="outline" className="w-full">Enroll Now</Button>
                      </div>
                    ))}
                  </TabsContent>
                </Tabs>
              </TabsContent>

              {/* Certificates Tab */}
              <TabsContent value="certificates" className="space-y-4 mt-4">
                <div className="space-y-3">
                  {uploadedCertificates.map((cert) => {
                    const isExpired = cert.status === "expired";
                    const expiryDate = new Date(cert.expiryDate);
                    const daysUntilExpiry = Math.ceil((expiryDate.getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24));
                    const isExpiringSoon = daysUntilExpiry <= 30 && daysUntilExpiry > 0;

                    return (
                      <div key={cert.id} className={`border rounded-lg p-4 space-y-3 ${isExpired ? 'border-red-200 bg-red-50/50 dark:bg-red-950/20' : ''}`}>
                        <div className="flex items-start justify-between">
                          <div className="flex-1">
                            <h4 className="font-semibold text-base">{cert.name}</h4>
                            <p className="text-sm text-muted-foreground">{cert.issuer}</p>
                          </div>
                          {isExpired ? (
                            <Badge variant="outline" className="text-red-600 border-red-600">
                              <XCircle className="h-3 w-3 mr-1" />
                              Expired
                            </Badge>
                          ) : isExpiringSoon ? (
                            <Badge variant="outline" className="text-yellow-600 border-yellow-600">
                              <AlertCircle className="h-3 w-3 mr-1" />
                              Expiring Soon
                            </Badge>
                          ) : (
                            <Badge variant="outline" className="text-green-600 border-green-600">
                              <CheckCircle className="h-3 w-3 mr-1" />
                              Valid
                            </Badge>
                          )}
                        </div>
                        <div className="grid grid-cols-2 gap-2 text-xs text-muted-foreground">
                          <div>
                            <span className="font-medium">Issue Date:</span> {cert.issueDate}
                          </div>
                          <div>
                            <span className="font-medium">Expiry Date:</span> {cert.expiryDate}
                          </div>
                        </div>
                        {isExpiringSoon && !isExpired && (
                          <div className="text-xs text-yellow-600 bg-yellow-50 dark:bg-yellow-950/20 p-2 rounded">
                            ⚠️ Expires in {daysUntilExpiry} days
                          </div>
                        )}
                        <div className="flex gap-2">
                          <Button size="sm" variant="outline" className="flex-1">
                            <Eye className="h-4 w-4 mr-2" />
                            View
                          </Button>
                          <Button size="sm" variant="outline" className="flex-1">
                            <Download className="h-4 w-4 mr-2" />
                            Download
                          </Button>
                        </div>
                      </div>
                    );
                  })}
                </div>

                <Separator />

                <div className="space-y-3">
                  <Label className="text-base font-semibold">Upload New Certificate</Label>
                  <div className="border-2 border-dashed border-border rounded-lg p-6 text-center">
                    <Award className="h-10 w-10 mx-auto text-muted-foreground mb-3" />
                    <p className="text-sm text-muted-foreground mb-3">
                      Upload your professional certificates (PDF, JPG, PNG)
                    </p>
                    <Input
                      type="file"
                      accept=".pdf,.jpg,.jpeg,.png"
                      onChange={(e) => {
                        const file = e.target.files?.[0];
                        if (file) {
                          toast.success("Certificate uploaded!");
                        }
                      }}
                      className="max-w-xs mx-auto"
                    />
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    <div className="space-y-2">
                      <Label>Certificate Name</Label>
                      <Input placeholder="e.g., Food Safety Certificate" />
                    </div>
                    <div className="space-y-2">
                      <Label>Issuing Organization</Label>
                      <Input placeholder="e.g., Singapore Food Agency" />
                    </div>
                    <div className="space-y-2">
                      <Label>Issue Date</Label>
                      <Input type="date" />
                    </div>
                    <div className="space-y-2">
                      <Label>Expiry Date</Label>
                      <Input type="date" />
                    </div>
                  </div>
                  <Button className="w-full">
                    <Upload className="h-4 w-4 mr-2" />
                    Add Certificate
                  </Button>
                </div>
              </TabsContent>

              {/* Progress Tab */}
              <TabsContent value="progress" className="space-y-6 mt-4">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <Card>
                    <CardContent className="pt-6">
                      <div className="text-center space-y-2">
                        <BookOpen className="h-8 w-8 mx-auto text-primary" />
                        <div className="text-3xl font-bold">{trainingCourses.filter(c => c.status === "completed").length}</div>
                        <p className="text-sm text-muted-foreground">Courses Completed</p>
                      </div>
                    </CardContent>
                  </Card>
                  <Card>
                    <CardContent className="pt-6">
                      <div className="text-center space-y-2">
                        <TrendingUp className="h-8 w-8 mx-auto text-green-600" />
                        <div className="text-3xl font-bold">{trainingCourses.filter(c => c.status === "in-progress").length}</div>
                        <p className="text-sm text-muted-foreground">In Progress</p>
                      </div>
                    </CardContent>
                  </Card>
                  <Card>
                    <CardContent className="pt-6">
                      <div className="text-center space-y-2">
                        <Award className="h-8 w-8 mx-auto text-blue-600" />
                        <div className="text-3xl font-bold">{uploadedCertificates.filter(c => c.status === "valid").length}</div>
                        <p className="text-sm text-muted-foreground">Valid Certificates</p>
                      </div>
                    </CardContent>
                  </Card>
                </div>

                <div className="space-y-4">
                  <h3 className="font-semibold text-base">Skill Development</h3>
                  
                  <div className="space-y-4">
                    <div className="space-y-2">
                      <div className="flex items-center justify-between text-sm">
                        <span className="font-medium">Food & Beverage</span>
                        <span className="text-muted-foreground">85%</span>
                      </div>
                      <Progress value={85} className="h-2" />
                      <p className="text-xs text-muted-foreground">2 courses completed • 1 in progress</p>
                    </div>

                    <div className="space-y-2">
                      <div className="flex items-center justify-between text-sm">
                        <span className="font-medium">Customer Service</span>
                        <span className="text-muted-foreground">65%</span>
                      </div>
                      <Progress value={65} className="h-2" />
                      <p className="text-xs text-muted-foreground">1 course in progress</p>
                    </div>

                    <div className="space-y-2">
                      <div className="flex items-center justify-between text-sm">
                        <span className="font-medium">Safety & Compliance</span>
                        <span className="text-muted-foreground">100%</span>
                      </div>
                      <Progress value={100} className="h-2" />
                      <p className="text-xs text-muted-foreground">1 course completed</p>
                    </div>

                    <div className="space-y-2">
                      <div className="flex items-center justify-between text-sm">
                        <span className="font-medium">First Aid & Emergency</span>
                        <span className="text-muted-foreground">0%</span>
                      </div>
                      <Progress value={0} className="h-2" />
                      <p className="text-xs text-muted-foreground">1 course available</p>
                    </div>
                  </div>
                </div>

                <Separator />

                <div className="space-y-3">
                  <h3 className="font-semibold text-base">Learning Activity</h3>
                  <div className="border border-border rounded-lg p-4 space-y-3">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-muted-foreground">Total Learning Hours</span>
                      <span className="font-semibold text-lg">36 hours</span>
                    </div>
                    <Separator />
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-muted-foreground">This Month</span>
                      <span className="font-semibold">8 hours</span>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-muted-foreground">This Quarter</span>
                      <span className="font-semibold">24 hours</span>
                    </div>
                  </div>
                </div>
              </TabsContent>

              {/* Achievements Tab */}
              <TabsContent value="achievements" className="space-y-4 mt-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {achievements.map((achievement) => (
                    <div key={achievement.id} className="border border-border rounded-lg p-4 space-y-2">
                      <div className="flex items-center gap-3">
                        <div className="text-3xl">{achievement.icon}</div>
                        <div className="flex-1">
                          <h4 className="font-semibold">{achievement.name}</h4>
                          <p className="text-sm text-muted-foreground">{achievement.description}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                <Separator />

                <div className="text-center py-6 space-y-3">
                  <Award className="h-12 w-12 mx-auto text-muted-foreground" />
                  <p className="text-sm text-muted-foreground">
                    Complete more courses and maintain high performance to unlock new achievements!
                  </p>
                </div>
              </TabsContent>
            </Tabs>
          </CardContent>
        </Card>

        {/* Additional Information - Optional */}
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle className="flex items-center gap-2">
                  <MapPin className="h-5 w-5 text-primary" />
                  Additional Information
                  <Badge variant="outline" className="ml-2">Optional</Badge>
                </CardTitle>
                <CardDescription>Other helpful details for employers</CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <Accordion type="multiple" className="w-full">
              {/* Transportation */}
              <AccordionItem value="transportation">
                <AccordionTrigger className="hover:no-underline">
                  <div className="flex items-center gap-2">
                    <Car className="h-4 w-4" />
                    <span className="font-medium">Transportation & Commute</span>
                  </div>
                </AccordionTrigger>
                <AccordionContent className="space-y-4 pt-4">
                  <div className="space-y-3">
                    <div className="space-y-2">
                      <Label>Primary Transportation Method</Label>
                      <Select 
                        value={transportation.method}
                        onValueChange={(value) => setTransportation({ ...transportation, method: value })}
                      >
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="public">Public Transportation</SelectItem>
                          <SelectItem value="car">Personal Car</SelectItem>
                          <SelectItem value="motorcycle">Motorcycle/Scooter</SelectItem>
                          <SelectItem value="bicycle">Bicycle</SelectItem>
                          <SelectItem value="walk">Walking</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-3">
                      <div className="flex items-center gap-2">
                        <Checkbox
                          checked={transportation.hasLicense}
                          onCheckedChange={(checked) => setTransportation({ ...transportation, hasLicense: checked as boolean })}
                        />
                        <Label>I have a valid driving license</Label>
                      </div>
                      <div className="flex items-center gap-2">
                        <Checkbox
                          checked={transportation.hasVehicle}
                          onCheckedChange={(checked) => setTransportation({ ...transportation, hasVehicle: checked as boolean })}
                        />
                        <Label>I own a vehicle</Label>
                      </div>
                      <div className="flex items-center gap-2">
                        <Checkbox
                          checked={transportation.willingToTravel}
                          onCheckedChange={(checked) => setTransportation({ ...transportation, willingToTravel: checked as boolean })}
                        />
                        <Label>Willing to travel for work</Label>
                      </div>
                    </div>
                  </div>
                </AccordionContent>
              </AccordionItem>

              {/* Wishlist */}
              <AccordionItem value="wishlist">
                <AccordionTrigger className="hover:no-underline">
                  <div className="flex items-center gap-2">
                    <Heart className="h-4 w-4" />
                    <span className="font-medium">Saved Jobs (Wishlist)</span>
                  </div>
                </AccordionTrigger>
                <AccordionContent className="space-y-4 pt-4">
                  <p className="text-sm text-muted-foreground">View and manage jobs you've saved for later</p>
                  <Button variant="outline" className="w-full">
                    <Heart className="h-4 w-4 mr-2" />
                    View My Wishlist
                  </Button>
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          </CardContent>
        </Card>

        {/* Legal & FAQ */}
        <Card>
          <CardHeader>
            <CardTitle>Legal & Support</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            <Button variant="ghost" className="w-full justify-start">
              Terms and Conditions
            </Button>
            <Button variant="ghost" className="w-full justify-start">
              Privacy Policy
            </Button>
            <Button variant="ghost" className="w-full justify-start">
              FAQ
            </Button>
          </CardContent>
        </Card>

        {/* Account Actions */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Settings className="h-5 w-5 text-primary" />
              Account Actions
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            <Button variant="outline" className="w-full justify-start" onClick={signOut}>
              <LogOut className="h-4 w-4 mr-2" />
              Log Out
            </Button>
            <Button variant="destructive" className="w-full justify-start">
              <Trash2 className="h-4 w-4 mr-2" />
              Delete Account
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default Profile;