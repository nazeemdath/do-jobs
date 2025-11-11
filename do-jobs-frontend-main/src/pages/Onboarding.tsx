import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { CheckCircle, ArrowLeft } from "lucide-react";
import { ReferralSourceSelector } from "@/components/onboarding/ReferralSourceSelector";
import { ReferralCodeInput } from "@/components/onboarding/ReferralCodeInput";
import { ReferralSource } from "@/types/auth";
import { Progress } from "@/components/ui/progress";
import { useToast } from "@/hooks/use-toast";

const Onboarding = () => {
  const { profile, completeOnboarding } = useAuth();
  const navigate = useNavigate();
  const { toast } = useToast();
  
  const [currentStep, setCurrentStep] = useState(1);
  const [selectedSource, setSelectedSource] = useState<ReferralSource | null>(null);
  const [referralCode, setReferralCode] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const totalSteps = 2;
  const progressValue = (currentStep / totalSteps) * 100;

  const handleContinueFromStep1 = () => {
    if (!selectedSource) {
      toast({
        title: "Please select an option",
        description: "Let us know how you heard about DO Jobs",
        variant: "destructive",
      });
      return;
    }

    // Validate referral code if source is "referral" and code is provided
    if (selectedSource === "referral" && referralCode) {
      const isValid = /^[A-Z0-9]{6,10}$/.test(referralCode);
      if (!isValid) {
        toast({
          title: "Invalid referral code",
          description: "Code must be 6-10 alphanumeric characters",
          variant: "destructive",
        });
        return;
      }
    }

    setCurrentStep(2);
  };

  const handleSkipStep1 = () => {
    setSelectedSource("others");
    setCurrentStep(2);
  };

  const handleComplete = async () => {
    try {
      setIsSubmitting(true);
      await completeOnboarding(
        selectedSource || "others",
        selectedSource === "referral" && referralCode ? referralCode : undefined
      );
      navigate("/");
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to complete onboarding. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleSkipStep2 = () => {
    navigate("/");
  };

  const handleBack = () => {
    setCurrentStep(1);
  };

  return (
    <div className="min-h-screen bg-background p-4 sm:p-6">
      <div className="max-w-2xl mx-auto space-y-6">
        {/* Progress Indicator */}
        <div className="space-y-2">
          <div className="flex justify-between text-sm text-muted-foreground">
            <span>Step {currentStep} of {totalSteps}</span>
            <span>{Math.round(progressValue)}% Complete</span>
          </div>
          <Progress value={progressValue} className="h-2" />
        </div>

        {/* Step 1: How did you hear about us? */}
        {currentStep === 1 && (
          <div className="animate-fade-in">
            <div className="text-center space-y-2 mb-6">
              <h1 className="text-3xl font-bold">How did you hear about DO Jobs?</h1>
              <p className="text-muted-foreground">
                Help us understand how you discovered our platform
              </p>
            </div>

            <Card>
              <CardHeader>
                <CardTitle>Select Your Source</CardTitle>
                <CardDescription>
                  Choose where you first learned about us
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <ReferralSourceSelector
                  selectedSource={selectedSource}
                  onSelectSource={setSelectedSource}
                />

                {selectedSource === "referral" && (
                  <ReferralCodeInput
                    value={referralCode}
                    onChange={setReferralCode}
                    isValid={!referralCode || /^[A-Z0-9]{6,10}$/.test(referralCode)}
                  />
                )}

                <div className="flex gap-3">
                  <Button
                    onClick={handleSkipStep1}
                    variant="outline"
                    className="flex-1"
                  >
                    Skip for Now
                  </Button>
                  <Button
                    onClick={handleContinueFromStep1}
                    className="flex-1"
                    disabled={!selectedSource}
                  >
                    Continue
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        )}

        {/* Step 2: Complete Your Profile */}
        {currentStep === 2 && (
          <div className="animate-fade-in">
            <div className="text-center space-y-2 mb-6">
              <h1 className="text-3xl font-bold">Welcome to DO Jobs!</h1>
              <p className="text-muted-foreground">
                Let's set up your profile to get you started
              </p>
            </div>

            <Card>
              <CardHeader>
                <CardTitle>Complete Your Profile</CardTitle>
                <CardDescription>
                  Add your details to unlock all features
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center gap-3 p-4 bg-muted rounded-lg">
                  <CheckCircle className="h-5 w-5 text-green-600" />
                  <div>
                    <p className="font-medium">Account Created</p>
                    <p className="text-sm text-muted-foreground">
                      Welcome, {profile?.fullName}!
                    </p>
                  </div>
                </div>

                <p className="text-sm text-muted-foreground">
                  You can complete your profile now or skip and do it later from the Profile page.
                </p>

                <div className="space-y-3">
                  <Button
                    onClick={handleBack}
                    variant="ghost"
                    className="w-full"
                  >
                    <ArrowLeft className="h-4 w-4 mr-2" />
                    Back
                  </Button>
                  
                  <div className="flex gap-3">
                    <Button
                      onClick={handleSkipStep2}
                      variant="outline"
                      className="flex-1"
                      disabled={isSubmitting}
                    >
                      Skip for Now
                    </Button>
                    <Button
                      onClick={handleComplete}
                      className="flex-1"
                      disabled={isSubmitting}
                    >
                      {isSubmitting ? "Saving..." : "Complete Profile"}
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        )}
      </div>
    </div>
  );
};

export default Onboarding;
