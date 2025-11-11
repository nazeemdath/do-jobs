import React, { useState } from "react";
import { Check, Loader2, X } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { authService } from "@/services/authService";
import { AccountType } from "@/types/auth";

interface AccessCodeInputProps {
  value: string;
  onChange: (value: string) => void;
  accountType: AccountType;
}

export const AccessCodeInput: React.FC<AccessCodeInputProps> = ({
  value,
  onChange,
  accountType,
}) => {
  const [isValidating, setIsValidating] = useState(false);
  const [validationResult, setValidationResult] = useState<{
    isValid: boolean;
    message?: string;
  } | null>(null);

  const handleValidate = async () => {
    if (!value) return;

    setIsValidating(true);
    setValidationResult(null);

    try {
      const result = await authService.validateAccessCode(value, accountType);
      setValidationResult(result);
    } catch (error) {
      setValidationResult({
        isValid: false,
        message: "Failed to validate code",
      });
    } finally {
      setIsValidating(false);
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const uppercased = e.target.value.toUpperCase();
    onChange(uppercased);
    setValidationResult(null);
  };

  const isPersonal = accountType === "personal";
  const codeLabel = isPersonal ? "referral code" : "access code";
  const personalExample = "FRIEND2024";
  const serviceExample = "SERVICE2024";

  return (
    <div className="space-y-2">
      <div className="flex gap-2">
        <div className="relative flex-1">
          <Input
            type="text"
            placeholder={isPersonal ? personalExample : "DEMO2024"}
            value={value}
            onChange={handleInputChange}
            className="uppercase h-10"
            disabled={isValidating}
          />
          {validationResult && (
            <div className="absolute right-3 top-1/2 -translate-y-1/2">
              {validationResult.isValid ? (
                <Check className="h-5 w-5 text-green-600" />
              ) : (
                <X className="h-5 w-5 text-destructive" />
              )}
            </div>
          )}
        </div>
        <Button
          type="button"
          variant="outline"
          onClick={handleValidate}
          disabled={!value || isValidating}
          className="h-10"
        >
          {isValidating ? (
            <Loader2 className="h-4 w-4 animate-spin" />
          ) : (
            "Validate"
          )}
        </Button>
      </div>

      {validationResult && (
        <p
          className={`text-sm ${
            validationResult.isValid ? "text-green-600" : "text-destructive"
          }`}
        >
          {validationResult.isValid
            ? `✓ Valid ${codeLabel}! Email verification will be skipped.`
            : validationResult.message}
        </p>
      )}

      <p className="text-xs text-muted-foreground">
        {isPersonal ? (
          <>
            Referral codes are provided by friends already using DOER. Test code:{" "}
            <code className="bg-muted px-1 rounded">{personalExample}</code>
          </>
        ) : (
          <>
            Access codes are provided by DO Jobs for quick registration. Test code:{" "}
            <code className="bg-muted px-1 rounded">{serviceExample}</code>
          </>
        )}
      </p>
    </div>
  );
};
