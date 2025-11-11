import React from "react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { AlertCircle, CheckCircle } from "lucide-react";

interface ReferralCodeInputProps {
  value: string;
  onChange: (value: string) => void;
  isValid: boolean;
}

const isValidReferralCode = (code: string): boolean => {
  if (!code) return true; // Empty is valid (optional field)
  return /^[A-Z0-9]{6,10}$/.test(code);
};

export const ReferralCodeInput: React.FC<ReferralCodeInputProps> = ({
  value,
  onChange,
}) => {
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const upperValue = e.target.value.toUpperCase();
    onChange(upperValue);
  };

  const showValidation = value.length > 0;
  const isValid = isValidReferralCode(value);

  return (
    <div className="space-y-2 animate-fade-in">
      <Label htmlFor="referralCode" className="flex items-center gap-2">
        Enter Referral Code
        <span className="text-xs text-muted-foreground font-normal">(Optional)</span>
      </Label>
      <div className="relative">
        <Input
          id="referralCode"
          type="text"
          placeholder="e.g., REF123ABC"
          value={value}
          onChange={handleChange}
          maxLength={10}
          className={showValidation ? (isValid ? "pr-10 border-green-500" : "pr-10 border-destructive") : ""}
        />
        {showValidation && (
          <div className="absolute right-3 top-1/2 -translate-y-1/2">
            {isValid ? (
              <CheckCircle className="h-4 w-4 text-green-500" />
            ) : (
              <AlertCircle className="h-4 w-4 text-destructive" />
            )}
          </div>
        )}
      </div>
      <p className="text-xs text-muted-foreground">
        {showValidation && !isValid
          ? "Code must be 6-10 alphanumeric characters"
          : "Got a code from a friend? Enter it here!"}
      </p>
    </div>
  );
};
