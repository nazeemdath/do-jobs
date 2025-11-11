import React from "react";
import { User, Building2 } from "lucide-react";
import { cn } from "@/lib/utils";
import { AccountType } from "@/types/auth";

interface AccountTypeSelectorProps {
  value: AccountType;
  onChange: (type: AccountType) => void;
}

export const AccountTypeSelector: React.FC<AccountTypeSelectorProps> = ({
  value,
  onChange,
}) => {
  return (
    <div className="grid grid-cols-2 gap-3 p-1 bg-muted rounded-xl">
      <button
        type="button"
        onClick={() => onChange("personal")}
        className={cn(
          "flex items-center justify-center gap-2 px-4 py-3 rounded-lg font-medium transition-all",
          value === "personal"
            ? "bg-primary text-primary-foreground shadow-sm"
            : "text-muted-foreground hover:text-foreground"
        )}
      >
        <User className="h-4 w-4" />
        <span>Personal</span>
      </button>
      
      <button
        type="button"
        onClick={() => onChange("service")}
        className={cn(
          "flex items-center justify-center gap-2 px-4 py-3 rounded-lg font-medium transition-all",
          value === "service"
            ? "bg-primary text-primary-foreground shadow-sm"
            : "text-muted-foreground hover:text-foreground"
        )}
      >
        <Building2 className="h-4 w-4" />
        <span>Services</span>
      </button>
    </div>
  );
};
