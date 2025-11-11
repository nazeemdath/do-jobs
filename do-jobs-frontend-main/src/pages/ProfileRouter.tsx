import { useAuth } from "@/contexts/AuthContext";
import { Navigate } from "react-router-dom";
import JobSeekerProfile from "./JobSeekerProfile";
import ServiceProviderProfile from "./ServiceProviderProfile";

const ProfileRouter = () => {
  const { user, profile, isLoading } = useAuth();

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center space-y-4">
          <div className="animate-spin h-12 w-12 border-4 border-primary border-t-transparent rounded-full mx-auto"></div>
          <p className="text-muted-foreground">Loading profile...</p>
        </div>
      </div>
    );
  }

  if (!user || !profile) {
    return <Navigate to="/auth" replace />;
  }

  // Route based on account type
  if (profile.accountType === "service") {
    return <ServiceProviderProfile />;
  }

  return <JobSeekerProfile />;
};

export default ProfileRouter;
