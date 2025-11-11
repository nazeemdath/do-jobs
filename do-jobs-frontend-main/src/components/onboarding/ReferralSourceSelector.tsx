import React from "react";
import { Instagram, Facebook, Search, Users, Gift, HelpCircle } from "lucide-react";
import { Card } from "@/components/ui/card";
import { ReferralSource } from "@/types/auth";
import { cn } from "@/lib/utils";

interface ReferralSourceSelectorProps {
  selectedSource: ReferralSource | null;
  onSelectSource: (source: ReferralSource) => void;
}

const sourceOptions = [
  { value: "instagram" as ReferralSource, label: "Instagram", icon: Instagram },
  { value: "facebook" as ReferralSource, label: "Facebook", icon: Facebook },
  { value: "google" as ReferralSource, label: "Google", icon: Search },
  { value: "friends" as ReferralSource, label: "Friends", icon: Users },
  { value: "referral" as ReferralSource, label: "Referral Code", icon: Gift },
  { value: "others" as ReferralSource, label: "Others", icon: HelpCircle },
];

export const ReferralSourceSelector: React.FC<ReferralSourceSelectorProps> = ({
  selectedSource,
  onSelectSource,
}) => {
  return (
    <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
      {sourceOptions.map(({ value, label, icon: Icon }) => (
        <Card
          key={value}
          className={cn(
            "p-4 cursor-pointer transition-all hover:scale-105 hover:shadow-md",
            "flex flex-col items-center justify-center gap-2 min-h-[100px]",
            selectedSource === value
              ? "border-primary border-2 bg-primary/5"
              : "border-border hover:border-primary/50"
          )}
          onClick={() => onSelectSource(value)}
        >
          <Icon className={cn(
            "h-8 w-8",
            selectedSource === value ? "text-primary" : "text-muted-foreground"
          )} />
          <span className={cn(
            "text-sm font-medium text-center",
            selectedSource === value ? "text-primary" : "text-foreground"
          )}>
            {label}
          </span>
        </Card>
      ))}
    </div>
  );
};
