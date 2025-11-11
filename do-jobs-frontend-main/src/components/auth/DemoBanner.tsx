import React, { useState } from "react";
import { X, ArrowRight } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";

interface DemoBannerProps {
  onDismiss?: () => void;
}

export const DemoBanner: React.FC<DemoBannerProps> = ({ onDismiss }) => {
  const [isVisible, setIsVisible] = useState(true);
  const navigate = useNavigate();

  if (!isVisible) return null;

  const handleDismiss = () => {
    setIsVisible(false);
    onDismiss?.();
  };

  return (
    <div className="fixed top-0 left-0 right-0 z-50 bg-primary text-primary-foreground shadow-lg">
      <div className="container mx-auto px-4 py-3">
        <div className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 flex-1">
            <div className="text-2xl">👋</div>
            <div className="flex-1">
              <p className="font-semibold text-sm sm:text-base">
                You're in Demo Mode
              </p>
              <p className="text-xs sm:text-sm opacity-90">
                Sign up to apply for jobs, save favorites, and access your wallet
              </p>
            </div>
          </div>
          
          <div className="flex items-center gap-2">
            <Button
              size="sm"
              variant="secondary"
              onClick={() => navigate("/auth?tab=signup")}
              className="whitespace-nowrap"
            >
              Sign Up Now
              <ArrowRight className="ml-1 h-4 w-4" />
            </Button>
            
            <button
              onClick={handleDismiss}
              className="p-1 hover:bg-primary-foreground/20 rounded transition-colors"
              aria-label="Dismiss banner"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
