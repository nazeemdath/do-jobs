import * as React from "react";
import { Input } from "@/components/ui/input";
import { useAnimatedPlaceholder } from "@/hooks/useAnimatedPlaceholder";
import { cn } from "@/lib/utils";

interface AnimatedInputProps extends React.ComponentProps<"input"> {
  placeholderTexts?: string[];
  animationInterval?: number;
  enableTypingEffect?: boolean;
}

export const AnimatedInput = React.forwardRef<HTMLInputElement, AnimatedInputProps>(
  ({ className, placeholderTexts = [], animationInterval = 3000, enableTypingEffect = true, ...props }, ref) => {
    const animatedPlaceholder = useAnimatedPlaceholder({
      texts: placeholderTexts.length > 0 ? placeholderTexts : ["Search..."],
      interval: animationInterval,
      enableTyping: enableTypingEffect
    });

    return (
      <Input
        {...props}
        ref={ref}
        placeholder={animatedPlaceholder}
        className={cn("transition-all", className)}
      />
    );
  }
);

AnimatedInput.displayName = "AnimatedInput";
