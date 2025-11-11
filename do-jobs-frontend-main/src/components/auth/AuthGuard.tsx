import React, { useEffect } from "react";
import { Navigate, useLocation } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";
import { Loader2 } from "lucide-react";
import { toast } from "sonner";

interface AuthGuardProps {
  children: React.ReactNode;
  requireAuth?: boolean;
  allowDemo?: boolean;
}

export const AuthGuard: React.FC<AuthGuardProps> = ({
  children,
  requireAuth = true,
  allowDemo = false,
}) => {
  const { isAuthenticated, isDemo, isLoading } = useAuth();
  const location = useLocation();

  useEffect(() => {
    if (!isLoading && requireAuth && !isAuthenticated && !allowDemo) {
      toast.error("Please sign in to access this page");
    }
    
    if (!isLoading && requireAuth && isDemo && !allowDemo) {
      toast.error("This feature requires a full account. Please sign up!");
    }
  }, [isLoading, requireAuth, isAuthenticated, isDemo, allowDemo]);

  // Show loading spinner while checking auth
  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center space-y-4">
          <Loader2 className="h-8 w-8 animate-spin mx-auto text-primary" />
          <p className="text-sm text-muted-foreground">Loading...</p>
        </div>
      </div>
    );
  }

  // If auth is required but user is not authenticated
  if (requireAuth && !isAuthenticated && !allowDemo) {
    return <Navigate to="/auth" state={{ from: location }} replace />;
  }

  // If auth is required, demo not allowed, but user is in demo mode
  if (requireAuth && isDemo && !allowDemo) {
    return <Navigate to="/auth?tab=signup" state={{ from: location }} replace />;
  }

  return <>{children}</>;
};
