import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Eye, EyeOff, Mail, Lock, User, Building2, Loader2, ChevronDown, ChevronUp, Phone } from "lucide-react";
import { signUpSchema, SignUpFormData } from "@/lib/validations/auth";
import { useAuth } from "@/contexts/AuthContext";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { AccountTypeSelector } from "./AccountTypeSelector";
import { PasswordStrength } from "./PasswordStrength";
import { AccessCodeInput } from "./AccessCodeInput";
import { AccountType } from "@/types/auth";

export const SignUpForm: React.FC = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [showAccessCode, setShowAccessCode] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const { signUp } = useAuth();

  const {
    register,
    handleSubmit,
    formState: { errors },
    setValue,
    watch,
  } = useForm<SignUpFormData>({
    resolver: zodResolver(signUpSchema),
    defaultValues: {
      accountType: "personal",
      agreeToTerms: false,
    },
  });

  const accountType = watch("accountType");
  const password = watch("password");
  const agreeToTerms = watch("agreeToTerms");

  const onSubmit = async (data: SignUpFormData) => {
    setIsLoading(true);
    try {
      await signUp({
        email: data.email,
        phone: data.phone,
        password: data.password,
        accountType: data.accountType,
        fullName: data.fullName,
        companyName: data.companyName,
        accessCode: data.accessCode,
      });
    } catch (error) {
      // Error handled in auth context
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      {/* Account Type Selector */}
      <div className="space-y-2">
        <Label>Account Type</Label>
        <AccountTypeSelector
          value={accountType}
          onChange={(type: AccountType) => setValue("accountType", type)}
        />
        {errors.accountType && (
          <p className="text-sm text-destructive">{errors.accountType.message}</p>
        )}
      </div>

      {/* Full Name (Personal) / Company Name (Service) */}
      <div className="space-y-2">
        <Label htmlFor={accountType === "personal" ? "fullName" : "companyName"}>
          {accountType === "personal" ? "Full Name" : "Company Name"}
        </Label>
        <div className="relative">
          {accountType === "personal" ? (
            <User className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
          ) : (
            <Building2 className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
          )}
          <Input
            id={accountType === "personal" ? "fullName" : "companyName"}
            type="text"
            placeholder={
              accountType === "personal" ? "John Doe" : "Acme Services Pte Ltd"
            }
            className="pl-10 h-12"
            {...register(accountType === "personal" ? "fullName" : "companyName")}
            disabled={isLoading}
          />
        </div>
        {accountType === "personal" && errors.fullName && (
          <p className="text-sm text-destructive">{errors.fullName.message}</p>
        )}
        {accountType === "service" && errors.companyName && (
          <p className="text-sm text-destructive">{errors.companyName.message}</p>
        )}
      </div>

      {/* Email */}
      <div className="space-y-2">
        <Label htmlFor="email">Email Address</Label>
        <div className="relative">
          <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
          <Input
            id="email"
            type="email"
            placeholder="you@example.com"
            className="pl-10 h-12"
            {...register("email")}
            disabled={isLoading}
          />
        </div>
        {errors.email && (
          <p className="text-sm text-destructive">{errors.email.message}</p>
        )}
      </div>

      {/* Phone Number */}
      <div className="space-y-2">
        <Label htmlFor="phone">Phone Number</Label>
        <div className="relative">
          <Phone className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
          <Input
            id="phone"
            type="tel"
            placeholder="+65 9123 4567"
            className="pl-10 h-12"
            {...register("phone")}
            disabled={isLoading}
          />
        </div>
        {errors.phone && (
          <p className="text-sm text-destructive">{errors.phone.message}</p>
        )}
      </div>

      {/* Password */}
      <div className="space-y-2">
        <Label htmlFor="password">Password</Label>
        <div className="relative">
          <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
          <Input
            id="password"
            type={showPassword ? "text" : "password"}
            placeholder="Create a strong password"
            className="pl-10 pr-10 h-12"
            {...register("password")}
            disabled={isLoading}
          />
          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
            disabled={isLoading}
          >
            {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
          </button>
        </div>
        {errors.password && (
          <p className="text-sm text-destructive">{errors.password.message}</p>
        )}
        <PasswordStrength password={password || ""} />
      </div>

      {/* Confirm Password */}
      <div className="space-y-2">
        <Label htmlFor="confirmPassword">Confirm Password</Label>
        <div className="relative">
          <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
          <Input
            id="confirmPassword"
            type={showConfirmPassword ? "text" : "password"}
            placeholder="Re-enter your password"
            className="pl-10 pr-10 h-12"
            {...register("confirmPassword")}
            disabled={isLoading}
          />
          <button
            type="button"
            onClick={() => setShowConfirmPassword(!showConfirmPassword)}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
            disabled={isLoading}
          >
            {showConfirmPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
          </button>
        </div>
        {errors.confirmPassword && (
          <p className="text-sm text-destructive">{errors.confirmPassword.message}</p>
        )}
      </div>

      {/* Referral Code (Personal) / Access Code (Service) */}
      <div className="space-y-2">
        <button
          type="button"
          onClick={() => setShowAccessCode(!showAccessCode)}
          className="flex items-center gap-2 text-sm text-primary hover:underline"
        >
          {showAccessCode ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
          {accountType === "personal" 
            ? "Have a referral code?" 
            : "Have an access code?"}
        </button>
        {showAccessCode && (
          <AccessCodeInput
            value={watch("accessCode") || ""}
            onChange={(value) => setValue("accessCode", value)}
            accountType={accountType}
          />
        )}
      </div>

      {/* Terms & Conditions */}
      <div className="flex items-start gap-2">
        <Checkbox
          id="agreeToTerms"
          checked={agreeToTerms}
          onCheckedChange={(checked) => setValue("agreeToTerms", checked as boolean)}
          disabled={isLoading}
          className="mt-1"
        />
        <Label htmlFor="agreeToTerms" className="text-sm font-normal cursor-pointer leading-relaxed">
          I agree to the{" "}
          <a href="/terms" target="_blank" className="text-primary hover:underline">
            Terms & Conditions
          </a>{" "}
          and{" "}
          <a href="/privacy" target="_blank" className="text-primary hover:underline">
            Privacy Policy
          </a>
        </Label>
      </div>
      {errors.agreeToTerms && (
        <p className="text-sm text-destructive">{errors.agreeToTerms.message}</p>
      )}

      {/* Submit Button */}
      <Button type="submit" className="w-full h-12" disabled={isLoading}>
        {isLoading ? (
          <>
            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
            Creating account...
          </>
        ) : (
          "Create Account"
        )}
      </Button>
    </form>
  );
};
