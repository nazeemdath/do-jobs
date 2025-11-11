import { Check, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";

interface MultiSelectDropdownProps {
  label: string;
  options: { value: string; label: string; count?: number }[];
  selectedValues: string[];
  onChange: (values: string[]) => void;
  placeholder?: string;
  disabled?: boolean;
}

export function MultiSelectDropdown({
  label,
  options,
  selectedValues,
  onChange,
  placeholder = "Select...",
  disabled = false,
}: MultiSelectDropdownProps) {
  const toggleValue = (value: string) => {
    if (selectedValues.includes(value)) {
      onChange(selectedValues.filter((v) => v !== value));
    } else {
      onChange([...selectedValues, value]);
    }
  };

  const displayText = selectedValues.length > 0
    ? `${selectedValues.length} selected`
    : placeholder;

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button
          variant="outline"
          size="sm"
          disabled={disabled}
          className={cn(
            "rounded-2xl whitespace-nowrap h-12 px-5 text-sm shrink-0 font-semibold border-2 transition-all duration-300 shadow-md hover:shadow-lg hover:scale-105 min-w-[140px] justify-between",
            disabled ? "opacity-50 cursor-not-allowed" : "hover:border-primary/50 hover:bg-accent/50"
          )}
        >
          <span className="flex items-center gap-2">
            {label}
            {selectedValues.length > 0 && (
              <Badge className="bg-gradient-to-r from-yellow-500 to-orange-500 border-0 h-5 min-w-5 px-1.5">
                {selectedValues.length}
              </Badge>
            )}
          </span>
          <ChevronDown className="h-4 w-4 ml-2 opacity-50" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-72 z-50 rounded-2xl bg-background/95 backdrop-blur-xl border-2 shadow-2xl p-2 max-h-[400px] overflow-y-auto">
        {options.length === 0 ? (
          <div className="py-6 text-center text-sm text-muted-foreground">
            No options available
          </div>
        ) : (
          options.map((option) => (
            <DropdownMenuItem
              key={option.value}
              onClick={(e) => {
                e.preventDefault();
                toggleValue(option.value);
              }}
              className={cn(
                "py-3.5 px-4 text-sm rounded-xl transition-all duration-200 cursor-pointer flex items-center justify-between",
                selectedValues.includes(option.value)
                  ? "bg-gradient-to-r from-yellow-500/20 to-orange-500/20 font-bold text-foreground shadow-md"
                  : "hover:bg-accent/80"
              )}
            >
              <span className="flex items-center gap-2">
                {option.label}
                {option.count !== undefined && (
                  <span className="text-xs text-muted-foreground">
                    ({option.count})
                  </span>
                )}
              </span>
              {selectedValues.includes(option.value) && (
                <Check className="h-4 w-4" />
              )}
            </DropdownMenuItem>
          ))
        )}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
